# Brief de diseño web: Lomarconi Alta Costura (versión vidriera)

> Documento para guiar a una IA (o a cualquier diseñador/a) en el diseño del sitio público de Lomarconi Alta Costura.
> **[A CONFIRMAR]** marca una propuesta que todavía no validó la clienta. **[PLACEHOLDER]** marca contenido que la clienta aún no entregó: diseñá con contenido de ejemplo creíble, nunca con "Lorem ipsum".

---

## 0. Instrucciones para la IA

**Rol:** actuá como diseñador/a web senior especializado en moda y sitios editoriales de diseñadoras.

**Objetivo:** diseñar el sitio público de una **diseñadora de vestidos a medida**. Es una **vidriera de marca**: una web de autor donde se conoce a Lorena, su forma de trabajar y sus vestidos. **No es una tienda.** No hay precios, no hay compra, no hay pagos.

**Idea central:** *"Tu mejor versión no se compra. Se crea puntada a puntada."* (frase de la propia marca en su Instagram). Todo el sitio tiene que sentirse como un taller de costura abierto al público, no como un catálogo comercial.

**Cómo trabajar:**
1. Leé todo el documento antes de proponer nada.
2. Respetá el alcance (sección 3) y las exclusiones (sección 12). No agregues funcionalidades que no estén.
3. Diseñá **mobile first**: la mayoría del tráfico llega desde Instagram y WhatsApp, o sea desde el celular.
4. Cuando falte contenido real, usá placeholders verosímiles y marcalos para reemplazarlos fácil.
5. Donde haya **[A CONFIRMAR]**, elegí la opción recomendada y dejá el supuesto documentado.
6. Entregá: sistema de diseño (colores, tipografía, espaciados, componentes), diseño de cada página y estados (hover, foco, vacío, error, carga).

**Evitá el lenguaje visual de tienda:** nada de precios, "agregar al carrito", "comprar", etiquetas de oferta, stock ni cantidades.

---

## 1. El negocio

