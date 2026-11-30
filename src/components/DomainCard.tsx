import React from 'react';
import { domainsFor, slug, SiteType, summary } from '../lib/site';

/* The domain step, shown once, as the last step before the build: three names, a Choose button on each, two quiet links.
   Nothing is bought here. The purchase happens on Wix after the site is built; skipping keeps the free address. */
export function DomainCard({ name, type, about, job, otherOpen = false }: { name: string; type: SiteType; about?: string; job?: string; otherOpen?: boolean }) {
  return (
    <div className="fq">
      <div className="warm">{summary({ name, about, type, job })}</div>
      <h2>Pick a domain for {name}.</h2>
      <div className="dom">
        {domainsFor(name, type).map(d => (
          <div className="drow" key={d}><b>{d}</b><button type="button" className="sec" aria-label={`Choose ${d}`}>Choose</button></div>
        ))}
        <div className="dlinks">
          <button type="button" className="lnk">Skip for now</button>
          {!otherOpen && <button type="button" className="lnk">I want another domain</button>}
        </div>
        {otherOpen && (
          <form className="dform dmine" onSubmit={e => e.preventDefault()}>
            <input aria-label="Domain name" placeholder="yourname.com" autoComplete="off" /><button className="pri">Use this</button>
          </form>
        )}
      </div>
      <p className="hint dnote">You finish the purchase on Wix after your site is built. Skipping keeps {slug(name)}.wixsite.com until you add one.</p>
    </div>
  );
}
