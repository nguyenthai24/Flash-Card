'use client';

import { TextInput } from '@mantine/core';
import { ActionLink, Meter, MockButton, PageIntro, Panel, Section, Tag } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

export function ProgressScreen() {
  return <>
    <PageIntro eyebrow="TỪNG BƯỚC TIẾN BỘ" title="Tiến độ & bạn bè." description="Nhìn lại những điều đã học và cùng nhau giữ động lực." />
    <div className={styles.grid4}>{[['0', 'ngày liên tiếp'], ['0', 'điểm kinh nghiệm'], ['0', 'bài đã hoàn thành'], ['0 phút', 'học tuần này']].map(([value, label]) => <Panel key={label}><Tag>MINH HỌA</Tag><div className={styles.statValue}>{value}</div><p className={styles.muted}>{label}</p></Panel>)}</div>
    <div className={styles.split}><Section title="Mục tiêu hôm nay" description="Mỗi phút dành cho việc học đều có ý nghĩa."><Panel><Meter value={0} label="Thời gian học hôm nay" /><div className={styles.cardBottom}><span>Chưa có dữ liệu học tập</span><MockButton>Chỉnh mục tiêu</MockButton></div></Panel></Section><Section title="Lộ trình của bạn" description="Theo dõi những cột mốc tiếp theo."><Panel><h3 className={styles.cardTitle}>Hành trình đang chờ bạn</h3><p className={styles.muted}>Hãy lựa chọn một điểm bắt đầu phù hợp.</p><div className={styles.cardBottom}><ActionLink href="/workspace/roadmap">Xem lộ trình</ActionLink></div></Panel></Section></div>
    <Section title="Cùng học với bạn bè" description="Chia sẻ động lực và những cột mốc nhỏ."><div className={styles.grid2}><Panel><TextInput label="Tìm bạn theo ID" placeholder="@tên_bạn_bè" disabled /><div style={{ marginTop: 16 }}><MockButton>Tìm bạn</MockButton></div></Panel><Panel><h3 className={styles.cardTitle}>Mời bạn cùng học</h3><p className={styles.muted}>Link mời sẽ xuất hiện khi tính năng được kết nối.</p><div className={styles.cardBottom}><MockButton>Sao chép link mời</MockButton></div></Panel></div></Section>
  </>;
}
