/**
 * Image helpers for the storefront.
 * Every product, category and section is meant to show real photography (see docs/photos/IMAGE-REGISTER.md).
 * ProductArt is only a neutral fallback for an item that has no photo yet (e.g. a product just added in Admin):
 * a plain cream panel with the brand leaf — deliberately not a drawing of food.
 */
import { cn } from '@/lib/utils';

export function ProductArt({ name, className, label = true }: { name: string; className?: string; label?: boolean; pouch?: boolean }) {
  return (
    <div role="img" aria-label={`${name} — photo coming soon`} className={cn('flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F6F1E6] text-brand-deep/40', className)}>
      <svg aria-hidden viewBox="0 0 40 40" className="size-10"><path d="M21 22C14 23 7 18 6 8c8-1 15 3 15 14Z" fill="currentColor" /><path d="M23 19c1-9 7-15 15-15 0 9-6 15-15 15Z" fill="currentColor" opacity=".7" /></svg>
      {label && <span className="text-[11px] font-medium tracking-wide">Photo coming soon</span>}
    </div>
  );
}

type ImgProps = {
  url: string | null; alt?: string | null; name: string; className?: string;
  sizes?: string; srcSet?: string; priority?: boolean;
};

export function ProductImage({ url, alt, name, className, sizes = '(min-width: 1024px) 25vw, 50vw', srcSet, priority }: ImgProps) {
  if (!url) return <ProductArt name={name} className={className} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} srcSet={srcSet} alt={alt || name} sizes={srcSet ? sizes : undefined} width={1200} height={1200}
      loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : undefined}
      className={cn('h-full w-full object-cover', className)} />
  );
}

/** Kept for callers that still pass a category's representative product name to the fallback. */
export const CAT_ART: Record<string, string> = {};

/** Neutral banner fallback (only used when a category has no banner photo). */
export function BannerArt({ names }: { names: string[] }) {
  return <ProductArt name={names[0] ?? 'Category'} label={false} />;
}
