import type { Metadata } from 'next';
import { HomeScreen } from '~/features/learning/components/HomeScreen';

export const metadata: Metadata = {
  title: { absolute: 'FlashCard | Học tiếng Anh mỗi ngày' },
  description: 'Bắt đầu học tiếng Anh với những bài học nhỏ và thẻ từ dễ nhớ.',
};

export default function Home() {
  return <HomeScreen />;
}
