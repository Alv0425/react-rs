# RATIONALE
## Why theme is in Context and cart is in the store
I'm using `Context` for theme switching because its global setting that changes rarely. And changing the theme requires a re-render of all components anyway.
As for the cart state, the contents of it changes frequently, because users add / remove items and adjust quantities. Using store (`Zustand` in my case) allows avoid unnecessary re-renders. And logic for cart calculations and data persistence in `localStorage` stays isolated and well-organized.