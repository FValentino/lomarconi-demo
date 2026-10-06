import "server-only";

import { S3Client } from "@aws-sdk/client-s3";

let cachedClient: S3Client | null = null;

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Falta ${name} en el entorno del servidor para usar el almacenamiento de imágenes.`);
  }
  return value;
}

export function getR2Bucket(): string {
  return requiredEnv("R2_BUCKET_NAME");
}

export function getR2PublicBaseUrl(): string {
  return requiredEnv("R2_PUBLIC_URL").replace(/\/+$/, "");
}

/**
 * R2 rejects the flexible-checksum headers that newer SDK versions attach to
 * PutObject by default, so the default calculation is turned off.
 */
export function getR2Client(): S3Client {
  if (cachedClient) return cachedClient;

  cachedClient = new S3Client({
    region: "auto",
    endpoint: `https://${requiredEnv("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: requiredEnv("R2_ACCESS_KEY_ID"),
      secretAccessKey: requiredEnv("R2_SECRET_ACCESS_KEY"),
    },
    requestChecksumCalculation: "WHEN_REQUIRED",
  });

  return cachedClient;
}

export function publicUrlForKey(key: string): string {
  const encodedKey = key.split("/").map(encodeURIComponent).join("/");
  return `${getR2PublicBaseUrl()}/${encodedKey}`;
}