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

## 2026-12-24 — Sketch the Zustand store contract

- **Did:** Chose to finalize the Zustand store contract next; no store code was added.
- **Options considered:** Continue with the store contract or add theme and persistence tests first, considering which unfinished feature to unblock and what can be verified independently. Reviewed `docs/state-management.md` → Zustand TypeScript / Updating State and `docs/context-api.md`.
- **Decision & justification:** Proceed with the store contract — “store will consist of 2 dictionaries: products and cart. As for actions i will have 1 action for products: setProducts for instance. And few actions for cart: add item, remove item, clear cart. Additionally i will need selectors for total price and total count.”
- **Concepts explained:** Totals and item count are derived selectors; they need not be stored as duplicate state.
- **TODO:** Implement the store using the decided dictionary shapes and existing product interface, then add focused tests.

## 2026-12-24 — Refine cart actions

- **Did:** Refined the planned cart actions; no store code was added.
- **Options considered:** Keep separate add/remove actions or use `setQuantity` for quantity changes, considering how the actions map to adding an item and changing its quantity.
- **Decision & justification:** Use three cart actions: `addItem` to add an item, `setQuantity` to change its quantity, and `clearCart` to empty the cart.
- **Concepts explained:** A `setQuantity` action can represent changing an item's quantity directly.
- **TODO:** Implement the cart actions using the decided quantity rules and dictionary shapes.

## 2026-12-24 — Define quantity boundary behavior

- **Did:** Decided how `setQuantity` handles non-positive and invalid quantity values; no store code was added.
- **Options considered:** Remove an item for a quantity at or below zero, and leave state unchanged for an invalid quantity.
- **Decision & justification:** Remove the item when quantity is `<= 0`; do not change state when the quantity is invalid.
- **Concepts explained:** Quantity validation should happen before updating cart state.
- **TODO:** Implement and test the quantity boundary behavior in the store.

## 2026-12-24 — Define invalid quantity values

- **Did:** Defined invalid values for `setQuantity` and their precedence over the non-positive quantity rule; no store code was added.
- **Options considered:** Treat only NaN and infinities as invalid, or also treat fractional values as invalid; decide which rule takes priority when a value is both non-finite and `<= 0`.
- **Decision & justification:** Treat NaN, infinities, and non-integer values as invalid; invalid values leave state unchanged, taking priority over the `<= 0` removal rule. The student said, “I think it will keep quantity strictly valid.”
- **Concepts explained:** Validate quantity before applying the remove-on-nonpositive behavior.
- **TODO:** Use the existing product interface when implementing the store.

## 2026-12-24 — Specify keyed dictionary shapes

- **Did:** Specified the products and cart dictionary types; no store code was added.
- **Options considered:** Build on the earlier choices of an ID-keyed product record and an ID-plus-quantity cart, rather than using arrays for those collections.
- **Decision & justification:** Use `Record<string, IProductInfo>` for products, keyed by product ID, and `Record<string, number>` for the cart, mapping product IDs to quantities. This builds on the earlier rationale that keyed products simplify lookup and ID-plus-quantity keeps cart data compact.
- **Concepts explained:** JavaScript object keys are strings, so product IDs are represented as string keys in these `Record` types.
- **TODO:** Implement the store using the existing `IProductInfo` fields.

## 2026-12-25 — Validate persisted cart data

- **Did:** Wired `sanitizeCart` into Zustand persist's `merge` option and added a runtime guard for the persisted `{ cart }` shape.
- **Options considered:** Validate in Zustand persist's merge option or use custom localStorage synchronization; discard the whole invalid cart or keep valid entries and remove invalid ones. Considered setup complexity, rehydration timing, and preserving valid entries. Reviewed `docs/state-management.md` → Zustand resources and the persistence middleware docs.
- **Decision & justification:** Use the persist merge option and keep valid entries while dropping invalid ones — “this way it will remove invalid records only.”
- **Concepts explained:** A whole-cart type guard only accepts or rejects the entire cart; retaining valid entries requires checking entries individually while rebuilding the cart.
- **TODO:** Add a persisted-store rehydration test.

## 2026-12-25 — Choose cart persistence tests

- **Did:** Chose to test both the cart sanitizer and persisted-store rehydration; added sanitizer, rehydration, cart-action, and selector tests.
- **Options considered:** Test the sanitizer alone, persisted rehydration alone, or both. Weighed focused filtering coverage against verifying the Zustand persistence integration. Reviewed `docs/README.md` → Vitest/RTL and `docs/state-management.md` → Zustand Testing.
- **Decision & justification:** Test both — “it will allow test more cases faster.. (both integration and sanitizer)”
- **Concepts explained:** Unit tests isolate sanitization; an integration test verifies that the persist merge uses it during rehydration.
- **TODO:** Finish the cart UI and add component behavior tests.

## 2026-12-25 — Plan product and cart UI

- **Did:** Started the planned UI: App calls `setProducts` on mount, Catalog renders products, and each ProductCard selects its own quantity and calls cart actions. Cart UI and component tests are still pending.
- **Options considered:** Keep the page responsibilities in App or split them across focused components; considered state ownership, selective subscriptions, and component testing. Reviewed `docs/TASK.md` Features 3–5 and `docs/state-management.md` → selective subscriptions.
- **Decision & justification:** Use separate Catalog, ProductCard, and Cart responsibilities, with each ProductCard selecting only its own quantity — “I think this will help avoid unnecessary re-renders of product cards.”
- **Concepts explained:** A component can subscribe to just the state it uses; the quantity action is currently named `setItemQuantity`.
- **TODO:** Finish the cart UI and add component behavior tests.

