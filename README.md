# Wix in ChatGPT · New site experience (handoff)

What a person sees when they start a new site from the Wix page in ChatGPT. Every screen and state is a Storybook story, and the same stories are captured into Figma, so design and code match.

- **Figma:** https://www.figma.com/design/bZH2gLLUDOVWPL3kqoFCpH. Page "New site flow": 11 labelled screen frames. Page "Copy and behaviour": one card per screen state with the exact copy and the behaviour to build (same text as the Implementation notes panel in Storybook).
- **Storybook:** `npm install && npm run storybook` (port 6020), or `npm run build-storybook`. Every story has an **Implementation notes** panel (bottom right) with the screen's exact copy and behaviour; add `?plain` to the story URL to hide it and to freeze the streaming text (used for Figma captures). The notes live in `src/stories/notes.ts`.
- **Implementation prompt for Claude:** `IMPLEMENTATION_PROMPT.md` (paste it into Claude Code in the repo you are building in).
- **Clickable prototype (the source of truth for behaviour):** the Create and Manage Home artifact, "New" user, https://claude.ai/artifact/NtfKuCkVwUu7qHEGgWv9bK
- **Scope:** only the new-site experience. The manage side is not in here.

## The flow

| # | Screen | Story | What happens |
|---|---|---|---|
| 1 | Question 1: name | `New site flow / 1 · Name` | Hero above the question. Name field with a streamed placeholder (example names typed one after another, paused while the field has text, static with reduced motion). "I don't have a name yet" skips. The example site takes the name, and shows `<slug>.wixsite.com` as the address, while typing. |
| 1b | Empty submit | `1 · Name · sent empty` | Next on an empty field: inline error under the field, focus stays in the field, `aria-invalid` set. |
| 2 | Question 2: what it is | `2 · What it is` | Free text. Chips (Business first, then Store, Portfolio, Bookings, Blog, Restaurant, Events) fill the field. They stay on one row when they fit, and wrap only on narrow widths. Tapping a chip fills the field ("An online store") and a grey "for ..." streams after it with examples for that kind (Store: handmade candles, vintage clothing...; Tab, arrow right or a tap on it accepts the one on screen; Restaurant examples read "serving ..."; the Bookings chip fills "A business taking bookings"). The suggestions per kind are `PH_FOR` in `lib/site.ts`; story `2 · What it is · chip tapped`. The example site switches to the kind of site described. "Skip for now". |
| 3 | Question 3: what it is for | `3 · What it is for` | Free text. Three suggestions for that kind of site are always shown (no "show suggestions" button). A matching answer sets the main button of the example site. "Skip for now". The last question's button is "Continue in Chat" ("Next" when a domain step follows): it only writes the request into the ChatGPT message box and shows "Your request is in the message box. Send it to start building your site." The person still sends it (story `3 · Added to chat`). |
| 4 | Domain | `4 · Domain` | Only when the domain picker is on. Three names, Choose, Skip for now, "I want another domain" (opens a field in the card). Nothing is bought here; the purchase happens on Wix after the build. |
| 5 | Build | `5 · Build` | Same thread. Thread left, site right as a live tab. Four steps (Creating your site, <kind-specific step>, Writing pages and content, Publishing). The site fades in as steps finish. |
| 6 | Site ready | `6 · Site ready` | Live address, claim link when a domain was chosen, draft of the first entries with Add all / Change something (nothing is on the site until the person says yes), Live / Waiting for your yes / Left for you. Kinds with no entries (blog, portfolio) get "Three things … can do today". |
| E | Entry panel | `Entry · Start a new site panel` | For people who already have sites: always visible next to their latest site. Name field plus three live examples. Starting it skips question 1. |

Rules that apply to the whole flow:
1. At most three questions, each its own screen, each answered in the person's own words and each skippable. Anything the first typed line already said is not asked again.
2. No design questions before the build. There is no look pick in this version (the prototype has a switch for it; it is off).
3. The example site is always visible beside the question. It takes the name and address as typed; its look and main button follow the kind of site and what it is for.
4. The agent never writes to the site before a yes. The draft in screen 6 is not live.
5. A business website is the default kind when the person's words don't say.

## Components (src/components)

| Component | Props worth knowing | Notes |
|---|---|---|
| `QuestionStep` | `step` name / what / job, `name`, `about`, `type`, `job`, `value`, `error`, `hero`, `back` | One of the three questions plus the example site. Copy per step is in the file. |
| `SiteFrame` | `name`, `type`, `about`, `cta`, `vibe`, `stage` 0–3 | Example site in a browser frame. Rendered from `lib/site.ts` (`siteHtml`), which is a straight port of the prototype's generator. Uses six stock photos in `public/img`. Production should use its own template previews. |
| `FinishLayout` | `name`, `about`, `type`, `job` | The domain step layout: "Your site so far" pills on top, example left, step right. |
| `DomainCard` | `name`, `type`, `otherOpen` | Three domains from `domainsFor`. |
| `BuildInChat` | `progress` 0–4 | Chat thread plus stage. |
| `SiteReady` | `entries`, `domain` | Final reply. |
| `NewSitePanel` | `value` | Entry panel. |
| `ChatGptShell` | `mode` page / split | ChatGPT frame (sidebar, header, composer). This is context, not something to build. |

## Data and copy

`src/lib/site.ts` holds every table the flow reads: the seven kinds of site (label, noun, nav, main button, tagline, sample entries, build step, next steps), the four looks, question-3 suggestions per kind, what is left per kind, domain suggestions and the one-line summary. Move these to the product's copy system; the strings are final draft copy.

Behaviour that lives in the prototype, not in the stories (it needs real logic):
- **Reading the first line.** `F.read` in the prototype's `shared/funnel.js` pulls name / kind / purpose out of a typed line (regexes for the seven kinds, `JOBRE` for purposes, flavours for the photo). Production should use the agent to do this.
- **Typed-line shortcuts.** A line like "a candle shop called Ember and Oak" skips questions 1 and 2.
- **Domain picker switch.** The domain step only shows when the picker is on (prototype header switch). Decide whether it ships on.
- **Build.** Scripted in the prototype (four steps, about a second each). In production the steps come from the real build.
- **Domain suggestions** come from a function of the name here; production needs the real suggestion API. Choose records the choice; the claim link appears when the site is live.

## States to implement per screen

- Question screens: empty, typed, error (empty submit), skipped, back (existing users get "Back to your sites").
- Domain: default, another-domain field open, skipped.
- Build: step 0..4, reduced motion (steps tick without delay).
- Ready: with draft, without draft, with and without a domain, Add all done, Change something.
- Focus: the question field takes focus on every screen; the card buttons are real buttons; the error uses `role="alert"`.
- Responsive: question and example stack on narrow widths; the build splits to thread over stage.

## Known gaps and decisions for the team

- Not captured into Figma (they are in Storybook, with notes in Figma): name typed, what-it-is typed, domain with another-domain field, build at step 0, entry panel with a name typed. Streaming text and Tab-to-accept cannot be shown in a static frame; see the notes cards.
- The Figma frames are raw captures (editable layers, no component library). They are a visual spec, not a library; rebuild with the real design system when implementing.
- No analytics events are defined yet.
- The shell, photos and example sites are prototype assets.
