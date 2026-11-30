import React from 'react';
import type { Preview } from '@storybook/react-vite';
import '../src/styles/base.css';
import '../src/styles/newsite.css';
import type { Notes } from '../src/stories/notes';

/* Every story gets an "Implementation notes" panel (bottom right): what the screen is, exact copy, behaviour to build. Add ?plain to the story URL to hide it (used for Figma captures). */
const NotesPanel = ({ n }: { n: Notes }) => React.createElement('details', { className: 'sbnotes' },
  React.createElement('summary', null, 'Implementation notes'),
  React.createElement('div', { className: 'sbn-body' },
    React.createElement('p', { className: 'sbn-what' }, n.what),
    React.createElement('h4', null, 'Copy to render'), React.createElement('ul', null, n.copy.map((c, i) => React.createElement('li', { key: i }, c))),
    React.createElement('h4', null, 'Behaviour to build'), React.createElement('ul', null, n.behaviour.map((c, i) => React.createElement('li', { key: i }, c))),
    n.done ? React.createElement(React.Fragment, null, React.createElement('h4', null, 'Done when'), React.createElement('ul', null, n.done.map((c, i) => React.createElement('li', { key: i }, c)))) : null));

const preview: Preview = {
  parameters: { layout: 'fullscreen', controls: { expanded: true }, options: { storySort: { order: ['New site flow', 'Parts'] } } },
  decorators: [(Story, ctx) => {
    const n = ctx.parameters.notes as Notes | undefined;
    const plain = typeof location !== 'undefined' && new URLSearchParams(location.search).has('plain');
    return React.createElement(React.Fragment, null, React.createElement(Story), n && !plain ? React.createElement(NotesPanel, { n }) : null);
  }],
};
export default preview;
