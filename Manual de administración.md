# Manual del panel de administración

Este manual explica cómo usar el panel de administración de la tienda: cargar productos, organizar categorías, publicar promociones y configurar los datos del negocio. Todo lo que hacés acá se refleja en la tienda pública de inmediato.

---

## Recorrido rápido (primera vez)

1. Entrá a `/admin` e ingresá con tu email y contraseña.
2. Creá una **categoría** (`Categorías → Nueva categoría`).
3. Cargá tu primer **producto** (`Productos → Nuevo producto`) con fotos, precio y stock.
4. Andá a la tienda (`Volver a la tienda`) y verificá que el producto se vea.
5. Cuando quieras ofrecer descuentos, creá una **promoción** y marcá los productos incluidos.

---

## 1. Ingreso al panel

| Paso | Detalle |
|------|---------|
| Dirección | `https://tu-dominio.com/admin` (te lleva al login si no hay sesión) |
| Credenciales | Email y contraseña que te provee el desarrollador |
| Sesión | Dura **8 horas**. Después volvés a estar en la página de inicio de sesión |
| Salir | Botón `Salir`, abajo en el menú lateral |

**Si olvidaste la contraseña:** no hay recuperación automática. Pedile al desarrollador que la restablezca.

> ⚠️ **Guardá seguido.** Si la sesión vence mientras estás editando un formulario, el guardado falla y perdés lo escrito. Si pasó mucho tiempo desde que entraste, volvé a ingresar antes de cargar contenido.

**Por seguridad:** después de 5 intentos fallidos de contraseña, el acceso se bloquea 15 minutos (te muestra el mismo mensaje de "credenciales inválidas").

---

## 2. Resumen (página principal)

Muestra el estado de la tienda:

- **Productos activos** (publicados / totales)
- **Categorías** (visibles / totales)
- **Promociones visibles** (activas / totales)

No hay ventas ni pedidos acá: las ventas se hacen por WhatsApp.

---

## 3. Productos

### Lista de productos (`Productos`)
Cada producto aparece con su nombre, precio, stock, categoría y estado:

| Estado | Qué significa |
|--------|---------------|
| 🟢 `Publicado` | Se muestra en el catálogo público |
| ⚪ `Oculto` | No se muestra en la tienda, pero sigue guardado acá |

Desde cada fila desplegada podés:

- **`Publicar` / `Ocultar`** — mostrar u ocultar en la tienda (se aplica al instante, sin confirmación).
- **`Destacar` / `Quitar destacado`** — mostrar el producto en el bloque de destacados de la portada. Si ningún producto está destacado, ese bloque no aparece.
- **`Eliminar`** — borrado **permanente** (pide confirmación). Se eliminan también sus imágenes y sus descuentos asociados.

### Crear un producto (`Productos → Nuevo producto`)

