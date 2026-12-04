'use client';

import { FiBookOpen, FiEdit3, FiHeadphones, FiMap } from 'react-icons/fi';
import { ActionLink, Meter, PageIntro, Panel, Section, Tag } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

const shortcuts = [
  { title: 'Luyện câu', detail: 'Tập nghe và viết qua câu ngắn', href: '/workspace/typing', icon: FiEdit3 },
  { title: 'Từ vựng', detail: 'Ghi nhớ từ mới theo chủ đề', href: '/workspace/vocabulary', icon: FiBookOpen },
  { title: 'Phát âm', detail: 'Làm quen với các âm tiếng Anh', href: '/workspace/pronunciation', icon: FiHeadphones },
  { title: 'Lộ trình', detail: 'Tiến bộ từng bước mỗi ngày', href: '/workspace/roadmap', icon: FiMap },
];

export function DashboardScreen() {
  return <>
    <PageIntro eyebrow="GÓC HỌC TẬP" title="Chào bạn, bắt đầu nhé!" description="Mỗi hành trình đều bắt đầu bằng một bước nhỏ. Hôm nay bạn muốn học gì?" />
    <Panel className={styles.hero}><Tag>HÀNH TRÌNH CỦA BẠN</Tag><h2>Chậm một chút,<br />nhưng đừng dừng lại.</h2><p className={styles.muted}>Dành thời gian cho bản thân và khám phá một điều mới mỗi ngày.</p><div style={{ marginTop: 18 }}><ActionLink href="/units">Khám phá bài học</ActionLink></div><span className={styles.heroDecoration} aria-hidden="true">✳</span></Panel>
    <Section title="Hôm nay học gì?" description="Chọn một góc nhỏ để bắt đầu.">
      <div className={styles.grid4}>{shortcuts.map(({ title, detail, href, icon: Icon }) => <Panel key={title}><span className={styles.iconBox}><Icon /></span><h3 className={styles.cardTitle}>{title}</h3><p className={styles.muted}>{detail}</p><div className={styles.cardBottom}><ActionLink href={href}>Khám phá</ActionLink></div></Panel>)}</div>
    </Section>
    <div className={styles.split}>
      <Section title="Kế hoạch hôm nay" description="Một kế hoạch vừa sức sẽ giúp bạn đi xa hơn."><Panel><div className={styles.empty}>Chưa có kế hoạch học tập. Hãy bắt đầu bằng một bài học mẫu nhé.</div><div style={{ marginTop: 16 }}><ActionLink href="/workspace/roadmap">Xem lộ trình</ActionLink></div></Panel></Section>
      <Section title="Góc động lực" description="Dành cho những ngày bạn kiên trì."><Panel><Tag>MINH HỌA</Tag><div className={styles.statValue}>0 ngày</div><p className={styles.muted}>Chuỗi ngày học của bạn</p><Meter value={0} label="Mục tiêu hôm nay" /></Panel></Section>
    </div>
    <Section title="Cùng nhau tiến bộ" description="Bảng tin và bảng xếp hạng sẽ xuất hiện khi có dữ liệu."><div className={styles.grid2}><Panel><h3 className={styles.cardTitle}>Bảng xếp hạng</h3><p className={styles.muted}>Theo dõi những cột mốc học tập của cộng đồng.</p><div className={styles.cardBottom}><ActionLink href="/workspace/progress">Xem tiến độ</ActionLink></div></Panel><Panel><h3 className={styles.cardTitle}>Bảng tin</h3><p className={styles.muted}>Những câu chuyện học tập từ bạn bè của bạn.</p><div className={styles.cardBottom}>Chưa có hoạt động</div></Panel></div></Section>
  </>;
}
