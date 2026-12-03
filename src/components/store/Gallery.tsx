'use client';
import { useState } from 'react';
import { ProductArt } from './ProductArt';
import { cn } from '@/lib/utils';

export function Gallery({ images, name }: { images: { url: string; alt: string | null; srcSet?: string }[]; name: string }) {
  const [i, setI] = useState(0);
  if (!images.length) {
    return <div className="aspect-square overflow-hidden rounded-3xl border border-brand-ink/10 bg-white"><ProductArt name={name} /></div>;
  }
  const cur = images[Math.min(i, images.length - 1)];
  return (
    <div className="space-y-3">
      <div className="aspect-square overflow-hidden rounded-3xl border border-brand-ink/10 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={cur.url} src={cur.url} srcSet={cur.srcSet} sizes="(min-width: 1024px) 45vw, 92vw" alt={cur.alt || name} width={1200} height={1200} fetchPriority="high" className="h-full w-full object-cover" />
      </div>
      {images.length > 1 && (
        <ul className="grid grid-cols-5 gap-2" aria-label="Product images">
          {images.map((im, k) => (
            <li key={im.url}>
              <button type="button" onClick={() => setI(k)} aria-label={`Show image ${k + 1}`} aria-current={k === i} className={cn('aspect-square w-full overflow-hidden rounded-xl border-2 bg-white', k === i ? 'border-brand' : 'border-transparent opacity-80 hover:opacity-100')}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={im.url} srcSet={im.srcSet} sizes="120px" alt="" width={120} height={120} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
