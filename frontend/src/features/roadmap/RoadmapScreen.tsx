'use client';

import { ActionLink, Meter, MockButton, PageIntro, Panel, Section, Tag } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

export function RoadmapScreen() {
  return <>
    <PageIntro eyebrow="ĐI TỪNG BƯỚC" title="Lộ trình học tập." description="Một bản đồ nhỏ giúp bạn biết mình đang ở đâu và nên bắt đầu từ đâu." />
    <Panel className={styles.hero}><Tag>MỤC TIÊU CỦA BẠN</Tag><h2>Cùng xây một thói quen mới.</h2><p className={styles.muted}>Chọn cấp độ và thời gian học phù hợp để tạo lộ trình riêng.</p><div style={{ marginTop: 16 }}><MockButton>Thiết lập mục tiêu</MockButton></div></Panel>
    <Section title="Chọn cấp độ" description="Lộ trình mẫu từ cơ bản đến nâng cao."><div className={styles.chipRow}>{['A1', 'A2', 'B1', 'B2', 'C1'].map((level, index) => <span key={level} className={`${styles.chip} ${index === 0 ? styles.chipSelected : ''}`}>{level}</span>)}</div><div className={styles.grid3}>{[['01', 'Bắt đầu làm quen'], ['02', 'Thói quen mỗi ngày'], ['03', 'Thế giới quanh mình']].map(([number, title]) => <Panel key={number}><Tag>CHƯƠNG {number}</Tag><h3 className={styles.cardTitle}>{title}</h3><p className={styles.muted}>Từ vựng, cấu trúc và luyện tập theo chủ đề.</p><Meter value={0} label="Tiến độ mẫu" /><div className={styles.cardBottom}><ActionLink href="/units">Xem Unit mẫu</ActionLink></div></Panel>)}</div></Section>
    <Section title="Xác định điểm bắt đầu" description="Tìm cấp độ phù hợp với bản thân."><Panel><div className={styles.row}><div><h3 className={styles.cardTitle}>Kiểm tra trình độ</h3><p className={styles.muted}>Bài kiểm tra xếp lớp sẽ được bổ sung sau.</p></div><MockButton>Làm bài kiểm tra</MockButton></div></Panel></Section>
  </>;
}
