# Image Storage

## Propósito

Este módulo define un puerto estrecho (`ImageStorage`) para la gestión de imágenes de productos. Actúa como un "seam" (punto de inyección) para desacoplar la lógica de negocio del proveedor de almacenamiento concreto.

## Por qué existe

- **Desacoplamiento**: `ProductService` depende de una interfaz, no de una implementación concreta de Supabase Storage.
- **Seguridad ante datos perdidos**: El adaptador placeholder (`PlaceholderImageStorage`) lanza errores explícitos "not configured" en lugar de simular éxito silenciosamente.
- **Preparado para producción**: Cuando se integre Supabase Storage, bastará con crear un adaptador que implemente `ImageStorage` y reemplazar `imageStorage` por esa instancia. No será necesario modificar `ProductService`.

## Donde conectar Supabase Storage

Para integrar Supabase Storage:

1. Crear un adaptador `SupabaseImageStorage` que implemente `ImageStorage` en este directorio
2. Reemplazar la exportación `imageStorage` por la nueva implementación
3. Configurar las variables de entorno necesarias para Supabase

`ProductService` usa este puerto para eliminar imágenes (`delete`) cuando se borran productos o imágenes individuales.
