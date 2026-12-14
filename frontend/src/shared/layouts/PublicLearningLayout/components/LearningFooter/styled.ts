import styled from 'styled-components';
import { LEARNING } from '~/theme/colors';

export const Footer = styled.footer`
  margin-top: 32px;
  background: ${LEARNING.ink};
  color: ${LEARNING.surface};
`;

export const FooterInner = styled.div`
  width: min(1120px, calc(100% - 40px));
  padding: 34px 0 18px;
  margin: 0 auto;

  @media (max-width: 760px) {
    width: calc(100% - 32px);
    padding-top: 28px;
  }
`;

export const FooterTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding-bottom: 26px;
`;

export const FooterBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;

  strong {
    font-family: var(--font-auth-heading), sans-serif;
    font-size: 20px;
  }

  p {
    margin: 4px 0 0;
    color: ${LEARNING.borderSubtle};
    font-size: 12px;
  }

  @media (max-width: 480px) {
    align-items: flex-start;

    p {
      max-width: 190px;
      line-height: 1.5;
    }
  }
`;

export const BrandMark = styled.span`
  display: grid;
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  place-items: center;
  border: 1.5px solid ${LEARNING.surface};
  border-radius: 8px;
  background: ${LEARNING.accent};
  box-shadow: 2px 2px 0 ${LEARNING.surface};
  color: ${LEARNING.ink};
  font-family: var(--font-auth-heading), sans-serif;
  font-size: 19px;
  font-weight: 800;
  transform: rotate(-4deg);
`;

export const FooterNav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px 24px;

  a {
    color: ${LEARNING.borderSubtle};
    font-size: 13px;
    font-weight: 700;
    text-decoration: none;
  }

  a:hover {
    color: ${LEARNING.accent};
  }

  @media (max-width: 760px) {
    justify-content: flex-start;
  }
`;

export const FooterBottom = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-top: 15px;
  border-top: 1px solid ${LEARNING.muted};
  color: ${LEARNING.borderSubtle};
  font-size: 11px;

  a {
    color: inherit;
    text-decoration: none;
  }

  a:hover {
    color: ${LEARNING.surface};
  }

  @media (max-width: 420px) {
    flex-wrap: wrap;
  }
`;