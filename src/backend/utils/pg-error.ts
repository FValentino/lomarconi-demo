const UNIQUE_VIOLATION = "23505";

interface PgLikeError {
  code?: unknown;
  constraint?: unknown;
  message?: unknown;
  driverError?: unknown;
}

function asPgError(value: unknown): PgLikeError | null {
  return typeof value === "object" && value !== null ? (value as PgLikeError) : null;
}

function matchesConstraint(value: unknown, constraint: string): boolean {
  return typeof value === "string" && value === constraint;
}

/**
 * True when `error` is a Postgres unique violation (23505).
 *
 * When `constraint` is given, only a matching constraint counts: that keeps a
 * slug conflict from being mistaken for an idempotent replay of the same
 * submission. TypeORM wraps driver errors, so both the error and its
 * driverError are inspected.
 */
export function isUniqueViolation(error: unknown, constraint?: string): boolean {
  const pgError = asPgError(error);
  if (!pgError) return false;

  const driverError = asPgError(pgError.driverError);
  const code = pgError.code ?? driverError?.code;
  if (code !== UNIQUE_VIOLATION) return false;

  if (!constraint) return true;

  const reported = pgError.constraint ?? driverError?.constraint;
  if (matchesConstraint(reported, constraint)) return true;

  const messages = [pgError.message, driverError?.message];
  return messages.some((message) => typeof message === "string" && message.includes(constraint));
}
