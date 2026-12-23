import Link from 'next/link';
import { FiArrowRight, FiBookOpen, FiCompass, FiHeadphones, FiLayers } from 'react-icons/fi';
import { units } from '~/features/units';
import * as S from './styled';

const learningSpaces = [
  {
    title: 'Từ vựng',
    description: 'Gom những từ mới và khám phá các chủ đề quen thuộc.',
    href: '/workspace/vocabulary',
    icon: FiLayers,
    tone: 'lavender',
  },
  {
    title: 'Luyện câu',
    description: 'Làm quen với tiếng Anh qua những câu ngắn.',
    href: '/workspace/typing',
    icon: FiBookOpen,
    tone: 'peach',
  },
  {
    title: 'Phát âm',
    description: 'Khám phá cách phát âm và luyện nói từng bước.',
    href: '/workspace/pronunciation',
    icon: FiHeadphones,
    tone: 'mint',
  },
  {
    title: 'Lộ trình',
    description: 'Tìm một hướng đi phù hợp với nhịp học của bạn.',
    href: '/workspace/roadmap',
    icon: FiCompass,
    tone: 'blue',
  },
] as const;

export function IntroductionScreen() {
  return (
    <>
      <S.Hero>
        <S.HeroCopy>
          <S.Eyebrow><span aria-hidden="true">✦</span> MỘT GÓC NHỎ ĐỂ HỌC MỖI NGÀY</S.Eyebrow>
          <S.Title>Thêm một từ mới,<br /><em>thêm một điều hay.</em></S.Title>
          <S.Description>
            Học tiếng Anh theo cách của bạn: bắt đầu với một bài học ngắn,
            khám phá từ mới và dành thời gian cho những điều bạn yêu thích.
          </S.Description>
          <S.Actions>
            <S.PrimaryLink as={Link} href="/units">Khám phá bài học <FiArrowRight aria-hidden="true" /></S.PrimaryLink>
            <S.SecondaryLink as={Link} href="/workspace">Vào góc học tập <span aria-hidden="true">↗</span></S.SecondaryLink>
          </S.Actions>
          <S.Note><span aria-hidden="true">●</span> Bạn có thể xem bài học mẫu mà không cần đăng nhập.</S.Note>
        </S.HeroCopy>
        <S.Preview aria-label="Ví dụ một thẻ từ vựng">
          <S.PreviewSparkle aria-hidden="true">✳</S.PreviewSparkle>
          <S.PreviewCard>
            <S.PreviewTop><span>THẺ TỪ VỰNG</span><FiLayers aria-hidden="true" /></S.PreviewTop>
            <S.PreviewContent>
              <S.PreviewLabel>HÔM NAY MÌNH HỌC</S.PreviewLabel>
              <S.Word>curious<span>.</span></S.Word>
              <S.Pronunciation>/ˈkjʊriəs/ · tính từ</S.Pronunciation>
              <S.Translation>tò mò, ham tìm hiểu</S.Translation>
            </S.PreviewContent>
            <S.PreviewBottom><span>mỗi ngày một chút</span><span aria-hidden="true">✦</span></S.PreviewBottom>
          </S.PreviewCard>
          <S.PreviewCaption aria-hidden="true">một bước nhỏ<br /><strong>mỗi ngày ↗</strong></S.PreviewCaption>
        </S.Preview>
      </S.Hero>

      <S.Section aria-labelledby="learning-spaces-title">
        <S.SectionHeading>
          <div>
            <S.Eyebrow>KHÁM PHÁ THEO CÁCH CỦA BẠN</S.Eyebrow>
            <h2 id="learning-spaces-title">Chọn một góc học tập.</h2>
            <p>Mỗi kỹ năng là một hành trình nhỏ. Bạn muốn bắt đầu từ đâu?</p>
          </div>
          <S.MoreLink as={Link} href="/workspace">Xem góc học tập <FiArrowRight aria-hidden="true" /></S.MoreLink>
        </S.SectionHeading>
        <S.SpaceGrid>
          {learningSpaces.map(({ title, description, href, icon: Icon, tone }) => (
            <S.SpaceCard as={Link} href={href} key={href} $tone={tone}>
              <S.SpaceTop><S.SpaceIcon><Icon aria-hidden="true" /></S.SpaceIcon><S.SpaceArrow aria-hidden="true">↗</S.SpaceArrow></S.SpaceTop>
              <S.SpaceBody><h3>{title}</h3><p>{description}</p></S.SpaceBody>
              <S.SpaceLabel>KHÁM PHÁ GIAO DIỆN MẪU <FiArrowRight aria-hidden="true" /></S.SpaceLabel>
            </S.SpaceCard>
          ))}
        </S.SpaceGrid>
        <S.DemoNote>Các góc học tập đang là giao diện mẫu, chưa kết nối tiến độ cá nhân.</S.DemoNote>
      </S.Section>

      <S.Section aria-labelledby="lessons-title">
        <S.SectionHeading>
          <div>
            <S.Eyebrow>HỌC MỘT CHÚT NGAY BÂY GIỜ</S.Eyebrow>
            <h2 id="lessons-title">Bài học dành cho bạn.</h2>
            <p>Những chủ đề gần gũi để làm quen với từ vựng tiếng Anh.</p>
          </div>
          <S.MoreLink as={Link} href="/units">Tất cả bài học <FiArrowRight aria-hidden="true" /></S.MoreLink>
        </S.SectionHeading>
        <S.UnitGrid>
          {units.map((unit, index) => (
            <S.UnitCard as={Link} href={`/units/${unit.id}`} key={unit.id}>
              <S.UnitCardTop><S.UnitTag>BÀI {String(index + 1).padStart(2, '0')}</S.UnitTag><S.Level>{unit.level}</S.Level></S.UnitCardTop>
              <h3>{unit.title}</h3>
              <p>{unit.description}</p>
              <S.Example><strong>{unit.sentence}</strong><span>{unit.translation}</span></S.Example>
              <S.UnitFooter><span>{unit.words.length} từ vựng · Bài học mẫu</span><FiArrowRight aria-hidden="true" /></S.UnitFooter>
            </S.UnitCard>
          ))}
        </S.UnitGrid>
      </S.Section>
      <S.ClosingNote>
        <S.ClosingIcon aria-hidden="true">✦</S.ClosingIcon>
        <div><h2>Mỗi lần ghé qua là một lần tiến bộ.</h2><p>Chọn một chủ đề, học vài từ mới và trở lại bất cứ khi nào bạn sẵn sàng.</p></div>
        <S.ClosingLink as={Link} href="/units">Bắt đầu từ đây <FiArrowRight aria-hidden="true" /></S.ClosingLink>
      </S.ClosingNote>
    </>
  );
}
