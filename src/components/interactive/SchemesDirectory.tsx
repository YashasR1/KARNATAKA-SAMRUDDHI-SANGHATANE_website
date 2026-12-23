import { useMemo, useRef, useState } from 'react';
import { SAMPLE_SCHEMES, type SchemeTemplate } from '../../data/sampleContent';
import type { Lang } from '../../config/site';
import { Search, X, ExternalLink, FileText, AlertTriangle, Calendar } from 'lucide-react';

interface Props {
  lang: Lang;
}

const CATEGORIES = [
  { id: 'all', labelKn: 'ಎಲ್ಲಾ ವರ್ಗಗಳು', labelEn: 'All Categories' },
  { id: 'agriculture', labelKn: 'ಕೃಷಿ', labelEn: 'Agriculture' },
  { id: 'welfare', labelKn: 'ಕಲ್ಯಾಣ', labelEn: 'Welfare' },
  { id: 'education', labelKn: 'ಶಿಕ್ಷಣ', labelEn: 'Education' },
  { id: 'health', labelKn: 'ಆರೋಗ್ಯ', labelEn: 'Health' },
  { id: 'rural', labelKn: 'ಗ್ರಾಮೀಣ', labelEn: 'Rural' },
] as const;

export default function SchemesDirectory({ lang }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [selected, setSelected] = useState<SchemeTemplate | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_SCHEMES.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.nameKn.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.deptKn.toLowerCase().includes(q) ||
        s.deptEn.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const openScheme = (s: SchemeTemplate) => {
    setSelected(s);
    dialogRef.current?.showModal();
  };

  return (
    <div className="space-y-6">
      {/* Required Disclaimer */}
      <div className="rounded-xl border border-amber-300 bg-saffron-50 p-4 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-saffron-700 mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-sm text-ink-secondary m-0 leading-relaxed">
          {lang === 'kn'
            ? 'ಸೂಚನೆ: ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ವಿವರಗಳು ಬದಲಾಗಬಹುದು; ಅರ್ಜಿದಾರರು ಸಂಬಂಧಿತ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಇಲಾಖೆಯ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ವಿವರಗಳನ್ನು ದೃಢೀಕರಿಸಬೇಕು.'
            : 'Disclaimer: Government scheme details may change. Applicants should verify current details with the relevant official government department.'}
        </p>
      </div>

      {/* Search & Category Filter */}
      <search className="civic-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end gap-3">
          <div className="flex-1">
            <label htmlFor="scheme-search" className="block text-sm font-semibold text-navy-900 mb-1.5">
              {lang === 'kn' ? 'ಯೋಜನೆ ಅಥವಾ ಇಲಾಖೆಯನ್ನು ಹುಡುಕಿ' : 'Search Schemes or Departments'}
            </label>
            <div className="relative">
              <Search className="h-4 w-4 text-ink-muted absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                id="scheme-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autocorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder={lang === 'kn' ? 'ಉದಾ: ಕೃಷಿ, ಶಿಕ್ಷಣ, Education…' : 'e.g., Education, Health, ಕೃಷಿ…'}
                className="w-full min-h-[48px] rounded-lg border border-border-strong/70 bg-surface ps-10 pe-4 py-2.5 text-ink placeholder:text-ink-muted"
              />
            </div>
          </div>
          <div role="status" aria-live="polite" className="text-sm font-semibold text-navy-900 bg-navy-50 border border-navy-100 rounded-lg px-3.5 py-2.5 shrink-0">
            {lang === 'kn' ? `${filtered.length} ಯೋಜನೆಗಳು` : `${filtered.length} schemes`}
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={lang === 'kn' ? 'ಯೋಜನಾ ವರ್ಗಗಳು' : 'Scheme categories'}>
          {CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition min-h-[36px] ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-surface text-ink-secondary border-border hover:border-emerald-700'
                }`}
              >
                {lang === 'kn' ? c.labelKn : c.labelEn}
              </button>
            );
          })}
        </div>
      </search>

      {/* Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((scheme) => (
          <article key={scheme.id} className="civic-card civic-card-hover p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-navy-50 border border-navy-100 px-2.5 py-0.5 text-xs font-semibold text-navy-900">
                  {lang === 'kn' ? scheme.deptKn : scheme.deptEn}
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-saffron-50 border border-saffron-100 px-2.5 py-0.5 text-[0.7rem] font-semibold text-saffron-700">
                  {lang === 'kn' ? 'ವಿನ್ಯಾಸ ನಮೂನೆ' : 'Template Layout'}
                </span>
              </div>

              <h2 className="text-lg font-bold text-navy-900 leading-snug m-0">
                {lang === 'kn' ? scheme.nameKn : scheme.nameEn}
              </h2>

              <p className="text-sm text-ink-secondary m-0">
                <strong className="text-navy-900">{lang === 'kn' ? 'ಅರ್ಹತೆ:' : 'Eligibility:'}</strong>{' '}
                {lang === 'kn' ? scheme.eligibilityKn : scheme.eligibilityEn}
              </p>

              <p className="text-sm text-ink-secondary m-0">
                <strong className="text-navy-900">{lang === 'kn' ? 'ಪ್ರಯೋಜನ:' : 'Benefits:'}</strong>{' '}
                {lang === 'kn' ? scheme.benefitsKn : scheme.benefitsEn}
              </p>
            </div>

            <div className="border-t border-border pt-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'kn' ? `ನವೀಕರಣ: ${scheme.lastUpdated}` : `Updated: ${scheme.lastUpdated}`}
              </span>
              <button
                type="button"
                onClick={() => openScheme(scheme)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 tap-target"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'kn' ? 'ವಿವರ ನೋಡಿ' : 'View Details'}
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Scheme Detail Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="scheme-dialog-title"
        onClose={() => setSelected(null)}
        className="m-auto w-[min(42rem,calc(100dvw-2rem))] max-h-[88dvh] rounded-2xl border border-border bg-surface p-0 shadow-2xl overflow-y-auto"
      >
        {selected && (
          <div>
            <div className="tricolor-rule" aria-hidden="true" />
            <div className="sticky top-0 bg-surface border-b border-border px-5 py-4 flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-semibold text-navy-900 mb-1.5">
                  {lang === 'kn' ? selected.deptKn : selected.deptEn}
                </span>
                <h1 id="scheme-dialog-title" className="text-xl font-bold text-navy-900 m-0">
                  {lang === 'kn' ? selected.nameKn : selected.nameEn}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                autoFocus
                aria-label={lang === 'kn' ? 'ಮುಚ್ಚಿರಿ' : 'Close dialog'}
                className="rounded-lg border border-border p-2 text-navy-900 hover:bg-surface-muted tap-target"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-sm text-ink-secondary">
              <div>
                <h2 className="text-sm font-bold text-navy-900 mb-1">{lang === 'kn' ? 'ಅರ್ಹತೆ' : 'Eligibility'}</h2>
                <p className="m-0">{lang === 'kn' ? selected.eligibilityKn : selected.eligibilityEn}</p>
              </div>
              <div>
                <h2 className="text-sm font-bold text-navy-900 mb-1">{lang === 'kn' ? 'ಅಗತ್ಯ ದಾಖಲೆಗಳು' : 'Required Documents'}</h2>
                <ul className="list-disc ps-5 space-y-1 m-0">
                  {(lang === 'kn' ? selected.docsKn : selected.docsEn).map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-sm font-bold text-navy-900 mb-1">{lang === 'kn' ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ' : 'Application Steps'}</h2>
                <p className="m-0">{lang === 'kn' ? selected.stepsKn : selected.stepsEn}</p>
              </div>
              <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-navy-900">
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{selected.officialLinkLabel}</span>
                </div>
                <div>
                  <strong>{lang === 'kn' ? 'ಮಾಹಿತಿ ಮೂಲ:' : 'Source:'}</strong>{' '}
                  {lang === 'kn' ? selected.sourceLabelKn : selected.sourceLabelEn}
                </div>
                <div>
                  <strong>{lang === 'kn' ? 'ಕೊನೆಯ ನವೀಕರಣ:' : 'Last Updated:'}</strong> {selected.lastUpdated}
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 tap-target"
                >
                  {lang === 'kn' ? 'ಮುಚ್ಚಿರಿ' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