| Campo | Obligatorio | Notas |
|-------|-------------|-------|
| `Nombre` | ✅ | Define la dirección pública del producto (URL) |
| `Precio base` | ✅ | Mayor a 0. Se muestra en formato argentino (`$12.500,00`) |
| `Stock` | ✅ | Número entero, 0 por defecto |
| `Categoría` | ✅ | Elegí de las categorías existentes |
| `Descripción` | — | Hasta 10.000 caracteres |
| `Imágenes del producto` | — | Ver sección [Fotos](#5-fotos-de-productos) |
| `Visible en el catálogo` | — | Marcado por defecto (equivale a "publicado") |
| `Destacado` | — | Desmarcado por defecto |

**Cómo se comporta la tienda según los datos:**

- **Cupos en 0:** el diseño se muestra como *Agenda completa*. Se puede guardar en la consulta y preguntar por próximas fechas.
- **Renombrar un producto:** cambia su URL pública (`/catalogo/…`). Los links viejos que compartiste van a dar error 404.
- **Descuentos:** no se cargan por producto; salen de las promociones (sección 6).
- Los precios con descuento se marcan solos: precio actual en verde, precio anterior tachado y etiqueta `-X%`.

> ⚠️ **Errores al guardar:** si el guardado falla, el formulario se reinicia y perdés lo tipeado. Copiá el texto largo (descripciones) antes de guardar por si pasa.

---

## 4. Categorías

### Lista (`Categorías`)
Muestra el nombre, la cantidad de productos y si está `Visible` u `Oculta`. Desde cada fila podés mostrar/ocultar, editar o eliminar.

- **No se puede eliminar** una categoría que tiene productos asignados. Primero mové o borrá esos productos.
- Ocultar una categoría **no la quita de la tienda hoy** (los productos siguen mostrando la categoría). Es útil solo como organización interna.

### Crear una categoría (`Categorías → Nueva categoría`)

| Campo | Obligatorio | Notas |
|-------|-------------|-------|
| `Nombre` | ✅ | Se ve como etiqueta en la tienda |
| `Visible en catálogo` | — | Marcado por defecto |

Las categorías se ordenan solas (las nuevas primero), no hay orden manual.

---

## 5. Fotos de productos

### Cómo subir

1. En el formulario de producto, tocá `Elegir imágenes` o arrastrá archivos al recuadro.
2. Formatos aceptados: **JPG, PNG, WEBP, AVIF o GIF**, hasta **8 MB** por archivo.
3. Cada imagen muestra su estado: `Subiendo` → `Lista` (o `Error` si falló).
4. Marcá con el círculo **`Representativa`** la foto principal del producto (la que se ve en las tarjetas). Si no marcás ninguna, se usa la primera.
5. Usá las flechas `↑` `↓` para ordenar las fotos.
6. Esperá a que **todas** terminen de subir antes de guardar.

También existe la opción `Usar una URL externa`: pegás la dirección de una imagen ya publicada (`https://…`).

### Tamaño recomendado

- Las tarjetas de la tienda recortan las fotos en formato **vertical 4:5**.
- Subí fotos **verticales en proporción 4:5**, ideal **1200 × 1500 px** (mínimo 800 × 1000 px). Si subís una foto cuadrada o apaisada, se recorta arriba/abajo en las tarjetas.
- Las esquinas redondeadas (24 px) las aplica la tienda sola, no hace falta prepararlas.

### Cosas a tener en cuenta

- Las fotos se suben a la nube **apenas las elegís**, aunque después cancele el producto (quedan guardadas en el almacenamiento, sin verse).
- Cuando editás un producto, **la lista de fotos que queda en el formulario es la que se guarda**. Si sacaste una foto con `Quitar`, esa foto deja de pertenecer al producto (el archivo sigue en el almacenamiento).
- Renombrar el producto no rompe sus fotos.

---

## 6. Promociones

Las promociones son ofertas que aparecen en la portada y aplican descuento a los productos que elijas.

### Crear una promoción (`Promociones → Nueva promoción`)

| Campo | Obligatorio | Notas |
|-------|-------------|-------|
| `Título` | ✅ | Nombre de la oferta |
| `Texto del botón` | ✅ | Por defecto `Ver productos` |
| `Enlace` | ✅ | Por defecto `/catalogo`. Puede ser una ruta interna o `https://…` |
| `Orden` | ✅ | Define la posición en el carrusel de la portada (menor = primero) |
| `Descuento automático (%)` | ✅ | Entre 0 y 99,99 %. **0 = no aplica descuento** |
| `Texto alternativo de imagen` | — | Alternativo accesible de la imagen |
| `Categoría relacionada` | — | Opcional. Hoy es solo informativo, no filtra productos |
| Imagen | — | Una sola imagen (formato y tamaño igual que en productos) |
| `Productos incluidos en el descuento` | ✅ si hay descuento | Marcá qué productos entran en la oferta |
| `Descripción` | ✅ | Texto principal de la promoción |
| `Detalle adicional` | — | Texto chico, por ejemplo "válido hasta agotar stock" |
| `Activa en la página de inicio` | — | Marcado por defecto |

### Cómo funcionan los descuentos

- **Solo aplican a los productos que marcaste.** Si un producto tiene dos descuentos activos, se aplica el **porcentaje más alto**.
- **No hay fecha de vencimiento.** La promoción queda activa hasta que entres y la pongas en `Pausada`. No olvides pausarla cuando termine la oferta.

---

## 7. Tienda web (contenido de la tienda)

Acá editás los **textos e imágenes de las secciones de la portada** (la página de inicio de la tienda). Los cambios se reflejan al instante.

> ⚠️ **La portada superior (header) no se edita desde acá.** Ese bloque es de diseño (colores, marca) y lo maneja el desarrollador. Lo que edita el dueño es el resto del contenido: historia, pasos, testimonios, galería y cierre.

### Qué podés editar

| Sección | Qué es | Campos |
|---------|--------|--------|
| `Historia` | El bloque "nuestra historia" | Título, Contenido, Imagen (4:3) |
| `Pasos` | Cómo se trabaja (3 pasos) | Lista de tarjetas: Título, Contenido, Imagen (3:2) por paso |
| `Testimonios` | Comentarios de clientes | Lista de tarjetas: Título, Contenido (sin imagen) |
| `Galería` | Fotos de la tienda | Lista de imágenes (4:5 vertical) |
| `Cierre (CTA)` | El bloque final de contacto | Título, Contenido (sin imagen) |

### Cómo editarlo

1. Entrá a `Tienda web` en el menú lateral.
2. Cada sección tiene su propio formulario con `Guardar`.
3. En las secciones lista (`Pasos`, `Testimonios`, `Galería`) podés **agregar, quitar y reordenar** las tarjetas antes de guardar.
4. Para las imágenes usá los mismos formatos que en productos: **JPG, PNG, WEBP, AVIF o GIF**, hasta **8 MB** cada una.
5. Esperá a que las imágenes terminen de subir (`Lista`) antes de guardar.

### Mostrar u ocultar secciones

Cada tarjeta de esta página tiene un interruptor **`Mostrar en la tienda`** arriba a la derecha:

- **Se guarda solo:** al cambiar el interruptor, el cambio se aplica al instante (se ve «Guardando…» un momento). No hace falta tocar ningún botón.
- **Las 8 secciones vienen marcadas por defecto:** mientras no las toques, la portada se muestra completa.
- Desmarcar una sección la **quita de la página de inicio**. El contenido no se borra: solo deja de mostrarse y vuelve a aparecer cuando la marcás de nuevo.
- El encabezado (logo, menú y botón de WhatsApp) **no se puede ocultar**: es parte del diseño fijo de la tienda.

Las cinco secciones con editor tienen su propio interruptor:

| Sección | Qué oculta |
|---------|------------|
| `Historia` | El bloque "nuestra historia" |
| `Pasos` | Cómo se trabaja |
| `Testimonios` | Los comentarios de clientes |
| `Galería` | Las fotos de la tienda |
| `Cierre (CTA)` | El bloque final con el botón de WhatsApp y las redes sociales |

Además hay tres tarjetas **solo de visibilidad** (su contenido se edita en otra pestaña):

| Tarjeta | Qué oculta | Dónde se edita el contenido |
|---------|------------|-----------------------------|
| `Promociones` | El carrusel de ofertas | Pestaña `Promociones` |
| `Productos destacados` | La grilla de productos marcados como destacados | Pestaña `Productos` (marcar `Destacado`) |
| `Datos del negocio` | Los horarios de atención y la dirección | Pestaña `Negocio` |

> 💡 **Si no tocás una sección, se muestra el contenido original.** La tienda usa lo que cargaste acá y, si una sección quedó vacía o nunca se editó, vuelve al diseño actual.

---

## 8. Negocio (configuración)

Acá se cargan los datos públicos que ve el cliente en la tienda. **Los cambios se reflejan al instante, sin avisar.**

| Campo | Obligatorio | Para qué sirve |
|-------|-------------|----------------|
| `Dominio de la tienda` | ✅ | Identifica la tienda en el sistema |
| `Nombre del negocio` | ✅ | Nombre que se muestra en la tienda |
| `WhatsApp (formato internacional)` | — | Número para todos los botones "Consultar" y el pedido del carrito. Formato `54911…` |
| `Dirección o zona` | — | Se muestra en la portada (oculta si está vacío) |
| `Instagram` | — | Link de la portada |
| `Facebook` | — | Link de la portada |
| `Horarios de atención` | — | Se muestra en la portada |
| `Descripción del negocio` | — | Se guarda, pero hoy **no se muestra** en la tienda |

### Redes sociales visibles (mostrar u ocultar)

- Cada red social tiene un checkbox **`Mostrar en la tienda`**: si lo desmarcás, esa red **no aparece** en la tienda, aunque tenga URL cargada.
- Si ocultás una red pero igual cargás su URL, el valor se guarda; vuelve a mostrarse cuando marques de nuevo el checkbox.
- Mientras una red está oculta y tiene URL cargada, el formulario te avisa: *"La red está oculta: no se muestra en la tienda."*
- Dejando el checkbox marcado sin URL: Instagram muestra el link genérico de Instagram y Facebook directamente no aparece (no hay link que mostrar).

Las secciones de la página de inicio (mostrar u ocultar) se manejan desde **Tienda web** — ver [Mostrar u ocultar secciones](#mostrar-u-ocultar-secciones).

> ⚠️ **Dos avisos importantes:**
> 1. **No cambies el `Dominio de la tienda` por tu cuenta.** Si no coincide con la dirección del sitio, la tienda da error 404 y el ingreso al panel falla. Cualquier cambio ahí se hace con el desarrollador.
> 2. **No dejes el WhatsApp vacío.** Si está vacío, se usa un número de ejemplo y los clientes que toquen "Consultar" escriben a un chat que nadie lee. Cargalo siempre, con código de país, sin el `+` (ejemplo: `5491123456789`).

---

## 9. Usuarios y contraseñas (desarrollador)

Los usuarios del panel se manejan por **línea de comandos** desde el repo; no hay pantalla de usuarios en el panel.

### Crear un administrador

```bash
ADMIN_EMAIL=dueno@tienda.com \
ADMIN_PASSWORD=<tu-clave> \
npm run admin:create
```

| Variable | Obligatoria | Default |
|----------|-------------|---------|
| `ADMIN_EMAIL` | ✅ | — |
| `ADMIN_PASSWORD` | ✅ | — |
| `ADMIN_NAME` | — | — |
| `ADMIN_TENANT_DOMAIN` | — | `localhost` |

La contraseña debe tener al menos **12 caracteres**.

### Generar un link para cambiar la contraseña

Cuando el cliente olvidó la contraseña:

```bash
ADMIN_EMAIL=dueno@tienda.com npm run admin:reset-link
```

| Variable | Obligatoria | Default |
|----------|-------------|---------|
| `ADMIN_EMAIL` | ✅ | — |
| `ADMIN_TENANT_DOMAIN` | — | `localhost` |
| `RESET_TTL_HOURS` | — | `48` |

El comando imprime un link `https://<dominio>/admin/cambiar-contrasena?token=…`. Se lo enviamos al cliente por WhatsApp o email; al abrirlo **sin estar logueado**, elige una contraseña nueva (mínimo 12 caracteres) y queda habilitado para ingresar en `/admin/login`.

Puntos a tener en cuenta:

- El link es **de un solo uso**: al usarlo queda invalidado, y generar uno nuevo invalida los anteriores sin usar del mismo usuario.
- Expira por defecto a las **48 horas** (configurable con `RESET_TTL_HOURS`).
- La contraseña anterior **deja de funcionar** en cuanto el cliente guarda la nueva.
- Al guardar la nueva contraseña se **cierran todas las sesiones admin abiertas** (en todos los dispositivos): hay que volver a iniciar sesión con la clave nueva.
- El token viaja solo por el link; el sistema guarda únicamente su hash.

---

## Checklist antes de publicar

- [ ] Fotos: al menos una, en vertical 4:5 (1200 × 1500 px), con la **representativa** marcada y en el orden deseado.
- [ ] Precio de referencia y cupos correctos (0 = "Agenda completa").
- [ ] Categoría asignada y diseño marcado como `Visible en el catálogo` (o `Oculto` si todavía no querés ofrecerlo).
- [ ] En promociones: productos incluidos marcados, orden correcto y `Activa en la página de inicio`.
- [ ] En Tienda web: los textos e imágenes de la portada están actualizados (o dejados por defecto a propósito).
- [ ] En Negocio: WhatsApp cargado.
- [ ] Verificá en la tienda pública que la portada y el catálogo se vean como esperás.

---

## Errores frecuentes y qué hacer

| Situación | Qué hacer |
|-----------|-----------|
| "Credenciales inválidas" | Revisá email y contraseña. Si fallaste 5 veces, esperá 15 minutos |
| El formulario se reinició al guardar | Era un error de validación o sesión vencida. Reingresá y cargá de nuevo (copiá antes los textos largos) |
| "No se puede eliminar una categoría que tiene productos asignados" | Mové o borrá primero los productos de esa categoría |
| Un link compartido de producto da 404 | El producto fue renombrado (su URL cambió) o eliminado. Compartí el link nuevo |
| Un descuento no se ve en la tienda | Verificá que la promoción esté `Activa` y que el producto esté marcado entre los incluidos |

---

## Reglas generales del panel

- **Sin deshacer:** publicar, ocultar, destacar y eliminar se aplican de inmediato. Solo la eliminación pide confirmación.
- **Sin borradores ni historial:** lo último guardado es lo que vale. Si dos personas editan lo mismo, el segundo guardado pisa al primero.
- **Los cambios son inmediatos** en la tienda pública: no hace falta avisar ni esperar una publicación.
- El panel funciona en el celular, pero los formularios largos (productos y promociones) son más cómodos en pantalla grande.