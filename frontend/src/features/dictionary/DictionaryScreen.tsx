'use client';

import { TextInput } from '@mantine/core';
import { MockButton, PageIntro, Panel, Section, Tag } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

export function DictionaryScreen() {
  return <>
    <PageIntro eyebrow="TRA CỨU NHANH" title="Từ điển." description="Một nơi nhỏ để tìm hiểu nghĩa, cách đọc và cách dùng của từ." />
    <Panel><div className={styles.row}><div style={{ flex: 1 }}><TextInput label="Từ cần tra" placeholder="Nhập một từ tiếng Anh..." disabled /></div><MockButton>Tra từ</MockButton></div><div style={{ marginTop: 22 }} className={styles.empty}>Kết quả tra cứu sẽ hiển thị tại đây sau khi kết nối nguồn dữ liệu.</div></Panel>
    <Section title="Khám phá một từ" description="Bố cục kết quả minh họa."><Panel><div className={styles.row}><div><Tag>VÍ DỤ MINH HỌA</Tag><div className={styles.word}>garden</div><p className={styles.muted}>/ˈɡɑːrdən/ · danh từ</p></div><MockButton>Nghe phát âm</MockButton></div><div className={styles.cardBottom}><span>Khu vườn</span><span>Ví dụ và cách dùng</span></div><p className={styles.muted} style={{ marginTop: 12 }}>The garden is full of flowers. · Khu vườn đầy hoa.</p></Panel></Section>
    <Section title="So sánh từ" description="Đặt hai từ cạnh nhau để tìm hiểu sự khác biệt."><Panel><div className={styles.grid2}><TextInput label="Từ thứ nhất" placeholder="Nhập từ..." disabled /><TextInput label="Từ thứ hai" placeholder="Nhập từ..." disabled /></div><div style={{ marginTop: 16 }}><MockButton>So sánh</MockButton></div></Panel></Section>
  </>;
}
