import Link from 'next/link';
import { LearningShell } from './LearningShell';
import { units } from '../data/units';
import * as S from './HomeScreen.styles';

export function HomeScreen() {
  return (
    <LearningShell>
      <S.Hero>
        <S.HeroCopy>
          <S.Eyebrow>MỖI NGÀY MỘT CHÚT</S.Eyebrow>
          <S.Title>Học tiếng Anh<br /><em>theo nhịp của bạn.</em></S.Title>
          <S.Description>Những bài học nhỏ, rõ ràng và đủ vui để bạn duy trì thói quen. Bắt đầu bằng một từ mới hôm nay.</S.Description>
          <S.Actions>
            <S.PrimaryLink as={Link} href="/units">Bắt đầu học <span aria-hidden="true">&nbsp;→</span></S.PrimaryLink>
            <S.SecondaryLink as={Link} href="/register">Tạo tài khoản</S.SecondaryLink>
          </S.Actions>
          <S.Note>Không cần đăng nhập để xem bài học mẫu.</S.Note>
        </S.HeroCopy>
        <S.Preview>
          <S.PreviewCard>
            <S.PreviewLabel>TỪ HÔM NAY</S.PreviewLabel>
            <S.Word>curiosity</S.Word>
            <S.Pronunciation>/ˌkjʊəriˈɒsəti/</S.Pronunciation>
            <S.Translation>Sự tò mò · Curiosity helps you learn faster.</S.Translation>
          </S.PreviewCard>
        </S.Preview>
      </S.Hero>
      <S.Section>
        <S.SectionHeading>
          <div><S.Eyebrow>BẮT ĐẦU THẬT NHẸ NHÀNG</S.Eyebrow><h2>Chọn một bài học nhé.</h2></div>
          <S.MoreLink as={Link} href="/units">Xem tất cả&nbsp;→</S.MoreLink>
        </S.SectionHeading>
        <S.UnitGrid>
          {units.map((unit, index) => (
            <S.UnitCard as={Link} href={`/units/${unit.id}`} key={unit.id}>
              <S.UnitTag>UNIT {String(index + 1).padStart(2, '0')} · {unit.level}</S.UnitTag>
              <h3>{unit.title}</h3>
              <strong>{unit.sentence}</strong>
              <p>{unit.translation}</p>
              <S.UnitFooter>{unit.words.length} từ vựng <span aria-hidden="true">→</span></S.UnitFooter>
            </S.UnitCard>
          ))}
        </S.UnitGrid>
      </S.Section>
      <S.ClosingNote>
        <S.ClosingIcon aria-hidden="true">✦</S.ClosingIcon>
        <div><h2>Giữ mọi thứ thật đơn giản.</h2><p>Xem câu trong ngữ cảnh, khám phá nghĩa và luyện nhớ từng từ. Bạn chỉ cần quay lại và học thêm một chút mỗi ngày.</p></div>
      </S.ClosingNote>
    </LearningShell>
  );
}
