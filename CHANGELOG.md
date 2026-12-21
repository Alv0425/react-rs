# Decision log — Character Catalog (Task 2)

## 2026-12-16 — Router choice

- **Did:** Recorded the first routing decision gate; no implementation changes were made.
- **Options considered:** React Router or TanStack Router. Criteria: nested layouts and Outlet support, params and search params, data-loading model, bundle/learning cost, and compatibility with later state/query choices.
- **Decision & justification:** Deferred by student — they need time for research and will make the decision tomorrow.
- **Concepts explained:** The routing library choice is a design decision and must be made before adding routes or router-dependent code.
- **TODO:** Revisit tomorrow after reading the React Router sections in docs/router.md and, if desired, the TanStack Router documentation; then record the student's choice and one-line justification.

## 2026-12-17 — Router choice resolved

- **Did:** Recorded the student's final choice for React Router; no application implementation changes were made.
- **Options considered:** React Router or TanStack Router. Criteria: nested layouts and Outlet support, params and search params, data-loading model, bundle/learning cost, and compatibility with later state/query choices.
- **Decision & justification:** React Router fits the task's nested layouts and URL params, it has good documentation, and seems quite simple for further testing.
- **Concepts explained:** React Router provides the nested layout and URL navigation APIs used to make routing state shareable and testable.
- **TODO:** Decide between data and declarative React Router mode before configuring routes.

## 2026-12-17 — React Router mode

- **Did:** Recorded the student's choice of React Router data mode; no application implementation changes were made.
- **Options considered:** Data mode versus declarative mode. Criteria: app size, where loading and error handling live, testability, and whether route-level fetch APIs fit the component plan.
- **Decision & justification:** I have already read about data mode and declarative mode. Data mode won't make the app heavier because both modes use the same core, but it allows loaders and moves fetching logic out of components instead of relying on useEffect plus useState in declarative mode. In data mode, fetching starts before the component renders through the outlet, and it handles fetching errors smoothly.
- **Concepts explained:** Data mode can use loaders and RouterProvider to coordinate route-aware fetching and errors; declarative mode generally fetches inside components.
- **TODO:** Choose the URL schema for pagination, search, and selected detail before adding routes.

## 2026-12-17 — URL schema

- **Did:** Recorded the student's URL-state design; no application implementation changes were made.
- **Options considered:** Search params for all catalog state, nested detail routes with query params, or separate path segments for page/search/detail. Criteria: shareable links, back/forward behavior, and matching visible state with the URL.
- **Decision & justification:** Use a nested route with the character detail ID in a route param and page/search in query params. A query-param schema keeps pagination, search, and detail state shareable and easy to read together.
- **Concepts explained:** Route params identify the selected character, while search params hold changing list filters and pagination without making them part of the detail resource path.
- **TODO:** Sketch the route/component plan, then add React Router and the nested layout in one small slice.

## 2026-12-17 — Route and data plan

- **Did:** Recorded the student's route/component plan; no application implementation changes were made.
- **Options considered:** Route structure and data ownership were compared at a high level, while keeping React Router data mode and the nested detail URL schema.
- **Decision & justification:** Build a shared layout at `/` with an `Outlet`, a catalog route with query-param pagination/search loading, a nested `/characters/:id` detail loader, `/about`, and `*` 404 handling; then organize loading and errors around those routes.
- **Concepts explained:** A layout owns persistent navigation, the catalog loader owns list state derived from URL params, and the detail loader owns selected-character fetching inside the nested route.
- **TODO:** Add React Router as a dependency and implement the first route/layout slice.

## 2026-12-17 — Routed application shell

- **Did:** Added the React Router dependency and implemented the first data-mode route/layout shell with a shared layout, character catalog, nested detail, About, and 404 routes.
- **Options considered:** This implementation followed the student's recorded nested-detail and query-param decisions; no alternate route structure was substituted.
- **Decision & justification:** Keep `/` redirecting to `/characters?page=1` and put detail at `/characters/:id`, so the initial catalog always includes the required page parameter.
- **Concepts explained:** `Outlet` is the insertion point for child routes, `Navigate` handles the default redirect, and the catalog/detail route hierarchy keeps detail nested beside the list.
- **TODO:** Add API types and route loaders, then make pagination/search/detail behavior URL-driven.

## 2026-12-17 — Unit testing strategy deferred

