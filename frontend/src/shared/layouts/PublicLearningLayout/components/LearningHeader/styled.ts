import styled from 'styled-components';
import { LEARNING } from '~/theme/colors';

export const Header = styled.header`
  border-bottom: 1px solid ${LEARNING.borderSubtle};
  background: ${LEARNING.surface};
`;

export const HeaderInner = styled.div`
  display: grid;
  width: min(1120px, calc(100% - 40px));
  min-height: 82px;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  margin: 0 auto;

  @media (max-width: 760px) {
    width: calc(100% - 32px);
    min-height: 0;
    grid-template-columns: 1fr auto;
    gap: 12px;
    padding: 14px 0 12px;
  }
`;

export const Brand = styled.a`
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 11px;
  color: inherit;
  text-decoration: none;
`;

export const BrandMark = styled.span`
  display: grid;
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  place-items: center;
  border: 1.5px solid ${LEARNING.ink};
  border-radius: 8px;
  background: ${LEARNING.accent};
  box-shadow: 2px 2px 0 ${LEARNING.ink};
  font-family: var(--font-auth-heading), sans-serif;
  font-size: 19px;
  font-weight: 800;
  transform: rotate(-4deg);
`;

export const BrandText = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;

  strong {
    font-family: var(--font-auth-heading), sans-serif;
    font-size: 20px;
    line-height: 1;
  }

  span {
    color: ${LEARNING.muted};
    font-size: 9px;
    font-weight: 700;
    line-height: 1.2;
  }

  @media (max-width: 390px) {
    span {
      display: none;
    }
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 6px;

  @media (max-width: 760px) {
    grid-column: 1 / -1;
    justify-content: space-between;
    gap: 4px;
  }
`;

export const NavLink = styled.a`
  padding: 9px 12px;
  border-radius: 6px;
  color: ${LEARNING.muted};
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    background: ${LEARNING.accentSoft};
    color: ${LEARNING.accentText};
  }

  @media (max-width: 760px) {
    padding: 8px 7px;
    font-size: 12px;
  }
`;

export const AccountLink = styled.a`
  display: inline-flex;
  min-height: 40px;
  align-items: center;
  justify-self: end;
  gap: 12px;
  padding: 0 15px;
  border: 1px solid ${LEARNING.ink};
  border-radius: 6px;
  background: ${LEARNING.ink};
  color: ${LEARNING.surface};
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    background: ${LEARNING.accent};
    color: ${LEARNING.ink};
  }

  @media (max-width: 390px) {
    min-height: 36px;
    gap: 6px;
    padding: 0 10px;
    font-size: 12px;
  }
`;