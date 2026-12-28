import { FormEvent, Fragment, useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Lock } from 'lucide-react';
import { subscribeEmail } from '../lib/subscribe';
import type { BlogPost, Language, Page, TranslationContent } from '../types';
import { PageIntro } from './PageIntro';
import { BlogStats } from './BlogStats';
import { StravaClub } from './StravaClub';

interface BlogProps {
  t: TranslationContent;
  language: Language;
  blogCards: BlogPost[];
  navigate?: (page: Page) => void;
  goToBlog?: (slug: string) => void;
  initialYear?: number;
}

const overviewLabels: Record<Language, { stages: string; challenge: string; expected: string; loadMore: string; categories: Record<string, string> }> = {
  nl: { stages: 'De Weg naar September 2029', challenge: 'De Uitdaging: 10 Dagen Verslagen', expected: 'Verwacht', loadMore: 'Laad meer berichten', categories: { all: 'Alles', preview: '🗺️ Ritten-Preview', training: '🚴‍♂️ Training', material: '🔧 Materiaal', progress: '📈 Progressie', partner: '🤝 Sponsors' } },
  en: { stages: 'The Road to September 2029', challenge: 'The Challenge: 10 Days of Reports', expected: 'Expected', loadMore: 'Load more posts', categories: { all: 'All', preview: '🗺️ Route Preview', training: '🚴‍♂️ Training', material: '🔧 Material', progress: '📈 Progress', partner: '🤝 Sponsors' } },
  es: { stages: 'El Camino hacia Septiembre 2029', challenge: 'El Desafío: Crónicas de 10 Días', expected: 'Previsto', loadMore: 'Cargar más entradas', categories: { all: 'Todo', preview: '🗺️ Vista previa de ruta', training: '🚴‍♂️ Entrenamiento', material: '🔧 Material', progress: '📈 Progreso', partner: '🤝 Patrocinadores' } },
};

const isStage = (slug: string) => /\/(dag|day|d[ií]a)[-\s]?\d+/i.test(slug);

const SlashHeading = ({ text }: { text: string }) => {
  const i = text.indexOf('/');
  if (i === -1) return <>{text}</>;
  return <>{text.slice(0, i)}<span className="brand-slash">/</span>{text.slice(i + 1)}</>;
};

const CATEGORIES = ['all', 'preview', 'training', 'material', 'progress', 'partner'];

const backToTopLabels: Record<Language, string> = {
  nl: 'Terug naar boven',
  en: 'Back to top',
  es: 'Volver arriba',
};

const INFO_SLUGS = new Set([
  '/blog/de-officiele-aftrap',
  '/blog/de-rekensom-hoogtemeters',
  '/blog/waarom-save-the-children',
]);

const YEARS = [2027, 2028, 2029];

function CategoryLabel({ label }: { label: string }) {
  const parts = label.split(' ');
  const emoji = parts[0];
  const text = parts.slice(1).join(' ');
  if (!text) {
    return <span className="text-xs font-normal text-zinc-300 flex items-center gap-1">{label}</span>;
  }
  return (
    <span className="text-xs font-normal text-zinc-300 flex items-center gap-1">
      <span>{emoji}</span>
      <span>{text}</span>
    </span>
  );
}

function postYear(date: string) {
  if (date.includes('/')) {
    const parts = date.split('/');
    return Number(parts[parts.length - 1].trim());
  }
  return new Date(date).getFullYear();
}

function parseBlogDate(date: string) {
  if (date.includes('/')) {
    const [month, year] = date.split('/').map((part) => part.trim());
    return new Date(Number(year), Number(month) - 1);
  }
  return new Date(date);
}

