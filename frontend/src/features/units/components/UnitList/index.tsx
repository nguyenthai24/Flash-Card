'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TextInput } from '@mantine/core';
import { units } from '../../data/units';
import * as S from './styled';

export function UnitList() {
  const [query, setQuery] = useState('');
  const filtered = units.map((unit, index) => ({ unit, index })).filter(({ unit }) =>
    `${unit.title} ${unit.sentence} ${unit.translation} ${unit.level}`.toLocaleLowerCase('vi').includes(query.trim().toLocaleLowerCase('vi')),
  );

  return (
    <>
      <S.Section>
        <S.Eyebrow>GÓC HỌC TẬP CỦA BẠN</S.Eyebrow>
        <S.Title>Mỗi bài học, một bước tiến.</S.Title>
        <S.Lead>Chọn chủ đề bạn thích và bắt đầu với những từ gần gũi nhất.</S.Lead>
        <S.SmallNote>Nội dung mẫu tự biên soạn · Tiến độ chưa được lưu</S.SmallNote>
        <TextInput
          className="search"
          label="Tìm bài học"
          placeholder="Tên bài học, câu ví dụ hoặc cấp độ..."
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
        {filtered.length ? (
          <S.Grid>
            {filtered.map(({ unit, index }) => (
              <S.UnitCard as={Link} href={`/units/${unit.id}`} key={unit.id}>
                <S.Tag>UNIT {String(index + 1).padStart(2, '0')} · {unit.level}</S.Tag>
                <h3>{unit.title}</h3>
                <strong>{unit.sentence}</strong>
                <p>{unit.translation}</p>
                <S.CardLink>{unit.words.length} từ vựng <span>→</span></S.CardLink>
              </S.UnitCard>
            ))}
          </S.Grid>
        ) : (
          <S.Empty>Không tìm thấy bài học phù hợp. Hãy thử từ khóa khác nhé.</S.Empty>
        )}
      </S.Section>
    </>
  );
}