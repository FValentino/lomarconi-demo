import { AsyncLocalStorage } from "node:async_hooks";
import type { EntityManager, EntityTarget, ObjectLiteral, Repository } from "typeorm";
import { getDatabase } from "@/lib/data-source";

const TENANT_ID_PATTERN = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

interface TenantScope {
  tenantId: string;
  manager: EntityManager;
}

const storage = new AsyncLocalStorage<TenantScope>();

export async function withTenant<T>(
  tenantId: string,
  fn: (manager: EntityManager) => Promise<T>
): Promise<T> {
  if (!TENANT_ID_PATTERN.test(tenantId)) {
    throw new Error(`Invalid tenant id: ${JSON.stringify(tenantId)}`);
  }

  const existing = storage.getStore();
  if (existing) {
    if (existing.tenantId !== tenantId) {
      throw new Error(
        `withTenant() called for tenant ${tenantId} inside a scope already bound to tenant ${existing.tenantId}`
      );
    }
    // Reopening would check out a different pooled connection, and the LOCAL
    // set_config below only lives on the connection that issued it.
    return fn(existing.manager);
  }

  const db = await getDatabase();
  return db.transaction(async (manager) => {
    // true = LOCAL: the setting is dropped when this transaction ends. A non-local
    // SET would leak the tenant to the next request on this pooled connection.
    await manager.query("SELECT set_config('app.current_tenant', $1, true)", [tenantId]);
    return storage.run({ tenantId, manager }, () => fn(manager));
  });
}

export async function getManager(): Promise<EntityManager> {
  const existing = storage.getStore();
  if (existing) return existing.manager;
  return (await getDatabase()).manager;
}

export async function getRepo<T extends ObjectLiteral>(entity: EntityTarget<T>): Promise<Repository<T>> {
  return (await getManager()).getRepository(entity);
}

export async function runTransaction<T>(fn: (manager: EntityManager) => Promise<T>): Promise<T> {
  return (await getManager()).transaction(fn);
}
