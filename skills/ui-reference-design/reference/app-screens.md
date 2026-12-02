# App screens

Product UI: dashboards, settings, tables, inboxes, editors, and phone app screens such as onboarding, a paywall or a
checkout.

## Searching for screens

- `kind: app`, and `device` to match the request: `phone` for a phone app, `desktop` for a desktop or web app.
- One query for the look of each direction, then queries for the screens you need that it did not bring back.
- Phone references include screens captured inside real apps. A flow ("onboarding", "paywall") can come as two or
  three steps of one app: `get_screen` gives the `flow` and the `os`. Design the same steps.
- Read each reference as `pages.md` says ("Reading a reference"): device first, the taste and never the content, two
  or three specific decisions, exact values from the notes. For sizes on a phone screen, scale the picture's width to
  390 px. Android captures are 411 dp wide, so multiply a size in dp by about 0.95 to get px.

## The screens

- **Decide the list once:** the screens the person named, else the three to five key screens of the product, named by
  purpose ("Today", "Capture proof", "Streak"). A request for one flow is one direction with its steps; a request for
  options is two or three directions, each with the same screens, so they compare screen by screen.
- **One screen, one view.** Each screen is its own route, component or file at the device size: desktop 1440 × 900,
  tablet 834 × 1112, phone 390 × 844. Never stack several screens in one view or draw a row of phones in one page.
- **A real app shell**, exactly the device's height, with real navigation chrome: a sidebar or top bar; on a phone, a
  tab bar and the safe areas. Content that is longer scrolls inside the screen; the screen itself never grows.
- **One product across the screens:** the same tokens, type scale, components and navigation on every screen, so they
  read as a flow. In a standalone build, every screen's file carries the same head and styles.

## Making them good

- **Realistic, specific data:** believable names, amounts, dates and statuses with natural variety. Never "Item 1".
- **Calm density:** 13 to 14 px UI text on desktop, a compact but consistent spacing scale, aligned columns,
  right-aligned tabular numbers, clear selected, hover and empty states, one primary action per view.
- **Charts** drawn in SVG (or the project's chart library) with real axes, labels and a restrained palette. No fake
  gradient blobs.
- **The reference's interaction patterns**, not just its colours: its navigation model, table treatment, filters and
  density.
- A status bar on phone screens is optional, but the same on every screen of a direction.

Then follow `craft.md` (the quality bar, imagery, building in the project, checking) and, for motion, `motion.md`.
