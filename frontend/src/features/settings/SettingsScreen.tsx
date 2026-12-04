'use client';

import { TextInput } from '@mantine/core';
import { MockButton, PageIntro, Panel, Section } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

function Choices({ label, items }: { label: string; items: string[] }) {
  return <div><span className={styles.fieldLabel}>{label}</span><div className={styles.chipRow}>{items.map((item, index) => <span key={item} className={`${styles.chip} ${index === 0 ? styles.chipSelected : ''}`}>{item}</span>)}</div></div>;
}

export function SettingsScreen() {
  return <>
    <PageIntro eyebrow="KHÔNG GIAN CỦA BẠN" title="Cài đặt." description="Tùy chỉnh trải nghiệm học để phù hợp hơn với bạn." />
    <div className={styles.grid2}>
      <Section title="Hồ sơ" description="Thông tin hiển thị với bạn bè."><Panel><div className={styles.formStack}><TextInput label="Tên hiển thị" placeholder="Tên của bạn" disabled /><TextInput label="ID của bạn" placeholder="@tên_bạn" disabled /><div className={styles.row}><MockButton>Đổi ảnh</MockButton><MockButton>Lưu thay đổi</MockButton></div></div></Panel></Section>
      <Section title="Mục tiêu học tập" description="Đặt thời gian và cấp độ bạn muốn đạt."><Panel><Choices label="Thời gian mỗi ngày" items={['15 phút', '30 phút', '45 phút', '1 giờ']} /><Choices label="Trình độ hiện tại" items={['Mới bắt đầu', 'Cơ bản', 'Trung cấp']} /><MockButton>Sửa mục tiêu</MockButton></Panel></Section>
      <Section title="Giọng & giao diện" description="Một không gian học thật dễ chịu."><Panel><Choices label="Giọng tiếng Anh" items={['Anh-Anh', 'Anh-Mỹ']} /><Choices label="Giao diện" items={['Sáng', 'Tối', 'Hệ thống']} /><Choices label="Chuyển động" items={['Đầy đủ', 'Giảm']} /></Panel></Section>
      <Section title="Quyền riêng tư" description="Kiểm soát thông tin bạn muốn chia sẻ."><Panel><div className={styles.stack}>{['Hiển thị trên bảng tin', 'Hiển thị trên bảng xếp hạng', 'Hiển thị trạng thái trực tuyến', 'Cho phép gửi nội dung cho AI'].map((item) => <div className={styles.row} key={item}><span className={styles.muted}>{item}</span><MockButton>Thiết lập</MockButton></div>)}</div></Panel></Section>
      <Section title="Bạn bè" description="Quản lý lời mời và người đã chặn."><Panel><div className={styles.empty}>Link mời và danh sách chặn sẽ xuất hiện tại đây.</div><div style={{ marginTop: 16 }}><MockButton>Tạo link mời</MockButton></div></Panel></Section>
      <Section title="Tài khoản" description="Quản lý dữ liệu và phiên đăng nhập."><Panel><div className={styles.stack}><div className={styles.row}><span className={styles.muted}>Dữ liệu của tôi</span><MockButton>Tải xuống</MockButton></div><div className={styles.row}><span className={styles.muted}>Các thiết bị khác</span><MockButton>Đăng xuất</MockButton></div><div className={styles.row}><span className={styles.muted}>Xóa tài khoản</span><MockButton>Xóa tài khoản</MockButton></div></div></Panel></Section>
    </div>
  </>;
}