function toPlainText(blocks: any[] = []): string {
  return blocks
    .map((block) => {
      if (block?._type !== 'block' || !Array.isArray(block.children)) return '';
      return block.children
        .filter((child: any) => child?._type === 'span' && typeof child.text === 'string')
        .map((child: any) => child.text)
        .join('');
    })
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateText(text: string, maxChars = 100): string {
  if (text.length <= maxChars) return text;
  const cut = text.lastIndexOf(' ', maxChars);
  const slice = cut > 0 ? text.slice(0, cut) : text.slice(0, maxChars);
  return slice.trim() + '...';
}

const INITIAL_COUNT = 9;
const LOAD_MORE = 6;

export function Blog({ t, language, blogCards, navigate, goToBlog, initialYear }: BlogProps) {
  const [year, setYear] = useState(initialYear ?? 2027);
  const [category, setCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [blogEmail, setBlogEmail] = useState('');
  const [blogStatus, setBlogStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (initialYear !== undefined && initialYear !== year) {
      setYear(initialYear);
    }
  }, [initialYear]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    const el = document.getElementById(window.location.hash.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);



  const sortedCards = [...blogCards]
    .map((card, index) => ({ card, index }))
    .sort((a, b) => parseBlogDate(b.card.date).getTime() - parseBlogDate(a.card.date).getTime() || a.index - b.index)
    .map((item) => item.card);

  const infoCardOrder: Record<string, number> = {
    '/blog/de-officiele-aftrap': 0,
    '/blog/waarom-save-the-children': 1,
    '/blog/de-rekensom-hoogtemeters': 2,
  };
  const infoCards = sortedCards
    .filter((c) => INFO_SLUGS.has(c.slug))
    .sort((a, b) => infoCardOrder[a.slug] - infoCardOrder[b.slug]);
  const yearCards = sortedCards.filter((c) => !INFO_SLUGS.has(c.slug) && postYear(c.date) === year && (category === 'all' || c.category === category));
  const updates = yearCards.filter((c) => !isStage(c.slug));
  const stages = yearCards.filter((c) => isStage(c.slug));
  const timelineSource = year === 2029 ? updates : yearCards;
  const topCards = timelineSource.slice(0, 3);
  const listCards = timelineSource.slice(3, INITIAL_COUNT);
  const moreCards = timelineSource.slice(INITIAL_COUNT, visibleCount);
  const hasMore = timelineSource.length > visibleCount;
  const labels = overviewLabels[language];
  const renderCard = (card: (typeof yearCards)[number], variant: 'default' | 'compact' | 'mini' = 'default') => {
    const { date, slug, label, title, inleiding, image, status, category: cat } = card;
    if (!title || !title[language]) return null;
    const categoryLabel = labels.categories[cat || 'all'] || labels.categories.all;
    const excerptText = toPlainText(inleiding?.[language] || []);
    const truncateAt = variant === 'mini' ? 50 : variant === 'compact' ? 75 : 100;
    const truncated = excerptText ? truncateText(excerptText, truncateAt) : '';
    const displayTitle = title[language];
    const [prefix, suffix] = displayTitle.split(':', 2);
    const titleNode = suffix === undefined ? (
      <span className="title-prefix">{displayTitle}</span>
    ) : (
      <>
        <span className="title-prefix">{prefix}:</span>
        <span className="title-suffix">{suffix}</span>
      </>
    );
    const mediaAspect = variant === 'mini' ? '16/5' : variant === 'compact' ? '16/7' : '16/9';
    const bodyPadding = variant === 'mini' ? '12px 12px 16px' : variant === 'compact' ? '16px 16px 20px' : undefined;
    const excerptLines = variant === 'mini' ? 2 : 3;
    const cardClass = `blog-card ${variant === 'mini' ? 'blog-card-mini' : variant === 'compact' ? 'blog-card-compact' : ''}`;
    const isPreview = new URLSearchParams(window.location.search).get('preview') === 'true';

    if (status === 'upcoming') {
      return (
        <a
          key={slug}
          href={isPreview ? `/blog/${slug}` : undefined}
          className={`${cardClass} upcoming ${isPreview ? 'upcoming-preview-link' : ''}`}
          onClick={(event) => {
            if (!isPreview) {
              event.preventDefault();
              return;
            }
            event.preventDefault();
            goToBlog?.(slug);
          }}
        >
          {image && <img className="blog-card-media" style={{ aspectRatio: mediaAspect }} src={image} alt="" loading="lazy" />}
          <div className="blog-card-body" style={bodyPadding ? { padding: bodyPadding } : undefined}>
            <div className="blog-list-meta w-full justify-between">
              <span className="tag upcoming-tag">{label[language]}</span>
              <div className="flex justify-between items-center w-full mb-3">
                <span className="text-xs text-zinc-400">{date}</span>
                <CategoryLabel label={categoryLabel} />
              </div>
              {isPreview ? null : <Lock className="upcoming-lock" size={13} />}
            </div>
            <h3 style={{ fontSize: '16px', fontWeight: 500, letterSpacing: '0.03em', lineHeight: '1.4', color: '#f4f4f5' }}>{titleNode}</h3>
            {truncated ? (
              <div className="blog-card-excerpt">
                <p style={{ WebkitLineClamp: excerptLines }}>{truncated}</p>
              </div>
            ) : null}
          </div>
        </a>
      );
    }
    return (
      <a
        key={slug}
        href={`/blog/${slug}`}
        className={cardClass}
        onClick={(event) => {
          event.preventDefault();
          goToBlog?.(slug);
        }}
      >
        {image && <img className="blog-card-media" style={{ aspectRatio: mediaAspect }} src={image} alt="" loading="lazy" />}
        <div className="blog-card-body" style={bodyPadding ? { padding: bodyPadding } : undefined}>
          <div className="blog-list-meta w-full justify-between">
            <span className="tag">{label[language]}</span>
            <div className="flex justify-between items-center w-full mb-3">
              <span className="text-xs text-zinc-400">{date}</span>
              <CategoryLabel label={categoryLabel} />
            </div>
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 500, letterSpacing: '0.03em', lineHeight: '1.4', color: '#f4f4f5' }}>{titleNode}</h3>
          {truncated ? (
            <div className="blog-card-excerpt">
              <p style={{ WebkitLineClamp: excerptLines }}>{truncated}</p>
            </div>
          ) : null}
        </div>
      </a>
    );
  };
  const renderItem = (card: (typeof yearCards)[number]) => renderCard(card, 'default');
  const renderCompact = (card: (typeof yearCards)[number]) => renderCard(card, 'compact');
  const renderMini = (card: (typeof yearCards)[number]) => renderCard(card, 'mini');

  async function handleBlogSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBlogStatus('idle');
    const formData = new FormData(event.currentTarget);
    const website = String(formData.get('website') || '');
    const { error } = await subscribeEmail(blogEmail, 'blog_page', language, website);
    if (error) {
      setBlogStatus('error');
    } else {
      setBlogStatus('success');
      setBlogEmail('');
    }
  }

  return (
    <>
      <div className="blog-page max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-8">
      <PageIntro title={t.blogTitle} lead={t.blogLead} className="!pb-0" />
      
      <div className="info-cards-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {infoCards.map((card) => {
          if (!card || !card.title?.[language]) return null;
          const excerptText = toPlainText(card.inleiding?.[language] || []);
          const truncated = excerptText ? truncateText(excerptText, 120) : '';
          const body = (
            <div className="blog-card-body">
              <span className="tag mb-2 inline-block">{card.label[language]}</span>
              <h2 className="mt-2" style={{ fontSize: '16px', fontWeight: 400, letterSpacing: '0.03em', lineHeight: '1.4', color: '#f4f4f5', marginBottom: '8px' }}>
                {card.title[language]}
              </h2>
              {truncated && <p className="text-sm text-zinc-400 leading-relaxed">{truncated}</p>}
            </div>
          );
          return (
            <a
              key={card.slug}
              href={`/blog/${card.slug}`}
              className="blog-card featured-info-card"
              onClick={(e) => {
                e.preventDefault();
                goToBlog?.(card.slug);
              }}
            >
              {['/blog/de-officiele-aftrap', '/blog/de-rekensom-hoogtemeters'].includes(card.slug) ? (
                <>
                  <div className="relative w-full">
                    {card.image && (
                      <img
                        className="blog-card-media"
                        src={card.image}
                        alt=""
                        loading="lazy"
                      />
                    )}
                    <div
                      className="bg-gradient-to-l from-black/60 via-black/20 to-transparent absolute right-0 top-0 h-full w-[60%] pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 flex flex-col items-end justify-center text-right px-4">
                      {(card.slug === '/blog/de-rekensom-hoogtemeters' ? t.rekensomBanner : t.blogBanner)
                        .split('\n')
                        .map((line, i) => {
                          const orangeIndex = card.slug === '/blog/de-rekensom-hoogtemeters' ? 2 : 1;
                          const isOrange = i === orangeIndex;
                          return (
                            <p
                              key={i}
                              className={`text-[10px] sm:text-xs md:text-sm tracking-wide leading-tight ${
                                isOrange
                                  ? `text-[#c05a28] font-extrabold ${card.slug === '/blog/de-officiele-aftrap' ? 'uppercase' : ''}`
                                  : 'text-white/80 font-semibold'
                              }`}
                            >
                              {line}
                            </p>
                          );
                        })}
                    </div>
                  </div>
                  {body}
                </>
              ) : (
                <>
                  {card.image && <img className="blog-card-media" src={card.image} alt="" loading="lazy" />}
                  {body}
                </>
              )}
            </a>
          );
        })}
      </div>

      <BlogStats t={t} language={language} className="-mt-12 mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto my-8 items-stretch">
        <div className="rounded-lg border border-white/5 bg-zinc-900/60 p-5 flex flex-col">
          <form onSubmit={handleBlogSubscribe} className="space-y-3 h-full flex flex-col" noValidate>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
                style={{ position: 'absolute', left: '-9999px' }}
                aria-hidden="true"
              />
            <h3 className="text-xl md:text-2xl font-semibold text-white !mt-0"><SlashHeading text={t.subscribeHeading} /></h3>
            <p className="text-sm text-white/70 leading-relaxed flex-1">{t.subscribeSubtext}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={blogEmail}
                onChange={(e) => setBlogEmail(e.target.value)}
                placeholder={t.subscribePlaceholder}
                className="flex-1 rounded-md border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder-zinc-500 transition-all duration-200 focus:border-orange-500/50 focus:outline-none focus:ring-2 focus:ring-orange-500/15"
                required
              />
              <button
                type="submit"
                className="rounded-md bg-[#c05a28] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a84d22] transition-colors"
              >
                {t.subscribeButton}
              </button>
            </div>
            {blogStatus === 'success' && (
              <p className="text-sm text-green-400">{t.subscribeSuccess}</p>
            )}
            {blogStatus === 'error' && (
              <p className="text-sm text-orange-500">{t.subscribeError}</p>
            )}
          </form>
        </div>
        <StravaClub language={language} variant="blog" className="h-full" />
      </div>

      <div className="timeline-section" id="timeline">
        <h2 id="timeline-title" className="section-title mb-8" style={{ scrollMarginTop: '80px' }}>{labels.stages}</h2>
        
        <div id="year-menu" className="year-selector mb-8 flex gap-4 border-b border-zinc-800 pb-4">
          {YEARS.map((y) => (
            <button
              key={y}
              onClick={() => {
                setYear(y);
                setVisibleCount(INITIAL_COUNT);
                document.getElementById('timeline-title')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`px-4 py-2 font-medium transition-all ${year === y ? 'text-orange-500 border-b-2 border-orange-500' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              {y}
            </button>
          ))}
        </div>

        <div className="category-filter mb-4 grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => { setCategory(cat); setVisibleCount(INITIAL_COUNT); }}
              className={`w-full h-auto px-2 py-1 text-[10px] sm:w-auto sm:px-3 sm:py-1.5 sm:text-xs rounded-full border transition-all whitespace-normal leading-tight ${category === cat ? 'bg-orange-500 text-white border-orange-500' : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'}`}
            >
              {labels.categories[cat]}
            </button>
          ))}
        </div>

        {topCards.length > 0 && (
          <div className="featured-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {topCards.map(renderItem)}
          </div>
        )}

        {listCards.length > 0 && (
          <div className="blog-list-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listCards.map(renderCompact)}
          </div>
        )}

        {moreCards.length > 0 && (
          <div className="blog-list-grid blog-more-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {moreCards.map(renderMini)}
          </div>
        )}

        {hasMore && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleCount(prev => prev + LOAD_MORE)}
              className="px-6 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded hover:bg-zinc-800 transition-all text-sm font-medium"
            >
              {labels.loadMore}
            </button>
          </div>
        )}

        {year === 2029 && stages.length > 0 && (
          <div className="stages-section mt-16 border-t border-zinc-800 pt-12">
            <h3 className="text-xl font-medium text-zinc-200 mb-8 flex items-center gap-2">
              <span>🏁</span> {labels.challenge}
            </h3>
            <div className="stages-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stages.map(renderItem)}
            </div>
          </div>
        )}

        <div className="text-center mt-12">
          <button
            onClick={() => document.getElementById('year-menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded hover:bg-zinc-800 transition-all text-sm font-medium"
            type="button"
          >
            <ArrowUp size={16} /> {backToTopLabels[language]}
          </button>
        </div>
      </div>
    </div>
      <section className="home-cta">
        <button className="button button-primary cta-large" onClick={() => navigate?.('donate')}>
          <img className="cta-stc" src="/images/sponsor/stc-embleem.png" alt="Save the Children" /> {t.support} <ArrowRight size={18} />
        </button>
      </section>
    </>
  );
}