- **Did:** Recorded the unit testing decision as deferred; no unit test behavior was changed beyond the existing smoke test.
- **Options considered:** Network-mocked component route tests, loader logic with RTL route rendering, or a small unit suite with mostly E2E. Criteria: coverage thresholds, route/pagination/detail behavior, and network mocking.
- **Decision & justification:** Deferred by student — revisit after app implementation.
- **Concepts explained:** Unit tests can isolate route rendering and network-dependent loaders, with E2E reserved for user-visible journeys.
- **TODO:** Define and implement the unit test scope after the application behavior exists.

## 2026-12-18 — API response validation

- **Did:** Added runtime type guards for character, paginated-character, and API error responses; fetch results are treated as `unknown` until validated, and non-OK responses use the API error guard.
- **Options considered:** Trusting a TypeScript assertion versus validating untrusted JSON at runtime; no broader alternatives were discussed.
- **Decision & justification:** The student chose type guards for response data and an error response type, saying they were thinking “to add typeguards for response data and add response type for errors.”
- **Concepts explained:** TypeScript types do not validate fetched JSON at runtime; a type guard checks its shape and safely narrows `unknown`.
- **TODO:** Focused type-guard tests and fetch-helper tests were added in subsequent steps.

## 2026-12-18 — Type-guard tests

- **Did:** Added tests for valid and invalid character, paginated response, and API error objects, including malformed nested fields and null values.
- **Options considered:** Focused tests for the type guards now, with fetch-helper tests as a later step.
- **Decision & justification:** The student chose to add the type-guard tests now and plans to test fetch helpers later.
- **Concepts explained:** Guard tests check both accepted response shapes and rejection of malformed data before it is treated as typed.
- **TODO:** Add route and component tests after those behaviors are implemented.

## 2026-12-18 — API helper tests

- **Did:** Added tests for both fetch helpers covering valid payloads, query construction, API error messages and fallback errors, and invalid response payloads.
- **Options considered:** Test the API service functions with mocked fetch responses while using real response guards.
- **Decision & justification:** The student chose to add fetch-helper tests before moving on to layout work.
- **Concepts explained:** Mocked fetch responses let the tests verify service behavior without making live network requests; the successful payload tests exercise the real guards.
- **TODO:** Organize the shared layout next; add route/component tests as those behaviors are implemented.

## 2026-12-18 — Character detail URL shape

- **Did:** Changed the nested character detail route from `/characters/character/:id` to `/characters/:id`.
- **Options considered:** Keep an explicit `character` segment in the detail path, or use a direct nested `:id` segment under `/characters`; criteria included URL clarity, unnecessary depth, future saved or liked character routes, and route consistency.
- **Decision & justification:** The student chose `/characters/:id` because it avoids unnecessary depth for the current task and can be applied consistently to a character detail resource.
- **Concepts explained:** Nested routing can use a parent collection path plus a dynamic child ID; an extra static segment adds hierarchy but is not required if `:id` clearly identifies a character.
- **TODO:** Preserve catalog page/search parameters when opening and closing details; add route tests as the master-detail behavior is implemented.

## 2026-12-18 — Shared layout preparation

- **Did:** Organized the page and component folders, prepared the shared layout with a header and `Outlet`, added catalog/About navigation and initial header styles, simplified the nested character detail route to `/characters/:id`, and fixed the header formatting.
- **Options considered:** A shared layout for persistent navigation, and a direct character ID segment versus the deeper `/characters/character/:id` path.
- **Decision & justification:** The student chose the shared layout composition and `/characters/:id`; the shorter detail path avoids unnecessary URL depth for the current task.
- **Concepts explained:** The shared layout outlet renders the selected page, while the catalog outlet can render a nested detail view beside the list.
- **TODO:** Start the catalog page layout and character card; preserve page/search parameters when opening or closing details.

## 2026-12-18 — Catalog and card plan

- **Did:** Planned the catalog page as a decorative banner/header, search and filter controls, character grid, pagination block, and nested `Outlet` container. Planned a character card showing the character's name, image, and status.
- **Options considered:** Prepare the visual structure and card first, or implement fetching alongside them.
- **Decision & justification:** The student chose to prepare the layout first and add fetching afterward.
- **Concepts explained:** The catalog's nested `Outlet` is where the character detail route can render alongside the catalog content.
- **TODO:** Implement the catalog layout and character card; finalize which character fields the filter select will use.

## 2026-12-19 — Catalog layout checkpoint

