import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatGptShell } from '../components/ChatGptShell';
import { QuestionStep } from '../components/QuestionStep';
import { DomainCard } from '../components/DomainCard';
import { FinishLayout } from '../components/FinishLayout';
import { BuildInChat, SiteReady } from '../components/Build';
import { NewSitePanel } from '../components/NewSitePanel';
import { NOTES } from './notes';

/* The new-site experience of the Wix page in ChatGPT, in the order a person sees it.
   1 name, 2 what it is, 3 what it is for, 4 domain, 5 build in the same thread, 6 site-ready reply.
   Every story is one screen state. Copy, spacing and behaviour notes are in the README. */
const Page = ({ children }: { children: React.ReactNode }) => (
  <ChatGptShell mode="page"><div className="sb-page">{children}</div></ChatGptShell>
);
const meta: Meta = { title: 'New site flow' };
export default meta;
type S = StoryObj;

/* 1 · Question 1: the name. The first screen a new person sees; it carries the hero. The example site takes the name and its address as it is typed. */
export const Q1_Name: S = { parameters: { notes: NOTES.Q1_Name }, name: '1 · Name · empty', render: () => <Page><QuestionStep step="name" /></Page> };
export const Q1_NameTyped: S = { parameters: { notes: NOTES.Q1_NameTyped }, name: '1 · Name · typed', render: () => <Page><QuestionStep step="name" name="Blue Door Bakery" value="Blue Door Bakery" /></Page> };
export const Q1_NameError: S = { parameters: { notes: NOTES.Q1_NameError }, name: '1 · Name · sent empty', render: () => <Page><QuestionStep step="name" error /></Page> };

/* 2 · Question 2: what it is. Chips fill the field; the example site changes to the kind of site described. */
export const Q2_What: S = { parameters: { notes: NOTES.Q2_What }, name: '2 · What it is · empty', render: () => <Page><QuestionStep step="what" name="Blue Door Bakery" hero={false} /></Page> };
export const Q2_WhatTyped: S = { parameters: { notes: NOTES.Q2_WhatTyped }, name: '2 · What it is · typed', render: () => <Page><QuestionStep step="what" name="Blue Door Bakery" about="local bakery" type="restaurant" value="A local bakery" hero={false} /></Page> };

/* 3 · Question 3: what people should be able to do. Suggestions are always shown; the one that matches sets the example's main button. */
export const Q2_WhatChip: S = { parameters: { notes: NOTES.Q2_WhatChip }, name: '2 · What it is · chip tapped (streams "for ...")', render: () => <Page><QuestionStep step="what" name="Blue Door Bakery" about="online store" type="store" value="An online store" chip="Store" hero={false} /></Page> };
export const Q3_Job: S = { parameters: { notes: NOTES.Q3_Job }, name: '3 · What it is for · empty', render: () => <Page><QuestionStep step="job" name="Blue Door Bakery" about="local bakery" type="restaurant" hero={false} last /></Page> };
export const Q3_JobPicked: S = { parameters: { notes: NOTES.Q3_JobPicked }, name: '3 · What it is for · suggestion picked', render: () => <Page><QuestionStep step="job" name="Blue Door Bakery" about="local bakery" type="restaurant" job="orders" value="People order ahead" hero={false} last /></Page> };
export const Q3_Drafted: S = { parameters: { notes: NOTES.Q3_Drafted }, name: '3 · Added to chat', render: () => <Page><QuestionStep step="job" name="Blue Door Bakery" about="local bakery" type="restaurant" job="orders" value="People order ahead" hero={false} last drafted /></Page> };

/* 4 · Domain. Shown once, last before the build, and only when the domain picker is on. */
export const Domain: S = { parameters: { notes: NOTES.Domain }, name: '4 · Domain · default', render: () => <Page><FinishLayout name="Blue Door Bakery" about="local bakery" type="restaurant" job="orders"><DomainCard name="Blue Door Bakery" about="local bakery" type="restaurant" job="orders" /></FinishLayout></Page> };
export const DomainOther: S = { parameters: { notes: NOTES.DomainOther }, name: '4 · Domain · another domain', render: () => <Page><FinishLayout name="Blue Door Bakery" about="local bakery" type="restaurant" job="orders"><DomainCard name="Blue Door Bakery" about="local bakery" type="restaurant" job="orders" otherOpen /></FinishLayout></Page> };

/* 5 · Build. Same thread. The thread is left, the site stays as a live tab on the right and fills in as the steps finish. */
const P = { name: 'Blue Door Bakery', type: 'restaurant' as const, about: 'local bakery', job: 'orders', domain: 'bluedoorbakery.com' };
export const Build_Start: S = { parameters: { notes: NOTES.Build_Start }, name: '5 · Build · starting', render: () => <BuildInChat {...P} progress={0} /> };
export const Build_Middle: S = { parameters: { notes: NOTES.Build_Middle }, name: '5 · Build · half way', render: () => <BuildInChat {...P} progress={2} /> };

/* 6 · Site ready. Live address, a draft of the first entries (not on the site until yes), what is live, waiting, left. */
export const Ready_WithDraft: S = { parameters: { notes: NOTES.Ready_WithDraft }, name: '6 · Site ready · with draft', render: () => <SiteReady {...P} entries={[['Sourdough loaf', '$9'], ['Cinnamon buns', '$4'], ['Focaccia', '$7']]} /> };
export const Ready_NoDraft: S = { parameters: { notes: NOTES.Ready_NoDraft }, name: '6 · Site ready · blog, no draft', render: () => <SiteReady name="The Slow Route" type="blog" about="travel blog" job="subscribe" domain={null} /> };

/* Entry for people who already have sites: the always-visible panel next to their latest site. */
export const Entry_Panel: S = { parameters: { notes: NOTES.Entry_Panel }, name: 'Entry · Start a new site panel', render: () => <Page><div style={{ maxWidth: 520 }}><NewSitePanel /></div></Page> };
export const Entry_PanelTyped: S = { parameters: { notes: NOTES.Entry_PanelTyped }, name: 'Entry · panel with a name typed', render: () => <Page><div style={{ maxWidth: 520 }}><NewSitePanel value="Blue Door Bakery" /></div></Page> };
