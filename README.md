# NEXORA — AI-Native Spatial Commerce

NEXORA is a voice-first commerce experience concept exploring product discovery, conversational shopping, AI-assisted matching, spatial product presentation, and checkout.

**Current state:** this repository contains a React/TypeScript landing page and four standalone HTML/CSS/JavaScript prototypes. The prototypes use sample content and browser-local demo state. There is not yet a commerce backend, authoritative product catalog or inventory, AI service, order processing, or payment integration.

> **Prototype notice:** Product names, specifications, prices, availability, ratings, match scores, and checkout interactions shown in the demo screens are illustrative only. They are not verified against a live store. No order or payment is processed.

## Explore NEXORA

Start the app and use its home page to open each retained prototype:

| Experience | What it demonstrates |
| --- | --- |
| [Voice AI Search](voice_ai_search_home/code.html) | Typed discovery, browser speech-input concept, suggested prompts, and category entry points |
| [Predicted Product Results](predicted_product_results/code.html) | Sample product matches, filters, product cards, and demo cart interactions |
| [3D Product Detail](3d_product_detail_view/code.html) | Product-detail layout, 3D/spatial presentation concept, wishlist, and price-alert UI |
| [Cart & Express Checkout](cart_express_checkout/code.html) | Sample cart review, delivery form, and checkout interaction concept |

The original design language and tokens are documented in [nexora_design_system.md](nexora_design_system.md).

## Run locally

### Requirements

- Node.js `20.19+` or `22.12+`
- npm (included with Node.js)
- Internet access for the prototype screens' remote fonts, icons, Tailwind CDN, and product images

### Install and start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally <http://localhost:5173/>). Vite also serves the standalone prototype pages directly at the paths listed above.

### Verify and build

```bash
npm test
npm run build
npm run preview
```

- `npm test` runs the Node.js navigation regression tests.
- `npm run build` runs the TypeScript project checks and creates a multi-page production build in `dist/`.
- `npm run preview` serves the production build locally after building.

Voice input requires browser support for the Web Speech API and microphone permission. Typed interaction remains available where provided by the prototype.

## Repository layout

```text
.
├── 3d_product_detail_view/code.html       # Product-detail prototype
├── cart_express_checkout/code.html        # Cart and checkout prototype
├── predicted_product_results/code.html    # Search-results prototype
├── voice_ai_search_home/code.html         # Voice-search prototype
├── src/
│   ├── App.tsx                            # React experience launcher
│   ├── main.tsx                           # React entry point
│   └── styles.css                         # Tailwind and global styles
├── tests/
│   └── prototype-navigation.test.mjs      # Prototype link regression checks
├── DEVELOPMENT_PLAN.md                   # Target architecture and delivery sequence
├── DEVELOPMENT_PROGRESS.md               # Milestone checklist and current limits
├── nexora_design_system.md                # Existing visual design system
├── package.json                           # Frontend scripts and dependencies
└── vite.config.ts                         # React/Vite and multi-page build configuration
```

## Technology

### Present in the current repository

- React, TypeScript, and Vite for the app launcher
- Tailwind CSS for the launcher styling
- Standalone HTML, CSS, and JavaScript for the retained screens
- Node.js test runner for navigation checks

The dependency manifest also includes packages intended for future frontend work (TanStack Query, Zustand, Framer Motion, Three.js, and React Three Fiber). Their presence in `package.json` does **not** mean that product data, state management, animations, or interactive 3D models are already integrated.

### Planned, not implemented

The intended architecture is a React storefront backed by a modular Java/Spring Boot commerce API, PostgreSQL and Flyway, Spring Security/JWT, a separate Python/FastAPI AI service, Qdrant vector search, Redis for transient workloads, Razorpay test-mode payments, and Docker-based local development. See [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md) for the architecture boundaries, safeguards, and delivery stages.

There are currently no backend, database, AI-service, payment-provider, Docker Compose, or deployment configuration files in the application. Do not configure production credentials or deploy this prototype as a live store.

## Safety and data integrity

When implementing the commerce services, the backend must be authoritative for product prices, inventory, order totals, and payment state. AI-generated product claims must be grounded in catalog/retrieved data and must not invent specifications or availability. Secrets belong in runtime configuration, never source control. The target safeguards are recorded in [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md).

## Development status

The initial repository-audit and frontend-foundation milestone is complete: the original screens are preserved, internal prototype links are repaired, and prototype-only disclaimers are visible. Backend, authentication, catalog, inventory, real checkout, AI/RAG, autonomous shopping, and deployment remain future milestones. See [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md) for the checklist.

## Contributing

1. Create a focused change that preserves the existing design system and clearly distinguishes demo behavior from live integrations.
2. Run `npm test` and `npm run build`.
3. Update the development progress and documentation when the implemented capabilities change.

Never commit API keys, payment credentials, customer data, or other secrets.
