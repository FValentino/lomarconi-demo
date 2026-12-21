# Brief de diseño web — Lomarconi Alta Costura

> Documento para guiar a una IA (o a cualquier diseñador/a) en el diseño del sitio público de Lomarconi Alta Costura.
> Todo lo marcado con **[A CONFIRMAR]** es una propuesta o supuesto que todavía no validó la clienta. Todo lo marcado con **[PLACEHOLDER]** es contenido que la clienta aún no entregó: diseñá con contenido de ejemplo creíble, nunca con "Lorem ipsum".

---

## 0. Instrucciones para la IA

**Rol:** actuá como diseñador/a web senior especializado en moda y e‑commerce editorial.

**Objetivo:** diseñar el sitio público (y la lógica visual de sus componentes) de un emprendimiento de **vestidos a medida de alta costura**. Es un catálogo con carrito de consulta que termina en WhatsApp. **No es una tienda con pagos.**

**Cómo trabajar:**
1. Leé todo el documento antes de proponer nada.
2. Respetá el alcance (sección 3) y la lista de exclusiones (sección 12). No agregues funcionalidades que no estén.
3. Diseñá **mobile first**: la mayoría del tráfico viene de Instagram y WhatsApp, o sea, desde celular.
4. Cuando falte contenido real, usá placeholders verosímiles y marcalos para reemplazarlos fácil.
5. Si una decisión depende de algo en **[A CONFIRMAR]**, elegí la opción recomendada y dejala documentada.
6. Entregá: sistema de diseño (colores, tipografía, espaciados, componentes) + diseño de cada página + estados (hover, foco, vacío, error, carga).

---

## 1. El negocio

