# Prompt for Claude: implement the new-site experience

Paste everything below the line into Claude Code, in the repo where the Wix page in ChatGPT is built.

---

You are implementing the "new site" experience of the Wix page in ChatGPT: what a person sees when they start a new site. The design and the behaviour are already done. Your job is to build it in this repo, exactly as specified, using this repo's own components, tokens and conventions.

## 1. Read the spec first (do not skip, do not guess)

Clone `https://github.com/Adamdisa/wix-chatgpt-new-site-storybook` (private; if you cannot access it, stop and tell me). Read, in this order:
1. `README.md`: the flow, the rules, the components, the known gaps.
2. `src/stories/notes.ts`: for every screen state, the exact copy to render and the behaviour to build. This is the source of truth for text and behaviour.
3. `src/lib/site.ts`: every data table (kinds of site, chips, question-3 suggestions, domain suffixes, what is left per kind, streamed placeholder names and "for ..." examples, summary line).
4. `src/components/*` and `src/stories/NewSiteFlow.stories.tsx`: the screens as React components, one story per state. Run `npm install && npm run storybook` (port 6020) and open each story; each has an "Implementation notes" panel.
5. Figma, for the visual spec: file `bZH2gLLUDOVWPL3kqoFCpH` (https://www.figma.com/design/bZH2gLLUDOVWPL3kqoFCpH). Page "New site flow" has the screens, page "Copy and behaviour" has one card per state. Use the Figma MCP (`get_design_context`, `get_screenshot`) if you have it.
6. The clickable prototype shows the whole flow end to end: https://claude.ai/artifact/NtfKuCkVwUu7qHEGgWv9bK (choose "New" user). If you cannot open it, rely on the stories.

If the spec and the stories disagree, the stories and `notes.ts` win. If anything is missing or ambiguous, ask me once with a numbered list; do not invent copy, steps or behaviour.

## 2. Before writing code

Find where this experience belongs in this repo (the Wix page widget in the ChatGPT app: question screens, build thread, site-ready reply, and the entry panel for people who already have sites). Tell me the files you will touch and the components you will reuse, and wait for my yes if the target is not obvious. Do not copy the Storybook project's `base.css`, `newsite.css`, ChatGPT shell, stock photos or example-site generator into production; they are prototype assets. Use this repo's design system, tokens and template previews instead. Copy and data tables move into this repo's copy system as they are (the strings are final draft).

## 3. What to build, in this order

1. Data and copy module from `src/lib/site.ts` (kinds, chips, suggestions, domain suffixes, left-for-you, summary line, build steps).
2. Question 1, name: hero + field with a streamed placeholder + "I don't have a name yet". Example site takes the name and `slug.wixsite.com` live. Empty submit shows the inline error and keeps focus.
3. Question 2, what it is: chips in this order: Business, Store, Portfolio, Bookings, Blog, Restaurant, Events, on one row when they fit (they need about 500 px), wrapping only on narrow widths. A chip fills the field with its phrase and does not submit. After a chip is tapped, a grey "for ..." streams after the text with examples for that kind (Tab or ArrowRight at the end, or a tap on the grey text, accepts the one on screen; Restaurant reads "serving ..."; the Bookings chip phrase is "A business taking bookings"). Typing hides it for good.
4. Question 3, what it is for: three suggestions for the kind, always shown (no "Show suggestions" button); the matching one sets the main button of the example site. The button on this last question is "Continue in Chat" ("Next" when a domain step follows). It only writes the brief into the ChatGPT message box and focuses it; it never sends. Show under the field: "Your request is in the message box. Send it to start building your site." Start the build only when the person sends. Do not label it Send, Start now or Start Building.
5. Domain step: only when the domain picker is on (confirm with me whether it ships on). Three names, Choose, Skip for now, "I want another domain". Nothing is bought here.
6. Build in the same thread: four steps, thread left, site right as a live tab that fades in as steps finish. Drive it from the real build, not a timer.
7. Site-ready reply: live address, claim link when a domain was chosen, draft of the first entries with "Add all" / "Change something" (nothing is on the site until the person says yes), Live / Waiting for your yes / Left for you. Kinds with no entries get "Three things ... can do today".
8. Entry panel for people who already have sites: always visible next to their latest site; starting it skips question 1 when a name is typed.

## 4. Rules that must hold everywhere

- At most three questions, each its own screen, each answered in the person's own words, each skippable. Anything the first typed line already said (name or kind) is not asked again.
- No design questions before the build. No look pick in this version.
- The example site is always visible beside the question. It takes the name and address as typed; its look and main button follow the kind of site and what it is for.
- The agent never writes to the site before a yes.
- A business website is the default kind when the words do not say.
- Streamed text (name placeholder, "for ..." suggestion): timings are in `notes.ts`. With `prefers-reduced-motion` show the first example, static, and no delays in the build. The streamed text is decoration: keep the input's aria-label, mark the suffix aria-hidden.
- The placeholder must never contain a real person's or company's name.
- Accessibility: the question field takes focus on every screen; card buttons are real buttons; the empty-submit error uses `role="alert"` and `aria-invalid`.
- Narrow widths: question and example stack; the build splits to thread over stage.

## 5. Where production differs from the prototype

Replace these scripted parts with real logic, and tell me what you chose:
- Reading the first typed line (name / kind / purpose): the prototype uses regexes; production should have the agent read it.
- Kind of site as the person types in question 2: same, agent or classifier, never regexes.
- Domain suggestions: the real domain suggestion API (the prototype derives three names from the name).
- Build steps: from the real build, not a one-second timer.
- "Add all" writes the draft entries through the Wix APIs; "Change something" asks what to change in the thread.
- Analytics: none are defined yet. Do not invent events; list the points where I should define them (screen shown, chip tapped, suggestion accepted, skip, error, domain chosen / skipped, build step done, site live, "Add all").

## 6. Verify before you say it is done

- For every story in `src/stories/NewSiteFlow.stories.tsx`, reproduce the state in the real app and compare it with the story and the Figma frame side by side. List each state as matches / differs, with the reason for any difference.
- Check copy against `notes.ts` character by character (use a script that diffs the strings).
- Test: empty submit on each question, skip on each question, chip then Tab, chip then typing, back to "your sites" for existing users, domain picker on and off, reduced motion, keyboard only, a narrow width.
- Run this repo's lint, typecheck and tests.

## 7. Report back

Give me: files changed, what you reused, what you replaced from section 5 and how, every state with matches / differs, open questions, and the list of analytics points. Do not open a PR until I say so.
