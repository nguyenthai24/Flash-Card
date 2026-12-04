import type { PropsWithChildren } from 'react';
import Link from 'next/link';
import { authBodyFont, authHeadingFont } from '~/features/auth/common/fonts';
import styles from './learning.module.css';

export function LearningShell({ children }: PropsWithChildren) {
  return (
    <div className={`${styles.page} ${authBodyFont.variable} ${authHeadingFont.variable}`}>
      <a className={styles.skipLink} href="#main-content">Bỏ qua tới nội dung</a>
      <header className={styles.header}>
        <Link className={styles.brand} href="/"><span className={styles.brandMark}>F</span> FlashCard</Link>
        <nav className={styles.nav} aria-label="Điều hướng chính">
          <Link href="/">Trang chủ</Link>
          <Link href="/units">Bài học</Link>
          <Link href="/workspace">Góc học tập</Link>
          <Link href="/login">Đăng nhập</Link>
        </nav>
      </header>
      <main id="main-content" className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <span>FlashCard · Mỗi ngày một chút, tiến bộ thật nhiều.</span>
        <Link href="/units">Khám phá bài học →</Link>
      </footer>
    </div>
  );
}
