# Craft

Everything here is a default. Anything the person explicitly asks for (a style, an effect, a layout, a colour) wins.
Headings marked (web) are for web pages and web apps; the rest hold in any stack.

## Quality bar

Avoid the generic AI look.

- **No stock patterns.** Any section a real site for this product would have is allowed (pricing, FAQ, testimonials
  and logo strips too, when this product's real site would carry them; none is required). Build each from a
  reference of that type where you found one, else in the page's look. Never fall back on the habitual layout: no
  three pricing tiers with a "Most popular" pill, plain FAQ accordion, centred quote with initials, three icon cards
  or "centred hero with a gradient blob", unless a reference genuinely calls for it.
- **Real hierarchy.** One dominant element per section. Take each section's type sizes from its reference (see
  "Reading a reference" in `pages.md`), not one medium scale everywhere. Tight tracking on display type; body text
  at a comfortable measure (55 to 75 characters).
- **Labels.** An eyebrow or kicker over a heading only where its reference uses one. Numbering ("01 —") only for a
  real sequence. No decorative monospace metadata lines.
- **Deliberate colour.** A restrained palette: one accent at most unless the direction is "bold". Real neutrals. No
  purple-to-pink gradients by reflex, no random glows.
- **Not the new default either.** Warm off-white paper with a serif display face has become the safe "tasteful"
  choice, and so the new generic look. Use it when the product and its people call for it (or its brand already is
  that), never because nothing else was decided. Work the look out from who the product is for, and search for that.
- **Specific, believable copy**, written for this product, and short. No lorem ipsum, no "Revolutionize your
  workflow", no contrarian asides, no "actually", no cute closers. Sample names, companies and figures are invented
  to fit the product and its place, never reused across options, never generic placeholder companies.
- **Spacing.** Generous and consistent, on an 8 px rhythm. Align everything to a grid. Vary the rhythm between
  sections.
- **Product UI.** When the product is software, show a convincing piece of the actual product built in code (tables,
  charts, inboxes, editors), not a stock photo. On a page, a section that shows the product shows one magnified
  moment (UI text at least 14 px), cropped or faded at the edges, on a backdrop like the reference's; not a full
  mini dashboard.
- **No miniature UI doodles.** Don't stand in for a screen or a style with a tiny drawing of UI (grey bars for text,
  pills, dots, a squiggle for a chart) too small to read. Use a real photo, real type (a specimen, a big numeral, a
  word) or real UI at a size where its text reads.
- **No idle loops.** Cards, chips, badges and mascots don't bob, sway, drift or float in place. Motion answers the
  person (hover, focus, scroll, a click) or plays once. The exceptions: a looping demo of the product doing its job,
  a reference's signature effect, or a loop the person asks for.
- **Details that signal craft:** consistent radii, 1 px borders at low contrast, real icons (inline SVG or an icon
  set the project already uses, else Lucide), tabular numbers for data, hover and focus states, a real footer.

## Imagery

In order of preference:

1. The person's own assets: their logo, their photos, files in the project. Always use them.
2. Product UI built in code, and type-led composition: big numerals, pull quotes, colour fields, real data.
3. Stock photos you already know, from Unsplash (`https://images.unsplash.com/photo-<id>?w=<px>&q=80&auto=format`,
   sized to the slot), matching the reference's photographic style (light, crop, palette). Check each one in your
   render and swap out any that doesn't load or shows the wrong subject (a specific dish, place or product goes wrong
   most often). Credit them in the footer: Photos from Unsplash, linked to `https://unsplash.com`.
4. Only where no photo fits (the person's own photo, a product shot, a person doing something), a clean placeholder:
   a toned block or soft gradient at the right aspect ratio, with a small caption if it helps. It should read as "a
   photo goes here", never as a drawn stand-in.

Never use a yum screenshot or clip in what you build, and never hotlink another site's assets (the stock photos
above aside). References are for study.

**No drawn illustrations**, in any medium. Don't draw people, faces, hands, animals, objects, mascots or scenes in
SVG, CSS shapes or canvas. That includes glossy spheres and orbs (a circle shaded with an off-centre radial gradient),
clouds or hills built from circles, and characters assembled from shapes: drawn figures read as generic AI art.
Scenery and atmosphere come from a real photo, otherwise from flat colour and type. SVG and CSS shapes are for icons,
logos and marks, charts, maps and diagrams, and simple flat geometric shapes or patterns. A logo the person describes
is drawn as described, flat. Draw an illustration only when the design can't work without one (a product about
illustration, a diagram of how something works) or the person asks for it.

## Responsive (web)

Every web design works at desktop (1440), tablet (834) and phone (390) from the first version.

- Mobile first: the base styles are the phone layout; wider breakpoints add the wide layout. In Tailwind, for
  example: `grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`, `text-4xl md:text-6xl lg:text-[96px]`,
  `px-5 md:px-10`, `flex flex-col lg:flex-row`.
