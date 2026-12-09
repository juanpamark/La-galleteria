# La Galletería Bogotá — Demo Web Multipágina

Demo e-commerce multipágina diseñada para **La Galletería** (`@lagalleteriabta`) en Bogotá, basada en su catálogo oficial, identidad visual y flujo de pedidos por WhatsApp (`321 343 4876`).

## Páginas incluidas

- `/` — Portada con hero fotográfico full-bleed, cinta comercial de modalidades de compra y menú estándar filtrable (*New York Cookies*, *Cuchareables 5 oz*, *Galletorta*, *Sabores colombianos*).
- `/producto/:slug` — Página de detalle por producto con descripción, notas de sabor, recomendación de consumo, selector de cantidad (y configurador de sabor + relleno extra en `/producto/galletorta`) y productos relacionados.
- `/combos` — Armador interactivo de Super Combos (4, 6 y 8 galletas).
- `/cotizar` — Cotizador de eventos, empresas y pedidos grandes conectado a WhatsApp.
- `/domicilios` — Información de domicilios en Bogotá, preguntas frecuentes y canales oficiales.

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
