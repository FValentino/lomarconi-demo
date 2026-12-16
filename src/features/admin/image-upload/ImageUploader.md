# ImageUploader

## Propósito

Sube imágenes directamente del navegador a Cloudflare R2. El servidor Next.js solo firma
la URL; los bytes nunca pasan por la Server Action (eso elimina el límite de 1 MB del
body y descarga el ancho de banda del servidor).

## Por qué existe

El flujo anterior era un textarea donde se pegaban URLs a mano. Eso obligaba al admin a
subir el archivo por otro lado y luego copiar el enlace. Este componente cierra el circuito.

## Flujo

1. El admin elige o arrastra archivos.
2. `useImageUploader` pide una URL prefirmada a `presignImageUploadAction`.
3. El navegador hace `PUT` directo a R2 con esa URL.
4. Cada archivo queda en estado `ready` con su URL pública.
5. Al enviar el formulario, un input oculto `image_urls` lleva las URLs y
   `image_representative_url` marca cuál es la representativa.

## Estado

Cada archivo es un `UploaderItem` con `status` en `uploading` | `ready` | `error`, un
`progress` en porcentaje y una `previewUrl`. La representativa se guarda aparte
(`representativeUrl`) porque es una propiedad del grupo, no de un archivo.

## Efectos secundarios

- Object URLs (`URL.createObjectURL`) para la vista previa: se revocan al quitar el
  archivo o al desmontar el componente, para no filtrar memoria.
- `XMLHttpRequest` en vez de `fetch` porque `fetch` no expone progreso de subida.

## Decisiones

- **Se reemplazó el textarea por una lista con control explícito de representativa.** Era
  barato mantener ambos, pero el textarea obligaba a deducir la representativa de "la
  primera línea". Un input oculto con las URLs hace el mismo trabajo sin ambigüedad.
- **El fallback por URL externa se conserva** como un `<details>` plegable: mantiene la
  capacidad de pegar URLs ya alojadas (migración de productos viejos, imágenes de otros
  proveedores) sin volver a agregar el textarea.
- **El tamaño se valida en el cliente, no en el servidor.** Una URL PUT prefirmada no
  puede condicionar `Content-Length`; el límite real de 8 MB lo aplica Cloudflare.
- **El content-type va firmado.** `presignImageUploadAction` firma `content-type`, así que
  una URL firmada para `image/png` no puede reutilizarse para guardar otro tipo de archivo.

## Claves de objeto

```
productos/{tenant_id}/{slug}/{archivo}                         # producto ya existente
productos/{tenant_id}/pendiente/{id}/{archivo}                 # producto en alta
promociones/{tenant_id}/{promotion_id}/{archivo}               # promoción ya existente
promociones/{tenant_id}/pendiente/{id}/{archivo}               # promoción en alta
inicio/{tenant_id}/home/{section}/{archivo}                    # contenido de inicio
inicio/{tenant_id}/home/{section}/pendiente/{id}/{archivo}     # contenido de inicio sin owner
marca/{tenant_id}/{archivo}                                    # logo, favicon u OG de la tienda
```

`{section}` usa el valor existente de `HomeContentSection`: `brandStory`, `process`,
`testimonials`, `gallery` o `finalCta`. El admin envía esa sección al pedir la URL prefirmada y el
backend la valida; las subidas de inicio sin sección se rechazan. `finalCta` está en el tipo, pero
hoy no tiene uploader: la vista pública no muestra imagen para esa sección.

El target `brand` lo usa `/admin/diseno` para logo, favicon e imagen de compartir. Es singleton
por tienda: el `ownerId` solo puede ser el tenant actual y cada archivo lleva un sufijo único para
no pisar el anterior.

`tenant_id` va primero a propósito: sin él dos tiendas con un producto llamado igual se
pisarían en silencio. En alta no existe todavía ni el slug ni el id de promoción (la
fila se crea después de subir), por eso se usa `pendiente/{id}` con un segmento aleatorio.

Renombrar un producto **no** mueve sus objetos: la URL guardada en la base sigue siendo la
que hay que respetar, y mover objetos rompe enlaces ya compartidos y puede fallar a medio
camino.