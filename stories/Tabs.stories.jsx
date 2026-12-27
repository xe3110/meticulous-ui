import { useState } from 'react';

import Tabs from '../src/components/Tabs';
import InfoCircleOutline from '../src/components/Icons/InfoCircleOutline';
import LockKeyholeOutline from '../src/components/Icons/LockKeyholeOutline';
import StarOutline from '../src/components/Icons/StarOutline';
import { themeArgType, isDarkArgType, darkStory } from './themes';

const ITEMS = [
  { id: 'overview', label: 'Overview', content: 'Project summary and recent activity.' },
  { id: 'members', label: 'Members', content: 'People with access to this project.' },
  { id: 'billing', label: 'Billing', content: 'Available to owners only.', disabled: true },
  { id: 'settings', label: 'Settings', content: 'Name, visibility and integrations.' },
];

const ICON_ITEMS = [
  { id: 'info', label: 'Info', icon: <InfoCircleOutline size={18} />, content: 'Details.' },
  { id: 'access', label: 'Access', icon: <LockKeyholeOutline size={18} />, content: 'Roles.' },
  { id: 'starred', label: 'Starred', icon: <StarOutline size={18} />, content: 'Favourites.' },
];

export default {
  title: 'Navigation/Tabs',
  component: Tabs,
  argTypes: { theme: themeArgType, isDark: isDarkArgType },
  parameters: {
    docs: {
      description: {
        component: 'Switches between panels of related content. Follows the WAI-ARIA tabs pattern.',
      },
      source: {
        language: 'jsx',
        code: `
import Tabs from 'meticulous-ui/components/Tabs';

const items = [
  { id: 'overview', label: 'Overview', content: 'Project summary.' },
  { id: 'members', label: 'Members', content: 'People with access.' },
];

const App = () => <Tabs aria-label='Project' items={items} />;
        `,
      },
    },
  },
};

export const Default = (args) => <Tabs {...args} aria-label='Project' items={ITEMS} />;
Default.args = {
  theme: 'blue',
  variant: 'line',
  orientation: 'horizontal',
  activationMode: 'automatic',
  isFitted: false,
};

export const Pill = () => <Tabs aria-label='Project' variant='pill' items={ITEMS} />;

export const WithIcons = () => <Tabs aria-label='Document' items={ICON_ITEMS} theme='teal' />;

export const Vertical = () => <Tabs aria-label='Project' orientation='vertical' items={ITEMS} />;

const ControlledDemo = () => {
  const [tab, setTab] = useState('members');
  return <Tabs aria-label='Project' items={ITEMS} value={tab} onChange={setTab} isFitted />;
};
export const Controlled = () => <ControlledDemo />;

export const Dark = darkStory(
  Default,
  `
import Tabs from 'meticulous-ui/components/Tabs';

const App = () => (
  <Tabs isDark aria-label='Project' items={items} />
);
`
);
