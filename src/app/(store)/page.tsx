import Link from 'next/link';
import { asc, desc, eq } from 'drizzle-orm';
import { Leaf, Package, ShieldCheck, Headphones, Truck, Star, ArrowRight, Check } from 'lucide-react';
import { db, schema } from '@/db';
import { getSetting, type HeroClaim } from '@/server/settings';
import { getCategories, getCategoryCounts, queryProducts } from '@/server/catalog';
import { getCurrentUser } from '@/server/auth';
import { hydrateCards } from '@/server/catalog';
import { ProductGrid } from '@/components/store/ProductCard';
import { ProductArt, CAT_ART } from '@/components/store/ProductArt';
import { srcSetOf } from '@/lib/photo-srcset';
import { buttonClass } from '@/components/ui';
import { Stars } from '@/components/store/Price';
import { NewsletterForm } from '@/components/store/Forms';

export const revalidate = 86400; // static demo: pre-rendered, refreshed daily

type Section = typeof schema.homeSections.$inferSelect;

export default async function HomePage() {
  const [sections, claims, cats, counts, user] = await Promise.all([
    db.query.homeSections.findMany({ where: eq(schema.homeSections.isVisible, true), orderBy: [asc(schema.homeSections.sortOrder)] }),
    getSetting('heroClaims'),
    getCategories(),
    getCategoryCounts(),
    getCurrentUser(),
  ]);

  const blocks = await Promise.all(sections.map(async (s) => {
    switch (s.key) {
      case 'hero': return <Hero key={s.key} s={s} claims={claims.filter((c) => c.verified && c.visible)} />;
      case 'trust': return <TrustStrip key={s.key} />;
      case 'categories': return <CategoryGrid key={s.key} s={s} cats={cats.map((c) => ({ ...c, count: counts.get(c.id) ?? 0 }))} />;
      case 'why': return <Why key={s.key} s={s} />;
      case 'reviews': return <Reviews key={s.key} s={s} />;
      case 'newsletter': return <Newsletter key={s.key} s={s} />;
      default: {
        const collection = (s.data as { collection?: string } | null)?.collection;
        if (!collection) return null;
        const r = await queryProducts({ collection, perPage: 8, sort: 'featured' });
        if (!r.items.length) return null;
        const items = user ? await hydrateCards(r.items.map((i) => i.id), user.id) : r.items;
        return <CollectionRow key={s.key} s={s} items={items} href={`/shop?collection=${collection}`} alt={sections.indexOf(s) % 2 === 1} />;
      }
    }
  }));

  return <>{blocks}</>;
}

function SectionHead({ s, href, linkText = 'View all' }: { s: Pick<Section, 'title' | 'eyebrow' | 'subtitle'>; href?: string; linkText?: string }) {
  return (
    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {s.eyebrow && <p className="mb-1 text-sm font-semibold text-[#B07D00]">{s.eyebrow}</p>}
        <h2 className="text-3xl font-bold sm:text-4xl">{s.title}</h2>
        {s.subtitle && <p className="mt-2 text-brand-ink/65">{s.subtitle}</p>}
      </div>
      {href && <Link href={href} className="shrink-0 text-sm font-semibold text-brand underline-offset-4 hover:underline">{linkText}</Link>}
    </div>
  );
}

const CLAIM_ICON = { leaf: Leaf, truck: Truck, star: Star, shield: ShieldCheck };

