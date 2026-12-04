import Link from 'next/link';
import { LearningShell } from './LearningShell';
import { PreviewCard } from './PreviewCard';
import { units } from '../data/units';
import styles from './learning.module.css';

export function HomeScreen() {
  return (
    <LearningShell>
      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>MỘT TRANG VỞ MỚI, MỖI NGÀY</span>
          <h1>Tiếng Anh dễ nhớ,<br /><em>vui hơn mỗi ngày.</em></h1>
          <p>Chia hành trình thành những bài học nhỏ. Làm quen với từ mới, lật thẻ và luyện tập theo nhịp riêng của bạn.</p>
          <div className={styles.actions}>
            <Link href="/units" className={styles.primaryButton}>Khám phá bài học →</Link>
            <Link className={styles.textLink} href="/register">Tạo tài khoản</Link>
          </div>
          <p className={styles.smallNote}>Bài học mẫu có thể xem ngay, không cần đăng nhập.</p>
        </div>
        <PreviewCard />
      </section>
      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <div><span className={styles.eyebrow}>BẮT ĐẦU THẬT NHẸ NHÀNG</span><h2>Chọn một bài học nhé.</h2></div>
          <Link className={styles.textLink} href="/units">Xem tất cả →</Link>
        </div>
        <div className={styles.grid}>
          {units.map((unit, index) => (
            <Link href={`/units/${unit.id}`} className={styles.unitCard} key={unit.id}>
              <span className={styles.tag}>UNIT {String(index + 1).padStart(2, '0')} · {unit.level}</span>
              <h3>{unit.title}</h3>
              <strong>{unit.sentence}</strong>
              <p>{unit.translation}</p>
              <span className={styles.cardLink}>{unit.words.length} từ vựng <span>→</span></span>
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.note}>
        <span className={styles.noteIcon}>✦</span>
        <div><h2>Học theo cách của bạn.</h2><p>Xem câu trong ngữ cảnh, khám phá nghĩa và luyện nhớ từng từ. Đây là nội dung mẫu, tiến độ chưa được lưu.</p></div>
      </section>
    </LearningShell>
  );
}
