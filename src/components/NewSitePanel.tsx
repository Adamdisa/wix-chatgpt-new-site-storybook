import React from 'react';
import { SiteFrame } from './SiteFrame';
/* The always-visible way in for people who already have sites: a name field and three live examples that take the typed name.
   Starting it skips question 1 and goes straight to question 2. */
export function NewSitePanel({ value = '' }: { value?: string }) {
  return (
    <section className="newp">
      <small>Something new?</small>
      <h2>Start a new site</h2>
      <p>Give it a name. Three short questions later, Wix builds it in this chat.</p>
      <form className="field" onSubmit={e => e.preventDefault()}>
        <input defaultValue={value} placeholder="Name your new business" aria-label="Name your new business" autoComplete="off" />
        <button className="pri">Start a new site</button>
      </form>
      <div className="nbp" aria-hidden="true">{(['warm', 'minimal', 'bold'] as const).map(v => <SiteFrame key={v} type="business" vibe={v} name={value.slice(0, 34)} />)}</div>
    </section>
  );
}
