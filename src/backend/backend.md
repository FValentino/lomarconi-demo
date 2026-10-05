# Backend Architecture

## Visión General

El backend sigue una arquitectura modular por capas: `entities` → `repositories` → `services`, con mappers puros para transformar entidades a DTOs. Los DTOs constituyen el contrato público de la capa de datos y los servicios nunca exponen entidades directamente al exterior.

## Capas

- **entities/**: Entidades de TypeORM que representan las tablas de base de datos. Mantener la definición de esquema aquí.
- **repositories/**: Capa de acceso a datos. Cada repositorio encapsula queries a través de TypeORM y delega el mapeo a `mappers/`. Devuelven entidades o DTOs según la convención establecida.
- **services/**: Lógica de negocio. Los servicios orquestan repositorios, aplican validaciones, gestionan transacciones cuando corresponde y siempre devuelven DTOs.
- **mappers/**: Funciones puras que transforman entidades a DTOs. No contienen lógica de negocio.
- **types/**: DTOs públicos (`*.type.ts`) que definen los contratos entre capas. Estos viven en `src/backend/types/` para mantener el backend autocontenido.
- **errors/**: Taxonomía de errores tipados (`AppError` + `ErrorCode`). Ver abajo.
- **utils/**: Utilidades compartidas del backend.

## Propiedad del mapeo

Los repositorios devuelven entidades cuando la lógica de negocio necesita operar sobre el objeto antes de persistirlo (create/update/toggle). Los servicios son responsables de mapear a DTOs antes de devolverlos al consumidor. Para operaciones puramente de lectura, el repositorio puede devolver DTOs mapeados. En este códigobase, se mantiene una convención consistente: servicios devuelven DTOs, nunca entidades.

## DataSource y conexión a BD

`src/lib/data-source.ts` exporta `AppDataSource` y `getDatabase()`:

- `type: "postgres"` con `DATABASE_URL` obligatoria. Si no está definida, lanza un error claro indicando la variable faltante.
- `synchronize: false`. Nunca usar `synchronize: true` (migraciones via TypeORM CLI).
- `ssl` condicional: deshabilitado para `localhost`/`127.0.0.1`, habilitado con `{ rejectUnauthorized: false }` para conexión pooler (ej. Supabase).
- Entidades cargadas explícitamente (no glob) para evitar problemas con bundlers/Next.
- `migrations` apunta a `src/backend/migrations/`.
- `getDatabase()` inicializa `AppDataSource.initialize()` de forma lazy, memoiza la promesa para evitar carreras en llamadas concurrentes y nunca inicializa en import time.

## Almacenamiento de imágenes (seam)

`src/lib/images/` define el puerto `ImageStorage` con operaciones `upload`, `delete`, `getPublicUrl`. `PlaceholderImageStorage` es un adaptador placeholder que lanza errores explícitos "not configured" para evitar silencios que oculten pérdida de datos.

Para integrar Supabase Storage: crear un adaptador que implemente `ImageStorage`, reemplazar `imageStorage` por esa instancia y configurar variables necesarias. `ProductService` depende únicamente de este puerto.

## Taxonomía de errores

`src/backend/errors/app-error.ts` define `ErrorCode` como unión de strings (no `enum`, para que sea tree-shakeable y exhaustivo), la clase `AppError` con `code`, `expose` y `cause`, el type guard `isAppError()` y el helper `toUserMessage(error, fallback)`.

Reglas:

- Lanzar `AppError` con `expose: true` solo cuando el mensaje es seguro para el usuario final. `expose: false` significa que el mensaje es interno: la capa de UI debe mostrar su propio mensaje de fallback.
- `toUserMessage()` devuelve el mensaje solo para errores expuestos; ante cualquier otro valor (incluidos `throw` primitivos y los `throw new Error(...)` todavía no migrados) devuelve el fallback. Por eso un sitio sin migrar degrada a un mensaje honesto en vez de filtrar un texto interno al usuario.
- No usar `instanceof AppError` para estrechar tipos: si el build llegara a downlevelear a ES5, `instanceof` sobre una subclase de `Error` falla en silencio y todos los `catch` dejarían de reconocer el error. Usar siempre `isAppError()` (comprueba la marca literal `kind`).
- Estado de migración: solo el camino de autenticación (`UserService.login`, `getSecret()`, `requireAdmin()`) usa `AppError`. El resto de los `throw new Error(...)` del backend se migran por lotes.

Comprobaciones de la taxonomía: `npm run test:errors` (no requiere base de datos).

## Migraciones

Scripts disponibles en `package.json`:
- `db:generate` - genera migración a partir de cambios en entidades
- `db:migrate` - aplica migraciones
- `db:revert` - revierte última migración

Las migraciones se almacenan en `src/backend/migrations/`. `synchronize: false` garantiza que los cambios pasen por migraciones controladas.
