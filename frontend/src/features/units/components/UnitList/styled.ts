import styled from 'styled-components';
import { LEARNING } from '~/theme/colors';

export const Section = styled.section`
  padding: 40px 0 70px;

  .search {
    max-width: 440px;
    margin: 30px 0;
  }
`;

export const Eyebrow = styled.span`
  color: ${LEARNING.accentText};
  font-size: 12px;
  font-weight: 700;
`;

export const Title = styled.h1`
  margin: 14px 0;
  font-family: var(--font-auth-heading), sans-serif;
  font-size: clamp(38px, 5vw, 64px);
  font-weight: 800;
  line-height: 1.08;
`;

export const Lead = styled.p`
  max-width: 580px;
  color: ${LEARNING.muted};
  line-height: 1.8;
`;

export const SmallNote = styled.p`
  margin-top: 18px;
  color: ${LEARNING.muted};
  font-size: 12px;
  line-height: 1.7;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const UnitCard = styled.a`
  display: flex;
  min-height: 235px;
  flex-direction: column;
  padding: 24px;
  border: 1.5px solid ${LEARNING.border};
  border-radius: 8px;
  background: ${LEARNING.surface};
  color: ${LEARNING.ink};
  text-decoration: none;
  transition: transform 150ms ease, box-shadow 150ms ease;

  &:hover {
    box-shadow: 4px 8px 0 ${LEARNING.accentSoft};
    transform: translateY(-3px);
  }

  h3 {
    margin: 12px 0 14px;
    font-family: var(--font-auth-heading), sans-serif;
    font-size: 24px;
    font-weight: 800;
  }

  strong {
    font-size: 14px;
  }

  p {
    margin: 5px 0 20px;
    color: ${LEARNING.muted};
    font-size: 13px;
  }
`;

export const Tag = styled.span`
  align-self: flex-start;
  color: ${LEARNING.accentText};
  font-size: 11px;
  font-weight: 700;
`;

export const CardLink = styled.span`
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 15px;
  border-top: 1px dashed ${LEARNING.border};
  color: ${LEARNING.accentText};
  font-size: 12px;
  font-weight: 700;
`;

export const Empty = styled.p`
  padding: 30px;
  border: 1px dashed ${LEARNING.border};
  border-radius: 8px;
  background: ${LEARNING.surface};
  color: ${LEARNING.muted};
`;