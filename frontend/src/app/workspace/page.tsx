import type { Metadata } from 'next';
import { DashboardScreen } from '~/features/dashboard/DashboardScreen';

export const metadata: Metadata = { title: { absolute: 'Góc học tập | FlashCard' } };

export default function WorkspacePage() {
  return <DashboardScreen />;
}
