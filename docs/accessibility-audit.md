# Accessibility audit

Date: 6 December 2026
Target: WCAG 2.2 Level AA (including applicable Level A criteria).
Scope: the current local, single-page React application at `/`, including navigation,
engineering, accessibility services, music, artist relationships, and contact links.

Status: automated checks pass; full conformance has not been established.
This document is an internal engineering record, not a certification or public
conformance statement. Re-evaluate the production build and future content changes.

## Changes

- Retained the skip-to-content link, focusable main landmark, visible focus
  outlines, and reduced-motion handling added earlier.
- Made the fixed desktop navigation background opaque so contrast does not depend
  on underlying page content.
- Allowed navigation to wrap and enter normal document flow on small screens,
  preventing overlap when text grows. Added a direct Accessibility navigation link.
- Added safe word wrapping for long text and reduced featured-card padding on
  narrow screens.
- Used the shared muted text color for the About label.
- Added scroll clearance for focused links and a forced-colors focus treatment.
- Gave the labelled process block a semantic section element rather than a generic div.
- Simplified the availability line to normal inline text for predictable wrapping.

## Automated verification

Run `npm run test:a11y`. Tests use Playwright with installed Google Chrome and
axe-core. Install dependencies with `npm ci`; Chrome must be installed locally.
The production build and local preview server start automatically on port 4173. Build and lint separately
with `npm run build` and `npm run lint`.

The suite covers:

- Whole-page axe scans with WCAG 2.0 A/AA, 2.1 A/AA, and 2.2 AA tags at
  320, 768, and 1280 CSS pixels. No automated violations were reported.
  Axe `incomplete` results still require review; passing rules do not cover all
  WCAG criteria. Full results are attached to each scan test in `playwright-report/`
  (open with `npx playwright show-report`).
- No page-level horizontal overflow at those widths. The 320 CSS pixel viewport
  exercises the reflow width corresponding to 400% zoom on a 1280px viewport;
  it does not replace testing actual browser zoom.
- Keyboard skip-link activation moves focus to main; the next Tab reaches Explore.
- Forward Tab traversal through every link at 320px and 1280px, checking focus
  outline and vertical visibility, including clearance below the fixed header.
- A combined 200% root text-size and WCAG text-spacing stress check at 320px,
  asserting no page-level horizontal overflow. This does not establish that all
  text remains readable or unclipped.
- Internal fragment targets exist, and the project CTA contains a mailto address.
  Actual mail delivery and the visitor's email application are outside this test.
- Reduced-motion disables smooth scrolling; forced-colors retains focus outlines.

Source inspection also confirms an English document language, descriptive page
title, one h1, native links, image alt attributes, and decorative service icons
hidden from assistive technology. These checks do not prove the quality of every
accessible name, alternative, or reading order.

## Axe manual-review findings

The process block originally placed `aria-labelledby` on a generic div. It is now
an appropriately labelled section. The remaining contrast review item is the
decorative, `aria-hidden` downward arrow beside “Explore”. It conveys no information
beyond the link text and uses the same high-contrast muted text color against the
page background. It is not an essential non-text control. This finding does not
represent a confirmed failure. Other human evaluation remains necessary below.

## Remaining human evaluation

Do not claim full WCAG 2.2 AA conformance until all applicable success criteria
have been evaluated and the results recorded against the deployed version.

| Area | Evaluation still required |
| --- | --- |
| Screen readers | Test VoiceOver with Safari and NVDA with Firefox or Chrome. Review landmarks, heading navigation, link names, image alternatives, reading order, skip navigation, and contact flow. |
| Keyboard | Human review of logical forward/reverse order, focus appearance, absence of traps, and visibility after in-page navigation in supported browsers. |
| Zoom and reflow | Actual 200% and 400% browser zoom, text-only resize, and WCAG text spacing; inspect every section for clipping, overlap, loss of content, and usable links. |
| Contrast and display modes | Review hover/focus states, forced colors, meaningful graphics, and any axe incomplete contrast results. Logos and decorative borders have different requirements from essential controls. |
| Content | Assess whether image alternatives describe the purpose adequately and headings/link text make sense in context. Review any future embedded audio/video for applicable captions, transcripts, and audio description. Current videos are external links, not embedded players. |
| Touch and responsive behavior | Check real touch navigation, portrait/landscape use, target spacing, and all content at intermediate widths. |
| Full criteria review | Record pass/fail/not-applicable with evidence for every WCAG 2.2 A and AA criterion, including criteria not covered by axe. |

External Spotify, YouTube, Facebook, LinkedIn, GitHub, and artist-profile pages
are not audited here. A clean local scan makes no claim about those destinations.

References:

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C: Understanding conformance](https://www.w3.org/WAI/WCAG22/Understanding/conformance)
- [W3C: Conformance evaluation](https://www.w3.org/WAI/test-evaluate/conformance/)


## Follow-up: redundant album announcements

User VoiceOver testing found that discography links repeated the artist and album
name through both image alternative text and visible card copy. Album images now
have empty alt text because the adjacent artist and title provide their identity.
Each album link derives its accessible name from the visible artist, title, and
credits, with a screen-reader-only suffix for Spotify and new-tab behavior. Visible headings and credits remain
available when reading the page. A regression test checks all five album links.
Actual VoiceOver announcements still need a user retest; browser accessible-name
assertions cannot establish the exact speech produced by VoiceOver.