## 2026-12-25 — Defer product loading error-state placement

- **Did:** Deferred deciding where product loading and error state should live.
- **Options considered:** Keep loading/error status in Zustand or return a result from `setProducts` and keep the state in App. Considered whether other components need the status versus keeping loading concerns local. Reviewed `docs/state-management.md` → Zustand TypeScript/Testing.
- **Decision & justification:** Deferred by student — “i havent decided yet where i will display loading indicators and errors..”; revisit how to surface failures now that App triggers product loading.
- **Concepts explained:** `fetchProducts` currently returns an error object that `setProducts` ignores, so the failure path needs an explicit owner before it can be shown.
- **TODO:** Decide loading/error-state ownership; `setProducts` currently ignores fetch errors.

## 2026-12-26 — Implement cart component

- **Did:** Added the integrated cart flyout, cart item rows, quantity controls, item removal, clear-cart action, and live item-count and price totals. The cart uses Zustand selectors and remains visually open or closed through local component state.
- **Options considered:** Read the whole store versus using focused cart selectors and hooks; render cart entries by copying product data versus looking up products from the products dictionary. Considered re-renders, total/quantity derivation, and keeping products as the single source of truth.
- **Decision & justification:** Use focused cart selectors and ID-based cart entries — “I want to keep the cart UI separate and connected to the store, while product details stay in the products dictionary.”
- **Concepts explained:** The cart is rendered as derived UI from `cart` quantities plus `products`; changing a quantity updates the store and the item/subtotal/summary views without duplicating product or total state.
- **TODO:** Add loading and fetch-error state so product failures are visible to the user, then add component and E2E coverage for cart behavior.

## 2026-12-26 — Implement product loading and error state

- **Did:** Added `isLoading` and `error` to the Zustand shop state, updated `setProducts` to set loading and clear old errors before fetching, and returned loading/error/catalog states from the catalog grid.
- **Options considered:** Keep loading and errors local to the catalog or store them in Zustand; show both loading and error indicators simultaneously or render one state at a time.
- **Decision & justification:** Store the fetch status in Zustand and render mutually exclusive states in the catalog — “I added isLoading and error flags in store and showing indicators in catalog grid.”
- **Concepts explained:** The initial fetch sets loading, a successful response replaces products and clears the error, and an error response stops loading and exposes the fetch message. The catalog only renders product cards when neither loading nor an error is active.
- **TODO:** Add loading and error tests, add accessible status/alert semantics, and expand component and E2E coverage.

## 2026-12-26 — Verify catalog component tests

- **Did:** Ran the Vitest suite and confirmed that all catalog component tests pass. The full suite reports 10 passing test files and 57 passing tests.
- **Test coverage checked:** Catalog rendering for loaded, loading, error, and empty states; add-to-cart behavior; and increment/decrement quantity controls.
- **Concepts explained:** Mocked store and selector hooks isolate catalog behavior, so rendering and action calls can be verified without exercising the full persisted store implementation.
- **TODO:** Consider adding a negative quantity edge case or user-interaction assertions for the component tests, then expand E2E coverage for the complete catalog-to-cart flow.

## 2026-12-26 — Choose GitHub Pages subpath approach

- **Did:** Recorded the deployment-path approach; no implementation changes made.
- **Options considered:** Configure the app's asset paths for the existing `/react-rs/state-management/` URL or deploy it at the domain root. Considered whether to keep the current URL and how GitHub Pages serves the build.
- **Decision & justification:** Configure for the existing subpath — “i just want to try fix auto deploy on githubpages.”
- **Concepts explained:** A leading slash in a URL resolves from the domain root; Vite's `base` sets the deployment prefix for built assets.
- **TODO:** Configure the Vite base path, then make the products JSON and image URLs use that base.

## 2026-12-26 — Run E2E at the deployment subpath

- **Did:** Recorded the Playwright URL approach; no E2E configuration changes made.
- **Options considered:** Run Playwright at the deployed subpath or use a separate root-based test build; considered how closely E2E should match the production URL.
- **Decision & justification:** Use the deployment subpath — “thinking it can be fixed in playwright config.”
- **Concepts explained:** Playwright's `baseURL` is prepended to relative `page.goto()` paths.
- **TODO:** Update the Playwright URLs to include `/react-rs/state-management/` and rerun E2E.

## 2026-12-28 — Choose React Router data mode

- **Did:** Recorded the routing library and mode; no implementation changes made.
- **Options considered:** React Router, TanStack Router, or no router; weighed the navigation requirement, setup cost, familiarity, and fit with the rest of the stack. Reviewed `docs/router.md`.
- **Decision & justification:** React Router in data mode — “because it simple to install and configure. I want use it in data-mode.”
- **Concepts explained:** No implementation concepts discussed yet.
- **TODO:** Sketch the shared layout, route pages, and About content before implementing routes.

## 2026-12-28 — Sketch Catalog and About navigation

- **Did:** Recorded the planned shared Header, Catalog-only Cart, and small About page; no implementation changes made.
- **Options considered:** Keep the full Cart shared on both routes, show a compact cart indicator in shared UI, or keep cart UI page-specific; weighed how directly the cart can be observed while navigating and keeping About simple. Reviewed `docs/router.md`.
- **Decision & justification:** Keep the Header shared, show an item-quantity badge there, keep the full Cart with Catalog, and give About a short app description plus a link back to Catalog — “i could add small badge with totals in header, so user will see that te number will persist across navigation.”
- **Concepts explained:** No implementation concepts discussed yet.
- **TODO:** Implement the data-mode routes, shared layout, About page, and header badge; then verify the cart count survives a route round trip.
