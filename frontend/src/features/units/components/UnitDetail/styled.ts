import styled from 'styled-components';
import { LEARNING } from '~/theme/colors';

export const Detail = styled.section`
  max-width: 800px;
  padding: 40px 0 80px;
  margin: 0 auto;

  .textLink {
    color: ${LEARNING.accentText};
    font-weight: 700;
    text-decoration: none;
  }
`;

export const DetailIntro = styled.div`
  margin: 36px 0;

  > p:last-child {
    margin-top: 18px;
    line-height: 1.7;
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

export const StudyArea = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

export const ProgressLabel = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  color: ${LEARNING.muted};
  font-size: 12px;
  font-weight: 700;
`;

export const StudyCard = styled.button`
  position: relative;
  display: flex;
  width: 100%;
  min-height: 300px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 30px;
  margin: 20px 0;
  border: 1.5px solid ${LEARNING.ink};
  border-radius: 8px;
  background: ${LEARNING.surface};
  box-shadow: 5px 6px 0 ${LEARNING.ink};
  color: ${LEARNING.ink};
  cursor: pointer;
  text-align: center;

  strong {
    font-family: var(--font-auth-heading), sans-serif;
    font-size: 48px;
    line-height: 1.1;
  }

  span {
    line-height: 1.6;
  }

  small {
    color: ${LEARNING.muted};
    font-size: 12px;
  }
`;

export const Tag = styled.span`
  color: ${LEARNING.accentText};
  font-size: 11px;
  font-weight: 700;
`;

export const StudyActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
`;

export const Error = styled.p`
  margin-top: 12px;
  color: ${LEARNING.danger};
  font-size: 14px;
`;

export const SmallNote = styled.p`
  margin-top: 18px;
  color: ${LEARNING.muted};
  font-size: 12px;
  line-height: 1.7;
`;

export const WordHeading = styled.h2`
  margin-top: 60px;
  font-family: var(--font-auth-heading), sans-serif;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.2;
`;

export const WordList = styled.div`
  margin-top: 20px;
  border: 1px solid ${LEARNING.borderSubtle};
  border-radius: 8px;
  background: ${LEARNING.surface};

  > div {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px;
    padding: 16px;
    border-bottom: 1px dashed ${LEARNING.borderSubtle};
    font-size: 14px;
  }

  > div:last-child {
    border-bottom: 0;
  }

  span {
    color: ${LEARNING.muted};
  }

  @media (max-width: 760px) {
    > div {
      grid-template-columns: 1fr 1fr;
    }

    > div span:last-child {
      grid-column: 1 / -1;
    }
  }
`;