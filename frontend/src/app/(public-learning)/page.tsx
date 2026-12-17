import type { Metadata } from 'next';
import { IntroductionScreen } from '~/features/introduction';

export const metadata: Metadata = {
  title: { absolute: 'FlashCard | Học tiếng Anh mỗi ngày' },
  description: 'Bắt đầu học tiếng Anh với những bài học nhỏ và thẻ từ dễ nhớ.',
};

export default function Home() {
  return <IntroductionScreen />;
}
