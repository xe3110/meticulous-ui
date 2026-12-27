import React from 'react';
import { styled } from 'styled-components';

const BadgeEl = styled.span`
  background: ${({ $bg }) => $bg};
  color: ${({ $text }) => $text};
  font-size: 0.6875rem;
  font-weight: 600;
  border-radius: 0.25rem;
  padding: 1px 0.375rem;
  min-width: 1.25rem;
  text-align: center;
  line-height: 1.125rem;
  display: inline-block;
`;

const Badge = ({ count, colors: c }) => (
  <BadgeEl $bg={c.badgeBg} $text={c.badgeText} aria-label={`${count} items`}>
    {count}
  </BadgeEl>
);

export default Badge;
