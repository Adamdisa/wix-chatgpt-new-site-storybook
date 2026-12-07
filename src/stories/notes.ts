/* Implementation notes shown with every story (the "Implementation notes" panel at the bottom right of the canvas).
   Each entry: what the screen is, the exact copy, the behaviour to build, and what "done" looks like. Hidden with ?plain in the URL. */
export interface Notes { what: string; copy: string[]; behaviour: string[]; done?: string[] }

const SHARED_CAPTION = 'Caption under the example site: empty name → "An example site. Your name and address go on it."; with a name → "Your name and address are on it. The rest is an example."';

export const NOTES: Record<string, Notes> = {
  Q1_Name: {
    what: 'The first screen a new person sees: hero on top, question 1 on the left, the example site on the right.',
    copy: [
      'Hero title: "Build a website that works for your business"',
      'Hero text: "Not just pages, a real back office for orders, bookings, leads and more. Built in minutes, ready to grow on Wix."',
      'Label: "Question 1"',
      'Warm line: "I\'d love to help you bring your idea to life."',
      'Question: "What\'s your business called?"',
      'Button: "Next"  ·  Skip link: "I don\'t have a name yet"',
      SHARED_CAPTION,
    ],
    behaviour: [
      'The input is empty and shows a streamed placeholder: it types one example name, holds, deletes, then types the next. Names, in order: Ember and Oak Candles, Northside Dental, Juniper Yoga Studio, Blue Door Bakery, Harbor Street Photography.',
      'Timing: 70 ms per character typing, hold 1400 ms, 35 ms per character deleting, 350 ms pause before the next name. The loop pauses while the field has text. With prefers-reduced-motion it shows the first name, static. The input keeps its aria-label; the placeholder is decoration.',
      'While the person types, the example site takes the name (max 34 characters, trimmed) and shows its address as slug.wixsite.com (lowercase, spaces to hyphens, no punctuation).',
      'Next with text → question 2 with the name stored. Skip → question 2 with no name. The field has focus when the screen opens.',
    ],
    done: ['Placeholder never shows "Adam\'s" or any real person.', 'The example site updates on every keystroke.'],
  },
  Q1_NameTyped: {
    what: 'Question 1 with a name typed.',
    copy: ['Example site title and browser bar: the typed name and its address.', 'Caption: "Your name and address are on it. The rest is an example."'],
    behaviour: ['The streamed placeholder is gone while there is text (it resumes if the field is emptied).', 'Only the name and address are the person\'s. The look and the main button of the example are placeholders (business kind by default).'],
  },
  Q1_NameError: {
    what: 'Next pressed on an empty field.',
    copy: ['Error under the field: Add a name, or choose "I don\'t have a name yet".'],
    behaviour: ['Show the error with role="alert", set aria-invalid on the input, keep focus in the field, do not advance.', 'The error clears and aria-invalid is removed as soon as the person types.'],
  },
  Q2_What: {
    what: 'Question 2, empty. The example site is still the default business kind.',
    copy: [
      'Label: "Question 2"',
      'Warm line: "<name> has a nice ring to it." (left out when there is no name)',
      'Question: "What is it, in a few words?"  ·  Placeholder: "A local bakery"',
      'Chips, in this order: Business, Store, Portfolio, Bookings, Blog, Restaurant, Events',
      'Skip link: "Skip for now"',
      'Error on empty Next: "Describe it in a few words, or skip for now."',
    ],
    behaviour: [
      'The chips sit on one row when the column is wide enough (about 500 px for all seven) and wrap only on narrow widths. Chip size: 12.5 px text, 5 px 10 px padding, 5 px gap.',
      'Each chip fills the field with its phrase: Business → "A local business", Store → "An online store", Portfolio → "A portfolio", Bookings → "A business taking bookings", Blog → "A blog", Restaurant → "A restaurant", Events → "An events site". It does not submit.',
      'Anything the first typed line already said (name or kind) is not asked again.',
    ],
  },
  Q2_WhatTyped: {
    what: 'Question 2 with text typed. The example site switches to the kind of site described.',
    copy: ['The field holds what the person wrote, in their words.'],
    behaviour: [
      'On every keystroke the kind of site is read from the text (store, services, restaurant, blog, portfolio, events, business) and the example site changes its look, navigation, tiles and main button. The prototype uses regexes (F.read in funnel.js); production should let the agent read it.',
      'The text under the example headline is the typed text without a leading "a"/"an", max 70 characters.',
      'Next with text stores kind and text and goes to question 3. Skip stores nothing and goes on.',
    ],
  },
  Q2_WhatChip: {
    what: 'Question 2 right after a kind chip was tapped (here: Store). A grey "for …" streams after the chip text.',
    copy: [
      'Field text: the chip phrase, for example "An online store".',
      'Streamed suffix examples per chip (cycled in this order): Business: for home repairs · for legal services · for house cleaning · for business consulting. Store: for handmade candles · for vintage clothing · for pet supplies · for natural skincare. Portfolio: for wedding photography · for illustrations · for architecture work · for short films. Bookings: for yoga classes · for haircuts · for personal training · for dental checkups. Blog: for travel stories · for home cooking · for startup advice · for book reviews. Restaurant: serving wood-fired pizza · serving fresh sushi · serving street tacos · serving homestyle Italian. Events: for music festivals · for weddings · for tech meetups · for charity galas.',
    ],
    behaviour: [
      'The suffix is grey (--faint), 17 px like the field, placed after the text with a 6 px gap, aria-hidden, not selectable, and it stops 104 px before the right edge so it never runs under the Next button.',
      'It types at 60 ms per character, holds 1500 ms, deletes at 30 ms, pauses 300 ms, then shows the next example for that chip. It restarts from the first example when another chip is tapped.',
      'Tab or ArrowRight with the caret at the end of the field, or a tap on the grey text (touch has no Tab), accepts the example on screen: the text becomes "<chip phrase> <example>", the suffix disappears and the example site updates.',
      'As soon as the field text differs from the chip phrase (the person typed or deleted), the suffix disappears for good. With prefers-reduced-motion it shows the first example, static.',
    ],
  },
  Q3_Job: {
    what: 'Question 3, empty. Three suggestions for that kind of site are always shown; there is no "Show suggestions" button.',
    copy: [
      'Label: "Question 3"',
      'Question: "What should people be able to do on your site?"  ·  Placeholder: "In your own words"',
      'Skip link: "Skip for now"  ·  Error on empty Next: "Say what people should be able to do, or skip for now."',
      'Suggestions per kind (label → main button of the example site): Business: People ask for a quote → Get a quote · People book a visit → Book a visit · People find you and call → Call us. Store: People buy online → Shop now · People order custom pieces → Send a request · People find the shop and its hours → Find us. Services: People book a time online → Book now · People send a request first → Send a request · People find you and your hours → Find us. Restaurant: People order ahead → Order ahead · People find the place and its hours → Find us · People book a table → Reserve a table. Blog: People read and subscribe → Subscribe · People read and comment → Read the latest · People support my writing → Support the blog. Portfolio: People leave their details → Get in touch · People join a waitlist → Join the waitlist · People see my work → See the work. Events: People buy tickets → Get tickets · People RSVP for free → RSVP · People see the lineup and venue → See the lineup.',
    ],
    behaviour: ['Tapping a suggestion fills the field with its label and focuses it; it does not submit.', 'Last question, so the button reads "Continue in Chat" (it reads "Next" when the domain picker is on and a domain step follows). It writes the request into the ChatGPT message box; it does not send it. Rejected labels: "Send" (nothing is sent yet), "Start now" and "Start Building" (nothing starts until the person sends).'],
  },
  Q3_Drafted: {
    what: 'Question 3 right after "Continue in Chat". The request sits in the ChatGPT message box and the person still has to send it.',
    copy: ['Line under the field: "Your request is in the message box. Send it to start building your site."', 'Button: "Continue in Chat"'],
    behaviour: ['The brief is written into the message box, which gets focus. The build starts only when the person presses Enter or Send; until then nothing is built.', 'The line is announced to screen readers (role="status") and stays until the person sends.'],
  },
  Q3_JobPicked: {
    what: 'Question 3 after a suggestion was picked.',
    copy: ['The field holds the suggestion label, for example "People order ahead".'],
    behaviour: ['The example site\'s main button (navigation and hero) changes to the suggestion\'s button, for example "Order ahead".', 'A free-text answer is matched to the closest suggestion by its key words; with no match the first suggestion\'s button is used.'],
  },
  Domain: {
    what: 'The domain step. Shown once, last before the build, and only when the domain picker is on.',
    copy: [
      'Pills on top, "Your site so far": Name, What it is, What it does',
      'Warm line: the one-line summary, for example "Blue Door Bakery: a local bakery, where people order ahead."',
      'Title: "Pick a domain for <name>."',
      'Three rows with a "Choose" button: <name>.com, <name>.co, <name><suffix>.com. Suffix by kind: business pro, store shop, services studio, restaurant eats, blog journal, portfolio hq, events live.',
      'Links: "Skip for now" · "I want another domain" · below the example: "Start over"',
      'Note: "You finish the purchase on Wix after your site is built. Skipping keeps <slug>.wixsite.com until you add one."',
    ],
    behaviour: ['Nothing is bought here. Choose records the choice; the claim link appears in the final reply once the site is live. Skip continues with the free address.', 'Production needs the real domain suggestion API; the three names here come from the name.'],
  },
  DomainOther: {
    what: 'The domain step after "I want another domain".',
    copy: ['Field placeholder: "yourname.com"  ·  Button: "Use this"'],
    behaviour: ['The "I want another domain" link is replaced by the field. "Use this" records the typed domain as the choice and continues to the build.'],
  },
  Build_Start: {
    what: 'The build begins in the same thread. Thread on the left, the site on the right as a live tab.',
    copy: [
      'User message (the brief): "Build a site for <name>, <a/an> <what it is>. <what people can do>."',
      'Agent: "<summary> <domain> is yours to claim the moment the site is live. Building it now."',
      'Tool line: "Wix · building <name>"',
      'Four steps: Creating your site · <kind-specific step> · Writing pages and content · Publishing',
      'Stage title: "Building <name>"  ·  Under the site: "Comes with <back-office parts for that kind>"',
    ],
    behaviour: ['The first step is active (spinner). Each step turns done when finished, about one second each in the prototype; in production when the real step finishes.', 'The site on the right fades in section by section: nav, hero, tiles (stage 1, 2, 3).', 'With reduced motion the steps tick without delay.'],
  },
  Build_Middle: {
    what: 'The build half way: two steps done, the third active.',
    copy: ['Same copy as the start.'],
    behaviour: ['Done steps show a check, the active one a spinner, the rest are muted. The site shows nav and hero; tiles appear when the third step starts.'],
  },
  Ready_WithDraft: {
    what: 'The site-ready reply for a kind that has entries (business, store, services, restaurant, events).',
    copy: [
      'Link (only when a domain was chosen): "Claim <domain> on Wix"',
      '"<name> is live at <slug>.wixsite.com."',
      'Draft note: "I drafted these <things> from what you told me. Every line is yours to change."',
      'Buttons: "Add all" · "Change something"',
      'Status: "Live: the site, at <url>." / "Waiting for your yes: the <n> draft <things> above. They are not on the site yet." / "Left for you, in your Wix dashboard: <list>."',
    ],
    behaviour: ['Nothing in the draft is on the site until the person says yes. "Add all" adds the entries through the Wix APIs; "Change something" asks what to change in the thread.', '"Left for you" per kind: business: contact details, service area, a way to get paid · store: a way to get paid, shipping · services: your weekly hours, a way to get paid · restaurant: opening hours, a way to get paid · blog: your author bio · portfolio: contact details · events: the date and venue, a way to get paid. "Pick your domain" is added when no domain was chosen.'],
  },
  Ready_NoDraft: {
    what: 'The site-ready reply for kinds with no entries (blog, portfolio).',
    copy: ['"Three things <name> can do today:" followed by three next steps for that kind.', 'No draft card, no "Waiting for your yes" line.'],
    behaviour: ['Same Live and "Left for you" lines as the other reply.'],
  },
  Entry_Panel: {
    what: 'The always-visible way in for people who already have sites. It sits next to their latest site on the manage page.',
    copy: ['Small label: "Something new?"', 'Title: "Start a new site"', 'Text: "Give it a name. Three short questions later, Wix builds it in this chat."', 'Field placeholder: "Name your new business"  ·  Button: "Start a new site"'],
    behaviour: ['Three live example sites below the field (warm, minimal, bold looks) take the typed name.', 'Submitting starts the flow at question 2 with the name stored; the empty field starts at question 1. Question screens then offer "Back to your sites".'],
  },
  Entry_PanelTyped: {
    what: 'The entry panel with a name typed.',
    copy: ['The three example sites show the typed name and its address.'],
    behaviour: ['Name max 34 characters. Same submit behaviour as above.'],
  },
};
