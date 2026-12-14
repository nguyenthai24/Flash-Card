import styled from 'styled-components';
import { LEARNING } from '~/theme/colors';

export const Page = styled.div`
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  background-color: ${LEARNING.background};
  background-image: linear-gradient(90deg, ${LEARNING.gridLine} 1px, transparent 1px),
    linear-gradient(${LEARNING.gridLine} 1px, transparent 1px);
  background-size: 32px 32px;
  color: ${LEARNING.ink};
  font-family: var(--font-auth-body), sans-serif;

  a:focus-visible,
  button:focus-visible,
  input:focus-visible {
    outline: 3px solid ${LEARNING.accentText};
    outline-offset: 3px;
  }
`;

export const SkipLink = styled.a`
  position: absolute;
  top: -60px;
  left: 16px;
  z-index: 20;
  padding: 10px;
  background: ${LEARNING.surface};

  &:focus {
    top: 10px;
  }
`;

export const Main = styled.main`
  width: min(1120px, calc(100% - 40px));
  flex: 1;
  margin: 0 auto;

  @media (max-width: 760px) {
    width: calc(100% - 32px);
  }
`;
