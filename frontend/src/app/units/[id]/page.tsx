import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { units } from '~/features/learning/data/units';
import { UnitDetail } from '~/features/learning/components/UnitDetail';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const unit = units.find((item) => item.id === id);
  return { title: { absolute: unit ? `${unit.title} | FlashCard` : 'Không tìm thấy | FlashCard' } };
}

export default async function UnitPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const unit = units.find((item) => item.id === id);
  if (!unit) notFound();
  return <UnitDetail unit={unit} />;
}
