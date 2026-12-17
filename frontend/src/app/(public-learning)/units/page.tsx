import type { Metadata } from 'next';
import { UnitList } from '~/features/units';

export const metadata: Metadata = { title: { absolute: 'Bài học | FlashCard' } };

export default function UnitsPage() {
  return <UnitList />;
}
