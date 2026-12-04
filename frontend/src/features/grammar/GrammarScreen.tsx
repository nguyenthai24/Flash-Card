'use client';

import { Meter, MockButton, PageIntro, Panel, Section, Tag } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

export function GrammarScreen() {
  return <>
    <PageIntro eyebrow="HIỂU TỪNG BƯỚC" title="Ngữ pháp." description="Xây nền tảng vững chắc từ những cấu trúc đơn giản nhất." />
    <div className={styles.chipRow}><span className={`${styles.chip} ${styles.chipSelected}`}>Theo lộ trình</span><span className={styles.chip}>Ngữ pháp cốt lõi</span></div>
    <Section title="Bắt đầu từ nền tảng" description="Các chủ điểm được sắp xếp từ dễ đến khó."><div className={styles.grid3}>{[['01', 'Làm quen câu đơn', 'Cấu trúc cơ bản để bắt đầu.'], ['02', 'Kể về thói quen', 'Diễn đạt những điều xảy ra mỗi ngày.'], ['03', 'Nói về hiện tại', 'Mô tả điều đang diễn ra.']].map(([number, title, desc]) => <Panel key={number}><Tag>CHƯƠNG {number} · A1</Tag><h3 className={styles.cardTitle}>{title}</h3><p className={styles.muted}>{desc}</p><Meter value={0} label="Tiến độ mẫu" /><div className={styles.cardBottom}><span>Chưa bắt đầu</span><MockButton>Xem bài</MockButton></div></Panel>)}</div></Section>
    <Section title="Các cấp tiếp theo" description="Tiếp tục hành trình khi bạn đã sẵn sàng."><div className={styles.grid4}>{['A2 · Cơ bản', 'B1 · Trung cấp', 'B2 · Trung cao', 'C1 · Nâng cao'].map((item) => <Panel key={item}><Tag>{item.split(' · ')[0]}</Tag><h3 className={styles.cardTitle}>{item.split(' · ')[1]}</h3><p className={styles.muted}>Bài học và bài luyện tập theo cấp.</p><div className={styles.cardBottom}><MockButton>Xem nội dung</MockButton></div></Panel>)}</div></Section>
  </>;
}
