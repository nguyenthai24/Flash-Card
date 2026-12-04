'use client';

import { ActionLink, Meter, MockButton, PageIntro, Panel, Section, Tag } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

const levels = [{ level: 'A1', name: 'Những bước đầu', desc: 'Làm quen câu đơn giản' }, { level: 'A2', name: 'Tự tin giao tiếp', desc: 'Tình huống thường ngày' }, { level: 'B1', name: 'Mở rộng cách nói', desc: 'Kể chuyện và chia sẻ ý kiến' }, { level: 'B2', name: 'Diễn đạt linh hoạt', desc: 'Kết nối những ý tưởng dài hơn' }, { level: 'C1', name: 'Nói điều bạn nghĩ', desc: 'Ngôn ngữ giàu sắc thái' }];

export function TypingScreen() {
  return <>
    <PageIntro eyebrow="LUYỆN TẬP MỖI NGÀY" title="Luyện câu." description="Nghe, quan sát và tập viết lại những câu tiếng Anh gần gũi." action={<ActionLink href="/units">Xem bài học mẫu</ActionLink>} />
    <Panel className={styles.hero}><Tag>HỌC TỪNG BƯỚC</Tag><h2>Một câu nhỏ,<br />thêm một điều mới.</h2><p className={styles.muted}>Chọn cấp độ phù hợp, làm quen từ vựng và luyện tập trong ngữ cảnh.</p><div style={{ marginTop: 16 }}><MockButton>Bắt đầu luyện câu</MockButton></div><span className={styles.heroDecoration} aria-hidden="true">Aa</span></Panel>
    <Section title="Lộ trình theo cấp độ" description="Chọn điểm bắt đầu phù hợp với bạn."><div className={styles.grid3}>{levels.map((item) => <Panel key={item.level}><Tag>{item.level}</Tag><h3 className={styles.cardTitle}>{item.name}</h3><p className={styles.muted}>{item.desc}</p><Meter value={0} label="Tiến độ mẫu" /><div className={styles.cardBottom}><span>Chưa bắt đầu</span><MockButton>Xem bài</MockButton></div></Panel>)}</div></Section>
    <Section title="Luyện theo chủ đề" description="Học những câu có thể dùng trong cuộc sống."><div className={styles.grid3}>{['Gặp gỡ & làm quen', 'Cuộc sống thường ngày', 'Công việc & học tập'].map((title, i) => <Panel key={title}><span className={styles.iconBox}>{['✿', '☼', '✎'][i]}</span><h3 className={styles.cardTitle}>{title}</h3><p className={styles.muted}>Một bộ câu nhỏ cho tình huống quen thuộc.</p><div className={styles.cardBottom}><span>Bộ câu minh họa</span><MockButton>Khám phá</MockButton></div></Panel>)}</div></Section>
    <Section title="Chọn cách luyện" description="Các lựa chọn sẽ được kết nối khi xây dựng luồng học."><div className={styles.grid3}>{[['Nghe & gõ', 'Nghe câu và viết lại.'], ['Luyện nghe', 'Nghe trước khi xem nghĩa.'], ['Nghe & nói', 'Nghe và tập nói lại.']].map(([title, desc]) => <Panel key={title}><h3 className={styles.cardTitle}>{title}</h3><p className={styles.muted}>{desc}</p><div className={styles.cardBottom}><MockButton>Chọn chế độ</MockButton></div></Panel>)}</div></Section>
  </>;
}
