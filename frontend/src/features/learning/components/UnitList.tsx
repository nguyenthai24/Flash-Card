'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TextInput } from '@mantine/core';
import { units } from '../data/units';
import { LearningShell } from './LearningShell';
import styles from './learning.module.css';

export function UnitList() {
  const [query, setQuery] = useState('');
  const filtered = units.map((unit, index) => ({ unit, index })).filter(({ unit }) =>
    `${unit.title} ${unit.sentence} ${unit.translation} ${unit.level}`.toLocaleLowerCase('vi').includes(query.trim().toLocaleLowerCase('vi')),
  );
  return (
    <LearningShell>
      <section className={styles.section}>
        <span className={styles.eyebrow}>GÓC HỌC TẬP CỦA BẠN</span>
        <h1 className={styles.pageTitle}>Mỗi bài học, một bước tiến.</h1>
        <p className={styles.lead}>Chọn chủ đề bạn thích và bắt đầu với những từ gần gũi nhất.</p>
        <p className={styles.smallNote}>Nội dung mẫu tự biên soạn · Tiến độ chưa được lưu</p>
        <TextInput className={styles.search} label="Tìm bài học" placeholder="Tên bài học, câu ví dụ hoặc cấp độ..." value={query} onChange={(event) => setQuery(event.currentTarget.value)} />
        {filtered.length ? <div className={styles.grid}>
          {filtered.map(({ unit, index }) => (
            <Link href={`/units/${unit.id}`} className={styles.unitCard} key={unit.id}>
              <span className={styles.tag}>UNIT {String(index + 1).padStart(2, '0')} · {unit.level}</span>
              <h3>{unit.title}</h3><strong>{unit.sentence}</strong><p>{unit.translation}</p>
              <span className={styles.cardLink}>{unit.words.length} từ vựng <span>→</span></span>
            </Link>
          ))}
        </div> : <p className={styles.empty}>Không tìm thấy bài học phù hợp. Hãy thử từ khóa khác nhé.</p>}
      </section>
    </LearningShell>
  );
}
