import styled from 'styled-components';
import { LEARNING } from '~/theme/colors';

export const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: center;
  gap: 50px;
  padding: 92px 0 100px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 55px 0 65px;
  }
`;

export const HeroCopy = styled.div`
  max-width: 620px;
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

  em {
    color: ${LEARNING.accentText};
    font-style: normal;
  }
`;

export const Description = styled.p`
  max-width: 580px;
  color: ${LEARNING.muted};
  line-height: 1.8;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  margin-top: 28px;
`;

export const PrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  padding: 0 18px;
  border: 1.5px solid ${LEARNING.ink};
  border-radius: 8px;
  background: ${LEARNING.accent};
  box-shadow: 3px 4px 0 ${LEARNING.ink};
  color: ${LEARNING.ink};
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    background: ${LEARNING.accentHover};
  }
`;

export const SecondaryLink = styled.a`
  color: ${LEARNING.ink};
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: ${LEARNING.accentText};
  }
`;

export const Note = styled.p`
  margin-top: 18px;
  color: ${LEARNING.muted};
  font-size: 12px;
  line-height: 1.7;
`;

export const Preview = styled.div`
  position: relative;
  padding: 25px 20px;

  &::before {
    position: absolute;
    inset: 45px 0 5px 35px;
    border-radius: 22px;
    background: ${LEARNING.accentSoft};
    content: '';
    transform: rotate(4deg);
  }
`;

export const PreviewCard = styled.div`
  position: relative;
  display: flex;
  width: 100%;
  min-height: 280px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 30px;
  border: 1.5px solid ${LEARNING.ink};
  border-radius: 18px;
  background: ${LEARNING.surface};
  box-shadow: 5px 6px 0 ${LEARNING.ink};
  text-align: center;
  transform: rotate(-3deg);
`;

export const PreviewLabel = styled.span`
  color: ${LEARNING.accentText};
  font-size: 12px;
  font-weight: 700;
`;

export const Word = styled.strong`
  font-family: var(--font-auth-heading), sans-serif;
  font-size: 48px;
  line-height: 1.1;
`;

export const Pronunciation = styled.span`
  line-height: 1.6;
`;

export const Translation = styled.span`
  padding-top: 14px;
  border-top: 1px dashed ${LEARNING.border};
  line-height: 1.6;
`;

export const Section = styled.section`
  padding: 40px 0 70px;
`;

export const SectionHeading = styled.div`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;

  h2 {
    margin: 8px 0;
    font-family: var(--font-auth-heading), sans-serif;
    font-size: 30px;
    font-weight: 800;
    line-height: 1.2;
  }

  @media (max-width: 760px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const MoreLink = styled.a`
  color: ${LEARNING.accentText};
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
`;

export const UnitGrid = styled.div`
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

export const UnitTag = styled.span`
  align-self: flex-start;
  color: ${LEARNING.accentText};
  font-size: 11px;
  font-weight: 700;
`;

export const UnitFooter = styled.span`
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 15px;
  border-top: 1px dashed ${LEARNING.border};
  color: ${LEARNING.accentText};
  font-size: 12px;
  font-weight: 700;
`;

export const ClosingNote = styled.section`
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 28px;
  margin-bottom: 80px;
  border: 1.5px solid ${LEARNING.borderAccent};
  border-radius: 8px;
  background: ${LEARNING.accentSoft};

  h2 {
    margin: 0 0 8px;
    font-family: var(--font-auth-heading), sans-serif;
    font-size: 24px;
  }

  p {
    color: ${LEARNING.subtle};
    line-height: 1.7;
  }
`;

export const ClosingIcon = styled.span`
  color: ${LEARNING.accentText};
  font-size: 38px;
`;