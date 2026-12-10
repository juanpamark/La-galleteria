# La Galletería Bogotá — Tienda Web

Sitio e-commerce multipágina de **La Galletería** (`@lagalleteriabta`) en Bogotá, conectado directamente al canal de pedidos por WhatsApp (`321 343 4876`).

## Páginas incluidas

- `/` — Portada con hero fotográfico full-bleed, cinta informativa en loop continuo y menú estándar filtrable (*New York Cookies*, *Cuchareables 5 oz*, *Galletorta*, *Sabores colombianos*).
- `/producto/:slug` — Página de detalle por producto con descripción, notas de sabor, recomendación de consumo, selector de cantidad (y configurador de sabor + relleno extra en `/producto/galletorta`) y productos relacionados.
- `/combos` — Armador interactivo de Super Combos (4, 6 y 8 galletas).
- `/cotizar` — Cotizador de eventos, empresas y pedidos grandes conectado a WhatsApp.
- `/domicilios` — Información de domicilios en Bogotá, preguntas frecuentes y canales oficiales.
- `/terminos` — Términos y condiciones del servicio y política de tratamiento de datos personales (Ley 1581 de 2012).

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación de producción

```bash
npm run lint
npm run build
```

## Despliegue en Cloudflare Workers (Static Assets)

El proyecto incluye `wrangler.jsonc` configurado para servir `dist/` como SPA (`not_found_handling: "single-page-application"`).

- **Desde GitHub (Workers Builds):** Conecta el repositorio en **Cloudflare Dashboard → Compute (Workers) → Workers & Pages → Create → Import a repository** con build command `npm run build` y deploy command `npx wrangler deploy`.
- **Desde terminal:** Inicia sesión con `npx wrangler login` y ejecuta `npm run deploy`.
