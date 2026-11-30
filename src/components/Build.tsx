import React from 'react';
import { AgentMessage, ChatGptShell, ToolLine, UserMessage } from './ChatGptShell';
import { SiteFrame } from './SiteFrame';
import { LEFT, PAD, slug, SiteType, THINGS, TYPES, buildSteps, summary, JOBS } from '../lib/site';

interface Props { name: string; type: SiteType; about?: string; job?: string; domain?: string | null }
const briefOf = (p: Props) => {
  const j = p.job ? JOBS[p.type].find(x => x[1] === p.job) : null;
  return `Build a site for ${p.name}, ${(/^[aeiou]/i.test(p.about || TYPES[p.type].noun) ? 'an ' : 'a ') + (p.about || TYPES[p.type].noun)}.${j ? ' ' + j[0] + '.' : ''}`;
};

/* The build, in the same thread. progress 0..4 = how many of the four steps are done. The site on the right fills in as the steps finish. */
export function BuildInChat({ progress, ...p }: Props & { progress: number }) {
  const steps = buildSteps(p.type), cta = p.job ? (JOBS[p.type].find(j => j[1] === p.job) || [])[2] : undefined;
  return (
    <ChatGptShell mode="split" thread={<>
      <UserMessage>{briefOf(p)}</UserMessage>
      <AgentMessage><p>{summary(p)} {p.domain && <><b>{p.domain}</b> is yours to claim the moment the site is live. </>}Building it now.</p></AgentMessage>
      <AgentMessage>
        <ToolLine>Wix · building {p.name}</ToolLine>
        <div className="steps">{steps.map((s, i) => <div key={s} className={i < progress ? 'ok' : i === progress ? 'on' : ''}><i className="spin" />{s}</div>)}</div>
      </AgentMessage>
    </>}>
      <div className="stage">
        <div className="sthead"><h2>{progress >= 4 ? p.name : `Building ${p.name}`}</h2>{progress >= 4 && <em className="live">Live</em>}</div>
        <SiteFrame name={p.name} about={p.about} type={p.type} cta={cta} stage={Math.min(progress, 3)} />
        <div className="backoffice">Comes with {TYPES[p.type].back.map(b => <span key={b}>{b}</span>)}</div>
      </div>
    </ChatGptShell>
  );
}

/* The site-ready reply: the live address, a draft of the first entries (nothing is on the site until the person says yes),
   what is live, what waits for their yes, what is left for them in the Wix dashboard. */
export function SiteReady({ domain, entries, ...p }: Props & { entries?: string[][] }) {
  const k = TYPES[p.type], things = THINGS[p.type], cta = p.job ? (JOBS[p.type].find(j => j[1] === p.job) || [])[2] : undefined;
  const ents = entries ?? (things ? PAD[p.type].map(e => [e[0], e[1].replace(' (example)', '')]).slice(0, 3) : []);
  const left = LEFT[p.type].concat(domain ? [] : ['Pick your domain']), url = slug(p.name) + '.wixsite.com';
  return (
    <ChatGptShell mode="split" thread={<>
      <UserMessage>{briefOf(p)}</UserMessage>
      <AgentMessage><p>{summary(p)} {domain && <><b>{domain}</b> is yours to claim the moment the site is live. </>}Building it now.</p></AgentMessage>
      <AgentMessage>
        <ToolLine>Wix · building {p.name}</ToolLine>
        <div className="steps">{buildSteps(p.type).map(s => <div key={s} className="ok"><i className="spin" />{s}</div>)}</div>
        <p>{domain && <><a className="lnk" href="#">Claim {domain} on Wix</a><br /></>}<b>{p.name}</b> is live at {url}.</p>
        {ents.length > 0 && (
          <div className="icard draft"><div className="ipad">
            <p className="note">I drafted these {things} from what you told me. Every line is yours to change.</p>
            <ol>{ents.map(e => <li key={e[0]}><b>{e[0]}</b><span>{e[1]}</span></li>)}</ol>
            <div className="ifoot"><button className="pri">Add all</button><button className="sec">Change something</button></div>
          </div></div>
        )}
        <p><b>Live:</b> the site, at {url}.<br />{ents.length > 0 && <><b>Waiting for your yes:</b> the {ents.length} draft {things} above. They are not on the site yet.<br /></>}<b>Left for you, in your Wix dashboard:</b> {left.join(', ').toLowerCase()}.</p>
        {ents.length === 0 && <><p>Three things {p.name} can do today:</p><ol className="n3">{k.next.slice(0, 3).map(n => <li key={n}>{n}</li>)}</ol></>}
      </AgentMessage>
    </>}>
      <div className="stage">
        <div className="sthead"><h2>{p.name}</h2><em className="live">Live</em></div>
        <SiteFrame name={p.name} about={p.about} type={p.type} cta={cta} extra='<em class="live">Live</em>' />
        <div className="backoffice">Comes with {k.back.map(b => <span key={b}>{b}</span>)}</div>
        <div className="leftbox"><h3>Left for you</h3>{left.map(l => <span key={l}>{l}</span>)}</div>
      </div>
    </ChatGptShell>
  );
}
