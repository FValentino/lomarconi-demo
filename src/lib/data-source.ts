import "reflect-metadata";
import { DataSource } from "typeorm";
import pg from "pg";
import { Category } from "@/backend/entities/Category";
import { Product } from "@/backend/entities/Product";
import { ProductImage } from "@/backend/entities/ProductImage";
import { User } from "@/backend/entities/User";
import { Promotion } from "@/backend/entities/Promotion";
import { BusinessSettings } from "@/backend/entities/BusinessSettings";

let databasePromise: Promise<DataSource> | null = null;

const MIGRATIONS_GLOB = ["src/backend/migrations/**/*.{ts,js}"];

function createDataSource(overrides: { migrations?: string[] } = {}) {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL no está configurada. Agregala al entorno del servidor para habilitar el backend.");
  }

  const isLocalPostgres = databaseUrl.includes("localhost") || databaseUrl.includes("127.0.0.1");
  return new DataSource({
    type: "postgres",
    url: databaseUrl,
    driver: pg,
    ssl: isLocalPostgres ? false : { rejectUnauthorized: false },
    synchronize: false,
    logging: false,
    entities: [Category, Product, ProductImage, User, Promotion, BusinessSettings],
    subscribers: [],
    ...overrides,
  });
}

/** Migration-aware DataSource for CLI tooling only; never imported by app code. */
export function createMigrationDataSource(): DataSource {
  return createDataSource({ migrations: MIGRATIONS_GLOB });
}

/** Create the TypeORM driver only when a request actually needs the database. */
export async function getDatabase(): Promise<DataSource> {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL no está configurada. Agregala al entorno del servidor para habilitar el backend.");
  }

  if (databasePromise) {
    return databasePromise;
  }

  databasePromise = createDataSource().initialize()
    .then((dataSource) => {
      return dataSource;
    })
    .catch((error) => {
      databasePromise = null;
      throw error;
    });

  return databasePromise;
}
