import type { Metadata } from 'next';
import type { SP } from '@/components/store/Listing';
import { ShopView } from '@/components/store/views/ShopView';

export const metadata: Metadata = { title: 'Shop all products', alternates: { canonical: '/shop' } };
// Filtered views render on request; plain /shop is served from /browse/shop (see middleware).
export const dynamic = 'force-dynamic';

export default async function ShopPage({ searchParams }: { searchParams: Promise<SP> }) {
  return <ShopView sp={await searchParams} />;
}
