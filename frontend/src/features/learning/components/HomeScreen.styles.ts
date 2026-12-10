import styled from 'styled-components';
import { PRODUCT } from '~/theme/colors';

export const Page = styled.div`
  color: ${PRODUCT.ink};
`;

export const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
  gap: 48px;
  align-items: center;
  padding: 72px 0 84px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 48px 0 60px;
  }
`;

export const HeroCopy = styled.div`
  max-width: 620px;
`;

export const Eyebrow = styled.span`
  color: ${PRODUCT.accentDark};
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
`;

export const Title = styled.h1`
  max-width: 620px;
  margin: 14px 0 18px;
  font-size: clamp(42px, 6vw, 76px);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 0.98;

  em {
    color: ${PRODUCT.accentDark};
    font-style: normal;
  }
`;

export const Description = styled.p`
  max-width: 560px;
  color: ${PRODUCT.ink};
  font-size: 16px;
  line-height: 1.8;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
  margin-top: 28px;
`;

export const PrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 46px;
  padding: 0 20px;
  border: 1px solid ${PRODUCT.ink};
  border-radius: 12px;
  background: ${PRODUCT.accentDark};
  box-shadow: 3px 4px 0 ${PRODUCT.ink};
  color: ${PRODUCT.ink};
  font-size: 14px;
  font-weight: 800;
  text-decoration: none;
  transition: transform 160ms ease, box-shadow 160ms ease;

  &:hover {
    transform: translate(-1px, -1px);
    box-shadow: 5px 6px 0 ${PRODUCT.ink};
  }
`;

export const SecondaryLink = styled.a`
  color: ${PRODUCT.ink};
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: ${PRODUCT.accentDark};
  }
`;

export const Note = styled.p`
  margin-top: 16px;
  color: ${PRODUCT.ink};
  font-size: 12px;
`;

export const Preview = styled.div`
  position: relative;
  padding: 28px 20px 24px;

  &::before {
    position: absolute;
    inset: 36px 0 0 34px;
    border-radius: 28px;
    background: ${PRODUCT.accentSoft};
    content: '';
    transform: rotate(5deg);
  }
`;

export const PreviewCard = styled.div`
  position: relative;
  display: flex;
  min-height: 310px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 32px;
  border: 1px solid ${PRODUCT.ink};
  border-radius: 24px;
  background: ${PRODUCT.surface};
  box-shadow: 5px 6px 0 ${PRODUCT.ink};
  text-align: center;
  transform: rotate(-3deg);
`;

export const PreviewLabel = styled.span`
  color: ${PRODUCT.accentDark};
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
`;

export const Word = styled.strong`
  font-size: clamp(40px, 6vw, 62px);
  letter-spacing: -0.05em;
`;

export const Pronunciation = styled.span`
  color: ${PRODUCT.ink};
  font-size: 14px;
`;

export const Translation = styled.span`
  padding-top: 14px;
  border-top: 1px dashed ${PRODUCT.border};
  color: ${PRODUCT.ink};
  font-size: 13px;
`;

export const Section = styled.section`
  padding: 34px 0 72px;
`;

export const SectionHeading = styled.div`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;

  h2 {
    margin: 8px 0 0;
    font-size: clamp(26px, 4vw, 38px);
    letter-spacing: -0.04em;
  }

  @media (max-width: 560px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const MoreLink = styled.a`
  color: ${PRODUCT.accentDark};
  font-size: 13px;
  font-weight: 800;
  text-decoration: none;
`;

export const UnitGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const UnitCard = styled.a`
  display: flex;
  min-height: 220px;
  flex-direction: column;
  padding: 22px;
  border: 1px solid ${PRODUCT.border};
  border-radius: 18px;
  background: ${PRODUCT.surface};
  color: ${PRODUCT.ink};
  text-decoration: none;
  transition: transform 160ms ease, box-shadow 160ms ease;

  &:hover {
    box-shadow: 4px 5px 0 ${PRODUCT.border};
    transform: translateY(-4px);
  }

  h3 {
    margin: 12px 0;
    font-size: 22px;
    letter-spacing: -0.03em;
  }

  strong {
    font-size: 13px;
    line-height: 1.6;
  }

  p {
    margin: 6px 0 18px;
    color: ${PRODUCT.ink};
    font-size: 12px;
  }
`;

export const UnitTag = styled.span`
  align-self: flex-start;
  color: ${PRODUCT.accentDark};
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.08em;
`;

export const UnitFooter = styled.span`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px dashed ${PRODUCT.border};
  color: ${PRODUCT.accentDark};
  font-size: 11px;
  font-weight: 800;
`;

export const ClosingNote = styled.section`
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 24px;
  margin-bottom: 72px;
  border: 1px solid ${PRODUCT.border};
  border-radius: 18px;
  background: ${PRODUCT.accentSoft};

  h2 {
    margin: 0 0 6px;
    font-size: 22px;
  }

  p {
    margin: 0;
    color: ${PRODUCT.ink};
    font-size: 13px;
    line-height: 1.7;
  }
`;

export const ClosingIcon = styled.span`
  color: ${PRODUCT.accentDark};
  font-size: 34px;
`;
