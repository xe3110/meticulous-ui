import { styled } from 'styled-components';

import Tooltip from '../src/components/Tooltip';
import Button from '../src/components/Button';
import { isDarkArgType, darkStory } from './themes';

const Center = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.6rem;
  padding: 8rem;
`;

export default {
  title: 'Atoms/Tooltip',
  component: Tooltip,
  parameters: {
    docs: {
      description: {
        component: 'Describes an element on hover or keyboard focus.',
      },
      source: {
        language: 'jsx',
        code: `
import Tooltip from 'meticulous-ui/components/Tooltip';
import Button from 'meticulous-ui/components/Button';

const App = () => (
  <Tooltip content='Saves without publishing'>
    <Button>Save draft</Button>
  </Tooltip>
);
        `,
      },
    },
  },
  argTypes: { isDark: isDarkArgType },
};

export const Default = (args) => (
  <Center>
    <Tooltip {...args}>
      <Button>Save draft</Button>
    </Tooltip>
  </Center>
);
Default.args = {
  content: 'Saves without publishing',
  placement: 'top',
  openDelay: 300,
  maxWidth: '28rem',
  isDisabled: false,
};

export const Placements = () => (
  <Center>
    {['top', 'right', 'bottom', 'left'].map((placement) => (
      <Tooltip key={placement} content={`Placed ${placement}`} placement={placement}>
        <Button>{placement}</Button>
      </Tooltip>
    ))}
  </Center>
);

export const LongContent = () => (
  <Center>
    <Tooltip content='Drafts are visible to members of your workspace only, and are deleted after 90 days without an edit.'>
      <Button>Details</Button>
    </Tooltip>
  </Center>
);

export const Dark = darkStory(
  Default,
  `
import Tooltip from 'meticulous-ui/components/Tooltip';

const App = () => (
  <Tooltip isDark content='Saves without publishing'>
    <Button>Save draft</Button>
  </Tooltip>
);
`
);
