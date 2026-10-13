import bcrypt from "bcryptjs";
import { AppError } from "@/backend/errors/app-error";
import { UserRepository } from "@/backend/repositories/user.repository";
import { UserRole } from "@/backend/entities/user-role";
import type { UserDTO } from "@/backend/types/user.type";
import { withTenant } from "@/backend/db/tenant-scope";
import { AdminLoginRateLimitService } from "@/backend/services/admin-login-rate-limit.service";
import { loginInputSchema, parseInput } from "@/backend/validation/input";

function mapUser(user: NonNullable<Awaited<ReturnType<typeof UserRepository.findById>>>): UserDTO {
  return {
    id: user.id,
    tenant_id: user.tenant_id,
    email: user.email,
    name: user.name,
    role: user.role,
    is_active: user.is_active,
    created_at: user.created_at,
    updated_at: user.updated_at,
  };
}

export class UserService {
  static async getAll(tenantId: string): Promise<UserDTO[]> {
    return (await UserRepository.findAll(tenantId)).map(mapUser);
  }

  static async getById(id: string, tenantId: string): Promise<UserDTO | null> {
    const user = await UserRepository.findById(id, tenantId);
    return user ? mapUser(user) : null;
  }

  static async login(email: string, password: string, tenantId: string) {
    const credentials = parseInput(loginInputSchema, { email, password });
    const attempt = await withTenant(tenantId, async () => {
      const allowed = await AdminLoginRateLimitService.consume(tenantId, credentials.email);
      return {
        allowed,
        user: allowed ? await UserRepository.findByEmail(credentials.email, tenantId) : null,
      };
    });

    if (!attempt.allowed) {
      throw new AppError("AUTH_INVALID_CREDENTIALS", "Credenciales inválidas", { expose: true });
    }

    const user = attempt.user;
    if (!user) {
      throw new AppError("AUTH_INVALID_CREDENTIALS", "Credenciales inválidas", { expose: true });
    }

    if (!user.is_active || user.role !== UserRole.ADMIN) {
      throw new AppError("AUTH_INVALID_CREDENTIALS", "Credenciales inválidas", { expose: true });
    }

    const passwordMatch = await bcrypt.compare(credentials.password, user.password);

    if (!passwordMatch) {
      // Same code and message as the unknown-email branch on purpose: a different message would
      // tell an attacker which emails exist.
      throw new AppError("AUTH_INVALID_CREDENTIALS", "Credenciales inválidas", { expose: true });
    }

    await withTenant(tenantId, () => AdminLoginRateLimitService.clear(tenantId, credentials.email));

    return {
      id: user.id,
      tenant_id: user.tenant_id,
      email: user.email,
      role: user.role,
      name: user.name,
    };
  }

  static async createAdmin(tenantId: string, email: string, password: string, name: string | null = null): Promise<UserDTO> {
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) throw new Error("El email no es válido");
    if (password.length < 12) throw new Error("La contraseña debe tener al menos 12 caracteres");
    if (await UserRepository.findByEmail(normalizedEmail, tenantId)) throw new Error("Ya existe un usuario con ese email");
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await UserRepository.create({
      email: normalizedEmail,
      tenant_id: tenantId,
      password: passwordHash,
      name: name?.trim() || null,
      role: UserRole.ADMIN,
    });
    return mapUser(user);
  }

  static async setActive(id: string, isActive: boolean, tenantId: string): Promise<UserDTO> {
    const user = await UserRepository.setActive(id, isActive, tenantId);
    if (!user) throw new Error("Usuario no encontrado");
    return mapUser(user);
  }
}