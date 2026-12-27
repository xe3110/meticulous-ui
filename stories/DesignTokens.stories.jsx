import { styled } from 'styled-components';

import {
  breakpoints,
  darkTheme,
  lightTheme,
  motion,
  radii,
  shadows,
  spacing,
  typography,
  zIndex,
} from '../src/tokens';
import blue from '../src/colors/blue';
import grey from '../src/colors/grey';
import white from '../src/colors/white';
import { themeVar } from '../src/tokens/theme';

const List = styled.dl`
  display: grid;
  grid-template-columns: max-content max-content 1fr;
  gap: ${spacing.md} ${spacing.xl};
  align-items: center;
  margin: 0;
  font-family: ${typography.fontFamily.sans};
  font-size: ${typography.fontSize.sm};
  color: ${themeVar('textPrimary', grey.m900)};
`;

const Term = styled.dt`
  font-weight: ${typography.fontWeight.semibold};
`;

const Value = styled.dd`
  margin: 0;
  font-family: ${typography.fontFamily.mono};
  color: ${themeVar('textSecondary', grey.m700)};
`;

const Box = styled.div`
  width: 8rem;
  height: 4.8rem;
  background: ${blue.m100};
`;

const TokenList = ({ tokens, preview = () => null }) => (
  <List>
    {Object.entries(tokens).map(([name, value]) => (
      <div key={name} style={{ display: 'contents' }}>
        <Term>{name}</Term>
        <Value>{String(value)}</Value>
        <Value>{preview(value)}</Value>
      </div>
    ))}
  </List>
);

export default {
  title: 'Tokens/Design Tokens',
  parameters: { controls: { disable: true }, actions: { disable: true } },
};

export const Spacing = () => (
  <TokenList
    tokens={spacing}
    preview={(value) => <Box style={{ width: value, height: '1.6rem' }} />}
  />
);

export const Radii = () => (
  <TokenList tokens={radii} preview={(value) => <Box style={{ borderRadius: value }} />} />
);

export const Shadows = () => (
  <TokenList
    tokens={shadows}
    preview={(value) => (
      <Box style={{ boxShadow: value, background: themeVar('surface', white), margin: '1.6rem' }} />
    )}
  />
);

export const FontSizes = () => (
  <TokenList
    tokens={typography.fontSize}
    preview={(value) => (
      <span style={{ fontSize: value, fontFamily: typography.fontFamily.sans }}>Aa</span>
    )}
  />
);

const swatch = (value) => (
  <Box style={{ background: value, height: '2.4rem', border: `1px solid ${grey.m400}` }} />
);

export const LightTheme = () => <TokenList tokens={lightTheme} preview={swatch} />;

export const DarkTheme = () => <TokenList tokens={darkTheme} preview={swatch} />;

export const Breakpoints = () => <TokenList tokens={breakpoints} />;

export const ZIndex = () => <TokenList tokens={zIndex} />;

export const Motion = () => <TokenList tokens={{ ...motion.duration, ...motion.easing }} />;
