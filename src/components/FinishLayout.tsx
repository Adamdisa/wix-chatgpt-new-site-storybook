import React from 'react';
import { cap, JOBS, SiteType, TYPES } from '../lib/site';
import { SiteFrame } from './SiteFrame';

/* Page layout for the domain step (and any later question): what we know as pills on top, the example site on the left, the step on the right. */
export function FinishLayout({ name, about, type, job, children }: { name?: string; about?: string; type: SiteType; job?: string; children: React.ReactNode }) {
  const j = job ? JOBS[type].find(x => x[1] === job) : null;
  const pills: string[][] = [];
  if (name) pills.push([name, 'Name']); if (about) pills.push([cap(about), 'What it is']); if (j) pills.push([j[0], 'What it does']);
  return (
    <>
      <div className="brief">{pills.length > 0 && <span className="lbl">Your site so far</span>}{pills.map(p => <span className="pill" key={p[1]}><b>{p[0]}</b><i>{p[1]}</i></span>)}</div>
      <div className="fin2 flip">
        <div className="pvcol"><div style={{ width: '100%' }}><SiteFrame name={name} about={about} type={type} cta={j ? j[2] : undefined} /></div>
          <div className="cap">{name ? <><b>Your name and address are on it.</b> The rest is an example.</> : 'An example site. Your name goes on it.'}</div></div>
        <div>{children}</div>
      </div>
      <div className="fbackrow"><button className="lnk">Start over</button></div>
    </>
  );
}
export const noun = (t: SiteType) => TYPES[t].noun;
