# NEXORA development progress

## Current milestone: repository audit and application foundation

- [x] Inventory repository files, Git state, and available runtimes.
- [x] Review the existing design system and standalone screen structure/interactions.
- [x] Record target architecture, module boundaries, delivery sequence, and safety requirements.
- [x] Add a React + TypeScript + Vite entry point while retaining existing HTML prototypes.
- [x] Repair prototype cross-screen links and verify the multi-page production build.
- [x] Add visible prototype-only notices and a focused navigation regression test.
- [x] Re-run build, tests, and browser smoke checks after the disclaimer changes.

## Later milestones

- [ ] Define documented REST contracts and environment configuration.
- [ ] Add Spring Boot service, PostgreSQL schema, and Flyway migrations.
- [ ] Add secure authentication, product/catalog, and inventory APIs.
- [ ] Add server-authoritative cart, wishlist, orders, and payment test integration.
- [ ] Add the separately deployable, grounded FastAPI AI service and vector-search integration.
- [ ] Connect voice/3D experiences, administer catalog, and add analytics.
- [ ] Add Docker Compose, CI, integration/security tests, and deployment guidance.

## Current limitations

- The repository began as four standalone HTML demos; there is no existing React app, backend, database schema, AI service, or payment integration.
- Product and checkout values in the retained demos are not authoritative and must not be used to place real orders.
- No production credentials, paid services, or deployments have been configured or used.
