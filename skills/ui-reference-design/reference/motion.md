# Motion

## Motion from a reference's clips (web)

Some yum screens carry motion recorded on the live site. `search_screens` says how many clips a screen has
(`motion`), and `get_screen` gives each clip's `kind`, `seconds`, `note` and a `video` link.

When the request asks for motion (animated, an intro or loader, scroll reveals, hover states, loops):

- Open the screens whose clips fit, and read each clip's `note`: what moves, from where to where, how long, the easing
  and the stagger. That note is your art direction. Watch the `video` only if you have a way to; never embed it, link
  it or ship it.
- Rebuild the choreography (timing, easing, stagger) with CSS transitions or `@keyframes`, or the Web Animations API.
  Use GSAP or another library only if the project already uses it.
- Animate `transform` and `opacity`, not layout.
- Use IntersectionObserver for scroll reveals.
- Put every animation inside `@media (prefers-reduced-motion: no-preference)` (or skip it when
  `matchMedia('(prefers-reduced-motion: reduce)')` matches), so the page is complete and readable without it.
- Motion plays once or answers the person (hover, focus, scroll, a click). No idle loops (see `craft.md`, "Quality
  bar").

Without a motion brief, keep interface motion to subtle hover and focus states. A reference's signature effect still
counts as part of its look.

In a native project, rebuild the same timing and easing with the framework's own animation tools, and respect the
system's reduce-motion setting.

## Shader effects (web)

When a reference's look comes from a shader or WebGL, treat that effect as part of its taste.

- Write your own, in raw WebGL with no libraries, in this design's palette. Don't imitate it with stacked gradients
  or SVG, and never copy a site's shader code or assets.
- Two per page at most. Hand-write the fragment shader on a `<canvas>`.
- Cap devicePixelRatio at 1.5, resize with ResizeObserver, pause off screen with IntersectionObserver, draw one still
  frame under reduced motion, and keep a CSS gradient underneath as a fallback.
- Text over it must stay readable.
- A plain glow stays a CSS gradient.
