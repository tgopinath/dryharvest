import type { Metadata } from 'next';
import { db, schema } from '@/db';
import { eq } from 'drizzle-orm';
import { CategoryView, categoryMetadata } from '@/components/store/views/CategoryView';

// Pre-rendered, unfiltered category page. Middleware rewrites /category/<slug> (no query) here.
export const revalidate = 86400;

export async function generateStaticParams() {
  const rows = await db.select({ slug: schema.categories.slug }).from(schema.categories).where(eq(schema.categories.isActive, true));
  return rows.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return categoryMetadata((await params).slug);
}

export default async function StaticCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  return <CategoryView slug={(await params).slug} sp={{}} />;
}
