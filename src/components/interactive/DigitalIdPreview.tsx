import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { SITE, type Lang } from '../../config/site';
import { ShieldCheck, Copy, QrCode, CheckCircle2 } from 'lucide-react';

interface Props {
  lang: Lang;
}

export default function DigitalIdPreview({ lang }: Props) {
  const [copyMode, setCopyMode] = useState<'original' | 'duplicate'>('original');
  const [viewMode, setViewMode] = useState<'card' | 'verify'>('card');
  const [qrUrl, setQrUrl] = useState<string>('');

  useEffect(() => {
    const verifyUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${lang === 'en' ? '/en' : ''}/digital-id?verify=KSS-DEMO-0001`
        : 'https://example.org/verify/KSS-DEMO-0001';

    QRCode.toDataURL(verifyUrl, {
      width: 220,
      margin: 1,
      color: { dark: '#13294B', light: '#FFFFFF' },
    })
      .then(setQrUrl)
      .catch(() => {});
  }, [lang]);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="civic-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label={lang === 'kn' ? 'ಕಾರ್ಡ್ ನೋಟ' : 'Card view mode'}>
          <button
            type="button"
            aria-pressed={viewMode === 'card'}
            onClick={() => setViewMode('card')}
            className={`rounded-lg px-4 py-2 text-xs font-bold border transition tap-target ${
              viewMode === 'card'
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-surface text-ink-secondary border-border hover:border-navy-800'
            }`}
          >
            {lang === 'kn' ? 'ಡಿಜಿಟಲ್ ID ಕಾರ್ಡ್' : 'Digital ID Card'}
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'verify'}
            onClick={() => setViewMode('verify')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold border transition tap-target ${
              viewMode === 'verify'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-surface text-ink-secondary border-border hover:border-emerald-700'
            }`}
          >
            <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
            {lang === 'kn' ? 'QR ಪರಿಶೀಲನೆ ಪುಟ (ಕನಿಷ್ಠ ಮಾಹಿತಿ)' : 'QR Verification View (Minimal Info)'}
          </button>
        </div>

        {viewMode === 'card' && (
          <div className="flex flex-wrap gap-2" role="group" aria-label={lang === 'kn' ? 'ಪ್ರತಿ ವಿಧ' : 'Copy stamp'}>
            <button
              type="button"
              aria-pressed={copyMode === 'original'}
              onClick={() => setCopyMode('original')}
              className={`rounded px-3.5 py-1.5 text-xs font-semibold border transition ${
                copyMode === 'original'
                  ? 'bg-navy-50 text-navy-900 border-navy-800'
                  : 'bg-surface text-ink-muted border-border'
              }`}
            >
              {lang === 'kn' ? 'ಮೂಲ ಪ್ರತಿ / ORIGINAL' : 'ORIGINAL'}
            </button>
            <button
              type="button"
              aria-pressed={copyMode === 'duplicate'}
              onClick={() => setCopyMode('duplicate')}
              className={`inline-flex items-center gap-1 rounded px-3.5 py-1.5 text-xs font-semibold border transition ${
                copyMode === 'duplicate'
                  ? 'bg-saffron-50 text-saffron-700 border-saffron-600'
                  : 'bg-surface text-ink-muted border-border'
              }`}
            >
              <Copy className="h-3 w-3" aria-hidden="true" />
              {lang === 'kn' ? 'ನಕಲಿ ಪ್ರತಿ / DUPLICATE' : 'DUPLICATE'}
            </button>
          </div>
        )}
      </div>

      {/* Preview Stage */}
      <div className="grid gap-8 lg:grid-cols-5 items-start">
        <div className="lg:col-span-3 flex justify-center">
          {viewMode === 'card' ? (
            <div className="relative w-full max-w-[440px] rounded-2xl border border-navy-800/30 bg-surface shadow-2xl overflow-hidden">
              {/* Card Header */}
              <div className="tricolor-rule" aria-hidden="true" />
              <div className="bg-navy-900 px-5 py-4 text-white flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-white/10 border border-white/25 flex items-center justify-center text-xs font-extrabold shrink-0">
                  KSS
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold leading-snug">{SITE.org.nameKn}</div>
                  <div className="text-[0.68rem] text-slate-200 leading-snug" lang="en">{SITE.org.nameEn}</div>
                  <div className="text-[0.65rem] text-amber-200 mt-0.5">{lang === 'kn' ? SITE.org.sloganKn : SITE.org.sloganEn}</div>
                </div>
              </div>

              {/* Non-obscuring Duplicate Banner Strip */}
              {copyMode === 'duplicate' && (
                <div className="bg-saffron-700 px-5 py-1.5 text-white text-[0.7rem] font-extrabold tracking-wider flex items-center justify-between gap-2">
                  <span>DUPLICATE / ನಕಲಿ ಪ್ರತಿ</span>
                  <span className="font-semibold opacity-90">
                    {lang === 'kn' ? 'ಮರು-ನೀಡಿಕೆ: DD/MM/YYYY' : 'Reissued: DD/MM/YYYY'}
                  </span>
                </div>
              )}

              {/* Card Body */}
              <div className="p-5 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="h-24 w-20 shrink-0 rounded-lg border-2 border-dashed border-border-strong bg-surface-muted flex flex-col items-center justify-center text-[0.65rem] font-semibold text-ink-muted text-center p-1">
                    {lang === 'kn' ? 'ಸದಸ್ಯರ ಭಾವಚಿತ್ರ' : 'Member Photo'}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="inline-flex rounded bg-amber-100 border border-amber-300 px-2 py-0.5 text-[0.62rem] font-bold text-amber-900">
                      {lang === 'kn' ? 'ID ಪ್ರಿವ್ಯೂ — ಅಧಿಕೃತ ಕಾರ್ಡ್ ಅಲ್ಲ' : 'PREVIEW — NOT OFFICIAL ID'}
                    </span>
                    <div className="text-base font-extrabold text-navy-900">
                      {lang === 'kn' ? 'ಸದಸ್ಯರ ಹೆಸರು' : 'Member Name'}
                    </div>
                    <div className="text-xs font-semibold text-saffron-700">
                      {lang === 'kn' ? 'ಸದಸ್ಯ / ಸ್ವಯಂಸೇವಾ ಪ್ರತಿನಿಧಿ (ಅನುಮೋದಿತ)' : 'Member / Voluntary Rep (Approved)'}
                    </div>
                    <div className="text-xs text-ink-secondary font-mono font-bold pt-0.5">
                      ID: KSS-DEMO-0001
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs border-t border-border pt-3.5">
                  <div>
                    <div className="text-ink-muted">{lang === 'kn' ? 'ಸ್ಥಳ' : 'Location'}</div>
                    <div className="font-semibold text-navy-900">{lang === 'kn' ? 'ಜಿಲ್ಲೆ / ತಾಲೂಕು / ಗ್ರಾ.ಪಂ.' : 'District / Taluk / GP'}</div>
                  </div>
                  <div>
                    <div className="text-ink-muted">{lang === 'kn' ? 'ಸದಸ್ಯತ್ವ ವರ್ಗ' : 'Membership Type'}</div>
                    <div className="font-semibold text-navy-900">{lang === 'kn' ? 'ವಾರ್ಷಿಕ / ಜೀವಮಾನ' : 'Annual / Lifetime'}</div>
                  </div>
                  <div>
                    <div className="text-ink-muted">{lang === 'kn' ? 'ನೀಡಿದ ದಿನಾಂಕ' : 'Issue Date'}</div>
                    <div className="font-semibold text-navy-900">DD/MM/YYYY</div>
                  </div>
                  <div>
                    <div className="text-ink-muted">{lang === 'kn' ? 'ಮಾನ್ಯತೆ' : 'Validity'}</div>
                    <div className="font-semibold text-navy-900">DD/MM/YYYY</div>
                  </div>
                  {copyMode === 'duplicate' && (
                    <div className="col-span-2 rounded-md bg-saffron-50 border border-saffron-100 px-2.5 py-1.5 text-saffron-700 font-semibold">
                      {lang === 'kn' ? 'ಮರು-ನೀಡಿಕೆ ದಿನಾಂಕ (Reissue Date): DD/MM/YYYY' : 'Reissue Date: DD/MM/YYYY'}
                    </div>
                  )}
                </div>

                <div className="flex items-end justify-between gap-4 border-t border-border pt-3.5">
                  <div className="space-y-1">
                    <div className="h-9 w-28 rounded border border-dashed border-border-strong bg-surface-muted/60 flex items-center justify-center text-[0.62rem] text-ink-muted">
                      {lang === 'kn' ? 'ಅಧಿಕೃತ ಸಹಿ / ಮುದ್ರೆ' : 'Authorized Sign / Seal'}
                    </div>
                    <div className="text-[0.62rem] text-ink-muted">
                      {copyMode === 'original'
                        ? 'ಮೂಲ ಪ್ರತಿ / ORIGINAL'
                        : 'DUPLICATE / ನಕಲಿ ಪ್ರತಿ'}
                    </div>
                  </div>

                  <div className="text-center shrink-0">
                    {qrUrl ? (
                      <img
                        src={qrUrl}
                        alt={lang === 'kn' ? 'QR ಪರಿಶೀಲನಾ ಕೋಡ್' : 'QR verification code'}
                        width={84}
                        height={84}
                        className="rounded border border-border bg-white p-1"
                      />
                    ) : (
                      <div className="h-[84px] w-[84px] rounded border border-border bg-surface-muted" />
                    )}
                    <div className="text-[0.6rem] text-ink-muted mt-1">
                      {lang === 'kn' ? 'ಪರಿಶೀಲನೆಗೆ ಸ್ಕ್ಯಾನ್' : 'Scan to verify'}
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-surface-muted px-5 py-2 text-[0.65rem] text-ink-muted text-center border-t border-border">
                {lang === 'kn'
                  ? 'ಸಂಘಟನೆಯ ಆಂತರಿಕ ಸದಸ್ಯತ್ವ ID — ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ ಅಲ್ಲ.'
                  : 'Internal organization membership ID — NOT a government ID card.'}
              </div>
            </div>
          ) : (
            /* Minimal Public QR Verification Screen Preview */
            <div className="w-full max-w-[400px] civic-card overflow-hidden">
              <div className="tricolor-rule" aria-hidden="true" />
              <div className="p-6 text-center space-y-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 mx-auto">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <div>
                  <span className="inline-flex rounded bg-amber-100 px-2.5 py-0.5 text-[0.65rem] font-bold text-amber-900 mb-2">
                    {lang === 'kn' ? 'ಪರಿಶೀಲನೆ ಪುಟ ಪ್ರಿವ್ಯೂ' : 'Verification Page Preview'}
                  </span>
                  <h2 className="text-lg font-bold text-navy-900 m-0">
                    {lang === 'kn' ? 'ಕನಿಷ್ಠ ಮಾಹಿತಿ ಪರಿಶೀಲನೆ' : 'Minimal Public Verification'}
                  </h2>
                </div>
                <dl className="text-start rounded-xl border border-border bg-surface-muted/50 divide-y divide-border text-sm m-0">
                  <div className="flex justify-between px-4 py-3 gap-3">
                    <dt className="text-ink-muted">{lang === 'kn' ? 'ಸದಸ್ಯತ್ವ ID' : 'Member ID'}</dt>
                    <dd className="font-mono font-bold text-navy-900 m-0">KSS-DEMO-0001</dd>
                  </div>
                  <div className="flex justify-between px-4 py-3 gap-3">
                    <dt className="text-ink-muted">{lang === 'kn' ? 'ಹೆಸರು' : 'Name'}</dt>
                    <dd className="font-semibold text-navy-900 m-0">{lang === 'kn' ? 'ಸದಸ್ಯರ ಹೆಸರು' : 'Member Name'}</dd>
                  </div>
                  <div className="flex justify-between px-4 py-3 gap-3">
                    <dt className="text-ink-muted">{lang === 'kn' ? 'ಸ್ಥಿತಿ' : 'Status'}</dt>
                    <dd className="font-bold text-emerald-800 m-0">{lang === 'kn' ? 'ಸಕ್ರಿಯ / Active' : 'Active'}</dd>
                  </div>
                </dl>
                <p className="text-xs text-ink-muted m-0">
                  {lang === 'kn'
                    ? 'ಗೌಪ್ಯತೆ ರಕ್ಷಣೆ: QR ಕೋಡ್ ಮತ್ತು ಈ ಪುಟದಲ್ಲಿ ವಿಳಾಸ, ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ವೈಯಕ್ತಿಕ ಅರ್ಜಿ ವಿವರಗಳನ್ನು ತೋರಿಸಲಾಗುವುದಿಲ್ಲ.'
                    : 'Privacy protected: Address, phone number, sensitive data, and full application details are never embedded in the QR code or shown here.'}
                </p>
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-2 space-y-4">
          <div className="civic-card p-5 space-y-3">
            <div className="flex items-center gap-2 text-navy-900 font-bold text-sm">
              <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>{lang === 'kn' ? 'Phase 3ನಲ್ಲಿ ಸಕ್ರಿಯವಾಗುವ ವೈಶಿಷ್ಟ್ಯಗಳು' : 'Features Going Live in Phase 3'}</span>
            </div>
            <ul className="text-sm text-ink-secondary space-y-2 list-disc ps-5 m-0">
              <li>{lang === 'kn' ? 'PDF ಡೌನ್‌ಲೋಡ್ ಮತ್ತು ಮೊಬೈಲ್-ಸ್ನೇಹಿ ಡಿಜಿಟಲ್ ಕಾರ್ಡ್ (Noto Sans Kannada ಸಹಿತ).' : 'Kannada-safe PDF download & mobile-friendly digital card.'}</li>
              <li>{lang === 'kn' ? 'ಸುರಕ್ಷಿತ login/OTP ಮೂಲಕ ಯಾವಾಗ ಬೇಕಾದರೂ ಮರು-ಡೌನ್‌ಲೋಡ್.' : 'Re-download anytime via secure login or OTP.'}</li>
              <li>{lang === 'kn' ? 'ಮರು-ನೀಡಿಕೆ ಕಾರ್ಡ್‌ಗೆ ಸ್ವಯಂಚಾಲಿತ “DUPLICATE / ನಕಲಿ ಪ್ರತಿ” ಮತ್ತು reissue date.' : 'Duplicate/reissued cards auto-stamped with reissue date.'}</li>
              <li>{lang === 'kn' ? 'QR ಕೋಡ್‌ನಲ್ಲಿ ವಿಳಾಸ, ಫೋನ್ ಅಥವಾ ಸಂವೇದನಾಶೀಲ ಮಾಹಿತಿ ಇರುವುದಿಲ್ಲ.' : 'QR code contains zero address, phone, or sensitive data.'}</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
