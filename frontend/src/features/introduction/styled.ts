import styled from 'styled-components';
import { LEARNING } from '~/theme/colors';

export const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr);
  align-items: center;
  gap: 48px;
  padding: 82px 0 78px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 48px 0 42px;
  }
`;

export const HeroCopy = styled.div`max-width: 650px;`;

export const Eyebrow = styled.span`
  color: #647d55;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .1em;

  span { font-size: 15px; }
`;

export const Title = styled.h1`
  margin: 20px 0;
  font-family: var(--font-auth-heading), sans-serif;
  font-size: clamp(38px, 5vw, 61px);
  font-weight: 800;
  letter-spacing: -.045em;
  line-height: 1.15;

  em { color: #6c8c62; font-style: normal; }
`;

export const Description = styled.p`
  max-width: 535px;
  color: ${LEARNING.muted};
  font-size: 15px;
  line-height: 1.9;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 24px;
  margin-top: 30px;
`;

export const PrimaryLink = styled.a`
  display: inline-flex;
  min-height: 49px;
  align-items: center;
  gap: 16px;
  padding: 0 19px;
  border: 1.5px solid ${LEARNING.ink};
  border-radius: 10px;
  background: #d3e6c6;
  box-shadow: 3px 4px 0 ${LEARNING.ink};
  color: ${LEARNING.ink};
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 150ms ease, box-shadow 150ms ease;
  &:hover { transform: translate(2px, 2px); box-shadow: 1px 2px 0 ${LEARNING.ink}; }
`;

export const SecondaryLink = styled.a`
  color: ${LEARNING.ink};
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  span { margin-left: 5px; }
  &:hover { color: ${LEARNING.accentText}; }
`;

export const Note = styled.p`
  margin: 24px 0 0;
  color: ${LEARNING.muted};
  font-size: 12px;
  line-height: 1.7;
  span { margin-right: 5px; color: #79a26b; font-size: 9px; }
`;

export const Preview = styled.div`
  position: relative;
  padding: 26px 32px 38px 12px;
  &::before {
    position: absolute;
    inset: 45px 13px 18px 28px;
    border: 1px solid #c1ceb1;
    border-radius: 22px;
    background: #dce8d2;
    content: '';
    transform: rotate(5deg);
  }
  @media (max-width: 760px) { width: min(100%, 410px); margin: 0 auto; }
`;

export const PreviewCard = styled.div`
  position: relative;
  display: flex;
  min-height: 310px;
  flex-direction: column;
  padding: 23px;
  border: 1.5px solid ${LEARNING.ink};
  border-radius: 20px;
  background: ${LEARNING.surface};
  box-shadow: 5px 6px 0 ${LEARNING.ink};
  transform: rotate(-3deg);
`;

export const PreviewTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #7a806e;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .12em;
  svg { font-size: 20px; }
`;

export const PreviewContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 25px 0;
  text-align: center;
`;

export const PreviewLabel = styled.span`color: #789068; font-size: 10px; font-weight: 700; letter-spacing: .1em;`;
export const Word = styled.strong`
  margin: 10px 0 4px;
  font-family: var(--font-auth-heading), sans-serif;
  font-size: clamp(42px, 5vw, 60px);
  letter-spacing: -.05em;
  line-height: 1.1;
  span { color: #9cbb8c; }
`;
export const Pronunciation = styled.span`color: ${LEARNING.muted}; font-size: 12px;`;
export const Translation = styled.span`margin-top: 18px; padding: 8px 13px; border-radius: 8px; background: #edf3e6; font-size: 13px;`;
export const PreviewBottom = styled.div`
  display: flex;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px dashed ${LEARNING.border};
  color: #818879;
  font-size: 11px;
`;
export const PreviewSparkle = styled.span`position: absolute; top: 3px; right: 3px; z-index: 1; color: #bd9a55; font-size: 30px;`;
export const PreviewCaption = styled.span`
  position: absolute;
  right: -2px;
  bottom: 0;
  z-index: 1;
  padding: 10px 14px;
  border: 1px solid #cbbd97;
  border-radius: 11px;
  background: #f9e9bd;
  box-shadow: 2px 3px 0 #b6a780;
  color: #695b3d;
  font-size: 10px;
  line-height: 1.5;
  transform: rotate(5deg);
`;

export const Section = styled.section`padding: 25px 0 53px;`;
export const SectionHeading = styled.div`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 24px;
  h2 { margin: 9px 0 7px; font-family: var(--font-auth-heading), sans-serif; font-size: clamp(25px, 3vw, 32px); line-height: 1.2; }
  p { margin: 0; color: ${LEARNING.muted}; font-size: 13px; line-height: 1.7; }
  @media (max-width: 600px) { align-items: flex-start; flex-direction: column; }
`;
export const MoreLink = styled.a`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  color: #617c54;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  &:hover { text-decoration: underline; }
`;
export const SpaceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  @media (max-width: 850px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 440px) { grid-template-columns: 1fr; }
`;
const spaceColors = { lavender: '#ece5f6', peach: '#f9e7d8', mint: '#e0f0e2', blue: '#e0edf5' };
export const SpaceCard = styled.a<{ $tone: keyof typeof spaceColors }>`
  display: flex;
  min-height: 222px;
  flex-direction: column;
  padding: 21px;
  border: 1px solid ${LEARNING.border};
  border-radius: 16px;
  background: ${({ $tone }) => spaceColors[$tone]};
  color: ${LEARNING.ink};
  text-decoration: none;
  transition: transform 150ms ease, box-shadow 150ms ease;
  &:hover { box-shadow: 3px 5px 0 ${LEARNING.border}; transform: translateY(-3px); }
`;
export const SpaceTop = styled.div`display: flex; align-items: flex-start; justify-content: space-between;`;
export const SpaceIcon = styled.span`
  display: grid;
  width: 43px;
  height: 43px;
  place-items: center;
  border: 1px solid rgba(36, 35, 31, .12);
  border-radius: 13px;
  background: rgba(255, 255, 255, .6);
  font-size: 20px;
`;
export const SpaceArrow = styled.span`color: #6c7464; font-size: 19px;`;
export const SpaceBody = styled.div`
  flex: 1;
  h3 { margin: 17px 0 6px; font-family: var(--font-auth-heading), sans-serif; font-size: 20px; }
  p { margin: 0; color: #625f59; font-size: 12px; line-height: 1.65; }
`;
export const SpaceLabel = styled.span`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 22px;
  padding-top: 12px;
  border-top: 1px solid rgba(36, 35, 31, .12);
  color: #6d7165;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .04em;
  svg { flex-shrink: 0; font-size: 15px; }
`;
export const DemoNote = styled.p`margin: 12px 0 0; color: ${LEARNING.muted}; font-size: 11px; line-height: 1.6;`;
export const UnitGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  @media (max-width: 760px) { grid-template-columns: 1fr; }
`;
export const UnitCard = styled.a`
  display: flex;
  min-height: 260px;
  flex-direction: column;
  padding: 23px;
  border: 1px solid ${LEARNING.border};
  border-radius: 16px;
  background: ${LEARNING.surface};
  color: ${LEARNING.ink};
  text-decoration: none;
  transition: transform 150ms ease, box-shadow 150ms ease;
  &:hover { box-shadow: 3px 5px 0 ${LEARNING.accentSoft}; transform: translateY(-3px); }
  h3 { margin: 19px 0 5px; font-family: var(--font-auth-heading), sans-serif; font-size: 20px; }
  p { margin: 0; color: ${LEARNING.muted}; font-size: 12px; line-height: 1.6; }
`;
export const UnitCardTop = styled.div`display: flex; align-items: center; justify-content: space-between;`;
export const UnitTag = styled.span`color: #738768; font-size: 10px; font-weight: 700; letter-spacing: .08em;`;
export const Level = styled.span`padding: 5px 9px; border-radius: 7px; background: #edf3e8; color: #668258; font-size: 10px; font-weight: 700;`;
export const Example = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin: 20px 0;
  padding-left: 12px;
  border-left: 2px solid #bbd4aa;
  strong { font-size: 12px; }
  span { color: ${LEARNING.muted}; font-size: 11px; line-height: 1.5; }
`;
export const UnitFooter = styled.span`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px dashed ${LEARNING.border};
  color: #718264;
  font-size: 11px;
  svg { font-size: 17px; }
`;
export const ClosingNote = styled.section`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 27px 30px;
  margin: 5px 0 80px;
  border: 1px solid #bbceb0;
  border-radius: 16px;
  background: #e7f0e0;
  h2 { margin: 0 0 7px; font-family: var(--font-auth-heading), sans-serif; font-size: 20px; }
  p { margin: 0; color: ${LEARNING.subtle}; font-size: 12px; line-height: 1.7; }
  @media (max-width: 700px) { align-items: flex-start; flex-wrap: wrap; }
`;
export const ClosingIcon = styled.span`color: #789568; font-size: 32px;`;
export const ClosingLink = styled.a`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  color: #56734a;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  &:hover { text-decoration: underline; }
  @media (max-width: 700px) { margin-left: 0; }
`;