function Hero({ s, claims }: { s: Section; claims: HeroClaim[] }) {
  const d = (s.data ?? {}) as { primaryCta?: { label: string; href: string }; secondaryCta?: { label: string; href: string }; imageUrl?: string; imageAlt?: string };
  const pos = ['left-2 top-4 sm:-left-4', 'right-2 bottom-24 sm:-right-2', 'left-6 bottom-2'];
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-x grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.1fr] lg:py-20">
        <div className="max-w-xl">
          {s.eyebrow && (
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-brand-pale/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-deep">
              <Leaf className="size-3.5 text-brand" aria-hidden />{s.eyebrow}
            </p>
          )}
          <HeroTitle title={s.title ?? ''} />
          {s.subtitle && <p className="mt-6 max-w-md text-base leading-relaxed text-brand-ink/65 sm:text-[1.0625rem]">{s.subtitle}</p>}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {d.primaryCta && (
              <Link href={d.primaryCta.href} className="group inline-flex items-center gap-2 rounded-full bg-brand-deep px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(20,60,35,0.7)] transition hover:bg-brand">
                {d.primaryCta.label}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            )}
            {d.secondaryCta && (
              <Link href={d.secondaryCta.href} className="inline-flex items-center rounded-full border border-brand-deep/20 bg-white px-7 py-3.5 text-[0.95rem] font-semibold text-brand-deep transition hover:border-brand-deep/40 hover:bg-brand-pale/50">
                {d.secondaryCta.label}
              </Link>
            )}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-brand-ink/60">
            {['Small-batch dried', 'No added preservatives', 'Resealable packs'].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5"><Check className="size-4 text-brand" aria-hidden />{t}</li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-[620px]">
          {d.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={d.imageUrl} srcSet={srcSetOf(d.imageUrl)} sizes="(min-width: 1024px) 620px, 92vw" alt={d.imageAlt ?? ''} width={1600} height={1280} fetchPriority="high" className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-soft" />
          ) : <HeroArt />}
          {claims.map((c, i) => {
            const Icon = CLAIM_ICON[c.icon] ?? Leaf;
            return (
              <div key={c.id} className={`absolute ${pos[i % pos.length]} hidden max-w-[220px] items-start gap-2.5 rounded-2xl bg-white/95 p-3 shadow-soft sm:flex`}>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-pale text-brand"><Icon className="size-4" /></span>
                <span><span className="block text-sm font-bold">{c.title}</span><span className="text-xs text-brand-ink/60">{c.text}</span></span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Hero headline: text before the first comma stays upright; the rest is set in green italic with a soft underline. */
function HeroTitle({ title }: { title: string }) {
  const i = title.indexOf(', ');
  const head = i > -1 ? title.slice(0, i + 1) : title;
  const tail = i > -1 ? title.slice(i + 2) : '';
  return (
    <h1 className="font-serif-display mt-6 text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.02em] text-brand-deep sm:text-[3.25rem] lg:text-[3.6rem]">
      {head}
      {tail && (
        <>
          <br />
          <span className="relative isolate inline-block italic text-brand">
            <span className="relative z-10">{tail}</span>
            <svg aria-hidden viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 z-0 h-2.5 w-full text-brand-yellow">
              <path d="M2 9 C 80 2, 200 2, 298 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </span>
        </>
      )}
    </h1>
  );
}

/** Neutral fallback used only until a hero photograph is set in Admin → CMS. */
function HeroArt() {
  return <div aria-hidden className="aspect-[5/4] w-full overflow-hidden rounded-[2rem]"><ProductArt name="NutriDry Naturals" label={false} /></div>;
}

function TrustStrip() {
  const items = [
    { icon: Leaf, t: 'Carefully selected ingredients', d: 'Chosen batch by batch' },
    { icon: Package, t: 'Quality packaging', d: 'Resealable, hygienic pouches' },
    { icon: ShieldCheck, t: 'Secure payments', d: 'UPI, cards and netbanking' },
    { icon: Headphones, t: 'Customer support', d: 'Real people, quick replies' },
  ];
  return (
    <section aria-label="Why shop with us" className="container-x relative z-10 -mt-4 lg:-mt-8">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-brand-ink/10 bg-brand-ink/10 lg:grid-cols-4">
        {items.map(({ icon: Icon, t, d }) => (
          <li key={t} className="flex items-center gap-3 bg-white p-4 sm:p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-pale text-brand"><Icon className="size-5" /></span>
            <span><span className="block text-sm font-bold">{t}</span><span className="text-xs text-brand-ink/55">{d}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CategoryGrid({ s, cats }: { s: Section; cats: (typeof schema.categories.$inferSelect & { count: number })[] }) {
  return (
    <section className="container-x pt-20">
      <SectionHead s={s} href="/categories" linkText="All categories" />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {cats.map((c) => (
          <li key={c.id}>
            <Link href={`/category/${c.slug}`} className="group block h-full rounded-2xl border border-brand-ink/8 bg-[#F6F1E6] p-3 text-center transition-colors hover:border-brand/40 hover:bg-brand-pale">
              <div className="mx-auto aspect-square w-4/5 overflow-hidden rounded-full">
                {c.imageUrl
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={c.imageUrl} srcSet={srcSetOf(c.imageUrl)} sizes="(min-width: 1024px) 160px, 36vw" alt="" width={600} height={600} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
                  : <ProductArt name={CAT_ART[c.slug] ?? c.name} pouch={false} label={false} className="transition-transform duration-500 group-hover:scale-[1.06]" />}
              </div>
              <p className="mt-3 text-sm font-bold leading-tight">{c.name}</p>
              <p className="mt-0.5 text-xs text-brand-ink/55">{c.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CollectionRow({ s, items, href, alt }: { s: Section; items: Awaited<ReturnType<typeof queryProducts>>['items']; href: string; alt: boolean }) {
  return (
    <section className={alt ? 'mt-20 bg-white py-16' : 'container-x pt-20'}>
      <div className={alt ? 'container-x' : ''}>
        <SectionHead s={s} href={href} />
        <ProductGrid items={items.slice(0, 8)} />
      </div>
    </section>
  );
}

function Why({ s }: { s: Section }) {
  const d = (s.data ?? {}) as { points?: { title: string; text: string }[]; imageUrl?: string; imageAlt?: string };
  const pts = d.points ?? [];
  return (
    <section className="container-x pt-20">
      <div className={`grid gap-10 overflow-hidden rounded-[2rem] bg-brand-deep p-8 text-white sm:p-12 ${d.imageUrl ? 'lg:grid-cols-[0.85fr_1fr_1.4fr] lg:items-center' : 'lg:grid-cols-[1fr_1.4fr]'}`}>
        {d.imageUrl && (
          <div className="-mx-8 -mt-8 aspect-[16/10] overflow-hidden sm:-mx-12 sm:-mt-12 lg:m-0 lg:aspect-[4/5] lg:rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.imageUrl} srcSet={srcSetOf(d.imageUrl)} sizes="(min-width: 1024px) 26vw, 100vw" alt={d.imageAlt ?? ''} width={1000} height={1250} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
        )}
        <div>
          {s.eyebrow && <p className="text-sm font-semibold text-brand-yellow">{s.eyebrow}</p>}
          <h2 className="mt-1 text-4xl font-bold">{s.title}</h2>
          {s.subtitle && <p className="mt-3 text-white/70">{s.subtitle}</p>}
          <Link href="/about" className={buttonClass('yellow', 'md', 'mt-6')}>Our story</Link>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2">
          {pts.map((p) => (
            <li key={p.title} className="border-t border-white/15 pt-4">
              <p className="font-display text-xl">{p.title}</p>
              <p className="mt-1 text-sm text-white/70">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

async function Reviews({ s }: { s: Section }) {
  const list = await db.query.reviews.findMany({
    where: eq(schema.reviews.status, 'APPROVED'),
    with: { user: { columns: { name: true } }, product: { columns: { name: true, slug: true } } },
    orderBy: [desc(schema.reviews.rating), desc(schema.reviews.createdAt)],
    limit: 3,
  });
  if (!list.length) return null; // Never show placeholder testimonials.
  return (
    <section className="container-x pt-20">
      <SectionHead s={s} />
      <ul className="grid gap-4 md:grid-cols-3">
        {list.map((r) => (
          <li key={r.id} className="flex flex-col rounded-2xl border border-brand-ink/10 bg-white p-6">
            <Stars value={r.rating} />
            {r.title && <p className="mt-3 font-display text-lg">{r.title}</p>}
            <p className="mt-2 line-clamp-5 text-sm leading-relaxed text-brand-ink/75">{r.body}</p>
            <p className="mt-auto pt-4 text-xs text-brand-ink/55">
              {r.user.name.split(' ')[0]} {r.verifiedPurchase && '· Verified buyer'} · <Link className="underline" href={`/product/${r.product.slug}`}>{r.product.name}</Link>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Newsletter({ s }: { s: Section }) {
  return (
    <section className="container-x pt-20">
      <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-brand-pale p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-lg">
          {s.eyebrow && <p className="text-sm font-semibold text-brand">{s.eyebrow}</p>}
          <h2 className="mt-1 text-3xl font-bold text-brand-deep sm:text-4xl">{s.title}</h2>
          {s.subtitle && <p className="mt-2 text-brand-ink/65">{s.subtitle}</p>}
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