**Nombre:** Lomarconi Alta Costura
**Diseñadora:** Lorena Marconi
**Instagram:** [@lomarconi.altacostura](https://instagram.com/lomarconi.altacostura) (verificada, unas 12,7 mil seguidoras)
**Qué hace:** vestidos a medida, confeccionados de forma artesanal y personalizada. Bio de Instagram: *"Alta costura a medida. Creamos vestidos únicos. Proceso personalizado. Turnos con anticipación."*
**Para quién:** novias, quinceañeras y egresadas. También viste invitadas y eventos especiales, pero el foco del sitio son esas tres categorías. No hace otros tipos de vestidos por una cuestión de tiempo: comunicarlo con orgullo.
**Modelo de trabajo:** **cupos limitados**. Trabaja con pocas clientas a la vez para dedicarle tiempo real a cada una.
**Trayectoria:** desde 2013, casi 14 años.

### Historia (para la sección "Presentación")

Lorena estudió diseño de indumentaria. Su primera clienta fue una amiga que se casaba: el marido le dio la idea de regalarle el vestido. Hacerlo de forma manual (sin Pinterest ni referencias a un clic) le encantó, y de ese primer vestido salieron las siguientes clientas.

En esa época también hacía calzas en cantidad, pero decidió cambiar de rumbo: lo que más la llenaba era que la clienta quedara contenta, el vínculo, el feedback y la confianza que depositan en ella. Su segunda experiencia fue **restaurar el vestido de novia de la mamá de una clienta**, y ahí se animó a una nueva forma de trabajo.

**Lo que la mueve:** vio muchas veces a mujeres usar vestidos y sentirse feas. Quiere evitar eso: que **cada momento de uso del vestido sea especial**.

> Nota de redacción: usar estos hechos en un texto cálido, corto y en primera persona (voz de Lorena). No inventar datos (premios, cantidades de vestidos, ubicación, etc.).

---

## 2. Concepto: una vidriera, no una tienda

| Una tienda | Esta vidriera |
|---|---|
| Vende productos | Muestra trabajos y una forma de trabajar |
| El protagonista es el producto | La protagonista es la diseñadora y el proceso |
| Precio, stock, variantes | Historia, fotos, detalles de confección |
| "Comprar" | "Pedí tu entrevista" |
| La decisión es por precio y modelo | La decisión es por confianza en Lorena |

**Lo que tiene que sentir la clienta:** cercanía, oficio, calma y confianza. Que alguien la va a acompañar de principio a fin.

**Por qué funciona:** la clienta no compra un vestido de un estante. Lo encarga a una persona, tras una entrevista presencial, con cinco pruebas. La web tiene que mostrar a esa persona y ese proceso, y llevar a la entrevista.

---

## 3. Marca, tono y dirección visual

### Esencia de marca
Artesanal, cercana, de confianza, hecha a medida, emotiva sin ser cursi.

**Promesa:** "Un vestido pensado para vos, para que cada momento con él sea especial."

### Público objetivo
| Perfil | Qué busca | Quién entra al sitio |
|---|---|---|
| **Novias** | Sentirse ellas mismas el día más importante | Ellas, a veces con mamá o pareja |
| **Quinceañeras** | Un vestido soñado y único | Frecuentemente la **mamá** (el sitio también le habla a ella) |
| **Egresadas** | Un vestido distinto al de las demás | Ellas, desde el celular |

### Tono de voz
- Cálido y cercano, en **español rioplatense con voseo** ("contanos", "pedí tu entrevista").
- Elegante pero **no distante**. Evitar el lujo inaccesible y el lenguaje de catálogo.
- Primera persona de Lorena cuando habla la marca ("trabajo con pocas clientas a la vez").
- Frases cortas. Emoción sí, cursilería no.
- CTA de ejemplo: *"Pedí tu entrevista"*, *"Guardar en mi consulta"*, *"Contanos tu idea"*.

### Paleta de colores (tomada del Instagram de la marca)

Los tres primeros colores salen de los destacados y la foto de perfil de @lomarconi.altacostura. Los otros tres son derivados. Usalos como tokens/variables para poder ajustarlos si la clienta tiene una paleta oficial.

| Rol | Nombre | Hex | Origen |
|---|---|---|---|
| Color de marca | Cacao rosado | `#785F5A` | Fondo de los destacados Invitadas, Egresada e Info |
| Color de marca claro | Nude rosado | `#E1C1B4` | Destacados Eventos y MF Moda |
| Superficie | Rosa pared | `#DBC7C6` | Pared de la foto de perfil |
| Fondo de página | Marfil rosado | `#F7F0EC` | Derivado: tinte muy claro del nude |
| Texto | Cacao oscuro | `#3B2C29` | Derivado: el cacao llevado a oscuro (no usar negro puro) |
| Acento opcional | Palo de rosa | `#8F4A58` | Derivado de los rojos y rosas fuertes de sus vestidos |

**Uso:**
- Fondo de página: marfil rosado. Bloques y tarjetas: nude rosado y rosa pared.
- Footer y secciones destacadas: cacao rosado con texto marfil.
- Texto y títulos: cacao oscuro.
- Botón principal: cacao rosado. Palo de rosa solo para detalles (contador de "Mi consulta", aviso de cupos).
- Verde de WhatsApp únicamente en el botón de envío.

**Contraste verificado (WCAG AA, mínimo 4,5 a 1 para texto):**
- Cacao oscuro sobre marfil: 11,8. Cacao rosado sobre marfil: 5,2. Palo de rosa sobre marfil: 5,7.
- Texto marfil sobre cacao rosado: 5,2. Texto cacao oscuro sobre nude: 7,9.
- **Nude sobre marfil: 1,5. No usar para texto ni íconos**, solo como fondo.

### Tipografía y estilo [A CONFIRMAR]
- El logo de la marca usa una **serif itálica clásica** ("Lorena Marconi"). Los destacados de Instagram usan serifs finas de estilo editorial. Mantener esa línea: **titulares en serif elegante** y texto en sans-serif legible. Elegir pares con carácter propio y no usar las fuentes de siempre.
- **Evitar:** dorados brillantes, glitter, tipografías cursivas recargadas, estética de tienda de fiestas o fast fashion.
- **Movimiento:** sutil, solo donde ayude. Respetar `prefers-reduced-motion`.

### Fotografía y recursos visuales
- **Las fotos son el diseño.** El Instagram ya tiene material valioso que marca la dirección: la clienta en uso, los **croquis hechos a mano**, Lorena cosiendo, las pruebas, los detalles de tul y bordado.
- Combinar: vestidos terminados (en contexto real o fondo limpio), **proceso de trabajo** (croquis, telas, moldería, pruebas) y retratos de Lorena.
- Los croquis y bocetos pueden usarse como recurso gráfico en la web (separadores, fondos, detalles).
- Mostrar clientas solo con autorización.

---

## 4. Alcance contratado (resumen)

Sitio vidriera con galería de trabajos y consulta por WhatsApp. **No hay pagos online ni precios.** Lorena administra todo desde un panel propio (el panel no se diseña en este brief, pero el sitio debe alimentarse de él).

### Las 10 secciones del sitio público
1. Página principal
2. Presentación del negocio
3. Cómo trabajamos (proceso)
4. Preguntas frecuentes
5. Categorías y trabajos destacados
6. Avisos y novedades (carrusel)
7. Galería de trabajos
8. Búsqueda y filtro por categoría
9. Páginas individuales de trabajos
10. Mi consulta y envío por WhatsApp

---

## 5. Cómo se traducen los módulos del sistema

El sistema técnico es un catálogo con carrito de consulta. En este sitio cada módulo se usa con otro sentido:

| Módulo del sistema | Cómo se usa en Lomarconi |
|---|---|
| Producto | Un **trabajo realizado**: un vestido de una novia, de una quinceañera o de una egresada. Sirve como inspiración y punto de partida para la entrevista. |
| Categoría | Tipo de evento: **Novias**, **Quinceañeras**, **Egresadas**. [A CONFIRMAR] ¿Se suma Restauraciones? |
| Precio y variantes | **Ocultos.** Campos opcionales que por defecto no se muestran. |
| Stock | Se reemplaza por **cupos**: un aviso informativo ("Cupos para marzo y abril: quedan 2") o un mensaje ("Cupos completos, sumate a la lista de espera"). |
| Carrusel de ofertas | **Avisos y novedades**: cupos, fechas límite, novedades de la marca. Si no hay avisos, no se muestra. |
| Carrito de consulta | **Mi consulta**: la clienta guarda los diseños que le inspiran y los manda por WhatsApp. |

---

## 6. El proceso con la clienta (contenido central)

Este proceso **es el diferencial** y es lo que más tranquiliza a quien está por confiar un vestido tan importante. Va en la home (versión corta), en su propia sección **Cómo trabajamos** y en las preguntas frecuentes. Diseñarlo como una **línea de tiempo** visual; es una secuencia real, así que la numeración sí tiene sentido.

1. **Entrevista presencial.** Es obligatoria y es lo más importante: Lorena quiere conocer a la clienta, qué imagen quiere transmitir con el vestido y ver su **morfología corporal**. Por eso es presencial. Se hacen preguntas y se define el rumbo del diseño.
2. **Diseño y ajustes.** Se revisan las referencias de la clienta, se hacen las modificaciones pertinentes y se define el diseño final.
3. **Cotización.** Una vez definido el diseño, se cotiza. La forma de pago se pacta con cada clienta.
4. **Toma de medidas y confección.** Lorena compra los materiales y se confecciona el vestido, con **comunicación constante** y avances compartidos.
5. **Pruebas.** Son **5 pruebas** (calce, ajustes, etc.), con unos **10 días entre una y otra** (puede demorar más si hay cambios de diseño). Los cambios de diseño se plantean **entre la primera y la segunda prueba**.
6. **Entrega.** El vestido se entrega **entre la 4ª y la 5ª prueba**. El objetivo es entregarlo **15 días antes del evento**.

> Mensaje implícito: *planificación, acompañamiento y calma*. Aviso destacado sugerido: **"Reservá con tiempo: trabajo con cupos limitados."**

---

## 7. Arquitectura del sitio

```
/                       Inicio
/lorena                 Presentación del negocio
/como-trabajamos        Proceso
/trabajos               Galería (con búsqueda y filtro por categoría)
/trabajos/[categoria]   Novias / quinceañeras / egresadas
/trabajo/[slug]         Página de un trabajo
/preguntas-frecuentes   FAQ
/mi-consulta            Mi consulta
```

**Navegación principal:** Inicio, Trabajos (Novias, Quinceañeras, Egresadas), Cómo trabajamos, Lorena, Preguntas frecuentes, **Mi consulta** (ícono con contador).
**CTA siempre visible:** "Pedí tu entrevista" (en mobile, botón fijo discreto).
**Footer:** logo, contacto, horarios, Instagram destacado, WhatsApp, enlaces y aviso de cupos.

---

## 8. Especificación por sección

### 8.1 Página principal
Objetivo: en 5 segundos entender **quién es, qué hace y cómo avanzar**.
- **Hero:** una imagen potente (un vestido o Lorena trabajando) con la promesa de la marca y dos acciones: *"Ver trabajos"* y *"Pedí tu entrevista"*. Aviso de cupos si existe.
- **Tres categorías** como accesos grandes con foto: Novias, Quinceañeras, Egresadas.
- **Trabajos destacados:** selección curada de 4 a 8, con diseño editorial (no grilla uniforme de tienda).
- **Lorena:** mini presentación con foto, un párrafo en primera persona y enlace a la sección completa.
- **El proceso en 6 pasos** (versión resumida de la sección 6).
- **Avisos y novedades**, solo si hay activos.
- **Instagram:** enlace destacado y fotos estáticas (sin feed en vivo).
- **Cierre:** "Pedí tu entrevista" y aviso de cupos limitados.

### 8.2 Presentación del negocio
- Historia de Lorena (sección 1) con retrato y fotos del taller.
- Cómo trabaja: lo manual, el vínculo, el acompañamiento.
- Aclaración honesta: *"Hago solo vestidos de novia, de quince y de egresada, para dedicarles el tiempo que merecen."*
- Contacto, horarios, redes y WhatsApp. **[PLACEHOLDER]** dirección, horarios, teléfono.
- CTA a entrevista.

### 8.3 Cómo trabajamos
La línea de tiempo completa de la sección 6, con ilustraciones o fotos del proceso en cada paso. Cierra con el aviso de cupos y el CTA a la entrevista.

### 8.4 Preguntas frecuentes
Acordeón accesible, agrupado por tema. **[A CONFIRMAR con Lorena]**:
- ¿Cómo es el proceso de principio a fin?
- ¿Por qué la entrevista es presencial?
- ¿Con cuánto tiempo tengo que empezar? (objetivo de entrega: 15 días antes del evento)
- ¿Cuántas pruebas hay y cada cuánto?
- ¿Puedo cambiar el diseño una vez empezado? (sí, entre la 1ª y la 2ª prueba)
- ¿Cómo se paga? (se pacta y se adapta a cada clienta)
- ¿Qué pasa si no hay cupos?
- ¿Hacen otros tipos de vestidos? (solo novias, quinceañeras y egresadas)
- ¿Restauran vestidos? **[A CONFIRMAR]**
- ¿Puedo llevar imágenes de referencia? (sí, y se recomienda)

### 8.5 Categorías y trabajos destacados
Accesos rápidos a las tres categorías y un bloque de destacados que elige Lorena desde el panel.

### 8.6 Avisos y novedades
- Banners rotativos administrados desde el panel: cupos, fechas límite, novedades.
- Autoplay lento y pausable, controles visibles, navegable con teclado, texto legible sobre la imagen, un mensaje y una acción por banner.
- **Sin avisos activos, la sección no se muestra** (sin huecos).

### 8.7 Galería de trabajos
- Es un **portfolio**: foto grande, nombre del trabajo y categoría. Sin precio.
- Layout editorial con proporciones verticales y ritmo variado (por ejemplo destacar un trabajo cada tanto). Debe verse bien aunque las fotos tengan calidad dispar.
- Mobile 2 columnas, tablet 3, desktop 3 o 4.
- Acción discreta en cada tarjeta: **"Guardar"** (suma el diseño a Mi consulta).
- "Ver más" o paginación. Estados de carga, sin resultados y vacío.

### 8.8 Búsqueda y filtro por categoría
- Búsqueda por nombre y **filtro por categoría** (Novias, Quinceañeras, Egresadas).
- Simple y liviano. Sin filtros de escote, largo, color ni similares, salvo que Lorena lo pida **[A CONFIRMAR]**.
- Sin resultados: mensaje amable y sugerencia de **contar la idea por WhatsApp**.

### 8.9 Página de un trabajo
- **Galería de fotos** grande (deslizable en mobile, con zoom).
- Nombre, categoría y una **descripción breve** (estilo, telas, detalle destacado, y si se puede, una frase de la clienta con su autorización).
- **Sin precio, variantes ni cantidad.** (Los campos existen en el panel pero no se muestran.)
- CTA principal: **"Guardar en mi consulta"**. Secundario: **"Quiero algo así"**, que abre WhatsApp con ese diseño.
- Bloque corto "Cómo trabajamos" y enlace al proceso completo.
- "Más trabajos de esta categoría": 3 o 4 diseños.

### 8.10 Mi consulta y envío por WhatsApp
- **Nombre en la interfaz:** "Mi consulta". Nunca "carrito" ni "compra".
- Lista de los diseños guardados, con foto y nombre, y opción de quitarlos.
- Campos opcionales **[A CONFIRMAR]**: nombre, tipo de evento, **fecha del evento** (dato clave para los cupos) y comentario libre.
- Botón principal: **"Enviar mi consulta por WhatsApp"** (abre `wa.me` con el mensaje armado).
- Texto visible: *"Esto no es una compra. Lorena te responde por WhatsApp para coordinar tu entrevista."*
- Estado vacío con enlace a la galería. Confirmación posterior cálida con lo que pasa a continuación.

**Plantilla del mensaje de WhatsApp (sugerida):**
```
¡Hola Lorena! Soy [Nombre].
Quiero consultarte por un vestido para [tipo de evento].
Fecha del evento: [fecha]

Estos son los diseños que me inspiraron:
- [Nombre del trabajo]
- [Nombre del trabajo]

Comentarios: [texto libre]

Me gustaría coordinar una entrevista. ¡Gracias!
```

---

## 9. Componentes (mínimo a diseñar)

- Header (desktop y mobile) con contador de "Mi consulta"
- Footer
- Botones: primario, secundario, enlace, WhatsApp, deshabilitado
- Tarjeta de trabajo y tarjeta de categoría
- Banner del carrusel de avisos
- Línea de tiempo del proceso
- Acordeón de preguntas frecuentes
- Chips de filtro y buscador
- Galería de un trabajo con zoom
- Fila de ítem de Mi consulta y resumen
- Aviso de cupos (disponibles, pocos, completos)
- Campos de formulario con estados de error
- Estados vacíos y de carga
- Confirmación breve ("Guardado en tu consulta")

---

## 10. Responsive

| Breakpoint | Referencia |
|---|---|
| Mobile | 360 a 767 px (**diseñar primero**) |
| Tablet | 768 a 1023 px |
| Desktop | 1024 px en adelante (contenedor máx. unos 1200 a 1280 px) |

- Zonas táctiles de al menos 44 por 44 px.
- Imágenes con proporciones fijas para evitar saltos de layout.
- El CTA "Pedí tu entrevista" y Mi consulta siempre alcanzables con el pulgar en mobile.

---

## 11. Accesibilidad y SEO (base requerida)

**Accesibilidad**
- Contraste AA (4,5 a 1 para texto normal, 3 a 1 para texto grande). Respetar la tabla de contraste de la sección 3.
- Texto alternativo en todas las imágenes (descriptivo en trabajos, vacío en las decorativas).
- Navegación completa con teclado, foco visible y orden lógico (carrusel, acordeón, filtro y galería).
- No transmitir información solo con color. Respetar `prefers-reduced-motion`.
- Un solo H1 por página y jerarquía de encabezados correcta.

**SEO básico**
- Un título y una meta descripción por página, URLs limpias, mapa del sitio y metadatos Open Graph.
- Diseñar una **imagen de vista previa** por defecto y una por trabajo, para cuando se comparta por WhatsApp o Instagram.
- Textos con palabras clave naturales ("vestidos de novia a medida", "vestidos de quince", "vestidos de egresada") **[A CONFIRMAR zona geográfica]**.

> Es una base de buenas prácticas: no garantiza posicionamiento ni es una certificación de accesibilidad.

---

## 12. Fuera de alcance (NO diseñar)

- Venta, checkout y pagos online (Mercado Pago, Ualá u otras)
- Precios visibles, carrito de compra, cupones y promociones avanzadas
- Gestión avanzada de pedidos, clientas o stock
- Reportes avanzados
- Apps móviles
- Integraciones externas no especificadas (feed de Instagram en vivo, chat, calendario)
- Turnero o agenda online: la entrevista se coordina por WhatsApp
- Cuentas de usuario para clientas
- Carga masiva de trabajos

Cualquier cosa fuera de este listado se presupuesta por separado.

---

## 13. Contenido que depende de la clienta [PLACEHOLDER]

Pendiente de entrega: logo, fotografías, descripciones de trabajos, categorías, avisos, datos de contacto y horarios, redes, información del negocio.

**Contexto sobre la clienta:** Lorena es muy apasionada y comprometida con su trabajo, pero está siempre ocupada y tiende a la desorganización. Es probable que **el contenido llegue tarde, incompleto o desordenado**. Por eso el diseño debe:

- **Funcionar bien con pocos trabajos** (12 a 20 para el lanzamiento) sin verse vacío.
- **Tolerar fotos de calidad dispar:** marcos, proporciones fijas y recortes consistentes.
- **Degradar con elegancia:** si falta una descripción o una foto secundaria, el componente se acomoda sin huecos.
- **Mantener la carga simple en el panel:** pocos campos obligatorios (nombre, categoría y al menos 1 foto).
- Mostrar solo las secciones que tengan contenido.
- Usar contenido de demostración creíble para que ella pueda **ver el resultado y reaccionar**.

**Material del Instagram:** la cuenta ya tiene fotos, croquis y videos del proceso que sirven de base. Pedirle las **fotos originales** (no capturas de pantalla) y su autorización para usarlas, y la de sus clientas.

---

## 14. Preguntas abiertas para la clienta

1. ¿Tiene **logo** en alta calidad? ¿Valida la paleta tomada del Instagram?
2. ¿Se muestra algún precio ("desde" o "a cotizar") o ninguno? Por defecto, ninguno.
3. ¿Cómo comunicar los **cupos**? ¿Por mes, por temporada, por categoría? ¿Quién los actualiza y cada cuánto?
4. ¿Dónde se hacen las entrevistas? ¿Ciudad o zona, dirección y horarios?
5. ¿Tiene **fotos originales** de buena calidad de los vestidos y del proceso? ¿Hay autorización de las clientas?
6. ¿Tiene **testimonios** reales de clientas para sumar?
7. ¿Ofrece **restauración** de vestidos? ¿Se muestra como categoría?
8. ¿Quiere sumar categorías como Invitadas o Eventos, que aparecen en sus destacados?
9. ¿Qué **referentes visuales** le gustan (marcas, cuentas, sitios)?
10. ¿Cuál es el **número de WhatsApp** del sitio? ¿Es el mismo del enlace de su Instagram?

---

## 15. Entregables esperados de la IA

1. **Dirección visual** aplicando la paleta y la idea de vidriera (2 alternativas cortas si hace falta).
2. **Sistema de diseño:** tokens de color, tipografías, escala tipográfica, espaciados, radios.
3. **Diseños de las páginas** (mobile y desktop): Inicio, Presentación, Cómo trabajamos, Galería, Página de un trabajo, Preguntas frecuentes y Mi consulta.
4. **Biblioteca de componentes** con todos sus estados.
5. **Flujo de "Mi consulta"** de punta a punta, hasta la apertura de WhatsApp.
6. **Notas de implementación** (comportamientos, breakpoints, accesibilidad).
7. Lista de **supuestos** tomados donde había **[A CONFIRMAR]**.

---

*Documento preparado a partir del alcance del proyecto (Valentino Farías), la reunión con la clienta Lorena Marconi y su perfil de Instagram. Diciembre 2026.*
