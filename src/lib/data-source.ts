import "reflect-metadata";
import { DataSource } from "typeorm";
import pg from "pg";
import { Category } from "@/backend/entities/Category";
import { Product } from "@/backend/entities/Product";
import { ProductImage } from "@/backend/entities/ProductImage";
import { User } from "@/backend/entities/User";
import { Promotion } from "@/backend/entities/Promotion";
import { BusinessSettings } from "@/backend/entities/BusinessSettings";
import { HomeContent } from "@/backend/entities/HomeContent";
import { PasswordResetToken } from "@/backend/entities/PasswordResetToken";

let databasePromise: Promise<DataSource> | null = null;
let ownerDatabasePromise: Promise<DataSource> | null = null;
let ownerProcess = false;

const MIGRATIONS_GLOB = ["src/backend/migrations/**/*.{ts,js}"];

const MISSING_DATABASE_URL =
  "DATABASE_URL no está configurada. Agregala al entorno del servidor para habilitar el backend.";

function ownerDatabaseUrl(): string {
  const url = process.env.DATABASE_URL_OWNER ?? process.env.DATABASE_URL;
  if (!url) {
    throw new Error(MISSING_DATABASE_URL);
  }
  return url;
}

function createDataSource(url: string, overrides: { migrations?: string[] } = {}) {
  const isLocalPostgres = url.includes("localhost") || url.includes("127.0.0.1");
  return new DataSource({
    type: "postgres",
    url,
    driver: pg,
    ssl: isLocalPostgres ? false : { rejectUnauthorized: false },
    synchronize: false,
    logging: false,
    entities: [Category, Product, ProductImage, User, Promotion, BusinessSettings, HomeContent, PasswordResetToken],
    subscribers: [],
    ...overrides,
  });
}

/** Migration-aware DataSource for CLI tooling only; never imported by app code. */
export function createMigrationDataSource(): DataSource {
  return createDataSource(ownerDatabaseUrl(), { migrations: MIGRATIONS_GLOB });
}

/**
 * Owner-role connection (`DATABASE_URL_OWNER ?? DATABASE_URL`) for tooling that must bypass RLS.
 * Calling it pins the whole process to that DSN: repositories resolve their connection through
 * getDatabase(), so admin:create fixtures and tenant-isolation checks must follow the owner role
 * too, not just the script's own queries.
 */
export async function getOwnerDatabase(): Promise<DataSource> {
  ownerProcess = true;

  if (!ownerDatabasePromise) {
    ownerDatabasePromise = createDataSource(ownerDatabaseUrl()).initialize()
      .catch((error) => {
        ownerDatabasePromise = null;
        throw error;
      });
  }

  return ownerDatabasePromise;
}

/** Create the TypeORM driver only when a request actually needs the database. */
export async function getDatabase(): Promise<DataSource> {
  if (ownerProcess) {
    return getOwnerDatabase();
  }

  if (!process.env.DATABASE_URL) {
    throw new Error(MISSING_DATABASE_URL);
  }

  if (databasePromise) {
    return databasePromise;
  }

  databasePromise = createDataSource(process.env.DATABASE_URL).initialize()
    .then((dataSource) => {
      return dataSource;
    })
    .catch((error) => {
      databasePromise = null;
      throw error;
    });

  return databasePromise;
}
