export type ErrorCode =
  | "AUTH_INVALID_CREDENTIALS"
  | "AUTH_USER_DISABLED"
  | "AUTH_CONFIG_MISSING"
  | "AUTH_FORBIDDEN"
  | "RESET_LINK_INVALID"
  // Input-schema failures are safe to show after being reduced to the first issue.
  | "VALIDATION_FAILED"
  | "NOT_FOUND"
  | "CONFLICT"
  | "INTERNAL";

const APP_ERROR_KIND = "AppError" as const;

export interface AppErrorOptions {
  expose: boolean;
  cause?: unknown;
}

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly expose: boolean;
  readonly kind = APP_ERROR_KIND;

  constructor(code: ErrorCode, message: string, options: AppErrorOptions) {
    super(message, { cause: options.cause });
    this.name = "AppError";
    this.code = code;
    this.expose = options.expose;
  }
}

// `instanceof` on an Error subclass fails silently if the build ever downlevels to ES5, which makes
// every catch block stop recognizing app errors; the literal brand survives downleveling. The code
// check keeps the guard sound: a bare object carrying the brand would otherwise pass as an AppError.
export function isAppError(error: unknown): error is AppError {
  if (typeof error !== "object" || error === null) return false;
  const candidate = error as { kind?: unknown; code?: unknown };
  return candidate.kind === APP_ERROR_KIND && typeof candidate.code === "string";
}

export function toUserMessage(error: unknown, fallback: string): string {
  return isAppError(error) && error.expose ? error.message : fallback;
}