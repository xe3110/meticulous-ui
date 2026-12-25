import PropTypes from 'prop-types';
import { useEffect, useLayoutEffect } from 'react';
import { styled } from 'styled-components';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const Root = styled.div`
  -webkit-text-size-adjust: 100%;
`;

const RootComponent = ({ children, ...rest }) => {
  useIsomorphicLayoutEffect(() => {
    const html = document.documentElement;
    const { body } = document;
    const prevHtmlFontSize = html.style.fontSize;
    const prevBodyFontSize = body.style.fontSize;

    html.style.fontSize = '62.5%';
    body.style.fontSize = '1.6rem';

    return () => {
      html.style.fontSize = prevHtmlFontSize;
      body.style.fontSize = prevBodyFontSize;
    };
  }, []);

  return <Root {...rest}>{children}</Root>;
};

RootComponent.propTypes = {
  children: PropTypes.node,
};

export default RootComponent;
