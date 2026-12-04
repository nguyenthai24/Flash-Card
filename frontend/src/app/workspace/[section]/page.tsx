import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DictionaryScreen } from '~/features/dictionary/DictionaryScreen';
import { GrammarScreen } from '~/features/grammar/GrammarScreen';
import { IdeasScreen } from '~/features/ideas/IdeasScreen';
import { PronunciationScreen } from '~/features/pronunciation/PronunciationScreen';
import { ProgressScreen } from '~/features/progress/ProgressScreen';
import { ReadingScreen } from '~/features/reading/ReadingScreen';
import { RoadmapScreen } from '~/features/roadmap/RoadmapScreen';
import { SettingsScreen } from '~/features/settings/SettingsScreen';
import { TypingScreen } from '~/features/typing/TypingScreen';
import { VideosScreen } from '~/features/videos/VideosScreen';
import { VocabularyScreen } from '~/features/vocabulary/VocabularyScreen';

const screens = {
  typing: { title: 'Luyện câu', component: TypingScreen },
  vocabulary: { title: 'Từ vựng', component: VocabularyScreen },
  grammar: { title: 'Ngữ pháp', component: GrammarScreen },
  dictionary: { title: 'Từ điển', component: DictionaryScreen },
  pronunciation: { title: 'Phát âm', component: PronunciationScreen },
  reading: { title: 'Đọc & dịch', component: ReadingScreen },
  videos: { title: 'Video', component: VideosScreen },
  progress: { title: 'Tiến độ & bạn bè', component: ProgressScreen },
  roadmap: { title: 'Lộ trình', component: RoadmapScreen },
  ideas: { title: 'Góp ý', component: IdeasScreen },
  settings: { title: 'Cài đặt', component: SettingsScreen },
};

function getScreen(section: string) {
  return Object.hasOwn(screens, section) ? screens[section as keyof typeof screens] : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  const screen = getScreen(section);
  return { title: { absolute: `${screen?.title ?? 'Không tìm thấy'} | FlashCard` } };
}

export default async function WorkspaceSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const screen = getScreen(section);
  if (!screen) notFound();
  const Screen = screen.component;
  return <Screen />;
}
