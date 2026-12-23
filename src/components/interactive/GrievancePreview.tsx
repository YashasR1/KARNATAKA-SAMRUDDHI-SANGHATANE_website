import { useState } from 'react';
import { DEPARTMENTS } from '../../data/departments';
import type { Lang } from '../../config/site';
import { ShieldAlert, CheckCircle2, Lock } from 'lucide-react';

interface Props {
  lang: Lang;
}

export default function GrievancePreview({ lang }: Props) {
  const [tracking, setTracking] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = `KSS-DEMO-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setTracking(num);
  };

  return (
    <div className="space-y-6">
      {/* Mandatory non-government grievance disclaimer */}
      <div className="rounded-xl border border-amber-300 bg-saffron-50 p-4 flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 text-saffron-700 mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-sm text-ink-secondary m-0 leading-relaxed">
          {lang === 'kn'
            ? 'ಪ್ರಮುಖ ಸೂಚನೆ: ಇದು ಸರ್ಕಾರಿ ಕುಂದುಕೊರತೆ ಪೋರ್ಟಲ್ ಅಲ್ಲ. ಸಂಘಟನೆಯು ಸರ್ಕಾರಿ ದೂರುಗಳನ್ನು ಪರಿಹರಿಸುವುದಾಗಿ ಭರವಸೆ ನೀಡುವುದಿಲ್ಲ — ನಾವು ಮಾಹಿತಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ/ಸಹಾಯವನ್ನು ಮಾತ್ರ ಒದಗಿಸುತ್ತೇವೆ.'
            : 'Important Notice: This is NOT a government grievance portal. The organization does not promise to resolve government complaints — it provides information and guidance/assistance only.'}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          aria-labelledby="grievance-form-title"
          className="civic-card p-5 sm:p-7 lg:col-span-2 space-y-5"
        >
          <div className="border-b border-border pb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 border border-navy-100 px-3 py-1 text-xs font-semibold text-navy-900 mb-2">
              <Lock className="h-3 w-3" aria-hidden="true" />
              {lang === 'kn' ? 'Phase 1 UI ಪ್ರಿವ್ಯೂ — Phase 2ನಲ್ಲಿ ಲೈವ್' : 'Phase 1 UI Preview — Live Module in Phase 2'}
            </span>
            <h2 id="grievance-form-title" className="text-xl font-bold text-navy-900 m-0">
              {lang === 'kn' ? 'ಸಾರ್ವಜನಿಕ ಸಹಾಯ / ಕುಂದುಕೊರತೆ ಅರ್ಜಿ' : 'Public Assistance / Grievance Form'}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="g-name" className="block text-sm font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ಅರ್ಜಿದಾರರ ಹೆಸರು *' : 'Applicant Name *'}
              </label>
              <input id="g-name" type="text" autoComplete="name" className="w-full min-h-[48px] rounded-lg border border-border-strong/70 px-3.5 py-2.5" />
            </div>

            <div>
              <label htmlFor="g-mobile" className="block text-sm font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ಮೊಬೈಲ್ / OTP *' : 'Mobile / OTP Verification *'}
              </label>
              <input id="g-mobile" type="tel" inputMode="tel" placeholder="+91 9XXXXXXXXX" className="w-full min-h-[48px] rounded-lg border border-border-strong/70 px-3.5 py-2.5" />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="g-category" className="block text-sm font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ಸಮಸ್ಯೆಯ ವರ್ಗ / ಇಲಾಖೆ *' : 'Issue Category / Department *'}
              </label>
              <select id="g-category" className="w-full min-h-[48px] rounded-lg border border-border-strong/70 bg-surface px-3.5 py-2.5">
                <option value="">{lang === 'kn' ? '-- ಇಲಾಖೆ / ವಿಷಯ ಆಯ್ಕೆ ಮಾಡಿ --' : '-- Select department / topic --'}</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.no} value={d.no}>
                    {d.no}. {lang === 'kn' ? d.nameKn : d.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="g-location" className="block text-sm font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ಜಿಲ್ಲೆ / ತಾಲೂಕು / ಗ್ರಾಮ' : 'District / Taluk / Village'}
              </label>
              <input id="g-location" type="text" placeholder={lang === 'kn' ? 'ಸ್ಥಳದ ವಿವರ' : 'Location selection'} className="w-full min-h-[48px] rounded-lg border border-border-strong/70 px-3.5 py-2.5" />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="g-desc" className="block text-sm font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ಕುಂದುಕೊರತೆ / ಸಹಾಯದ ವಿವರ *' : 'Grievance / Assistance Details *'}
              </label>
              <textarea id="g-desc" rows={4} className="w-full rounded-lg border border-border-strong/70 px-3.5 py-2.5" />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="g-file" className="block text-sm font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ಲಗತ್ತು / Attachment (ಐಚ್ಛಿಕ, ಸುರಕ್ಷಿತ ಗಾತ್ರ ಮಿತಿ)' : 'Attachment (Optional, safe file limits)'}
              </label>
              <input id="g-file" type="file" className="w-full rounded-lg border border-border bg-surface-muted/50 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <input id="g-consent" type="checkbox" className="mt-1 h-4 w-4 accent-navy-900 shrink-0" />
            <label htmlFor="g-consent" className="text-xs text-ink-secondary leading-relaxed">
              {lang === 'kn'
                ? 'ಗೌಪ್ಯತಾ ಮತ್ತು ಸಂಪರ್ಕ ಒಪ್ಪಿಗೆ (Privacy and contact consent).'
                : 'Privacy and contact consent.'}
            </label>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-6 py-3 text-sm font-bold text-white hover:bg-navy-800 tap-target"
          >
            {lang === 'kn' ? 'ಟ್ರ್ಯಾಕಿಂಗ್ ಸಂಖ್ಯೆ ಪ್ರಿವ್ಯೂ ನೋಡಿ (ಡೆಮೋ)' : 'Preview Tracking Number (Demo)'}
          </button>

          {tracking && (
            <div role="status" aria-live="polite" className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
              <div className="text-sm">
                <div className="font-bold text-emerald-900">
                  {lang === 'kn' ? 'ಟ್ರ್ಯಾಕಿಂಗ್ ಸಂಖ್ಯೆ (ಪ್ರಿವ್ಯೂ):' : 'Tracking Number (Preview):'}{' '}
                  <span className="font-mono">{tracking}</span>
                </div>
                <p className="text-xs text-ink-secondary m-0 mt-1">
                  {lang === 'kn'
                    ? 'ಡೆಮೋ ಪ್ರಿವ್ಯೂ ಮಾತ್ರ — ಯಾವುದೇ ಅರ್ಜಿಯನ್ನು ಉಳಿಸಲಾಗಿಲ್ಲ.'
                    : 'Demo preview only — no application was submitted or stored.'}
                </p>
              </div>
            </div>
          )}
        </form>

        <aside className="civic-card p-5 h-fit space-y-4">
          <h3 className="text-base font-bold text-navy-900 m-0">
            {lang === 'kn' ? 'ಅರ್ಜಿ ಸ್ಥಿತಿ ಹಂತಗಳು' : 'Status Workflow'}
          </h3>
          <ul className="space-y-2.5 text-sm list-none m-0 p-0">
            {[
              { label: lang === 'kn' ? 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ / Received' : 'Received', cls: 'bg-navy-50 text-navy-900 border-navy-100' },
              { label: lang === 'kn' ? 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ / Under Review' : 'Under Review', cls: 'bg-saffron-50 text-saffron-700 border-saffron-100' },
              { label: lang === 'kn' ? 'ಮಾರ್ಗದರ್ಶನ ನೀಡಲಾಗಿದೆ / Guidance Provided' : 'Guidance Provided', cls: 'bg-emerald-50 text-emerald-800 border-emerald-100' },
              { label: lang === 'kn' ? 'ಮುಕ್ತಾಯ / Closed' : 'Closed', cls: 'bg-surface-muted text-ink-secondary border-border' },
            ].map((s) => (
              <li key={s.label} className={`rounded-lg border px-3 py-2 font-semibold ${s.cls}`}>
                {s.label}
              </li>
            ))}
          </ul>
          <p className="text-xs text-ink-muted m-0">
            {lang === 'kn'
              ? 'Admin ಅರ್ಜಿಯನ್ನು ಆಂತರಿಕ ಸಂಯೋಜಕರಿಗೆ ನಿಯೋಜಿಸಿ, ಸ್ಥಿತಿ ನವೀಕರಿಸಿ, ಸ್ವೀಕೃತಿ ಸಂದೇಶ ಕಳುಹಿಸುತ್ತಾರೆ.'
              : 'Admins assign inquiries to an internal coordinator, update status, and send acknowledgements.'}
          </p>
        </aside>
      </div>
    </div>
  );
}
