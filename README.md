# NEXORA — Spatial Commerce

NEXORA is a futuristic, voice-first e-commerce experience concept. It brings product discovery, AI-style product matching, 3D product presentation, and express checkout together in a polished storefront interface.

The project is a set of standalone HTML prototypes, with responsive layouts and interactions implemented in HTML, CSS, and JavaScript.

## Screens

- [Voice AI Search Home](voice_ai_search_home/code.html) — Search using a typed or spoken product description and explore suggested prompts.
- [Predicted Product Results](predicted_product_results/code.html) — Browse sample products ranked as AI matches.
- [3D Product Detail View](3d_product_detail_view/code.html) — Review product details, inspect the 3D/AR preview concept, and add products to the cart.
- [Cart & Express Checkout](cart_express_checkout/code.html) — Review the cart, enter delivery details, and explore the checkout flow.

## Run locally

No package installation or build step is required. From the project root, start a local static file server:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000/voice_ai_search_home/code.html> in a modern browser. Open the other screen files listed above to view them individually.

The pages load Tailwind CSS, Google Fonts, icons, and product imagery from external URLs, so an internet connection is needed for all visual assets to load. Voice input depends on browser support for the Web Speech API and microphone permission; typed search remains available.

## Design system

The visual language and design tokens are documented in [nexora_design_system.md](nexora_design_system.md). It covers the color palette, typography, spacing, elevation, shape, motion, and voice/content conventions used across the screens.

## Prototype notes

Product listings and checkout are demo experiences; this repository does not include a commerce API, payment processing, or backend service. Some UI preferences and demo state are stored in the browser's local storage.
