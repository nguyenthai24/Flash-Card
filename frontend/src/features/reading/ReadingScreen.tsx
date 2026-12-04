'use client';

import { MockButton, PageIntro, Panel, Section, Tag } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

export function ReadingScreen() {
  return <>
    <PageIntro eyebrow="ĐỌC, HIỂU, DIỄN ĐẠT" title="Đọc & dịch." description="Từng câu, từng đoạn: khám phá cách diễn đạt bằng hai ngôn ngữ." />
    <div className={styles.grid2}>
      <Panel className={styles.hero}><Tag>LUYỆN TỪNG CÂU</Tag><h2>Bắt đầu từ một câu.</h2><p className={styles.muted}>Luyện dịch từng câu theo bài hoặc theo thứ tự ngẫu nhiên.</p><div style={{ marginTop: 16 }}><MockButton>Bắt đầu</MockButton></div></Panel>
      <Panel><Tag>LUYỆN ĐOẠN VĂN</Tag><h2 className={styles.cardTitle}>Một câu chuyện dài hơn.</h2><p className={styles.muted}>Luyện đọc hiểu và diễn đạt lại từng đoạn văn.</p><div className={styles.empty} style={{ marginTop: 18 }}>Chưa có bài đang học.</div></Panel>
    </div>
    <Section title="Góc đọc song ngữ" description="Khám phá những chủ đề thú vị qua bài đọc."><div className={styles.grid3}>{['Cuộc sống', 'Khoa học', 'Văn hóa'].map((topic) => <Panel key={topic}><Tag>CHỦ ĐỀ</Tag><h3 className={styles.cardTitle}>{topic}</h3><p className={styles.muted}>Bài đọc minh họa theo chủ đề.</p><div className={styles.cardBottom}><MockButton>Xem bài đọc</MockButton></div></Panel>)}</div></Section>
    <Section title="Bài học của tôi" description="Tạo bài luyện và xem lại các lần thực hành."><div className={styles.grid2}><Panel><h3 className={styles.cardTitle}>Bài do bạn tạo</h3><p className={styles.muted}>Bắt đầu từ văn bản của bạn hoặc tạo bài theo chủ đề.</p><div className={styles.cardBottom}><MockButton>Dán văn bản</MockButton><MockButton>Tạo bài</MockButton></div></Panel><Panel><h3 className={styles.cardTitle}>Lịch sử luyện tập</h3><div className={styles.empty} style={{ marginTop: 12 }}>Chưa có bài luyện gần đây.</div></Panel></div></Section>
  </>;
}
