# NEXORA development progress

## Current milestone: frontend foundation and prototype migration

- [x] Audit the original HTML screens, interactions, assets, responsive layouts, and design-system references.
- [x] Preserve the four standalone HTML prototypes and document missing design-system component references.
- [x] Add React, TypeScript, Vite, Tailwind, React Router, Zustand, TanStack Query, Lucide, Three.js, and React Three Fiber integration.
- [x] Port the documented NEXORA visual tokens and build a reusable responsive application shell.
- [x] Migrate the four experiences to React pages with navigation between search, results, product detail, and cart.
- [x] Isolate catalog fixtures and browser-only commerce state; label sample prices and checkout interactions as demos.
- [x] Implement typed/voice search, category and price filters, sorting, product comparisons, cart quantity controls, wishlist, and a non-order checkout preview.
- [x] Add the abstract 3D preview with controls and explicit disclosure that it is not a manufacturer product model.
- [x] Add focused React UI and original-prototype navigation regression tests.
- [x] Update the README to distinguish working frontend demo behavior from planned backend work.
- [x] Smoke-test the home, results, detail, and cart routes in a browser; verify the mobile menu and checkout guardrails.
- [x] Pass the production TypeScript/Vite build, Node regression tests, and focused React UI tests.

## Later milestones

- [ ] Define documented REST contracts and environment configuration.
- [ ] Add a modular Spring Boot service, PostgreSQL schema, and Flyway migrations.
- [ ] Add secure authentication, product/catalog, and inventory APIs.
- [ ] Add server-authoritative carts, wishlists, orders, and payment test integration.
- [ ] Add the separately deployable, grounded FastAPI AI service and vector-search integration.
- [ ] Connect real voice search and product-specific 3D assets where available; add admin and analytics.
- [ ] Add Docker Compose, CI, integration/security tests, and deployment guidance.

## Current limitations

- All catalog data and search/filter results are local fixtures; keyword matching is not semantic or AI-powered.
- Cart, wishlist, search history, locale, theme, address, and checkout-preview data are saved only in this browser.
- There is no backend, REST API, database, authentication, inventory service, order processing, payment integration, AI service, vector database, cache, or deployment configuration.
- Currency conversions and shipping/discount options are sample UI values, not verified or payable amounts.
- The product scene is an abstract Three.js visualization, not a product-specific model or AR experience.
- Voice input requires browser support for the Web Speech API and microphone permission.
- The deferred Three.js vendor chunk is approximately 704 KB minified (181 KB gzip); Vite reports its uncompressed size over the default warning threshold.
- No lint command is configured in the project yet.
- No production credentials, paid services, or deployments have been configured or used.

See [README.md](README.md) for run instructions, routes, test commands, and architecture boundaries. See [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md) for the target architecture and staged roadmap.