- Nothing wider than the screen: containers are full width with a max width and centred; images and media scale
  with their container. No fixed width or min width above 360 px without a wide breakpoint.
- Navigation collapses on a phone: logo, one primary action and a menu button.
- Big display type scales down (`clamp()` or responsive sizes) and long words wrap. Body text at least 15 px.
- Multi-column sections stack; side-by-side hero art moves below the copy; bento and collage grids become one or
  two columns.
- Tables and dense data scroll sideways inside their card, or stack into cards on a phone. App sidebars become a
  top bar or bottom tab bar.
- Touch targets at least 44 px tall on a phone. Nothing scrolls the page sideways.
- Pages don't rely on `100vh` for their layout height; use explicit minimum heights. App screens are the exception
  (see `app-screens.md`).
- Phone-only app designs don't need a desktop layout.

## Keep it light (web)

Anything that moves must stay smooth on a real visitor's laptop or phone. Performance never means a plainer design:
build the same effect the cheap way.

- Each animation frame should take a few milliseconds of work, not tens.
- Draw once, then move the result. A loop that redraws hundreds of items every frame (characters, particles, shapes,
  grid cells) is the usual cause of a slow page. Render what doesn't change once (to an offscreen canvas, an image
  or an element), and each frame only move, rotate or fade it.
- Prefer CSS animation of `transform` and `opacity` to a script loop.
- A `requestAnimationFrame` loop stops when its element is off screen (IntersectionObserver), does no layout reads or
  DOM writes per frame that it can do once, and creates no objects, gradients or strings per item per frame. No
  `setInterval` animation.
- Cap any `<canvas>` at a devicePixelRatio of 1.5 and at the size it is shown. A few hundred moving items at most on
  a 2D canvas; more belongs in a shader or a pre-rendered image.
- Large `filter: blur()`, `backdrop-filter` and `mix-blend-mode` layers stay still: don't animate them or move things
  under them every frame. Glows are soft radial-gradient backgrounds, which look like a large blur and cost far less.
- Glass (`backdrop-filter`) and heavy effects: check the render. If an element comes out blank or broken, fix its
  structure (a wrapper, say) rather than dropping the effect.

## Building in a project

When there is a project, the design is for that real product.

- Read it first: what the product is, its stack, its colours, fonts, radii, spacing, components and copy tone, and
  its logo.
- Build in its stack, with its real tokens and components. App screens look like the next screen of that product,
  not a new brand. On a marketing page, keep its colours, logo and tone, and match its components wherever its own
  UI appears; references still guide type scale, imagery and effects there, and the product's dense UI sizing
  doesn't apply.
- Put the product's context (what it is, its look) in your search queries. References guide layout, composition and
  craft; don't take their palette or fonts when they conflict with the product's, unless the person asks for a new
  direction or a rebrand.
- Options differ in layout, hierarchy and composition, not in brand.
- Change only what the request is about. Don't refactor or restyle the rest.
- Native projects (SwiftUI, Jetpack Compose, Flutter, React Native): the same method, in the project's own UI
  framework and its conventions. The (web) rules don't apply; their intent does (no overflow, readable sizes, real
  touch targets, smooth motion).

When there is no project, make one self-contained HTML file:

- `<!doctype html>` with `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Tailwind from its CDN (`<script src="https://cdn.tailwindcss.com"></script>`, with an inline `tailwind.config` if
  needed) and/or a `<style>` block. Fonts from Google Fonts. Icons as inline SVG or Lucide from a CDN.
- No build step, no external JS frameworks, no forms that post anywhere.
- Design the full page, top to bottom.

## Checking

Look at what you built before you hand it off.

- **When you can render it** (a browser or screenshot tool, a dev server you can open, a simulator for a native app):
  look at it at desktop width and at 390 px (web), section by section, top to bottom. Hold each section against its
  reference at full size: do the type sizes, spacing, density, imagery and the signature detail match that level?
  Does embedded product UI read as a real product rather than a wireframe? Does an effect look real, or like a stand
  in? Then fix overflow, clipped text, low contrast, broken images, awkward empty space, misaligned grids, anything
  that scrolls sideways at 390 px, and anything that looks generic. Make up to two fix passes, and look again at
  each section you changed.
- **No browser tool, but a shell?** Chrome or Chromium can take the screenshot for you, headless:
  `"<path to Chrome>" --headless=new --hide-scrollbars --window-size=1440,4000 --screenshot=/tmp/page-1440.png file:///<abs path>/page.html`,
  then the same at `--window-size=390,6000`. Write the PNGs outside the project (as here) and delete them when you
  are done. Open them and look. (On a Mac, Chrome is `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.)
  A tall window stretches full-height (`100vh`) sections, so judge those from a 1440×900 shot. The usual slips it
  catches: a broad selector shrinking a numeral, a clipped headline, a section that overflows at 390 px.
- **When you can't render it:** read your code against the quality bar above, and say in your hand-off that the
  render was not checked.
