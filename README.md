# NEXORA — Spatial Commerce

NEXORA is an AI-native spatial commerce project. The repository currently contains four standalone HTML experience prototypes and a React + TypeScript application entry point that links to them.

## Run the application

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Existing standalone screens are also retained as multi-page build entries and can be opened directly:

- [Voice AI Search Home](voice_ai_search_home/code.html)
- [Predicted Product Results](predicted_product_results/code.html)
- [3D Product Detail View](3d_product_detail_view/code.html)
- [Cart & Express Checkout](cart_express_checkout/code.html)

Run `npm run build` to type-check and create the production build in `dist/`.

The prototype pages load Tailwind CSS, Google Fonts, icons, and product imagery from external URLs. Voice input requires browser support for the Web Speech API and microphone permission; typed search remains available.

## Design system

The visual language and design tokens are documented in [nexora_design_system.md](nexora_design_system.md). It covers the color palette, typography, spacing, elevation, shape, motion, and voice/content conventions used across the screens.

## Product status

The current product listings, availability, AI matches, cart totals, and checkout are demonstrations only. No commerce API, authoritative inventory, order processing, or payment integration exists yet. Do not use prototype prices or payment UI to place real orders. See [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md) for target architecture and staged delivery, and [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md) for the current milestone.
