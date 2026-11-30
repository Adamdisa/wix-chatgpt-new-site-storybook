import type { Preview } from '@storybook/react-vite';
import '../src/styles/base.css';
import '../src/styles/newsite.css';
const preview: Preview = {
  parameters: { layout: 'fullscreen', controls: { expanded: true }, options: { storySort: { order: ['New site flow', 'Parts'] } } },
};
export default preview;
