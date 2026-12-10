'use client';

import type { PropsWithChildren } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { authBodyFont, authHeadingFont } from '~/theme/fonts';
import { navigation } from '../data/navigation';
import styles from '~/shared/ui/workspace/workspace.module.css';

export function WorkspaceShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  return (
    <div className={`${styles.shell} ${authBodyFont.variable} ${authHeadingFont.variable}`}>
      <a className={styles.skip} href="#workspace-main">Bỏ qua tới nội dung</a>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand}><span className={styles.brandMark}>F</span> FlashCard<span className={styles.brandDot}>.</span></Link>
        <p className={styles.sidebarLabel}>KHÔNG GIAN HỌC TẬP</p>
        <nav className={styles.nav} aria-label="Điều hướng học tập">
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} className={`${styles.navLink} ${pathname === href ? styles.active : ''}`}>
              <Icon size={18} aria-hidden="true" /><span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className={styles.sidebarNote}><span>✦</span><p>Một chút mỗi ngày,<br /><strong>giỏi hơn từng ngày.</strong></p></div>
      </aside>
      <div className={styles.content}>
        <header className={styles.topbar}>
          <div><span className={styles.topbarLabel}>FLASHCARD / GÓC HỌC TẬP</span><p>Chào bạn, hôm nay mình học gì?</p></div>
          <Link href="/login" className={styles.topLink}>Đăng nhập <span>↗</span></Link>
        </header>
        <main className={styles.main} id="workspace-main">
          <div className={styles.demoNotice}>Giao diện mẫu · Số liệu minh họa, các thao tác chưa kết nối dữ liệu.</div>
          {children}
        </main>
        <footer className={styles.footer}>FlashCard · Cùng bạn xây thói quen học mỗi ngày <span>✿</span></footer>
      </div>
    </div>
  );
}
