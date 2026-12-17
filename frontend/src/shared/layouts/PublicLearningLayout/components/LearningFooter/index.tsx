import Link from 'next/link';
import * as S from './styled';

export function LearningFooter() {
  return (
    <S.Footer>
      <S.FooterInner>
        <S.FooterTop>
          <S.FooterBrand>
            <S.BrandMark aria-hidden="true">F</S.BrandMark>
            <div><strong>FlashCard</strong><p>Mỗi ngày một chút, tiến bộ thật nhiều.</p></div>
          </S.FooterBrand>
          <S.FooterNav aria-label="Liên kết cuối trang">
            <Link href="/units">Bài học</Link>
            <Link href="/workspace">Góc học tập</Link>
            <Link href="/login">Đăng nhập</Link>
          </S.FooterNav>
        </S.FooterTop>
        <S.FooterBottom>
          <span>FlashCard</span>
          <Link href="/units">Khám phá bài học <span aria-hidden="true">→</span></Link>
        </S.FooterBottom>
      </S.FooterInner>
    </S.Footer>
  );
}