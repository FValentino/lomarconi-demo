import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { getOwnerDatabase } from "@/lib/data-source";
import { BusinessSettings } from "@/backend/entities/BusinessSettings";
import { UserRole } from "@/backend/entities/user-role";
import { BusinessSettingsService } from "@/backend/services/business-settings.service";
import { CategoryService } from "@/backend/services/category.service";
import { ProductService } from "@/backend/services/product.service";
import { ProductImageService } from "@/backend/services/productImage.service";
import { PromotionService } from "@/backend/services/promotion.service";
import { UserService } from "@/backend/services/user.service";
import { UserRepository } from "@/backend/repositories/user.repository";
import { ProductRepository } from "@/backend/repositories/product.repository";
import { PromotionRepository } from "@/backend/repositories/promotion.repository";
import { runRlsChecks, runTenantScopeChecks } from "./helpers/tenant-scope-checks";

async function main() {
  if (!process.env.DATABASE_URL_OWNER && !process.env.DATABASE_URL) {
    throw new Error("Definí DATABASE_URL (o DATABASE_URL_OWNER) para ejecutar la prueba contra una base de prueba");
  }
  if (!process.env.DATABASE_URL_APP) {
    throw new Error("Definí DATABASE_URL_APP con el DSN del rol de aplicación restringido para ejecutar las pruebas RLS");
  }

  const database = await getOwnerDatabase();
  const tenantIds: string[] = [];
  const suffix = randomUUID();

  try {
    const requiredTenantColumns = await database.query(`
      SELECT count(*)::int AS count
      FROM information_schema.columns
      WHERE table_schema = current_schema()
        AND table_name IN ('categories', 'products', 'product_images', 'promotions', 'User')
        AND column_name = 'tenant_id'
        AND is_nullable = 'NO'
    `) as Array<{ count: number }>;

    if (Number(requiredTenantColumns[0]?.count) !== 5) {
      throw new Error("Aplicá primero scripts/migrations/20261005_tenant_isolation.sql en la base de prueba");
    }
    const rateLimitTable = await database.query(
      `SELECT to_regclass('public.admin_login_rate_limits') AS table_name`,
    ) as Array<{ table_name: string | null }>;
    if (!rateLimitTable[0]?.table_name) {
      throw new Error("Aplicá la migración AdminLoginRateLimit20261006000000 antes de ejecutar este test");
    }
    const settingsRepository = database.getRepository(BusinessSettings);
    const tenantA = await settingsRepository.save(settingsRepository.create({
      domain: `tenant-a-${suffix}.tenant-test.invalid`,
      business_name: `Tenant A ${suffix}`,
    }));
    tenantIds.push(tenantA.id);

    const tenantB = await settingsRepository.save(settingsRepository.create({
      domain: `tenant-b-${suffix}.tenant-test.invalid`,
      business_name: `Tenant B ${suffix}`,
    }));
    tenantIds.push(tenantB.id);

    const categorySlug = `shared-category-${suffix}`;
    const categoryA = await CategoryService.create({ name: "Categoría A", slug: categorySlug }, tenantA.id);
    const categoryB = await CategoryService.create({ name: "Categoría B", slug: categorySlug }, tenantB.id);
    const productSlug = `shared-product-${suffix}`;
    const productA = await ProductService.create({
      name: "Producto A",
      description: "Fixture de aislamiento",
      price: 1000,
      stock: 5,
      category_id: categoryA.id,
      slug: productSlug,
    }, tenantA.id);
    const productB = await ProductService.create({
      name: "Producto B",
      description: "Fixture de aislamiento",
      price: 2000,
      stock: 5,
      category_id: categoryB.id,
      slug: productSlug,
    }, tenantB.id);

    assert.deepEqual((await ProductService.getAll(tenantA.id)).map(({ id }) => id), [productA.id]);
    assert.deepEqual((await ProductService.getAll(tenantB.id)).map(({ id }) => id), [productB.id]);
    assert.equal((await ProductService.getBySlug(productSlug, tenantA.id))?.id, productA.id);
    assert.equal((await ProductService.getBySlug(productSlug, tenantB.id))?.id, productB.id);
    assert.equal(await ProductService.getById(productA.id, tenantB.id), null);
    assert.equal(await CategoryService.getById(categoryA.id, tenantB.id), null);
    assert.deepEqual((await CategoryService.getAll(tenantB.id)).map(({ id }) => id), [categoryB.id]);

    await assert.rejects(
      ProductService.create({
        name: "Producto cruzado",
        description: "No debería persistir",
        price: 1000,
        category_id: categoryA.id,
        slug: `cross-product-${suffix}`,
      }, tenantB.id),
      /categoría no pertenece/i,
    );

    await assert.rejects(
      ProductService.update(tenantB.id, productA.id, { name: "Modificado desde B" }),
      /producto no encontrado/i,
    );
    await ProductService.delete(productA.id, tenantB.id);
    await ProductService.bulkUpdatePrices(tenantB.id, {
      productIds: [productA.id],
      mode: "FIXED",
      value: 500,
    });
    const untouchedProduct = await ProductRepository.findById(productA.id, tenantA.id);
    assert.equal(untouchedProduct?.name, "Producto A");
    assert.equal(Number(untouchedProduct?.price), 1000);

    await ProductImageService.createForProduct(productA.id, [{
      url: "https://example.invalid/tenant-a.jpg",
      is_representative: true,
    }], tenantA.id);
    assert.equal((await ProductService.getById(productA.id, tenantA.id))?.product_images.length, 1);

    await assert.rejects(
      ProductImageService.createForProduct(productA.id, [{
        url: "https://example.invalid/cross-tenant.jpg",
        is_representative: true,
      }], tenantB.id),
      /otra tienda/i,
    );

    const promotionA = await PromotionService.create({
      title: "Promoción A",
      description: "Fixture de aislamiento",
      detail: null,
      image_url: null,
      image_alt: null,
      href: "/catalogo",
      cta_text: "Ver productos",
      is_active: true,
      sort_order: 0,
      discount_percent: 10,
      product_ids: [productA.id],
      category_id: categoryA.id,
    }, tenantA.id);

    assert.equal((await PromotionService.getAllForTenant(tenantA.id)).length, 1);
    assert.equal((await PromotionService.getAllForTenant(tenantB.id)).length, 0);
    await assert.rejects(
      PromotionService.create({
        title: "Promoción cruzada",
        description: "No debería persistir",
        detail: null,
        image_url: null,
        image_alt: null,
        href: "/catalogo",
        cta_text: "Ver productos",
        is_active: true,
        sort_order: 0,
        discount_percent: 10,
        product_ids: [productA.id],
        category_id: categoryB.id,
      }, tenantB.id),
      /no existen en esta tienda/i,
    );
    await assert.rejects(
      PromotionService.update(promotionA.id, { title: "Modificada desde B" }, tenantB.id),
      /promoción no encontrada/i,
    );
    await PromotionService.delete(promotionA.id, tenantB.id);
    assert.ok(await PromotionRepository.findById(promotionA.id, tenantA.id));

    await assert.rejects(
      CategoryService.update(categoryA.id, { name: "Modificada desde B" }, tenantB.id),
      /category not found/i,
    );
    await CategoryService.delete(categoryA.id, tenantB.id);
    assert.ok(await CategoryService.getById(categoryA.id, tenantA.id));

    const email = `admin-${suffix}@tenant-test.invalid`;
    const password = "tenant-isolation-test-password";
    await UserRepository.create({
      email,
      password: await bcrypt.hash(password, 4),
      name: "Test Admin",
      role: UserRole.ADMIN,
      tenant_id: tenantA.id,
    });
    await UserRepository.create({
      email,
      password: await bcrypt.hash(password, 4),
      name: "Test Admin B",
      role: UserRole.ADMIN,
      tenant_id: tenantB.id,
    });
    const scopeFixtures = {
      tenantAId: tenantA.id,
      tenantBId: tenantB.id,
      categoryBId: categoryB.id,
      productAId: productA.id,
      productBId: productB.id,
      productSlug,
    };
    await runTenantScopeChecks(database, scopeFixtures);
    await runRlsChecks(scopeFixtures);

    assert.equal((await UserService.login(email, password, tenantA.id)).tenant_id, tenantA.id);
    assert.equal((await UserService.login(email, password, tenantB.id)).tenant_id, tenantB.id);
    for (let attempt = 0; attempt < 5; attempt++) {
      await assert.rejects(UserService.login(email, "wrong-password", tenantA.id), /Credenciales inválidas/);
    }
    await assert.rejects(
      UserService.login(email, password, tenantA.id),
      /Credenciales inválidas/,
      "the account bucket must reject attempts after five logins without revealing the limiter state",
    );

    assert.equal(await BusinessSettingsService.resolveByHost(`missing-${suffix}.tenant-test.invalid`), null);
    console.info("Tenant isolation integration checks passed.");
  } finally {
    if (tenantIds.length > 0) {
      await database.query(`
        DELETE FROM "promotion_products"
        WHERE "promotion_id" IN (SELECT "id" FROM "promotions" WHERE "tenant_id" = ANY($1::uuid[]))
           OR "product_id" IN (SELECT "id" FROM "products" WHERE "tenant_id" = ANY($1::uuid[]))
      `, [tenantIds]);
      await database.query(`DELETE FROM "product_images" WHERE "tenant_id" = ANY($1::uuid[])`, [tenantIds]);
      await database.query(`DELETE FROM "promotions" WHERE "tenant_id" = ANY($1::uuid[])`, [tenantIds]);
      await database.query(`DELETE FROM "products" WHERE "tenant_id" = ANY($1::uuid[])`, [tenantIds]);
      await database.query(`DELETE FROM "categories" WHERE "tenant_id" = ANY($1::uuid[])`, [tenantIds]);
      await database.query(`DELETE FROM "User" WHERE "tenant_id" = ANY($1::uuid[])`, [tenantIds]);
      await database.query(`DELETE FROM "business_settings" WHERE "id" = ANY($1::uuid[])`, [tenantIds]);
    }
    if (database.isInitialized) await database.destroy();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});