'use client';

import { useState } from 'react';
import styles from './learning.module.css';

export function PreviewCard() {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className={styles.previewWrap}>
      <span className={styles.previewLabel}>THỬ LẬT MỘT THẺ ↙</span>
      <button className={styles.previewCard} type="button" onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Xem mặt trước thẻ' : 'Xem nghĩa của thẻ'}>
        <span className={styles.tag}>{flipped ? 'NGHĨA TIẾNG VIỆT' : 'TỪ CỦA HÔM NAY'}</span>
        <strong>{flipped ? 'nở hoa' : 'bloom'}</strong>
        <span>{flipped ? 'Small steps help us bloom. · Những bước nhỏ giúp ta nở rộ.' : '/bluːm/ · động từ'}</span>
        <small>Nhấn để lật thẻ ↻</small>
      </button>
    </div>
  );
}
