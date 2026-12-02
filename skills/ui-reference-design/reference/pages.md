# Pages

Landing pages, marketing sites, and the sections of one (a hero, pricing, features, a footer).

## Reading a reference

- **Device and surface first.** A marketing page needs website references; check the thumbnails and the screens you
  open before you follow one. Words about taste ("a training journal") don't turn a landing page into a blog. If the
  matches are thin, use the closest ones you have, or design from first principles; keep the device.
- **Copy the taste, never the content:** spacing rhythm, type scale and pairing, grid and composition, surface
  treatment, image framing, signature details, restraint. Never its logo, brand name, copy or photos.
- **Name what makes it specific**, two or three decisions (a layout move, a type choice, a detail you would not have
  thought of), and bring them into your design on purpose.
- **Light and dark.** If a reference is dark and the design needs light (or the other way round), keep the structure
  and invert the palette.
- **Read the notes.** `get_screen` gives the palette as hex, the typography, the layout, the mood and the style.
  Take exact values from them, and check them against the picture.
- **Type sizes come from the picture.** Measure a size on the picture as you see it, divide by that picture's width,
  and multiply by your page's width (1440 for a desktop page, 390 for a phone). A headline 72 px tall on a picture
  shown 1000 px wide is about 104 px on a 1440 page. On strong pages, display type often runs 96 to 150 px. Don't
  shrink everything to one medium scale.

## Searching for a page

Plan every query before the first (the budget is in `SKILL.md`):

- One query for the look and feel of each direction, in plain words. Work the look out from the product and the
  people it is for, then describe that. Looks should differ as much as products do, for example:
  - a developer tool: "dense dark landing page, near-black, mono labels, product screenshots up front"
  - a family app: "bright playful landing page, saturated photos, rounded shapes, big friendly type"
  - a design studio: "stark swiss grid, black and white, one red accent, huge sans headline"

  These show the range; don't reuse their words. Put the product's context in the query when it is a real product.
- Then queries for the section types the page needs that the first search did not bring back (pricing, testimonials,
  a features grid, a footer), and for any product UI the page shows ("analytics dashboard, light, dense table").
- `kind: website` for marketing pages, and `device` to match: `desktop` for a desktop site, `phone` for a site seen
  on a phone.
- Ask for 20 results, so one search shows a lot. Open the few worth studying with `get_screen`.

## Planning the page

Before you write code, write the plan down (in your reply or your notes):

- **The sections**, top to bottom: whatever a real site for this product would have, in the order and pacing of the
  reference page you follow most. For each section: its job, the one set piece it is built around, what it shows
  (with this product's own sample names, prices and figures), and the reference it follows, by site and type. A
  section with no reference of its own is built in the page's look.
- **The art direction**, in 100 to 200 words, with exact values, not adjectives: the hex palette; the type pairing
  (families, weights, sizes, tracking); spacing and density; how images are treated; the signature detail or effect
  and how you will build it; the headline angle.

Not a hero-heavy blob: every section earns its place.

## Options

When the person asks for options or directions, make two or three, one after another:

- Each has its own references and its own art direction: a different layout structure, type pairing, colour strategy,
  imagery approach and density. On a page, a different set of sections, never one template reskinned.
- Each has its own sample names, prices and numbers.
- Give each a short name ("Editorial calm", "Bold grid", "Soft product").
- In a project, put them where the person can compare them (separate routes or components, or separate files for a
  standalone page) and say which you'd pick and why.

## Building it

- Build section by section, each against its reference at full size.
- Follow `craft.md`: the quality bar, imagery, responsive layout, keeping it light, building in the project, and
  checking. For motion or a shader effect, `motion.md`.
