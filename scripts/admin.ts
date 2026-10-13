import { getOwnerDatabase } from "@/lib/data-source";
import { UserService } from "@/backend/services/user.service";
import { UserRepository } from "@/backend/repositories/user.repository";
import { BusinessSettingsRepository } from "@/backend/repositories/business-settings.repository";
import { PasswordResetService } from "@/backend/services/password-reset.service";
import { buildResetUrl, RESET_TOKEN_TTL_HOURS_DEFAULT } from "@/lib/password-reset";

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME ?? null;
  if (!email || !password) throw new Error("Configura ADMIN_EMAIL y ADMIN_PASSWORD antes de crear el administrador");

  const dataSource = await getOwnerDatabase();
  try {
    const domain = process.env.ADMIN_TENANT_DOMAIN ?? "localhost";
    const tenant = await BusinessSettingsRepository.getByDomain(domain);
    if (!tenant) throw new Error(`No hay una tienda activa registrada para el dominio ${domain}`);
    const admin = await UserService.createAdmin(tenant.id, email, password, name);
    console.info(`Administrador creado: ${admin.email}`);
  } finally {
    await dataSource.destroy();
  }
}

async function createResetLink() {
  const email = process.env.ADMIN_EMAIL;
  if (!email) throw new Error("Configura ADMIN_EMAIL antes de generar el link de cambio de contraseña");

  const ttlRaw = process.env.RESET_TTL_HOURS;
  const ttlHours = ttlRaw ? Number.parseInt(ttlRaw, 10) : RESET_TOKEN_TTL_HOURS_DEFAULT;
  if (!Number.isInteger(ttlHours) || ttlHours <= 0) {
    throw new Error("RESET_TTL_HOURS debe ser un número entero positivo de horas");
  }

  const dataSource = await getOwnerDatabase();
  try {
    const domain = process.env.ADMIN_TENANT_DOMAIN ?? "localhost";
    const tenant = await BusinessSettingsRepository.getByDomain(domain);
    if (!tenant) throw new Error(`No hay una tienda activa registrada para el dominio ${domain}`);
    const user = await UserRepository.findByEmail(email, tenant.id);
    if (!user) throw new Error(`No existe un administrador con el email ${email} en el dominio ${domain}`);
    const rawToken = await PasswordResetService.createLink(tenant.id, user.id, ttlHours);
    console.info(`Link de cambio de contraseña (válido por ${ttlHours} horas, un solo uso):`);
    console.info(buildResetUrl(tenant.domain, rawToken));
  } finally {
    await dataSource.destroy();
  }
}

async function main() {
  switch (process.argv[2]) {
    case "create-admin":
      await createAdmin();
      break;
    case "reset-link":
      await createResetLink();
      break;
    default:
      throw new Error("Uso: npm run admin:create | npm run admin:reset-link");
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});