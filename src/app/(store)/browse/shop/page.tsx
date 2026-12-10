import type { Metadata } from 'next';
import { ShopView } from '@/components/store/views/ShopView';

// Pre-rendered, unfiltered shop page. Middleware rewrites /shop (no query) here.
export const metadata: Metadata = { title: 'Shop all products', alternates: { canonical: '/shop' } };
export const revalidate = 86400;

export default function StaticShopPage() {
  return <ShopView sp={{}} />;
}
