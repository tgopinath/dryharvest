import type { Metadata } from 'next';
import type { SP } from '@/components/store/Listing';
import { CategoryView, categoryMetadata } from '@/components/store/views/CategoryView';

// Filtered views (?size=, ?sort=, …) render on request. The plain /category/<slug> view is
// served from the pre-rendered copy at /browse/category/<slug> (see middleware).
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return categoryMetadata((await params).slug);
}

export default async function CategoryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<SP> }) {
  return <CategoryView slug={(await params).slug} sp={await searchParams} />;
}
