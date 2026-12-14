import Link from 'next/link';
import * as S from './styled';

export function LearningHeader() {
  return (
    <S.Header>
      <S.HeaderInner>
        <S.Brand as={Link} href="/" aria-label="FlashCard - trang chủ">
          <S.BrandMark aria-hidden="true">F</S.BrandMark>
          <S.BrandText><strong>FlashCard</strong><span>HỌC TỪ VỰNG MỖI NGÀY</span></S.BrandText>
        </S.Brand>
        <S.Nav aria-label="Điều hướng chính">
          <S.NavLink as={Link} href="/">Trang chủ</S.NavLink>
          <S.NavLink as={Link} href="/units">Bài học</S.NavLink>
          <S.NavLink as={Link} href="/workspace">Góc học tập</S.NavLink>
        </S.Nav>
        <S.AccountLink as={Link} href="/login">Đăng nhập <span aria-hidden="true">→</span></S.AccountLink>
      </S.HeaderInner>
    </S.Header>
  );
}