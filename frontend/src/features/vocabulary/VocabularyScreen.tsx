'use client';

import { TextInput } from '@mantine/core';
import { ActionLink, Meter, MockButton, PageIntro, Panel, Section, Tag } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

export function VocabularyScreen() {
  return <>
    <PageIntro eyebrow="BỘ SƯU TẬP TỪ" title="Từ vựng." description="Gom những từ mới, học theo chủ đề và ôn lại khi cần." action={<ActionLink href="/units">Xem các Unit mẫu</ActionLink>} />
    <div className={styles.split}>
      <Panel className={styles.hero}><Tag>ÔN TẬP HÔM NAY</Tag><h2>Gặp lại một từ quen.</h2><p className={styles.muted}>Những từ cần ôn sẽ xuất hiện ở đây khi tiến độ được kết nối.</p><div style={{ marginTop: 18 }}><MockButton>Ôn tập ngay</MockButton></div></Panel>
      <Panel><Tag>BỘ TỪ CỦA BẠN</Tag><div className={styles.statValue}>0 từ</div><p className={styles.muted}>Những từ bạn lưu và tự tạo.</p><Meter value={0} label="Đã học" /><div className={styles.cardBottom}><MockButton>Tạo từ vựng</MockButton><MockButton>Tạo danh sách</MockButton></div></Panel>
    </div>
    <Section title="Bộ từ gợi ý" description="Một vài chủ đề để bắt đầu hành trình của bạn."><div className={styles.grid3}>{[['Lời chào', 'Gặp gỡ và làm quen', 'A1'], ['Một ngày nhỏ', 'Những hoạt động gần gũi', 'A1'], ['Thế giới quanh mình', 'Nơi chốn và con người', 'A1–A2']].map(([title, desc, level]) => <Panel key={title}><Tag>{level}</Tag><h3 className={styles.cardTitle}>{title}</h3><p className={styles.muted}>{desc}</p><Meter value={0} label="Tiến độ mẫu" /><div className={styles.cardBottom}><span>Bộ từ minh họa</span><MockButton>Học từ</MockButton></div></Panel>)}</div></Section>
    <Section title="Thư viện từ của bạn" description="Tìm lại và sắp xếp những từ đã lưu."><Panel><div className={styles.row}><div style={{ flex: 1 }}><TextInput label="Tìm từ vựng" placeholder="Nhập từ muốn tìm..." disabled /></div><MockButton>Lọc cấp độ</MockButton></div><div style={{ marginTop: 18 }} className={styles.empty}>Chưa có dữ liệu từ vựng để hiển thị.</div></Panel></Section>
    <Section title="Cần học lại" description="Những từ cần thêm thời gian sẽ được tập hợp tại đây."><Panel><div className={styles.empty}>Danh sách học lại hiện đang trống.</div></Panel></Section>
  </>;
}
