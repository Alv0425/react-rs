# Decision log — Mini-shop (Task 3)

## 2026-12-23 — Choose state library

- **Did:** Recorded the first state-management decision; no implementation changes were made.
- **Options considered:** Redux Toolkit vs Zustand, weighed structure vs boilerplate, selective subscriptions, immutability, tooling/persistence, testing/reset behavior, and the Task 4 query-library pairing.
- **Decision & justification:** Zustand — “I used Redux a few years ago. It seemed useful for structured state management, but compared with Zustand it felt a bit heavy. I want to try Zustand because its setup seems compact and readable, which should avoid overcomplicating this study project while still meeting its requirements. I hope that’s a reasonable choice.”
- **Concepts explained:** Zustand provides a compact store API with `set` updates and selective subscriptions; the cart should live in the global store rather than in frequently-changing Context state.
- **TODO:** Revisit the selected Zustand/Task 4 pairing during later work, then define the store shape and cart model.

## 2026-12-23 — Define cart data model

- **Did:** Recorded the Zustand store and cart model approach; no product or cart implementation code was added.
- **Options considered:** Store only cart entries as product IDs plus quantities, or copy full product objects into the cart. Weighed localStorage size, duplicated data, lookup efficiency, and derived totals.
- **Decision & justification:** ID + quantity only — “I think this approach is more rational because it lets me store a compact object in localStorage. It also keeps product details in one source of truth, and I can look up products by ID in a dictionary.” A single Zustand store will group product and cart state.
- **Concepts explained:** Derived values such as item count and total should be calculated through selectors or functions rather than stored redundantly.
- **TODO:** Install Zustand, then scaffold the store types and baseline product/cart shape before connecting components.

## 2026-12-23 — Separate theme Context from app store

- **Did:** Recorded the planned ownership of theme in React Context and products/cart in the Zustand store; no implementation code was added.
- **Options considered:** Put theme in Context or in the store, considering update frequency, number of consumers, and Context's lack of selective subscriptions; reviewed `docs/context-api.md` → “Understanding Context API.”
- **Decision & justification:** Theme in Context, products/cart in the store — “Changing the theme will re-render the full page anyway, and I’m not sure users will switch themes often. Using Context for the theme seems easy and clear.”
- **Concepts explained:** Context changes re-render components that consume that context; it does not inherently re-render the entire React tree. CSS can still apply theme styles across the page.
- **TODO:** Decide the product data source and loading/testing approach; refine store selectors and UI ownership before implementation.

## 2026-12-23 — Choose local product data

- **Did:** Recorded the product data source; no product files or loading code were added.
- **Options considered:** FakeStore API vs local `products.json`, considering realism, network availability, deterministic testing, and control over sample data.
- **Decision & justification:** Local `products.json` — “I don’t want to overcomplicate things. Using local data should be more stable when there are network issues, and I can use my own mock products and descriptions.”
- **Concepts explained:** A local source avoids network variability; tests can use controlled product fixtures.
- **TODO:** Define the product type and exact Zustand state shape, then add a small local dataset and build the store incrementally.

## 2026-12-23 — Choose product state representation

- **Did:** Recorded how products will be represented in the Zustand store; no implementation code was added.
- **Options considered:** An array, an ID-keyed record, or an ID-keyed record plus an ordered ID list, weighed against display order, lookup/update needs, and the ID-based cart model.
- **Decision & justification:** ID-keyed record — “This seems simpler because I’ll use local JSON. For now, I don’t see a need for an additional array of IDs. If I used a fake API, I might add a product-ID array to preserve display order, but I think that would be redundant here.”
- **Concepts explained:** A keyed record enables direct lookup by product ID; an ordered ID list is useful only if a separate ordering requirement needs to be represented.
- **TODO:** Define product fields and cart state/actions, then implement the local data and store in small steps.

## 2026-12-23 — Sketch the Product model

- **Did:** Recorded a proposed product shape for the local data; no JSON or TypeScript implementation was added.
- **Options considered:** Use `img` or the more explicit `imageUrl` field name, considering readability at call sites.
- **Decision & justification:** Proposed fields are `id`, `title`, `description`, `price`, and `img`, matching the planned product card (image, short name, description, price, and add-to-cart controls). The `img` name is provisional; the naming decision is deferred until the model is implemented.
- **Concepts explained:** The ellipsis in the sketch is placeholder notation, not valid JSON syntax.
- **TODO:** Revisit the image field name, then define the TypeScript `Product` type and local JSON fixture.

## 2026-12-24 — Finalize image field and theme persistence

- **Did:** Resolved the provisional product image field name and implemented the theme provider with localStorage persistence, a runtime theme guard, and a memoized context value.
- **Options considered:** Keep `img` or rename it to `imageUrl`; persist the theme in localStorage or reset it to a default on reload.
- **Decision & justification:** Rename the field to `imageUrl` and persist the theme — “I want to save my preferred theme in localStorage, so I need some infrastructure for type narrowing now. I’ll need type guards for fetched data later, too.”
- **Concepts explained:** TypeScript types do not validate runtime JSON; type guards can narrow parsed values before the app uses them.
- **TODO:** Add focused tests for theme validation/persistence and mount the provider in the app before adding the header toggle.

## 2026-12-24 — Refine product image field name

- **Did:** Updated the Product model and most fixture entries to use `imgURL`.
- **Options considered:** Keep the previously selected `imageUrl` or use `imgURL`, considering clarity and consistent naming between the TypeScript model and JSON.
- **Decision & justification:** Use `imgURL` — the student said it is more explicit and clear.
- **Concepts explained:** Object property names must match exactly when reading product data.
- **TODO:** Change the first product's remaining `img` property to `imgURL`, then validate the fixture and image paths.

## 2026-12-24 — Add theme styling and SVG icons

- **Did:** Added theme colors selected by the `data-theme` attribute, applied from a wrapper inside the theme provider, and used the SVGR plugin to render the theme icons as components.
- **Options considered:** Use SVGR, build SVG sprites, or include SVG markup directly in components.
- **Decision & justification:** Use SVGR so the icon `stroke` can be styled to change its color, without building sprites or pasting SVG markup into components. Apply the theme attribute through the provider wrapper so the declared theme colors can style the app.
- **Concepts explained:** SVG components expose SVG attributes such as `stroke`; a `data-theme` attribute can select CSS theme variables.
- **TODO:** Add focused tests for theme switching and persistence.