- **Did:** Built the catalog's visual shell with mock character data: banner, search and filter controls, responsive cards/grid, pagination, and nested detail panel. API helpers and response guards exist, but route data loading is not connected yet.
- **Options considered:** Complete the visual layout with mock data first, or build the layout and fetching together (recorded in the previous entry). React Router data mode and loaders were selected earlier.
- **Decision & justification:** Continue with the previously chosen sequence; the student is now moving from the mock layout to data loading.
- **Concepts explained:** Reviewed the responsive layout; no new data-loading concepts were covered in this checkpoint.
- **TODO:** Connect the existing API helpers to route loaders, replace mock results, add loading/error UI, then revisit the deferred unit-test strategy and decide E2E scope.

## 2026-12-19 — Rate-limit search behavior

- **Did:** Confirmed the search form currently makes requests after submit/URL navigation; no debounce or 429 handling was implemented in this discussion.
- **Options considered:** Keep explicit-submit search or switch to live search with debounced URL updates; weighed request frequency, URL/back-forward behavior, and interaction style.
- **Decision & justification:** Keep explicit-submit search and use `Retry-After` handling to prevent request spam — “i agree with your points: i will just add retry-after handler to prevent spam”.
- **Concepts explained:** A debounce only helps when changes trigger requests while typing. `Retry-After` is server guidance for when a client may retry after a rate limit; it does not prevent the original request.
- **TODO:** Decide whether 429 should show a cooldown/manual retry or schedule a retry, based on the actual response header; add focused tests for the chosen behavior.

## 2026-12-19 — 429 manual retry behavior

- **Did:** Recorded the chosen user-facing behavior for rate-limit responses; no implementation changes were made.
- **Options considered:** Show a cooldown and block requests, retry once automatically after the indicated wait, or offer a manual retry after the wait; criteria included user control, avoiding request bursts, and implementation complexity.
- **Decision & justification:** Offer manual retry after the wait because “i think it will be the most safe variant.. and it gives maximum control for users”.
- **Concepts explained:** The observed 429 response does not include `Retry-After`, so the server has not supplied a retry delay.
- **TODO:** Decide what the manual retry should do when `Retry-After` is absent, then implement the chosen policy and test both header-present and header-absent responses.

## 2026-12-19 — 429 fallback cooldown

- **Did:** Recorded the fallback policy for 429 responses without `Retry-After`; no implementation changes were made.
- **Options considered:** Allow immediate manual retry, apply a client cooldown, or show the message without a retry button; weighed user control, repeated-request risk, and an arbitrary wait duration.
- **Decision & justification:** Use a five-second client cooldown, disable the search bar, and show a countdown because it “will prevent re-trigerring of 429error” and “provide clear countdown for user”.
- **Concepts explained:** The five-second value is a client fallback only; a server-provided `Retry-After` value supplies the wait when present.
- **TODO:** Implement the 429 response policy and countdown, then test both `Retry-After` and missing-header cases.

## 2026-12-19 — Cooldown state ownership

- **Did:** Recorded where the 429 cooldown behavior will be encapsulated; no implementation changes were made.
- **Options considered:** Keep timer state in `SearchBar` or extract a custom hook; weighed reuse, testability, and abstraction overhead.
- **Decision & justification:** Extract a custom hook to move logic out of the UI component and make it easier to test.
- **Concepts explained:** A custom hook can encapsulate the cooldown timer/state while the component renders the disabled controls and countdown.
- **TODO:** Implement the hook and its focused tests, then connect it to the API's 429/`Retry-After` result and the search UI.

## 2026-12-20 — Character detail data and ID validation

- **Did:** Connected the nested character route to a detail loader, returned either character data or an `{ error }` object from the detail fetch helper, and rendered both outcomes in the detail panel. Added digit-only, positive safe-integer validation for the route ID. The character image has its own loading indicator.
- **Options considered:** Throw fetch failures for route-level error handling or return an error object for the detail UI to display; validate the route parameter's digit format and its numeric range.
- **Decision & justification:** Return error objects “so i can display errors for users.” Leading-zero IDs are accepted because “seems its acceptable.”
- **Concepts explained:** Route parameters arrive as strings; digit syntax and safe-integer checks apply to different representations. Type guards distinguish character data from an API error result.
- **TODO:** Add a visible state for the detail API request itself (separate from image loading); rerun build/lint after the unused imports were removed; update detail-fetch tests to expect returned error objects when returning to the testing phase.

## 2026-12-21 — About and not-found page layouts

