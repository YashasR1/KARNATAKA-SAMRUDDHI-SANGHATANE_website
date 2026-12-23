import { useMemo, useState } from 'react';
import { SAMPLE_NEWS, type NewsEventItem } from '../../data/sampleContent';
import type { Lang } from '../../config/site';
import { Calendar, MapPin, Search, Share2, Check } from 'lucide-react';

interface Props {
  lang: Lang;
}

const TABS = [
  { id: 'all', labelKn: 'ಎಲ್ಲಾ', labelEn: 'All' },
  { id: 'news', labelKn: 'ಸುದ್ದಿ', labelEn: 'News' },
  { id: 'event', labelKn: 'ಕಾರ್ಯಕ್ರಮಗಳು', labelEn: 'Events' },
  { id: 'notice', labelKn: 'ಪ್ರಕಟಣೆಗಳು', labelEn: 'Notices' },
  { id: 'archived', labelKn: 'ಸಂಗ್ರಹ (Archive)', labelEn: 'Archive' },
] as const;

export default function NewsArchive({ lang }: Props) {
  const [tab, setTab] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_NEWS.filter((item) => {
      if (tab !== 'all' && item.type !== tab) return false;
      if (!q) return true;
      return (
        item.titleKn.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.summaryKn.toLowerCase().includes(q) ||
        item.summaryEn.toLowerCase().includes(q)
      );
    });
  }, [tab, query]);

  const handleShare = async (item: NewsEventItem) => {
    const title = lang === 'kn' ? item.titleKn : item.titleEn;
    const url = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(`${title} — ${url}`);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2500);
    } catch {
      /* user cancelled share */
    }
  };

  const badgeStyle = (type: NewsEventItem['type']) => {
    switch (type) {
      case 'event':
        return 'bg-emerald-50 text-emerald-800 border-emerald-100';
      case 'notice':
        return 'bg-saffron-50 text-saffron-700 border-saffron-100';
      case 'archived':
        return 'bg-surface-muted text-ink-muted border-border';
      default:
        return 'bg-navy-50 text-navy-900 border-navy-100';
    }
  };

  return (
    <div className="space-y-6">
      <search className="civic-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end gap-3">
          <div className="flex-1">
            <label htmlFor="news-search" className="block text-sm font-semibold text-navy-900 mb-1.5">
              {lang === 'kn' ? 'ಸುದ್ದಿ ಮತ್ತು ಹಳೆಯ ಪ್ರಕಟಣೆಗಳನ್ನು ಹುಡುಕಿ' : 'Search News & Archived Notices'}
            </label>
            <div className="relative">
              <Search className="h-4 w-4 text-ink-muted absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                id="news-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autocorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder={lang === 'kn' ? 'ವಿಷಯ ಅಥವಾ ಕೀವರ್ಡ್ ನಮೂದಿಸಿ…' : 'Enter topic or keyword…'}
                className="w-full min-h-[48px] rounded-lg border border-border-strong/70 bg-surface ps-10 pe-4 py-2.5 text-ink"
              />
            </div>
          </div>
          <div role="status" aria-live="polite" className="text-sm font-semibold text-navy-900 bg-navy-50 border border-navy-100 rounded-lg px-3.5 py-2.5 shrink-0">
            {lang === 'kn' ? `${items.length} ಫಲಿತಾಂಶಗಳು` : `${items.length} items`}
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={lang === 'kn' ? 'ಪ್ರಕಟಣೆ ವರ್ಗ' : 'Update type'}>
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition min-h-[36px] ${
                tab === t.id
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-surface text-ink-secondary border-border hover:border-navy-800'
              }`}
            >
              {lang === 'kn' ? t.labelKn : t.labelEn}
            </button>
          ))}
        </div>
      </search>

      <div className="space-y-4">
        {items.map((item) => (
          <article key={item.id} className="civic-card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`inline-flex rounded border px-2.5 py-0.5 text-xs font-semibold ${badgeStyle(item.type)}`}>
                  {lang === 'kn' ? item.dateLabelKn : item.dateLabelEn}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleShare(item)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-surface-muted tap-target"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    <span>{lang === 'kn' ? 'ಲಿಂಕ್ ಕಾಪಿ ಆಯಿತು' : 'Link copied'}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'kn' ? 'ಹಂಚಿಕೊಳ್ಳಿ' : 'Share'}</span>
                  </>
                )}
              </button>
            </div>

            <h2 className="text-lg font-bold text-navy-900 m-0 leading-snug">
              {lang === 'kn' ? item.titleKn : item.titleEn}
            </h2>

            {(item.venueKn || item.venueEn) && (
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {lang === 'kn' ? item.dateLabelKn : item.dateLabelEn}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {lang === 'kn' ? item.venueKn : item.venueEn}
                </span>
              </div>
            )}

            <p className="mt-2.5 text-sm text-ink-secondary m-0 leading-relaxed">
              {lang === 'kn' ? item.summaryKn : item.summaryEn}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
