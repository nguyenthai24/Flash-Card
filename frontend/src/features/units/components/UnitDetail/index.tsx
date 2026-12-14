'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button, Progress } from '@mantine/core';
import type { Unit } from '../../data/units';
import { LEARNING } from '~/theme/colors';
import * as S from './styled';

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
    <>
      <S.Detail>
        <Link href="/units" className="textLink">← Tất cả bài học</Link>
        <S.DetailIntro>
          <S.Eyebrow>{unit.level} · BÀI HỌC MẪU</S.Eyebrow>
          <S.Title>{unit.title}</S.Title>
          <S.Lead>{unit.description}</S.Lead>
          <p><strong>{unit.sentence}</strong> · {unit.translation}</p>
        </S.DetailIntro>
        <S.StudyArea>
          <S.ProgressLabel><span>Thẻ {index + 1} / {unit.words.length}</span><span>Vị trí trong bài</span></S.ProgressLabel>
          <Progress value={((index + 1) / unit.words.length) * 100} color={LEARNING.accentText} size="sm" />
          <S.StudyCard
            type="button"
            onClick={() => setFlipped(!flipped)}
            aria-label={flipped ? 'Xem mặt trước thẻ' : 'Xem nghĩa của thẻ'}
          >
            <S.Tag>{flipped ? 'NGHĨA VÀ VÍ DỤ' : 'TỪ VỰNG'}</S.Tag>
            <strong>{flipped ? word.meaning : word.word}</strong>
            <span>{flipped ? word.example : word.pronunciation}</span>
            {flipped && <span>{word.translation}</span>}
            <small>Nhấn để lật thẻ ↻</small>
          </S.StudyCard>
          <S.StudyActions>
            <Button variant="default" onClick={() => move(-1)} disabled={index === 0}>← Thẻ trước</Button>
            <Button variant="default" onClick={speak}>🔊 Nghe</Button>
            <Button variant="default" onClick={() => move(1)} disabled={index === unit.words.length - 1}>Thẻ tiếp →</Button>
          </S.StudyActions>
          {audioError && <S.Error role="alert">{audioError}</S.Error>}
          <S.SmallNote>Dùng phím ← → để chuyển thẻ, Space để lật. Tiến độ chưa được lưu.</S.SmallNote>
        </S.StudyArea>
        <S.WordHeading>Từ vựng trong bài</S.WordHeading>
        <S.WordList>{unit.words.map((item) => <div key={item.word}><strong>{item.word}</strong><span>{item.pronunciation}</span><span>{item.meaning}</span></div>)}</S.WordList>
      </S.Detail>
    </>
  );
}