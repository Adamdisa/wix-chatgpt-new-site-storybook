/* Data and helpers for the new-site experience. Ported 1:1 from the prototype (shared/base.js, shared/funnel.js, home.html).
   Everything user-visible that is copy lives here or in the components, so a developer can move it to the product's copy system. */
export type SiteType = 'business' | 'store' | 'services' | 'restaurant' | 'blog' | 'portfolio' | 'events';
export type Vibe = 'warm' | 'minimal' | 'bold' | 'playful';

export interface TypeDef { label: string; noun: string; img: string; size: string; pos: string; vibe: Vibe; nav: string[]; cta: string; tag: string; items: string[][]; tiles: string[]; back: string[]; step: string; next: string[] }
/* crop = which part of the card photo shows as the site's hero image (left half holds the photo) */
export const TYPES: Record<SiteType, TypeDef> = {
  store: { label: 'Online store', noun: 'store', img: 'store', size: '300%', pos: '26% 44%', vibe: 'warm', nav: ['Shop', 'About', 'Contact'], cta: 'Shop now', tag: 'New arrivals, made to last.',
    items: [['Trail runner', '$128'], ['Canvas tote', '$42'], ['Wool beanie', '$28']], tiles: ['30% 30%', '34% 62%', '38% 16%'], back: ['Orders', 'Inventory', 'Checkout'], step: 'Adding your store, cart and checkout', next: ['Add your real products', 'Set up payments in Wix', 'Connect a domain in Wix'] },
  services: { label: 'Booking site', noun: 'booking site', img: 'services', size: '235%', pos: '9% 30%', vibe: 'minimal', nav: ['Services', 'Book', 'About'], cta: 'Book now', tag: 'Book a session in under a minute.',
    items: [['Intro call', '30 min · Free'], ['Strategy session', '60 min · $120'], ['Workshop', '3 hr · $450']], tiles: ['12% 30%', '30% 40%', '40% 52%'], back: ['Calendar', 'Online booking', 'Client list'], step: 'Adding services and online booking', next: ['Set your real hours', 'Add your services', 'Connect a domain in Wix'] },
  restaurant: { label: 'Restaurant site', noun: 'restaurant site', img: 'restaurant', size: '250%', pos: '14% 62%', vibe: 'bold', nav: ['Menu', 'Reserve', 'Order'], cta: 'Reserve a table', tag: 'Seasonal plates, open kitchen.',
    items: [['Saffron pappardelle', '$24'], ['Charred broccolini', '$14'], ['Olive oil cake', '$11']], tiles: ['20% 50%', '36% 70%', '26% 88%'], back: ['Menu', 'Reservations', 'Online orders'], step: 'Adding your menu and reservations', next: ['Add your real menu', 'Set opening hours', 'Connect a domain in Wix'] },
  portfolio: { label: 'Landing page', noun: 'landing page', img: 'portfolio', size: '250%', pos: '6% 74%', vibe: 'bold', nav: ['Work', 'About', 'Contact'], cta: 'Get in touch', tag: 'One page. One clear offer.',
    items: [['Monolith', 'Brand identity'], ['Greenhouse', 'Art direction'], ['Bluefold', 'Product design']], tiles: ['12% 60%', '26% 80%', '34% 96%'], back: ['Lead form', 'Contacts', 'Inbox'], step: 'Adding your page sections and a lead form', next: ['Add your offer', 'Edit the lead form', 'Connect a domain in Wix'] },
  blog: { label: 'Blog', noun: 'blog', img: 'blog', size: '225%', pos: '6% 30%', vibe: 'warm', nav: ['Stories', 'Topics', 'Subscribe'], cta: 'Read the latest', tag: 'Stories worth the scroll.',
    items: [['Three days in the Dolomites', '6 min read'], ['What I pack now', '4 min read'], ['The slow train south', '8 min read']], tiles: ['10% 36%', '30% 44%', '42% 54%'], back: ['Posts', 'Subscribers', 'Analytics'], step: 'Adding posts, topics and signup', next: ['Write your first post', 'Add a signup form', 'Connect a domain in Wix'] },
  events: { label: 'Events site', noun: 'events site', img: 'events', size: '240%', pos: '8% 42%', vibe: 'playful', nav: ['Lineup', 'Tickets', 'Venue'], cta: 'Get tickets', tag: 'One night. 620 seats.',
    items: [['General', '$45'], ['Front rows', '$80'], ['Backstage', '$150']], tiles: ['14% 40%', '26% 60%', '34% 30%'], back: ['Tickets', 'Guest list', 'Seating'], step: 'Adding event pages and tickets', next: ['Add your event details', 'Set ticket prices', 'Connect a domain in Wix'] },
  business: { label: 'Business website', noun: 'business website', img: 'cms', size: '230%', pos: '4% 70%', vibe: 'minimal', nav: ['Services', 'About', 'Contact'], cta: 'Get a quote', tag: 'Local, licensed, on time.',
    items: [['Free estimate', 'Same week'], ['Repairs', 'From $90'], ['Installations', 'Custom quote']], tiles: ['8% 20%', '20% 60%', '30% 94%'], back: ['Lead form', 'Contacts', 'Inbox'], step: 'Adding services and a lead form', next: ['Add your services', 'Edit contact details', 'Connect a domain in Wix'] },
};

