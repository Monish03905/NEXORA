# NEXORA — AI-Native Spatial Commerce

NEXORA is a voice-first spatial-commerce prototype. The current application brings the repository's four original commerce experiences into a React and TypeScript single-page app while preserving the original HTML prototypes and design system.

> **Prototype only:** The catalog, product descriptions, prices, filters, comparisons, availability language, and checkout are local demonstrations. No live store, verified inventory, AI service, order system, or payment provider is connected. Checkout preview does not place an order or charge a payment method.

## Experiences

| Route | Experience | Current behavior |
| --- | --- | --- |
| `/` | Voice Search Home | Typed search, browser speech input where supported, suggested searches, category links, and sample catalog cards |
| `/predictions` | Predicted Product Results | Local keyword matching, category and price filters, sorting, product comparison, product detail links, and local cart actions |
| `/product/:productId` | 3D Product Detail | Product fixture details, wishlist and alert preferences, visual variant controls, and an abstract Three.js preview (not a product model) |
| `/cart` | Cart and Express Checkout | Browser-persisted cart, quantity controls, sample delivery and discount choices, locally saved address, and a non-order checkout preview |

The original standalone HTML experiences remain available at:

- [Voice AI Search prototype](voice_ai_search_home/code.html)
- [Predicted Product Results prototype](predicted_product_results/code.html)
- [3D Product Detail prototype](3d_product_detail_view/code.html)
- [Cart & Express Checkout prototype](cart_express_checkout/code.html)

The shared visual source of truth is [nexora_design_system.md](nexora_design_system.md). The React theme carries its documented typography, colors, spacing, radii, and motion tokens into Tailwind.

## Run locally

### Requirements

- Node.js `20.19+` or `22.12+`
- npm
- Internet access for the original prototypes' remote fonts, icons, Tailwind CDN, and product images

### Install and start

```bash
npm ci
npm run dev
```

Open the URL Vite prints (normally <http://localhost:5173/>). The four original HTML prototypes are also served directly by Vite at the paths above.

### Test and build

```bash
npm test
npm run test:ui
npm run build
npm run preview
```

- `npm test` runs regression checks for the React routes and retained standalone prototype links.
- `npm run test:ui` runs Vitest and Testing Library checks for search, filters, cart, wishlist, checkout-preview behavior, and fixture utilities.
- `npm run build` runs TypeScript project checks and creates a multi-page production build in `dist/`.
- `npm run preview` serves the production build locally after building.

No lint script is configured yet. Voice input depends on browser Web Speech API support and microphone permission; typed search remains available.

## Demo data and state boundaries

- Product fixtures live in [`src/mocks/products.ts`](src/mocks/products.ts). They are sourced from the existing prototypes and are not an authoritative catalog.
- [`src/services/catalogService.ts`](src/services/catalogService.ts) exposes the fixtures to TanStack Query; it does not call a backend.
- Cart, wishlist, search history, locale, theme, address, and checkout-preview state use Zustand and browser `localStorage` under the `nexora-react-demo` key.
- Currency changes are approximate display conversions, not current prices, offers, or payable totals.
- The product detail scene is a generic abstract spatial visualization. No manufacturer model, AR asset, or product-specific 3D geometry is available.
- Checkout preview saves only local demo state. It does not submit personal data, reserve inventory, call a payment provider, or create an order.

Do not present any of these fixtures or browser-only interactions as live commerce functionality.

## Frontend structure

```text
src/
├── App.tsx                 # React Router routes and lazy-loaded pages
├── assets/                 # App-owned visual assets
├── components/             # Shared UI and abstract 3D preview
├── contexts/               # Theme provider
├── hooks/                  # Catalog, speech input, and translation hooks
├── layouts/                # Responsive shell and primary navigation
├── mocks/                  # Explicit local development fixtures
├── pages/                  # Search, predictions, detail, and cart screens
├── services/               # Demo catalog adapter (no network backend)
├── store/                  # Browser-persisted Zustand demo state
├── types/                  # Catalog and commerce types
└── utils/                  # Cart, currency, search, translation helpers

tests/
├── prototype-navigation.test.mjs
└── ui-flows.test.tsx
```

The original screen files, [design system](nexora_design_system.md), and project planning documents are retained. The multi-page Vite configuration builds both the React app and original standalone HTML pages.

## Architecture status

**Implemented:** React 19, TypeScript, Vite, Tailwind CSS, React Router, Zustand, TanStack Query, Lucide icons, Three.js, and React Three Fiber. The pages are responsive and built from reusable components; the original visual identity and prototype sources are preserved.

**Not implemented:** Java/Spring Boot APIs, REST documentation, PostgreSQL, Flyway, authentication, authoritative products or inventory, real checkout/orders, Razorpay, Python/FastAPI, LLM/RAG, embeddings, Qdrant, Redis, Docker Compose, CI, or deployment configuration. These are future phases, not capabilities of this prototype.

The target architecture and staged roadmap are documented in [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md); completed work and remaining milestones are tracked in [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md).

## Production and hosting notes

This repository is a frontend prototype, not a production commerce system. A static host must serve the React `index.html` for the SPA routes (`/predictions`, `/product/:productId`, and `/cart`) while keeping the four standalone HTML files accessible. Do not deploy it as a live shop or collect real customer or payment data.

Before any real commerce launch, add a server-authoritative backend for pricing, inventory, identity, orders, and payment state; validate all inputs server-side; ground AI output in verified catalog data; configure secrets outside source control; and add integration, security, and deployment checks.

## Contributing

Keep the prototype/live boundary explicit, preserve the existing design system and standalone screens, and update this README and the progress checklist when implemented functionality changes. Run all applicable tests and the production build before proposing changes. Never commit credentials, customer data, or other secrets.
