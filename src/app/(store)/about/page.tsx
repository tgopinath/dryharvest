import type { Metadata } from 'next';
import Link from 'next/link';
import { getSetting } from '@/server/settings';
import { buttonClass } from '@/components/ui';
import { PageHeader } from '@/components/store/Listing';
import { PHOTOS } from '../../../../scripts/photo-manifest';
import { srcSetOf } from '@/lib/photo-srcset';

const STORY: [string, string][] = [
  ['fresh-ingredients', 'Fresh ingredients'],
  ['sourcing', 'Sourced from farms'],
  ['food-preparation', 'Prepared by hand'],
  ['solar-drying', 'Dried by the sun'],
  ['natural-ingredients', 'Nothing artificial'],
];

export const metadata: Metadata = { title: 'About us' };
export const revalidate = 86400; // static demo: pre-rendered, refreshed daily

export default async function AboutPage() {
  const about = await getSetting('about');
  const photos = PHOTOS.about ?? [];
  const banner = photos.find((ph) => ph.role === 'banner');
  const story = STORY.map(([role, caption]) => ({ caption, photo: photos.find((ph) => ph.role === role) })).filter((x) => x.photo);
  return (
    <div className="py-12">
      <div className="container-x max-w-3xl">
        <PageHeader title={about.heading} crumbs={[{ href: '/', label: 'Home' }, { href: '/about', label: 'About' }]} />
      </div>
      {banner && (
        <div className="container-x mb-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={banner.url} srcSet={srcSetOf(banner.url)} sizes="(min-width: 1280px) 1200px, 94vw" alt={banner.alt} width={1920} height={1080} fetchPriority="high" className="aspect-[16/9] w-full rounded-[2rem] object-cover sm:aspect-[21/9]" />
        </div>
      )}
      <div className="container-x max-w-3xl">
        <div className="prose-dh text-lg leading-relaxed text-brand-ink/80">{about.body}</div>
      </div>
      {story.length > 0 && (
        <ul className="container-x mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5" aria-label="How we work">
          {story.map(({ caption, photo }) => (
            <li key={caption}>
              <figure>
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#F6F1E6]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo!.url} srcSet={srcSetOf(photo!.url)} sizes="(min-width: 1024px) 19vw, (min-width: 768px) 30vw, 46vw" alt={photo!.alt} width={1000} height={1250} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </div>
                <figcaption className="mt-2 text-sm font-semibold text-brand-deep">{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
      <div className="container-x mt-10 flex max-w-3xl gap-3"><Link href="/shop" className={buttonClass()}>Shop the range</Link><Link href="/contact" className={buttonClass('outline')}>Get in touch</Link></div>
    </div>
  );
}
