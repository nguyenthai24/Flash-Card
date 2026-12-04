'use client';

import { Textarea, TextInput } from '@mantine/core';
import { MockButton, PageIntro, Panel, Section } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

export function IdeasScreen() {
  return <>
    <PageIntro eyebrow="CÙNG XÂY DỰNG FLASHCARD" title="Góc góp ý." description="Mỗi ý tưởng đều có thể giúp hành trình học tốt hơn." />
    <div className={styles.split}><Section title="Chia sẻ ý tưởng" description="Cho chúng mình biết bạn muốn có thêm điều gì."><Panel><div className={styles.formStack}><TextInput label="Tên ý tưởng" placeholder="Một tiêu đề ngắn gọn..." disabled /><Textarea label="Mô tả" placeholder="Chia sẻ thêm về ý tưởng của bạn..." minRows={5} disabled /><div><MockButton>Gửi ý tưởng</MockButton></div></div></Panel></Section><Section title="Bảng ý tưởng" description="Cùng theo dõi các ý tưởng từ cộng đồng."><Panel><div className={styles.chipRow}><span className={`${styles.chip} ${styles.chipSelected}`}>Tất cả</span><span className={styles.chip}>Đang xem xét</span><span className={styles.chip}>Đã hoàn thành</span></div><div className={styles.empty}>Chưa có ý tưởng để hiển thị.</div></Panel></Section></div>
  </>;
}
