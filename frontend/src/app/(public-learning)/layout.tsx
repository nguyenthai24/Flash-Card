import type { PropsWithChildren } from 'react';
import { PublicLearningLayout } from '~/shared/layouts/PublicLearningLayout';

export default function PublicLearningRouteLayout({ children }: PropsWithChildren) {
  return <PublicLearningLayout>{children}</PublicLearningLayout>;
}