import { getOwnerDatabase } from "@/lib/data-source";
import { BusinessSettingsRepository } from "@/backend/repositories/business-settings.repository";
import { UserRepository } from "@/backend/repositories/user.repository";
import { UserService } from "@/backend/services/user.service";

async function createTenant() {
  const domain = process.env.TENANT_DOMAIN?.trim();
  const businessName = process.env.TENANT_NAME?.trim();
  const whatsappNumber = process.env.TENANT_WHATSAPP?.trim() || null;
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME?.trim() || null;

  if (!domain || !businessName) {
    throw new Error("Configura TENANT_DOMAIN y TENANT_NAME antes de crear la tienda");
  }
  if (!email || !password) {
    throw new Error("Configura ADMIN_EMAIL y ADMIN_PASSWORD para el primer administrador");
  }
  if (password.length < 12) {
    throw new Error("ADMIN_PASSWORD debe tener al menos 12 caracteres");
  }

  const dataSource = await getOwnerDatabase();
  try {
    const existing = await BusinessSettingsRepository.getByDomain(domain);
    const tenant = existing ?? await BusinessSettingsRepository.create({
      domain,
      businessName,
      whatsappNumber,
    });

    console.info(
      existing
        ? `Tienda existente: ${tenant.domain} (${tenant.id})`
        : `Tienda creada: ${tenant.domain} (${tenant.id})`
    );

    // Re-running the command after a partial failure is safe: an existing admin is reused.
    const admin = await UserRepository.findByEmail(email, tenant.id);
    if (admin) {
      console.info(`El administrador ${email} ya existe para esta tienda`);
      return;
    }

    await UserService.createAdmin(tenant.id, email, password, adminName);
    console.info(`Administrador creado: ${email}`);
  } finally {
    await dataSource.destroy();
  }
}

async function main() {
  switch (process.argv[2]) {
    case "create":
      await createTenant();
      break;
    default:
      throw new Error("Uso: pnpm tenant:create");
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
