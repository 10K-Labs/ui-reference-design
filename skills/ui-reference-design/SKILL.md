---
name: ui-reference-design
description: Design or restyle UI (pages, sections, app screens, dashboards) from real, shipped references on yum. Use for any UI design or build, or when yum, references or inspiration come up.
---

# UI reference design

Good UI starts from good references. yum is a search engine for UI inspiration: screenshots of real, shipped websites
and apps, each with written notes on its layout, type, colour and motion. This skill finds the right references on
yum before you design, reads what makes them good, and builds the design to that level, in the project's own stack.

## 1. Is yum connected?

You need yum's tools: `search_screens`, `get_screen`, `more_like_this`, `list_collections` and `get_collection`.

If they are not available, read `reference/setup.md`. Ask the person first, in one line, showing the exact command or
file change ("yum isn't connected here. Shall I add it? I'd run: ..."). Only on a yes, set it up. Then tell them
what is left for them (signing in, often a restart) and stop. Design once they say yum is connected, or without
references now if they ask you to.

## 2. The workflow

Every time you design or restyle something:

1. **Read first.** In a project, read what the product is, its stack, tokens, components and copy tone
   (`reference/craft.md`, "Building in a project"). Decide the device from the request and say it in a line: a phone
   app is a phone (390 × 844); a tablet app a tablet (834 × 1112); desktop and web apps and websites are desktop
   (1440 wide). An everyday personal app usually means a phone; a team admin dashboard, desktop. A landing page for a
   phone app is still a website. Keep an existing design's device. If it is still unclear, make a responsive desktop
   design.
2. **Plan your searches, then search.** Write every query down before the first. One `search_screens` call is one
   query and one search; the same query again is not counted again. One query for the look and feel of each
   direction, in plain words, taken from this product and the people it is for (a dev tool, a kids' app and a law firm
   should not get the same look; `reference/pages.md` shows how far apart they can be); then the section types or
   product UI the design needs. Set `kind` (website or app) and
   `device` (desktop or phone), and `limit` 20. Put the product's context in the query when it is a real product.
   Run the searches one at a time, never several at once: each answer can change the next (a refusal, few searches
   left, or a first search that already covers what the second was for).
3. **Choose, then open.** Pick from the thumbnails and notes, then `get_screen` the few worth studying, about three to
   six (each one is a picture in your context). Different sites; for options, different looks. Use `more_like_this`
   only when one screen is right and you need its kind from another site. It counts as a search.
4. **Read them.** From each reference, name the two or three decisions that make it specific: a layout move, a type
   choice, a detail you would not have thought of. Write a short art direction with exact values: the hex palette, the
   type families, sizes and tracking, the spacing, the one signature detail.
5. **Build it**, in the project's stack, or as one self-contained HTML file when there is no project.
   Pages: `reference/pages.md`. App screens: `reference/app-screens.md`. Motion or a shader effect:
   `reference/motion.md`. Always: `reference/craft.md`.
6. **Check it** (`reference/craft.md`, "Checking") and fix what falls short.
7. **Hand off.** Say what you built, which device, what to look at first, and the yum screens you drew on, by site and
   type ("References from yum: Raycast hero, Linear pricing, Calm paywall").

## 3. The search budget

yum's free plan has a daily number of searches, shared with the person's own use of yum.design. Spend them with care.

- **Free plan** (a search's answer carries `plan: "free"`, and `searches` with how many are used of the day's limit):
  at most 3 searches for one request. For options, one search per direction first; sections only if searches are
  left. If few are left, use fewer and tell the person.
- **Pro** (no `plan` in the answer): at most 6 searches for one request.
- **A follow-up in the same conversation** ("now the pricing section"): reuse the screens you already opened. At most
  1 more search (2 on Pro).
- `get_screen` is not a search. `get_collection` is not a search either.

## 4. When yum says no

When yum refuses (the day's searches are used, or a feature is Pro's), pass its message to the person as yum wrote
it: it says when searches start over and where Pro is. Do not search again. Carry on with the screens you already
opened, or from first principles, and say that you did.

## 5. The person's saved screens

When the person mentions their saved screens, their references on yum or a collection by name: call
`list_collections`, then `get_collection` to see the screens in one, or `search_screens` with `collection` to search
inside it. Collections are part of yum Pro; if yum says so, pass that on and search the library instead.

## 6. The rules that always hold

- The person's explicit asks win over every default in this skill.
- Copy the taste, never the content: no logo, brand name, copy or photo from a reference.
- Never put a yum screenshot or clip in what you build, and never link to one from it. References are for study.
- One dominant element per section; type sizes taken from the reference, not one medium scale everywhere.
- A restrained palette with real neutrals; one accent unless the direction is bold.
- No drawn illustrations: no people, mascots, orbs or scenes in SVG or CSS.
- Specific, believable copy written for this product. No filler, no lorem ipsum.
- Avoid the generic AI look: warm off-white with a serif headline by default, centred hero with a gradient blob,
  three icon cards, three pricing tiers with a "Most
  popular" pill. The full list is in `reference/craft.md`.

## 7. Options

When the person asks for options or directions, build two or three, one after another. Each has its own references,
its own art direction and its own sample content: a genuinely different layout, type pairing and colour strategy, not
one template reskinned. Name each ("Editorial calm", "Bold grid") and say which you'd pick.

## 8. Where to read more

- `reference/setup.md`: connecting yum, for each agent, and what to tell the person.
- `reference/pages.md`: landing pages and websites; reading a reference; planning a page section by section.
- `reference/app-screens.md`: dashboards, settings, tables, inboxes, phone app screens and flows.
- `reference/craft.md`: the quality bar, imagery, responsive layout, keeping it light, building in a project, checking.
- `reference/motion.md`: motion from a reference's clips, and shader effects.
