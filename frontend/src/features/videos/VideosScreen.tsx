'use client';

import { TextInput } from '@mantine/core';
import { MockButton, PageIntro, Panel, Section, Tag } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

export function VideosScreen() {
  return <>
    <PageIntro eyebrow="NGHE VÀ KHÁM PHÁ" title="Học qua video." description="Luyện tai nghe với những câu chuyện và chủ đề bạn yêu thích." action={<MockButton>Thêm video</MockButton>} />
    <div className={styles.row}><div style={{ flex: 1 }}><TextInput label="Tìm video" placeholder="Tên video hoặc kênh..." disabled /></div><MockButton>Chủ đề & cấp độ</MockButton></div>
    <Section title="Bốn cách luyện tập" description="Một nội dung, nhiều cách học."><div className={styles.grid4}>{[['✎', 'Nghe và chép'], ['♪', 'Nghe và nói'], ['?', 'Trắc nghiệm'], ['“ ”', 'Phụ đề song ngữ']].map(([icon, title]) => <Panel key={title}><span className={styles.iconBox}>{icon}</span><h3 className={styles.cardTitle}>{title}</h3><p className={styles.muted}>Chế độ học minh họa</p></Panel>)}</div></Section>
    <Section title="Khám phá" description="Các video bên dưới là bố cục mẫu, chưa có nội dung."><div className={styles.grid3}>{[['Một buổi sáng bình yên', 'A1 · Cuộc sống'], ['Đi dạo trong thành phố', 'A2 · Địa điểm'], ['Một ý tưởng mới', 'B1 · Khám phá']].map(([title, detail]) => <Panel key={title}><div className={styles.videoThumb} aria-hidden="true">▶</div><h3 className={styles.cardTitle}>{title}</h3><p className={styles.muted}>{detail}</p><div className={styles.cardBottom}><Tag>VIDEO MẪU</Tag><MockButton>Xem video</MockButton></div></Panel>)}</div></Section>
    <Section title="Video của tôi" description="Các video đã lưu và video bạn đang học."><Panel><div className={styles.empty}>Chưa có video nào trong thư viện của bạn.</div></Panel></Section>
  </>;
}
