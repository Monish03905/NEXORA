# NEXORA development plan

## Architecture target

- **Web:** React + TypeScript + Vite, Tailwind CSS, Framer Motion, React Three Fiber/Three.js, Zustand, and TanStack Query.
- **Commerce API:** Modular Java/Spring Boot application. Keep HTTP controllers, application services, domain rules, and persistence adapters separate.
- **Persistence:** PostgreSQL as the source of truth; Flyway-managed schema changes and Spring Data JPA/Hibernate persistence.
- **Identity:** Spring Security with JWT access-token validation, explicit customer/admin roles, and secrets supplied only through runtime configuration.
- **AI:** Independent Python/FastAPI service for validated AI requests, retrieval-augmented generation, and embeddings; Qdrant stores vectors. AI must use catalog facts and identify uncertainty rather than inventing product properties.
- **Transient workloads:** Redis for explicitly bounded cache/session/rate-limit workloads, not as the system of record.
- **Payments:** Razorpay test-mode adapter behind a server-side payment boundary. The backend calculates payable amounts and verifies provider callbacks/signatures; the browser is never authoritative for price or payment status.
- **Operations:** Docker Compose for local dependencies and services; GitHub Actions for repeatable build, test, and image checks. No production deployment or external credential use without approval.

## Core module boundaries

1. **Catalog:** products, variants, attributes, media references, and search filters.
2. **Inventory:** stock availability and reservations; only the backend is authoritative.
3. **Identity:** registration/login, token lifecycle, and role-based authorization.
4. **Customer:** profile, wishlist, and shopping memory with consent and retention rules.
5. **Discovery:** deterministic catalog search and recommendations; AI service integration remains a separate adapter.
6. **Cart and orders:** server-priced cart, checkout orchestration, order state transitions, and order history.
7. **Payments:** provider-neutral payment intent/state boundary with Razorpay test adapter.
8. **Administration:** protected catalog/inventory operations and auditable analytics.
9. **AI service:** conversational shopping, grounded product comparison/review summaries, embeddings, retrieval, and agent workflows with bounded permissions.

## Delivery sequence and gates

1. Audit repository and capture the existing prototype/design baseline.
2. Add architecture and development tracking; scaffold the frontend without removing the four prototypes.
3. Integrate prototype navigation and establish responsive/accessibility/build checks.
4. Define API contracts, local configuration conventions, and service boundaries.
5. Add Spring Boot modular service foundation and PostgreSQL/Flyway schema.
6. Implement authentication, authorization, catalog, and inventory with tests.
7. Implement server-priced cart, wishlist, orders, and checkout lifecycle.
8. Add Razorpay test-mode adapter and verified payment state transitions.
9. Add FastAPI contracts and grounded AI search/recommendation/comparison capabilities.
10. Add consent-aware shopping memory and bounded autonomous shopping workflows.
11. Connect voice search and 3D product experiences to validated backend data.
12. Add admin workflows, audit logging, and analytics.
13. Add end-to-end/security tests, Docker Compose, CI, operational configuration, and deployment documentation.

## Non-negotiable safeguards

- Existing prototype screens and design language remain available as the new app is built.
- Clearly mark sample/demo data and unavailable integrations; never describe them as live services.
- Do not infer price, inventory, or payment success from frontend state.
- Do not expose credentials in source or commit secrets; validate configuration and fail clearly when required settings are absent.
- Do not generate or present product specifications, availability, reviews, or AI conclusions unsupported by catalog/retrieved evidence.
- Introduce each phase with focused tests and run the narrowest applicable checks before advancing.