- **Did:** Updated the About page with author and project information plus external links, including a direct link to `https://rs.school/courses/reactjs`, and added a designed 404 page with a router link back to the catalog. `pnpm build`, `pnpm lint`, and `pnpm format` passed.
- **Options considered:** No alternative page layouts were discussed during this progress check.
- **Decision & justification:** Unresolved (not student's call) — the student reported the layout update; its design rationale was not discussed.
- **Concepts explained:** The 404 page uses router navigation to return to the catalog; the About page presents author and project details.
- **TODO:** None.

## 2026-12-21 — SVG icon approach

- **Did:** Added `vite-plugin-svgr`, registered it with Vite, added its client types, and imported `portal.svg` and the catalog background SVG as React components. The header styles the portal icon's stroke. `pnpm build` and `pnpm lint` passed; `pnpm format` reports six files needing formatting.
- **Options considered:** Handwritten SVG components in TSX, SVGR-imported SVG files, or a sprite referenced with `<use>`; weighed keeping SVG markup in separate assets, reuse, stroke styling, and build path handling.
- **Decision & justification:** Use SVGR-imported React components because “i dont have svg sprite yet and prefer using first option”; the student also wants to control stroke colors in buttons.
- **Concepts explained:** SVGR imports a separate SVG asset as a React component; `<use>` references a symbol in a sprite and is a different technique. CSS/props can control stroke only when the SVG paths expose a controllable stroke.
- **TODO:** Format the six reported files; visually confirm the icon and hover stroke in the browser. Unit tests remain deferred; E2E coverage is tracked in the later Playwright entry.

## 2026-12-21 — E2E API mocking strategy

- **Did:** Recorded the E2E network strategy; no test files were changed.
- **Options considered:** Mock core journeys and retain one live API smoke test, mock every E2E API request, or keep all E2E requests live. Criteria: deterministic user journeys, real-service coverage, and fixture maintenance. Reading: Playwright network mocking docs and `docs/TASK.md` Feature 9.
- **Decision & justification:** Use a hybrid strategy because “the core tests won't depend on delays from the live api that occur when rate limits are exceeded.”
- **Concepts explained:** Playwright can intercept matching requests and provide controlled responses, so journey tests can use known data while a separate smoke test still contacts the service.
- **TODO:** Completed in the Playwright E2E coverage entry below: core journey mocks and a separate live API smoke test are present.

## 2026-12-21 — E2E mock organization

- **Did:** Recorded the choice to keep mock handlers inline; no test files were changed.
- **Options considered:** Keep handlers inline in relevant tests or move them into a shared helper. Criteria: repetition, test-data visibility, and helper complexity. Reading: Playwright network mocking docs.
- **Decision & justification:** Keep handlers inline for now “to provide better readability of tests.”
- **Concepts explained:** Inline route handlers make each test's intercepted request and response visible beside its assertions; a shared helper can reduce repetition but adds indirection.
- **TODO:** Completed in the Playwright E2E coverage entry below: inline handlers are used in mocked journeys.

## 2026-12-21 — Playwright E2E coverage

- **Did:** Added E2E coverage for search, pagination (URL, boundary controls, and displayed results), character detail open/close and content, unknown-route 404 and return navigation, About navigation, and the author/course links. Core API-dependent journeys use mocked responses; a separate live API smoke test remains. The full suite passed: `pnpm exec playwright test e2e --reporter=list --workers=1 --retries=0` (8 tests).
- **Options considered:** The task-required user journeys in `docs/TASK.md` Feature 9; hybrid network mocking versus live requests for all journeys; inline mock handlers versus a shared helper. Criteria included deterministic core journeys, a live-service signal, and test readability.
- **Decision & justification:** Continue with the previously recorded hybrid and inline approach because the student chose it so “the core tests won't depend on delays from the live api that occur when rate limits are exceeded.”
- **Concepts explained:** Playwright route interception supplies stable responses for core journeys; locator assertions auto-wait; checking external-link `href` values verifies destinations without navigating away.
- **TODO:** Replace the fixed wait and ineffective CSS-module selector in the live API smoke test; revisit the deferred unit-testing strategy.

## 2026-12-21 — GitHub Pages setup

- **Did:** Diagnosed the deployment failure at `actions/configure-pages@v5`; no workflow changes were made. The tagged `useSearchBar.test.tsx` passed all 6 tests.
- **Options considered:** Enable Pages manually in repository settings, or automate enablement with `enablement: true` and a PAT/GitHub App token with Pages write/admin permissions. Criteria: one-time repository setup versus automation and additional secret permissions.
- **Decision & justification:** Enable Pages manually because “i want just try this way”.
- **Concepts explained:** `configure-pages` returns 404 when the repository has no Pages site; its automatic enablement requires a privileged token, and the failure is separate from the unit test.
- **TODO:** Enable Pages in repository settings with GitHub Actions as the source, then rerun the Pages deployment workflow.
