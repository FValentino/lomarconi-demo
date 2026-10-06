import { getOwnerDatabase } from "@/lib/data-source";
import { UserService } from "@/backend/services/user.service";
import { BusinessSettingsRepository } from "@/backend/repositories/business-settings.repository";

async function main() {
  if (process.argv[2] !== "create-admin") {
    throw new Error("Uso: npm run admin:create");
  }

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

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});