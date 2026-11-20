# SVC@SXSW concept sites: build brief

## What this is
We just built five homepage concepts for a client called Venture Forge, each styled after a reference website (A Founders Club, B Soho House, C Joby Aviation, D Partiful, E Telescope). The client now wants the SAME five templates applied to a second brand: Sunday SVC / SVC@SXSW (current site: sundaysvc.com), a free faith gathering inside South by Southwest, March 19–21, 2027 at Huston-Tillotson University, Austin.

This repo (`/home/claude/repo/svc`) is a copy of the Venture Forge app. Your folder `app/<letter>/` currently contains the finished Venture Forge version of your template, and it still imports names from the OLD content file, so it does not compile yet. Your job: convert it to the SVC brand by re-pointing it at the new `lib/content.ts` and reworking sections to fit SVC's content, while keeping the template's design language exactly as it is (fonts, palette, spacing, components, motion, interactions). The result should look like the same designer made a second site in the same template, not like a find-and-replace.

Read first: your existing `app/<letter>/` files (they are the style source of truth), then `lib/content.ts` (the only content source), then `app/_shared/SvcLogo.tsx`.

## Hard rules

### Copy
- Direct and minimal. Never cute, clever or fluffy. Nothing invented by you.
- A section gets ONE plain label that says what it is: "Tracks", "2027 lineup", "Schedule", "Venue", "Impact", "Partners", "Watch", "Next steps". Not an eyebrow plus a clever headline. No subtitle under a label unless it carries needed information.
- Use the text in `lib/content.ts`. You may shorten it. You may not invent facts, numbers, dates, names or quotes. Scripture verses in the content are optional; if used, quote them exactly with their reference.
- No exclamation marks, no em dashes, plain verb button labels ("Give", "Partner", "See the schedule", "Watch").
- Remove every trace of Venture Forge from your folder: text, wordmark, alt text, comments, metadata, class names that mention it are fine to keep only if invisible to users, but prefer renaming.

### Logo
- Unlike Venture Forge, this brand KEEPS its existing logo: the two-piece angled mark plus the letters "SVC". Use `import SvcLogo, { SvcMark } from "@/app/_shared/SvcLogo"` everywhere your template showed a wordmark (header, footer, any big footer wordmark moment). Do not redraw it or set "SVC" in your template's own typeface as a substitute for the logo.
- Variants: `variant="color"` (teal #08babc + yellow #ffdf09 mark, text inherits `color`) or `variant="mono"` (everything in currentColor). Pick whichever sits best on your template's surfaces; make sure the yellow piece has enough contrast (on a pale background prefer mono or put the logo on a dark surface). Size with the `height` prop. `SvcMark` is the mark alone if your template has a place for an icon.
- Where the template had a giant typographic wordmark (for example a full-width footer name), use the logo large, or the mark large beside "SVC@SXSW" set in your display face as plain text. Use judgment; keep it tasteful.

### Content that must appear on the homepage
1. Header with the SVC logo, nav, and a primary CTA (Give or See the schedule).
2. Hero: `brand.tagline`, `brand.dates`, `brand.venue`, `brand.admission`, with `photos.hero` or another strong stage/crowd photo. There is no background video for this brand; where your template used the skyline video, use a photo (a slow CSS zoom is fine).
3. About (`about`).
4. Impact (`impact.stats`).
5. Tracks: the four tracks plus Sunday SVC (`tracks`, `sunday`). This is the heart of the site and takes the place Venture Forge's "Locations" section had in your template: reuse that pattern (cards, list, tabs, carousel) for the tracks. Track colours are provided and may be used as small accents if they fit your palette. The US map does not apply; delete it.
6. Lineup (`lineup`): seven speakers with small headshots (198–420px sources, so keep them small) plus Tedashii, who has no photo (give him a typographic tile).
7. Schedule (`schedule`): four days.
8. Venue (`venue`): name, address, the three points, the five campus places, the black and white campus photo with its required credit line.
9. Watch (`watch`): a selection of the videos as YouTube thumbnails linking out to YouTube in a new tab (no embeds, no autoplay), plus a link to SVC TV. This replaces the recap video section.
10. Next steps (`nextSteps`: Pray, Partner, Give) and the giving note.
11. Partners (`partners`). The logos are WHITE artwork for dark backgrounds: on light surfaces put them on dark tiles or invert them with a CSS filter, and check each one is actually visible.
12. Email updates (`newsletter`): a simple first name + email form (no backend; prevent default on submit).
13. Footer: logo, links, social, legal, photo credit.
`mission` is optional. Less is more: you do not have to show every event detail.

### Engineering
- Next.js 16 App Router, React 19, TypeScript. You own ONLY `app/<your-letter>/`. Do NOT edit `app/layout.tsx`, `app/globals.css`, `app/page.tsx`, `app/_shared/*`, `lib/content.ts`, `package.json`, or any other letter's folder. Four other agents are converting sibling folders at the same time.
- Keep CSS Modules scoped to your folder and fonts via `next/font/google` in your `layout.tsx`, as already set up. Update the page metadata/title in your layout to SVC.
- Do NOT run `npm install`, `next build`, or start a dev server. A shared dev server with hot reload is running at http://localhost:3100; your page is http://localhost:3100/<letter>. `motion` and `lenis` are installed.
- Plain `<img>` with width/height/alt, `loading="lazy"` below the fold. Assets: `/photos`, `/speakers`, `/logos`. YouTube thumbnails load from `https://i.ytimg.com/vi/<id>/hqdefault.jpg`.
- Responsive 360px to 1920px, no horizontal overflow, reduced-motion respected, visible focus, sensible contrast. Content must be visible without relying on scroll animations firing.
- Delete code you no longer need (map data files, recap video component, unused CSS).
- Type check: `npx tsc --noEmit -p /home/claude/repo/svc`, and fix errors in YOUR folder only (other folders will show errors while their agents work; ignore those).

## How to check your work (required)
- `node /home/claude/scripts/shot/shot.mjs http://localhost:3100/<letter> /tmp/svcshots/<letter>` writes full-page desktop (1440) and mobile (390) screenshots sliced into tiles, and reports horizontal overflow and console errors. Read the tiles with the Read tool. Do at least two full desktop review passes and one mobile pass, and fix anything that looks unfinished, cramped, low-contrast or broken.
- For comparison, the finished Venture Forge version of your template is live at https://venture-forge-iota.vercel.app/<letter> (you can shoot it with the same script). Your SVC page should feel like its sibling.
- Re-read every visible string against the copy rules.

## Final report (keep it short)
Return: how you used the logo, the section order, how you mapped Tracks into the template, anything left out, and known issues.