export const VIBES: Record<Vibe, { label: string; bg: string; ink: string; acc: string; on: string; font: string; w: number; rad: string; cs: string }> = {
  warm: { label: 'Warm', bg: '#f6efe6', ink: '#2b1d14', acc: '#b4532a', on: '#fff', font: 'Georgia,"Times New Roman",serif', w: 500, rad: '.25em', cs: 'none' },
  minimal: { label: 'Minimal', bg: '#ffffff', ink: '#111111', acc: '#111111', on: '#fff', font: 'ui-sans-serif,system-ui,Helvetica,Arial,sans-serif', w: 600, rad: '.5em', cs: 'none' },
  bold: { label: 'Bold', bg: '#121314', ink: '#f4f3ee', acc: '#e3ff57', on: '#121314', font: 'ui-sans-serif,system-ui,Helvetica,Arial,sans-serif', w: 800, rad: '0em', cs: 'uppercase' },
  playful: { label: 'Playful', bg: '#eef2ff', ink: '#1a2254', acc: '#ff5c8a', on: '#fff', font: 'ui-rounded,"SF Pro Rounded",system-ui,sans-serif', w: 700, rad: '1.2em', cs: 'none' },
};

export const esc = (s: unknown) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
export const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
export const slug = (n?: string) => (String(n || 'my-site').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-site').slice(0, 28);
export const an = (w: string) => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;

export interface SiteProps { name?: string; type?: SiteType; about?: string; story?: string; vibe?: Vibe; cta?: string; items?: string[][]; tag?: string; stage?: number; look?: SiteType }
/* the example site drawn inside the browser frame. stage 0..3 fades its parts in while it is being built */
export function siteHtml(o: SiteProps) {
  const T = TYPES[o.type || 'store'], V = VIBES[o.vibe || T.vibe], name = o.name || 'Your business', cta = o.cta || T.cta;
  const items = o.items && o.items.length ? o.items : T.items, L = TYPES[o.look || o.type || 'store'], tag = o.tag || T.tag;
  const st = `--sbg:${V.bg};--sink:${V.ink};--sacc:${V.acc};--son:${V.on};--sfont:${V.font};--sw:${V.w};--srad:${V.rad};--scase:${V.cs}`;
  const bg = (size: string, pos: string) => `background-image:url(/img/${L.img}.jpg);background-size:${size} auto;background-position:${pos}`;
  return `<div class="sp" data-stage="${o.stage == null ? 3 : o.stage}" style="${st}">
    <div class="sp-nav" data-s="1"><b>${esc(name)}</b><span>${T.nav.map(x => `<em style="font-style:normal">${esc(x)}</em>`).join('')}</span><i>${esc(cta)}</i></div>
    <div class="sp-hero" data-s="2"><div class="sp-copy"><h4>${esc(cap(o.about || '') || tag)}</h4><p>${esc(o.story || (o.about ? tag : 'Welcome to ' + name + '.'))}</p><i class="sp-btn">${esc(cta)}</i></div><div class="sp-img" style="${bg(L.size, L.pos)}"></div></div>
    <div class="sp-grid" data-s="3">${items.slice(0, 3).map((it, i) => `<div><u style="${bg('520%', L.tiles[i])}"></u><b>${esc(it[0])}</b><span>${esc(it[1])}</span></div>`).join('')}</div></div>`;
}
export const frameHtml = (o: SiteProps, extra = '') => `<div class="bf"><div class="bf-bar"><i></i><i></i><i></i><span>${esc(slug(o.name))}.wixsite.com</span>${extra}</div><div class="bf-body">${siteHtml(o)}</div></div>`;

/* Question 3 suggestions per kind of site: [label, key, main button of the example site] */
export const JOBS: Record<SiteType, string[][]> = {
  business: [['People ask for a quote', 'quotes', 'Get a quote'], ['People book a visit', 'book', 'Book a visit'], ['People find you and call', 'visit', 'Call us']],
  store: [['People buy online', 'sell', 'Shop now'], ['People order custom pieces', 'requests', 'Send a request'], ['People find the shop and its hours', 'visit', 'Find us']],
  services: [['People book a time online', 'book', 'Book now'], ['People send a request first', 'requests', 'Send a request'], ['People find you and your hours', 'visit', 'Find us']],
  restaurant: [['People order ahead', 'orders', 'Order ahead'], ['People find the place and its hours', 'visit', 'Find us'], ['People book a table', 'book', 'Reserve a table']],
  blog: [['People read and subscribe', 'subscribe', 'Subscribe'], ['People read and comment', 'read', 'Read the latest'], ['People support my writing', 'support', 'Support the blog']],
  portfolio: [['People leave their details', 'leads', 'Get in touch'], ['People join a waitlist', 'waitlist', 'Join the waitlist'], ['People see my work', 'show', 'See the work']],
  events: [['People buy tickets', 'tickets', 'Get tickets'], ['People RSVP for free', 'rsvp', 'RSVP'], ['People see the lineup and venue', 'info', 'See the lineup']],
};
/* chips under question 2: label shown, text that fills the field */
export const TYPE_CHIPS = [['Business', 'A local business'], ['Store', 'An online store'], ['Portfolio', 'A portfolio'], ['Bookings', 'A business taking bookings'], ['Blog', 'A blog'], ['Restaurant', 'A restaurant'], ['Events', 'An events site']];
/* example names typed one after another into the name field as a placeholder */
export const PH_NAMES = ['Ember and Oak Candles', 'Northside Dental', 'Juniper Yoga Studio', 'Blue Door Bakery', 'Harbor Street Photography'];
/* after a kind chip is tapped, "for ..." streams after the text; examples per kind (Tab, arrow right or a tap on it accepts the one on screen) */
export const PH_FOR: Record<string, string[]> = {
  Business: ['for home repairs', 'for legal services', 'for house cleaning', 'for business consulting'],
  Store: ['for handmade candles', 'for vintage clothing', 'for pet supplies', 'for natural skincare'],
  Portfolio: ['for wedding photography', 'for illustrations', 'for architecture work', 'for short films'],
  Bookings: ['for yoga classes', 'for haircuts', 'for personal training', 'for dental checkups'],
  Blog: ['for travel stories', 'for home cooking', 'for startup advice', 'for book reviews'],
  Restaurant: ['serving wood-fired pizza', 'serving fresh sushi', 'serving street tacos', 'serving homestyle Italian'],
  Events: ['for music festivals', 'for weddings', 'for tech meetups', 'for charity galas'],
};
/* what is left for the owner after the build, per kind of site */
export const LEFT: Record<SiteType, string[]> = {
  business: ['Contact details', 'Service area', 'A way to get paid'], store: ['A way to get paid', 'Shipping'], services: ['Your weekly hours', 'A way to get paid'],
  restaurant: ['Opening hours', 'A way to get paid'], blog: ['Your author bio'], portfolio: ['Contact details'], events: ['The date and venue', 'A way to get paid'],
};
export const PAD: Record<SiteType, string[][]> = {
  business: [['Repairs', 'From $90 (example)'], ['Installations', 'Custom quote (example)'], ['Inspections', '$100 (example)']], store: [['Canvas tote', '$40 (example)'], ['Wool beanie', '$30 (example)'], ['Gift set', '$60 (example)']],
  services: [['Intro session', '$50 (example)'], ['Group class', '$20 (example)'], ['Workshop', '$100 (example)']], restaurant: [['House special', '$20 (example)'], ['Daily soup', '$10 (example)'], ['Dessert of the day', '$10 (example)']],
  blog: [], portfolio: [], events: [['General', '$40 (example)'], ['Front rows', '$80 (example)'], ['Backstage', '$150 (example)']],
};
export const THINGS: Record<SiteType, string | null> = { business: 'services', store: 'products', services: 'services', restaurant: 'dishes', blog: null, portfolio: null, events: 'tickets' };

/* three domain suggestions from the name; the suffix depends on the kind of site */
export function domainsFor(name: string, type: SiteType) {
  const b = slug(name).replace(/-/g, ''), suf = { business: 'pro', store: 'shop', services: 'studio', restaurant: 'eats', blog: 'journal', portfolio: 'hq', events: 'live' }[type];
  return [b + '.com', b + '.co', b + suf + '.com'];
}
/* one line that sums up what the person told us: "Blue Door: a bakery, where people buy online." */
export function summary(o: { name?: string; about?: string; type: SiteType; job?: string }) {
  const what = o.about || TYPES[o.type].noun, j = o.job ? JOBS[o.type].find(x => x[1] === o.job) : null;
  return `${o.name ? o.name + ': ' + an(what) : cap(an(what))}${j ? ', where ' + j[0].toLowerCase() : ''}.`;
}
export const buildSteps = (type: SiteType) => ['Creating your site', TYPES[type].step, 'Writing pages and content', 'Publishing'];
