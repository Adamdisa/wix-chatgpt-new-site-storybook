import React from 'react';
import { JOBS, PH_FOR, PH_NAMES, SiteType, TYPE_CHIPS } from '../lib/site';
import { SiteFrame } from './SiteFrame';

export type Step = 'name' | 'what' | 'job';
const Q: Record<Step, { n: number; q: string; ph: string; skip: string; warm?: (name: string) => string }> = {
  name: { n: 1, q: "What's your business called?", ph: "", skip: "I don't have a name yet", warm: () => "I'd love to help you bring your idea to life." },
  what: { n: 2, q: 'What is it, in a few words?', ph: 'A local bakery', skip: 'Skip for now', warm: n => (n ? n + ' has a nice ring to it.' : '') },
  job: { n: 3, q: 'What should people be able to do on your site?', ph: 'In your own words', skip: 'Skip for now' },
};
/* Types example names into the placeholder: type, hold, delete, next. Pauses while the field has text; static with reduced motion. */
/* reduced motion, or ?plain (screenshots and Figma captures): show the first example, static */
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('plain');
function useStreamedPlaceholder(ref: React.RefObject<HTMLInputElement>, on: boolean) {
  React.useEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    if (still()) { el.placeholder = PH_NAMES[0]; return; }
    let i = 0, j = 0, dir = 1, t: number;
    const tick = () => {
      if (el.value) { t = window.setTimeout(tick, 500); return; }
      const w = PH_NAMES[i]; j += dir; el.placeholder = w.slice(0, j);
      let d = dir > 0 ? 70 : 35;
      if (dir > 0 && j >= w.length) { dir = -1; d = 1400; } else if (dir < 0 && j <= 0) { dir = 1; i = (i + 1) % PH_NAMES.length; d = 350; }
      t = window.setTimeout(tick, d);
    };
    tick();
    return () => window.clearTimeout(t);
  }, [on]);
}
/* After a kind chip is tapped the field holds the chip text and a grey "for ..." streams after it. */
function useStreamedFor(kind: string | undefined, base: string, on: boolean) {
  const [text, setText] = React.useState('');
  React.useEffect(() => {
    const list = kind ? PH_FOR[kind] : undefined;
    if (!on || !list) { setText(''); return; }
    if (still()) { setText(list[0]); return; }
    let i = 0, j = 0, dir = 1, t: number;
    const tick = () => {
      const w = list[i]; j += dir; setText(w.slice(0, j));
      let d = dir > 0 ? 60 : 30;
      if (dir > 0 && j >= w.length) { dir = -1; d = 1500; } else if (dir < 0 && j <= 0) { dir = 1; i = (i + 1) % list.length; d = 300; }
      t = window.setTimeout(tick, d);
    };
    tick();
    return () => window.clearTimeout(t);
  }, [kind, on, base]);
  return text;
}
export const EMPTY: Record<Step, string> = { name: 'Add a name, or choose "I don\'t have a name yet".', what: 'Describe it in a few words, or skip for now.', job: 'Say what people should be able to do, or skip for now.' };

/* One of the three questions. Each is its own screen: the question on the left, the example site on the right.
   The example takes the name (and its address) as it is typed, the look of the kind of site, and the main button of what it is for. */
export function QuestionStep({ step, name = '', about = '', type = 'business', job, value = '', chip, error = false, hero = true, back, last = false, drafted = false }: {
  step: Step; name?: string; about?: string; type?: SiteType; job?: string; value?: string; chip?: string; error?: boolean; hero?: boolean; back?: string; last?: boolean; drafted?: boolean;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  useStreamedPlaceholder(inputRef, step === 'name');
  const ghost = useStreamedFor(chip, value, step === 'what' && !!chip);
  const [ghostLeft, setGhostLeft] = React.useState(22);
  React.useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    const cv = document.createElement('canvas').getContext('2d')!;
    cv.font = getComputedStyle(el).font;
    setGhostLeft(16 + cv.measureText(value).width + 6);
  }, [value, ghost !== '']);
  const c = Q[step], cta = job ? (JOBS[type].find(j => j[1] === job) || [])[2] : undefined;
  const warm = c.warm ? c.warm(name) : '';
  return (
    <>
      {step === 'name' && hero && (
        <header className="wxhero">
          <span className="wxmark" aria-label="Wix">WIX</span>
          <h1>Build a website that works for your business</h1>
          <p>Not just pages, a real back office for orders, bookings, leads and more.<br />Built in minutes, ready to grow on Wix.</p>
        </header>
      )}
      <div className="q1w">
        <div className="fq">
          <div className="fprog">Question {c.n}</div>
          {warm && <div className="warm">{warm}</div>}
          <h2>{c.q}</h2>
          <form className="field q1" onSubmit={e => e.preventDefault()}>
            {ghost && <span className="ghost" aria-hidden="true" style={{ left: ghostLeft, cursor: 'pointer' }}>{ghost}</span>}
            <input ref={inputRef} defaultValue={value} placeholder={c.ph} aria-label={c.q} aria-invalid={error || undefined} autoComplete="off" />
            <button className="pri">{last ? 'Continue in Chat' : 'Next'}</button>
          </form>
          {error && <p className="ferr" role="alert">{EMPTY[step]}</p>}
          {drafted && <p className="hint" role="status">Your request is in the message box. Send it to start building your site.</p>}
          {step === 'what' && <div className="chips types" role="group" aria-label="Kinds of site">{TYPE_CHIPS.map(t => <button key={t[0]} type="button" className="chip">{t[0]}</button>)}</div>}
          {step === 'job' && <div className="chips">{JOBS[type].map(j => <button key={j[1]} type="button" className="chip">{j[0]}</button>)}</div>}
          <div className="acts"><button className="lnk">{c.skip}</button></div>
          {back && <button className="lnk" style={{ justifySelf: 'start' }}>{back}</button>}
        </div>
        <div className="pvcol">
          <div style={{ width: '100%' }}><SiteFrame name={name} about={about} type={type} cta={cta} /></div>
          <div className="cap">{name ? <><b>Your name and address are on it.</b> The rest is an example.</> : 'An example site. Your name and address go on it.'}</div>
        </div>
      </div>
    </>
  );
}