**Nombre:** Lomarconi Alta Costura
**Responsable / diseñadora:** Lorena Marconi
**Instagram:** [@lomarconi.altacostura](https://instagram.com/lomarconi.altacostura)
**Qué hace:** vestidos a medida, confeccionados de forma artesanal y personalizada.
**Para quién:** egresadas, novias y quinceañeras. No hace otro tipo de vestidos por una cuestión de tiempo (esto es una decisión de marca, no una limitación a esconder: comunicarlo con orgullo).
**Modelo de trabajo:** **cupos limitados**. Trabaja un número acotado de clientas por vez para dedicarle tiempo real a cada una.
**Trayectoria:** desde 2013, casi 14 años.

### Historia (para la sección "Quiénes somos")

Lorena estudió diseño de indumentaria. Su primera clienta fue una amiga que se casaba: el marido le dio la idea de regalarle el vestido. Hacerlo de forma manual (sin Pinterest ni referencias a un clic) le encantó, y de ese primer vestido salieron las siguientes clientas.

En esa época también hacía calzas en cantidad, pero decidió cambiar de rumbo: lo que más la llenaba era que la clienta quedara contenta, el vínculo, el feedback y la confianza que depositan en ella. Su segunda experiencia fue **restaurar el vestido de novia de la mamá de una clienta**, y ahí se animó a una nueva forma de trabajo.

**Lo que la mueve:** vio muchas veces a mujeres usar vestidos y sentirse feas. Quiere evitar eso: que **cada momento de uso del vestido sea especial**.

> Nota para redacción: usar estos hechos, pero reescribirlos en un texto cálido y en primera persona (voz de Lorena), corto. No inventar datos (premios, cantidades de vestidos, ubicación, etc.).

---

## 2. Marca, tono y dirección visual

### Esencia de marca
Artesanal · cercana · de confianza · hecha a medida · emotiva sin ser cursi.

**Promesa:** "Un vestido pensado para vos, para que cada momento con él sea especial."

### Público objetivo
| Perfil | Qué busca | Quién decide / entra al sitio |
|---|---|---|
| **Novias** | Sentirse ellas mismas el día más importante; confianza en la diseñadora | Ellas, a veces con mamá/pareja |
| **Quinceañeras** | Un vestido soñado, único | Frecuentemente la **mamá** (ojo: el sitio también le habla a ella) |
| **Egresadas** | Un vestido distinto al de las demás | Ellas, desde el celular |

### Tono de voz
- Cálido, cercano, en **español rioplatense con voseo** ("contanos", "reservá tu entrevista").
- Elegante pero **no distante**. Evitar el lenguaje de lujo inaccesible o de catálogo corporativo.
- Frases cortas. Emoción sí, cursilería no.
- Ejemplos de CTA: *"Quiero mi entrevista"*, *"Consultar por este diseño"*, *"Agregar a mi consulta"*.

### Dirección visual
La paleta definida para la demo se implementa como **variables/tokens** para poder ajustarla desde el panel de diseño.

- **Estilo:** editorial, luminoso, mucho aire. La fotografía del vestido es la protagonista.
- **Paleta actual:**
  - Color de marca — Cacao rosado: `#785F5A`
  - Color de marca claro — Nude rosado: `#E1C1B4`
  - Superficie — Rosa pared: `#DBC7C6`
  - Fondo de página — Marfil rosado: `#F7F0EC`
  - Texto — Cacao oscuro: `#3B2C29`
  - Acento opcional — Palo de rosa: `#8F4A58`
  - WhatsApp (solo en el botón de envío): verde de marca WhatsApp `#25D366` o una versión más sobria si desentona
- **Tipografías sugeridas:** titulares en serif elegante (ej. *Cormorant Garamond* o *Playfair Display*); texto en sans‑serif legible (ej. *Jost* o *Inter*).
- **Fotografía:** vestidos sobre fondos limpios o en contexto real; detalles de confección (puntadas, encaje, bordado); **proceso de trabajo** (telas, moldería, pruebas) para transmitir lo artesanal. Mostrar a la clienta en uso si hay autorización.
- **Evitar:** dorados brillantes, glitter, tipografías cursivas recargadas, estética "tienda de fiestas" o "fast fashion", sliders con muchas animaciones.
- **Movimiento:** sutil. Fundidos suaves, zoom leve en imágenes. Respetar `prefers-reduced-motion`.

---

## 3. Alcance contratado (resumen)

Catálogo de productos en línea con **carrito de consulta**. El cliente arma su consulta y la envía por **WhatsApp**. **No hay pagos online.** La clienta administra todo desde un panel propio (el panel no se diseña en este brief, pero el diseño del sitio debe poder alimentarse de él).

### Las 9 secciones del sitio público
1. Página principal
2. Presentación del negocio
3. Preguntas frecuentes
4. Categorías y productos destacados
5. Carrusel de ofertas y promociones
6. Catálogo de productos
7. Buscador y filtros
8. Páginas individuales de producto
9. Carrito de consulta + envío por WhatsApp

---

## 4. Adaptación crítica: catálogo ↔ vestidos a medida [A CONFIRMAR]

El alcance habla de "productos, precios, stock y variantes", pero **un vestido a medida no se vende como una remera**. Esto condiciona el diseño y hay que resolverlo con criterio:

| Concepto del sistema | Cómo se interpreta en Lomarconi |
|---|---|
| **Producto** | Un **diseño / modelo / trabajo realizado** (ej. "Vestido de novia corte sirena con encaje"). Sirve de **inspiración y punto de partida** para la entrevista, no es un ítem que se compra tal cual. |
| **Categoría** | Tipo de evento: **Novias**, **Quinceañeras**, **Egresadas**. (Opcional: "Restauraciones" si Lorena lo quiere mostrar.) |
| **Precio** | Probablemente **"Desde $X"** o **"A cotizar"** (se cotiza después de definir el diseño). El diseño debe soportar los 3 estados: precio fijo, "desde", y "a cotizar". |
| **Variantes** | Opcionales: color, largo, tipo de escote/espalda, etc. Si no aplican, ocultar el selector sin dejar huecos. |
| **Stock** | Se reinterpreta como **cupos**. Idea: un aviso visible tipo *"Cupos disponibles para [temporada/mes]: X"* o *"Cupos completos — anotate en lista de espera"*. |
| **Carrito de consulta** | "Mi consulta": lista de diseños que le gustaron y que la clienta quiere conversar en la entrevista. |
| **Botón de envío** | "Pedir mi entrevista por WhatsApp". |

**Pendiente para el desarrollador:** definir si los "cupos" salen de un campo de "Información comercial" / banner de promociones (dentro del alcance) o si requiere algo extra (fuera del alcance → se presupuesta aparte).

---

## 5. El proceso con la clienta (contenido central del sitio)

Este proceso **es el diferencial** y es lo que más tranquiliza a quien está por confiar un vestido tan importante. Tiene que verse en la home (versión corta) y en las preguntas frecuentes (versión completa). Diseñarlo como una **línea de tiempo / pasos visuales**.

1. **Entrevista presencial.** Es obligatoria y es lo más importante: Lorena quiere conocer a la clienta, qué imagen quiere transmitir con el vestido y, además, ver su **morfología corporal**. Por eso es presencial. Se hacen preguntas y se define el rumbo del diseño.
2. **Diseño y ajustes.** Se revisan los estándares y referencias de diseño de la clienta, se hacen las modificaciones pertinentes y se define el diseño final.
3. **Cotización.** Una vez definido el diseño, se cotiza. La forma de pago se pacta con cada clienta y se adapta a cada caso.
4. **Toma de medidas y confección.** Lorena compra los materiales y se confecciona el vestido, con **comunicación constante** y avances compartidos con la clienta.
5. **Pruebas.** Son **5 pruebas** (calce, ajustes, etc.), con unos **10 días entre una y otra** (puede demorar más si hay cambios de diseño). Los cambios de diseño se plantean **entre la primera y la segunda prueba** para no entorpecer el proceso.
6. **Entrega.** El vestido se entrega **entre la 4ª y la 5ª prueba**. El objetivo es entregarlo **15 días antes del evento**.

> Mensaje implícito que el diseño debe transmitir: *planificación + acompañamiento + calma*. Sugerencia de aviso destacado: **"Reservá con tiempo: trabajamos con cupos limitados."**

---

## 6. Arquitectura del sitio

```
/                       Inicio
/nosotras (o /lorena)   Presentación del negocio
/catalogo               Catálogo (con buscador y filtros)
/catalogo/[categoria]   Categoría (novias / quinceañeras / egresadas)
/producto/[slug]        Ficha de producto
/preguntas-frecuentes   FAQ + proceso
/mi-consulta            Carrito de consulta
```

**Navegación principal:** Inicio · Novias · Quinceañeras · Egresadas · Nosotras · Preguntas frecuentes · **Mi consulta (ícono con contador)**
**CTA fijo:** botón de WhatsApp / "Reservar entrevista" siempre accesible (en mobile, barra inferior o botón flotante discreto).
**Footer:** logo, contacto, horarios, redes (Instagram destacado), WhatsApp, enlaces a secciones, aviso de cupos.

---

## 7. Especificación por sección

### 7.1 Página principal
Objetivo: en 5 segundos, entender **qué hace, para quién y cómo avanzar**.
- **Hero:** foto de gran formato + titular emocional + dos CTA: *"Ver diseños"* y *"Quiero mi entrevista"*. Indicador de cupos si existe.
- **Acceso a categorías:** 3 tarjetas grandes (Novias / Quinceañeras / Egresadas) con foto.
- **Carrusel de ofertas/promociones** (ver 7.5), solo si hay promos activas.
- **Productos destacados:** grilla de 4–8 diseños.
- **Proceso en 4–6 pasos** (versión resumida de la sección 5).
- **Mini‑historia de Lorena** con foto y enlace a "Nosotras".
- **Prueba social** **[PLACEHOLDER]**: testimonios de clientas (solo reales, con autorización).
- **Instagram:** enlace o grilla visual a @lomarconi.altacostura (sin integraciones externas no especificadas: usar enlace/imágenes estáticas).
- **CTA final:** "Reservá tu entrevista" + aviso de cupos limitados.

### 7.2 Presentación del negocio ("Nosotras")
- Historia de Lorena (sección 1), con foto suya y del taller.
- Valores / forma de trabajar: lo manual, el vínculo, el acompañamiento.
- Aclaración honesta: *"Trabajamos solo vestidos de novia, quinceañera y egresada, para poder dedicarles el tiempo que merecen."*
- Datos de contacto, horarios, redes sociales, WhatsApp.
- CTA a entrevista.

#### Datos de la clienta por confirmar antes de publicar

1. Horarios reales de atención.
2. Dirección y barrio, referencias para llegar y disponibilidad de estacionamiento. Confirmar si es un domicilio privado; en ese caso, mostrar solo el barrio o indicar que la dirección exacta se comparte al confirmar el turno. No publicar un pin preciso.
3. Tiempo habitual de respuesta. No prometer un plazo hasta que Lorena lo confirme.
4. Número de WhatsApp y usuario/URL de Instagram.
5. Foto vertical 4:5 de Lorena trabajando o de un detalle de encaje/tela para la tarjeta de cierre.

No mostrar textos como “a confirmar” en la tienda. Si faltan horarios o ubicación pública, omitir ese dato o usar “Te paso la dirección exacta al confirmar tu turno”; no incluir un mapa hasta confirmar que la ubicación puede publicarse.

### 7.3 Preguntas frecuentes
Acordeón accesible. Agrupar por tema. Debe **resolver dudas antes de la reunión**. Preguntas sugeridas **[A CONFIRMAR con Lorena]**:
- ¿Cómo es el proceso de principio a fin? (línea de tiempo)
- ¿Por qué la entrevista es presencial?
- ¿Cuánto tiempo antes tengo que empezar? (recomendación de anticipación; objetivo de entrega: 15 días antes del evento)
- ¿Cuántas pruebas hay y cada cuánto?
- ¿Puedo cambiar el diseño una vez empezado? (sí, entre 1ª y 2ª prueba)
- ¿Cómo se paga? (se pacta y se adapta a cada clienta)
- ¿Qué pasa si no hay cupos?
- ¿Hacen otros tipos de vestidos? (no: solo novias, quinceañeras y egresadas)
- ¿Restauran vestidos? **[A CONFIRMAR]**
- ¿Puedo traer referencias o imágenes? (sí, y es recomendable)

### 7.4 Categorías y productos destacados
- Accesos rápidos a las 3 categorías (tarjetas con imagen).
- Bloque de destacados (los elige la clienta desde el panel).

### 7.5 Carrusel de ofertas y promociones
- Banners rotativos administrados desde el panel.
- Reglas: **autoplay lento y pausable**, controles visibles (flechas + puntos), navegable con teclado, texto legible sobre la imagen (overlay con contraste), 1 mensaje + 1 CTA por banner.
- **Estado vacío:** si no hay promos activas, **no se muestra** la sección (sin huecos).
- Posible uso adicional: comunicar **disponibilidad de cupos** o fechas límite.

### 7.6 Catálogo de productos
- Grilla de tarjetas: **foto, nombre, precio** (o "Desde $X" / "A cotizar").
- Foto con proporción vertical (3:4 o 4:5), consistente en toda la grilla.
- Hover (desktop): segunda foto o detalle. Mobile: 2 columnas; tablet: 3; desktop: 3–4.
- Acción rápida: **"+ Agregar a mi consulta"** en la tarjeta.
- Paginación o "Ver más" (evitar scroll infinito sin control).
- **Estados:** carga (skeletons), sin resultados, sin productos.

### 7.7 Buscador y filtros
- Búsqueda por nombre.
- Filtros (definir los que apliquen al contenido real) **[A CONFIRMAR]**: categoría (obligatorio), y opcionales como tipo de escote, largo, estilo, color.
- Mobile: filtros en panel desplegable (drawer/bottom sheet) con botón "Aplicar" y contador de filtros activos.
- Mostrar chips de filtros activos con opción de quitarlos.
- Estado "sin resultados" con mensaje amable + sugerencia de **consultar por un diseño a medida** (CTA a WhatsApp).

### 7.8 Página individual de producto
- **Galería** de fotos (miniaturas + zoom; deslizable en mobile).
- Nombre, categoría, **precio** (o "A cotizar"), descripción.
- **Variantes** (si existen): selector claro con estado agotado/no disponible.
- **Cupos / disponibilidad:** mostrar si corresponde.
- Cantidad (en este rubro normalmente es 1; **ocultar el selector de cantidad cuando no tenga sentido** **[A CONFIRMAR]**).
- CTA principal: **"Agregar a mi consulta"**. CTA secundario: **"Consultar por WhatsApp"** directo.
- Bloque "Cómo trabajamos" (mini‑proceso) debajo, para reducir fricción.
- "También te puede gustar": 3–4 diseños de la misma categoría.
- Breadcrumb y botón volver al catálogo.

### 7.9 Carrito de consulta y envío por WhatsApp
- **Nombre en la interfaz:** "Mi consulta" (no "carrito de compras").
- Listado de diseños elegidos con foto, nombre, variante, cantidad y opción de quitar.
- Campos opcionales antes de enviar **[A CONFIRMAR]**: nombre, tipo de evento, **fecha del evento** (dato clave para los cupos), comentario libre.
- Botón principal: **"Enviar consulta por WhatsApp"** (abre `wa.me` con el mensaje armado).
- Texto aclaratorio visible: *"Esto no es una compra. Lorena te va a responder por WhatsApp para coordinar tu entrevista."*
- Estado vacío con CTA al catálogo.
- Confirmación posterior al envío: mensaje cálido + qué pasa ahora.

**Plantilla del mensaje de WhatsApp (sugerida):**
```
¡Hola Lorena! 👋 Soy [Nombre].
Me interesa que me hagas un vestido para [tipo de evento]
Fecha del evento: [fecha]

Estos son los diseños que me gustaron:
• [Nombre del producto] — [variante] (x[cantidad])
• [Nombre del producto] — [variante] (x[cantidad])

Comentarios: [texto libre]

Me gustaría coordinar una entrevista. ¡Gracias!
```

---

## 8. Sistema de componentes (mínimo a diseñar)

- Header (desktop y mobile con menú) + contador de "Mi consulta"
- Footer
- Botones: primario, secundario, terciario/enlace, WhatsApp, deshabilitado
- Tarjeta de producto / tarjeta de categoría
- Banner del carrusel
- Línea de tiempo del proceso
- Acordeón de FAQ
- Selector de variantes, chips de filtros, drawer de filtros
- Galería de producto con zoom
- Fila de ítem del carrito + resumen
- Aviso de cupos (3 estados: disponibles / pocos / completos)
- Campos de formulario (con estados de error)
- Estados vacíos y de carga
- Toast / confirmación ("Agregado a tu consulta")

---

## 9. Responsive

| Breakpoint | Referencia |
|---|---|
| Mobile | 360–767 px (**diseñar primero**) |
| Tablet | 768–1023 px |
| Desktop | 1024 px en adelante (contenedor máx. ~1200–1280 px) |

- Zonas táctiles mínimas de 44×44 px.
- Imágenes con proporciones fijas para evitar saltos de layout.
- Botón de WhatsApp / "Mi consulta" siempre alcanzable con el pulgar en mobile.

---

## 10. Accesibilidad (base requerida)

- Contraste de texto/fondo suficiente (**WCAG AA**: 4.5:1 texto normal, 3:1 texto grande). Ojo con el rosa/dorado sobre marfil: verificar.
- **Texto alternativo** en todas las imágenes (descriptivo en productos, vacío en decorativas).
- **Navegación completa con teclado**, foco visible y orden lógico (incluye carrusel, acordeón, filtros y galería).
- No transmitir información solo con color.
- Respetar `prefers-reduced-motion`.
- Jerarquía de encabezados correcta (un solo H1 por página).

> Aclaración de alcance: esto es una **base de buenas prácticas, no una certificación**.

---

## 11. SEO básico (impacta el diseño de contenido)

- Un **título y meta descripción por página**.
- URLs limpias y legibles (ver sección 6).
- Mapa del sitio y metadatos **Open Graph** para que los enlaces se vean bien al compartirlos (especialmente por WhatsApp e Instagram): diseñar una **imagen de vista previa** por defecto y una por producto.
- Un H1 claro por página; textos con palabras clave naturales (ej. "vestidos de novia a medida", "vestidos de quinceañera", "vestidos de egresada") **[A CONFIRMAR zona geográfica]**.

> No garantiza posicionamiento en buscadores.

---

## 12. Fuera de alcance (NO diseñar)

- Checkout y pagos online (Mercado Pago, Ualá u otras)
- Gestión avanzada de pedidos, clientes o stock
- Reportes avanzados
- Cupones y reglas promocionales avanzadas
- Apps móviles
- Integraciones externas no especificadas (ej. feeds de Instagram en vivo, chat, reservas con calendario)
- Carga masiva o automatizada de productos
- Cuentas de usuario / login para clientas
- Turnero online (la entrevista se coordina por WhatsApp)

Cualquier cosa fuera de este listado se presupuesta por separado.

---

## 13. Contenido que depende de la clienta [PLACEHOLDER]

Pendiente de entrega: logo, fotografías, productos/precios/descripciones, categorías, promociones, datos de contacto y horarios, redes sociales, información del negocio.

**Contexto sobre la clienta (importante para el diseño y el proceso):** Lorena es muy apasionada y está comprometida con su trabajo, pero está constantemente ocupada y tiende a la desorganización. Es probable que **el contenido llegue tarde, incompleto o desordenado**. Por eso el diseño debe:

- **Funcionar bien con pocos productos** (ej. 6–12) sin verse vacío.
- **Tolerar fotos de calidad dispar**: usar marcos, proporciones fijas y recortes consistentes; no depender de que todas las fotos sean perfectas.
- **Degradar con elegancia**: si falta un precio, una descripción o una variante, el componente se acomoda sin dejar huecos.
- **Mantener la carga simple en el panel**: pocos campos obligatorios (nombre, categoría, al menos 1 foto); el resto, opcional.
- Mostrar solo las secciones que tengan contenido (promos, testimonios, destacados).
- Usar contenido de demostración creíble para que ella pueda **ver el resultado y reaccionar**, en lugar de pedirle que imagine.

---

## 14. Preguntas abiertas para la clienta

1. ¿Tiene **logo y colores** definidos, o hay que crearlos/proponerlos?
2. ¿Los productos van con **precio visible**, "desde" o "a cotizar"?
3. ¿Cómo comunicar los **cupos**? ¿Por mes, por temporada, por categoría? ¿Quién los actualiza y con qué frecuencia?
4. ¿Hay **dirección/taller** donde se hacen las entrevistas? ¿Ciudad o zona?
5. ¿Tiene **fotos de buena calidad** de los vestidos y del proceso? ¿Hay autorización de las clientas para mostrarlas?
6. ¿Tiene **testimonios** reales de clientas?
7. ¿Ofrece **restauración** de vestidos? ¿Quiere mostrarla como categoría?
8. ¿Cuáles son los **filtros** útiles para su catálogo (escote, largo, estilo...)?
9. ¿Qué **referentes visuales** le gustan (marcas, cuentas de Instagram, sitios)?
10. ¿Cuál es el **número de WhatsApp** y los horarios de atención?

---

## 15. Entregables esperados de la IA

1. **Moodboard / dirección visual** con 2 alternativas cortas (si no hay logo).
2. **Sistema de diseño:** tokens de color, tipografías, escala tipográfica, espaciados, radios, sombras.
3. **Diseños de las páginas** (mobile y desktop): Inicio, Nosotras, FAQ, Catálogo, Producto, Mi consulta.
4. **Biblioteca de componentes** con todos sus estados.
5. **Flujo de "Mi consulta"** de punta a punta, hasta la apertura de WhatsApp.
6. **Notas de implementación** (comportamientos, breakpoints, accesibilidad).
7. Lista de **supuestos** tomados donde había **[A CONFIRMAR]**.

---

*Documento preparado a partir del alcance del proyecto (Valentino Farías) y la reunión con la clienta, Lorena Marconi. Diciembre 2026.*
