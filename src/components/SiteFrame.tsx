import React from 'react';
import { frameHtml, SiteProps } from '../lib/site';
/* The example site in a browser frame. It follows what the person typed: name and address always,
   the look of the kind of site they described, and the main button of what they said it is for. */
export function SiteFrame({ extra, ...o }: SiteProps & { extra?: string }) {
  return <div dangerouslySetInnerHTML={{ __html: frameHtml(o, extra) }} />;
}
