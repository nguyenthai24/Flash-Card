import type { PropsWithChildren } from 'react';
import { authBodyFont, authHeadingFont } from '~/theme/fonts';
import { LearningFooter } from './components/LearningFooter';
import { LearningHeader } from './components/LearningHeader';
import * as S from './styled';

export function PublicLearningLayout({ children }: PropsWithChildren) {
  return (
    <S.Page className={`${authBodyFont.variable} ${authHeadingFont.variable}`}>
      <S.SkipLink href="#main-content">Bỏ qua tới nội dung</S.SkipLink>
      <LearningHeader />
      <S.Main id="main-content">{children}</S.Main>
      <LearningFooter />
    </S.Page>
  );
}