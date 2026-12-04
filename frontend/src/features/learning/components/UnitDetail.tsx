'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button, Progress } from '@mantine/core';
import type { Unit } from '../data/units';
import { LearningShell } from './LearningShell';
import styles from './learning.module.css';

export function UnitDetail({ unit }: { unit: Unit }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [audioError, setAudioError] = useState('');
  const word = unit.words[index];

  function move(direction: number) {
    setIndex((current) => Math.max(0, Math.min(unit.words.length - 1, current + direction)));
    setFlipped(false);
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (target.closest('button, a, input, textarea, select')) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        setIndex((current) => Math.max(0, Math.min(unit.words.length - 1, current + (event.key === 'ArrowLeft' ? -1 : 1))));
        setFlipped(false);
      }
      if (event.code === 'Space') {
        event.preventDefault();
        setFlipped((current) => !current);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [unit.words.length]);

  function speak() {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setAudioError('Trình duyệt này chưa hỗ trợ phát âm.');
      return;
    }
    setAudioError('');
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word.word);
    utterance.lang = 'en-US';
    utterance.onerror = () => setAudioError('Không thể phát âm lúc này. Hãy thử lại.');
    window.speechSynthesis.speak(utterance);
  }

  return (
    <LearningShell>
      <section className={styles.detail}>
        <Link href="/units" className={styles.textLink}>← Tất cả bài học</Link>
        <div className={styles.detailIntro}>
          <span className={styles.eyebrow}>{unit.level} · BÀI HỌC MẪU</span>
          <h1 className={styles.pageTitle}>{unit.title}</h1>
          <p className={styles.lead}>{unit.description}</p>
          <p><strong>{unit.sentence}</strong> · {unit.translation}</p>
        </div>
        <div className={styles.studyArea}>
          <div className={styles.progressLabel}><span>Thẻ {index + 1} / {unit.words.length}</span><span>Vị trí trong bài</span></div>
          <Progress value={((index + 1) / unit.words.length) * 100} color="green" size="sm" />
          <button type="button" className={styles.studyCard} onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Xem mặt trước thẻ' : 'Xem nghĩa của thẻ'}>
            <span className={styles.tag}>{flipped ? 'NGHĨA VÀ VÍ DỤ' : 'TỪ VỰNG'}</span>
            <strong>{flipped ? word.meaning : word.word}</strong>
            <span>{flipped ? word.example : word.pronunciation}</span>
            {flipped && <span>{word.translation}</span>}
            <small>Nhấn để lật thẻ ↻</small>
          </button>
          <div className={styles.studyActions}>
            <Button variant="default" onClick={() => move(-1)} disabled={index === 0}>← Thẻ trước</Button>
            <Button variant="default" onClick={speak}>🔊 Nghe</Button>
            <Button variant="default" onClick={() => move(1)} disabled={index === unit.words.length - 1}>Thẻ tiếp →</Button>
          </div>
          {audioError && <p role="alert" className={styles.error}>{audioError}</p>}
          <p className={styles.smallNote}>Dùng phím ← → để chuyển thẻ, Space để lật. Tiến độ chưa được lưu.</p>
        </div>
        <h2 className={styles.wordHeading}>Từ vựng trong bài</h2>
        <div className={styles.wordList}>{unit.words.map((item) => <div key={item.word}><strong>{item.word}</strong><span>{item.pronunciation}</span><span>{item.meaning}</span></div>)}</div>
      </section>
    </LearningShell>
  );
}
