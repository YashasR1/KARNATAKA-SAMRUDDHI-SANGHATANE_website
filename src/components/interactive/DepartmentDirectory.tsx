import { useMemo, useRef, useState } from 'react';
import { DEPARTMENTS, DEPARTMENT_GROUPS, type DepartmentUnit } from '../../data/departments';
import { HIERARCHY_LEVELS } from '../../data/hierarchy';
import type { Lang } from '../../config/site';
import { Search, X, Building2, ShieldAlert, ArrowUpRight } from 'lucide-react';

interface Props {
  lang: Lang;
}

export default function DepartmentDirectory({ lang }: Props) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<string>('all');
  const [selected, setSelected] = useState<DepartmentUnit | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEPARTMENTS.filter((dept) => {
      const groupOk = group === 'all' || dept.group === group;
      if (!groupOk) return false;
      if (!q) return true;
      return (
        dept.nameKn.toLowerCase().includes(q) ||
        dept.nameEn.toLowerCase().includes(q) ||
        String(dept.no) === q
      );
    });
  }, [query, group]);

  const openDept = (dept: DepartmentUnit) => {
    setSelected(dept);
    dialogRef.current?.showModal();
  };

  const closeDept = () => {
    dialogRef.current?.close();
  };

  const deptLevels = HIERARCHY_LEVELS.slice(0, 5); // State -> GP per PDF Section 9

  return (
    <div>
      {/* Accessible search landmark */}
      <search className="civic-card p-4 sm:p-5 mb-6">
        <div className="flex flex-col md:flex-row md:items-end gap-4">
          <div className="flex-1">
            <label
              htmlFor="dept-search-input"
              className="block text-sm font-semibold text-navy-900 mb-1.5"
            >
              {lang === 'kn'
                ? 'ಇಲಾಖೆಯನ್ನು ಹುಡುಕಿ (ಕನ್ನಡ, English ಅಥವಾ ಸಂಖ್ಯೆ 1–48)'
                : 'Search Departments (Kannada, English, or number 1–48)'}
            </label>
            <div className="relative">
              <Search
                className="h-4 w-4 text-ink-muted absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="dept-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autocorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder={lang === 'kn' ? 'ಉದಾ: ಕೃಷಿ, ಆರೋಗ್ಯ, Agriculture…' : 'e.g., Agriculture, Health, ಕೃಷಿ…'}
                className="w-full min-h-[48px] rounded-lg border border-border-strong/70 bg-surface ps-10 pe-10 py-2.5 text-ink placeholder:text-ink-muted"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={lang === 'kn' ? 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ' : 'Clear search'}
                  className="absolute end-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-ink-muted hover:bg-surface-muted hover:text-navy-900"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            role="status"
            aria-live="polite"
            className="text-sm font-semibold text-navy-900 bg-navy-50 border border-navy-100 rounded-lg px-3.5 py-2.5 shrink-0"
          >
            {lang === 'kn'
              ? `${filtered.length} / 48 ಇಲಾಖೆಗಳು`
              : `Showing ${filtered.length} of 48`}
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={lang === 'kn' ? 'ಇಲಾಖಾ ವರ್ಗ' : 'Department category'}>
          {DEPARTMENT_GROUPS.map((g) => {
            const active = group === g.id;
            return (
              <button
                key={g.id}
                type="button"
                aria-pressed={active}
                onClick={() => setGroup(g.id)}
                className={`rounded px-3 py-1.5 text-xs font-semibold transition min-h-[36px] border ${
                  active
                    ? 'bg-navy-900 text-white border-navy-900 shadow-xs'
                    : 'bg-surface text-ink-secondary border-border hover:border-navy-800 hover:text-navy-900'
                }`}
              >
                {lang === 'kn' ? g.labelKn : g.labelEn}
              </button>
            );
          })}
        </div>
      </search>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="civic-card p-10 text-center">
          <Building2 className="h-8 w-8 text-ink-muted mx-auto mb-3" aria-hidden="true" />
          <p className="text-base font-semibold text-navy-900 m-0">
            {lang === 'kn' ? 'ಯಾವುದೇ ಇಲಾಖೆ ಕಂಡುಬಂದಿಲ್ಲ' : 'No matching departments found'}
          </p>
          <p className="text-sm text-ink-muted mt-1 mb-4">
            {lang === 'kn'
              ? 'ಬೇರೆ ಪದವನ್ನು ಹುಡುಕಿ ಅಥವಾ ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ.'
              : 'Try a different keyword or reset the category filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setGroup('all');
            }}
            className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
          >
            {lang === 'kn' ? 'ಎಲ್ಲಾ 48 ತೋರಿಸಿ' : 'Show all 48'}
          </button>
        </div>
      ) : (
        <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 list-none m-0 p-0">
          {filtered.map((dept) => (
            <li key={dept.no}>
              <button
                type="button"
                onClick={() => openDept(dept)}
                className="civic-card civic-card-hover w-full text-start p-4 flex items-start gap-3.5 h-full group"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xs bg-navy-50 text-xs font-bold text-navy-900 group-hover:bg-navy-900 group-hover:text-white transition">
                  {String(dept.no).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-navy-900 leading-snug">
                    {lang === 'kn' ? dept.nameKn : dept.nameEn}
                  </div>
                  <div
                    className="text-xs text-ink-muted mt-1 leading-snug"
                    lang={lang === 'kn' ? 'en' : 'kn'}
                  >
                    {lang === 'kn' ? dept.nameEn : dept.nameKn}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-saffron-700 shrink-0 mt-0.5 transition" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Native Modal Dialog for Department Detail */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="dept-dialog-title"
        onClose={() => setSelected(null)}
        className="m-auto w-[min(40rem,calc(100dvw-2rem))] max-h-[88dvh] rounded-2xl border border-border bg-surface p-0 shadow-2xl overflow-y-auto"
      >
        {selected && (
          <div>
            <div className="tricolor-rule" aria-hidden="true" />
            <div className="sticky top-0 bg-surface border-b border-border px-5 py-4 flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center rounded-full bg-navy-50 border border-navy-100 px-2.5 py-0.5 text-xs font-bold text-navy-900 mb-1.5">
                  {lang === 'kn' ? `ಇಲಾಖಾ ಘಟಕ #${selected.no}` : `Department Unit #${selected.no}`}
                </span>
                <h1 id="dept-dialog-title" className="text-xl font-bold text-navy-900 leading-snug m-0">
                  {lang === 'kn' ? selected.nameKn : selected.nameEn}
                </h1>
                <p className="text-sm text-ink-muted m-0 mt-0.5" lang={lang === 'kn' ? 'en' : 'kn'}>
                  {lang === 'kn' ? selected.nameEn : selected.nameKn}
                </p>
              </div>
              <button
                type="button"
                onClick={closeDept}
                autoFocus
                aria-label={lang === 'kn' ? 'ಮುಚ್ಚಿರಿ' : 'Close dialog'}
                className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-navy-900 hover:bg-surface-muted tap-target"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="rounded-xl bg-saffron-50 border border-saffron-100 p-3.5 flex items-start gap-2.5">
                <ShieldAlert className="h-4 w-4 text-saffron-700 mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-xs text-ink-secondary m-0 leading-relaxed">
                  {lang === 'kn'
                    ? 'ಇದು ಸಂಘಟನೆಯ ಸ್ವಯಂಸೇವಾ ಸಮನ್ವಯ ಘಟಕ ಮಾತ್ರ (ಸರ್ಕಾರಿ ಇಲಾಖೆ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಯ ಹುದ್ದೆಯಲ್ಲ). ಇಲಾಖೆಯ ಹೆಸರು ಮತ್ತು ವ್ಯಾಪ್ತಿಯನ್ನು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪಟ್ಟಿಯೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿದ ನಂತರ ಪ್ರಕಟಿಸಲಾಗುವುದು.'
                    : 'This represents a voluntary organization coordination unit only — not a government office or official post. Department names and jurisdictions will be verified against the official Government of Karnataka directory before launch.'}
                </p>
              </div>

              <div>
                <h2 className="text-sm font-bold text-navy-900 mb-3">
                  {lang === 'kn'
                    ? 'ಮಟ್ಟವಾರು ಸ್ವಯಂಸೇವಾ ಸಂಯೋಜಕರು (ರಾಜ್ಯ → ಗ್ರಾ.ಪಂ.)'
                    : 'Voluntary Coordinator Levels (State → Gram Panchayat)'}
                </h2>
                <ul className="space-y-2 list-none m-0 p-0">
                  {deptLevels.map((lvl) => (
                    <li
                      key={lvl.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface-muted/45 px-3.5 py-2.5"
                    >
                      <span className="text-sm font-semibold text-navy-900">
                        {lang === 'kn' ? lvl.levelKn : lvl.levelEn}
                      </span>
                      <span className="rounded-full bg-surface border border-border px-2.5 py-0.5 text-xs font-medium text-ink-muted">
                        {lang === 'kn' ? 'ನಿರ್ಣಯದ ಮೂಲಕ ನೇಮಕಕ್ಕೆ ಬಾಕಿ' : 'Pending resolution appointment'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end border-t border-border pt-4">
                <button
                  type="button"
                  onClick={closeDept}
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
