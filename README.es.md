# Guía en español

La documentación técnica de referencia está en [README.md](./README.md). Allí se describen la
arquitectura multi-tenant, los requisitos, la configuración de base de datos y los comandos del
proyecto.

Para que Cloudflare ejecute el servidor de Next.js, OpenNext prepara la salida como un Worker
(adaptador de despliegue). En Cloudflare Workers configurá `npm run cf:build` como comando de
build y `npx opennextjs-cloudflare deploy` como comando de publicación. Para construir y publicar
desde la terminal, usá `npm run cf:deploy`. Cargá en Cloudflare las variables requeridas de
`.env.example`; no cargues `DATABASE_URL_OWNER` en el Worker, porque se usa solo para migraciones y
provisión.

Para recorrer la demostración local sin cargar datos de una tienda, iniciá Next.js con
`DATABASE_URL` sin configurar. La demo usa contenido e imágenes de referencia; reemplazalos por
material aprobado por Lorena antes de publicar. El número de WhatsApp, la dirección y los horarios
deben cargarse desde el panel, no se simulan.
