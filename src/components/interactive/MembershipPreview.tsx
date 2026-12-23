import { useMemo, useState } from 'react';
import { DEMO_LOCATIONS, type LocationNode } from '../../data/locations';
import { SITE, type Lang } from '../../config/site';
import { CheckCircle2, Lock, AlertCircle, UserCheck } from 'lucide-react';

interface Props {
  lang: Lang;
}

export default function MembershipPreview({ lang }: Props) {
  const [stateCode, setStateCode] = useState('KA');
  const [districtCode, setDistrictCode] = useState('');
  const [talukCode, setTalukCode] = useState('');
  const [hobliCode, setHobliCode] = useState('');
  const [gpCode, setGpCode] = useState('');
  const [villageCode, setVillageCode] = useState('');
  const [membershipType, setMembershipType] = useState<'annual' | 'lifetime'>('annual');
  const [dob, setDob] = useState('');
  const [previewMsg, setPreviewMsg] = useState('');

  const selectedState = useMemo(
    () => DEMO_LOCATIONS.find((s) => s.code === stateCode),
    [stateCode]
  );
  const districts: LocationNode[] = selectedState?.children ?? [];
  const selectedDistrict = districts.find((d) => d.code === districtCode);
  const taluks: LocationNode[] = selectedDistrict?.children ?? [];
  const selectedTaluk = taluks.find((t) => t.code === talukCode);
  const hoblis: LocationNode[] = selectedTaluk?.children ?? [];
  const selectedHobli = hoblis.find((h) => h.code === hobliCode);
  const gps: LocationNode[] = selectedHobli?.children ?? [];
  const selectedGp = gps.find((g) => g.code === gpCode);
  const villages: LocationNode[] = selectedGp?.children ?? [];

  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const ageCheck = useMemo(() => {
    if (!dob) return null;
    const birth = new Date(`${dob}T00:00:00`);
    const today = new Date();
    if (Number.isNaN(birth.getTime()) || birth.getFullYear() < 1900 || birth > today) {
      return { invalid: true as const, age: 0, eligible: false };
    }
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return { invalid: false as const, age, eligible: age >= SITE.org.membershipFees.minAge };
  }, [dob]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPreviewMsg(
      lang === 'kn'
        ? 'ಇದು Phase 1 UI ಪ್ರಿವ್ಯೂ ಮಾತ್ರ. ಅಧಿಕೃತ ದಾಖಲೆಗಳು, OTP ಮತ್ತು Cashfree ಪಾವತಿ ಸಕ್ರಿಯಗೊಂಡ ನಂತರ Phase 3ನಲ್ಲಿ ನೈಜ ನೋಂದಣಿ ಆರಂಭವಾಗುತ್ತದೆ.'
        : 'This is a Phase 1 UI preview only. Real submission, OTP verification, and Cashfree checkout go live in Phase 3 after official document & fee verification.'
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Main Form Preview */}
      <form
        onSubmit={handleSubmit}
        aria-labelledby="membership-form-title"
        className="civic-card p-5 sm:p-7 lg:col-span-2 space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron-50 border border-saffron-100 px-3 py-1 text-xs font-semibold text-saffron-700 mb-2">
              <Lock className="h-3 w-3" aria-hidden="true" />
              {lang === 'kn' ? 'Phase 1 UI ಪ್ರಿವ್ಯೂ — ಪಾವತಿ ಇನ್ನೂ ಸಕ್ರಿಯವಾಗಿಲ್ಲ' : 'Phase 1 UI Preview — Live Payments in Phase 3'}
            </span>
            <h2 id="membership-form-title" className="text-xl font-bold text-navy-900 m-0">
              {lang === 'kn' ? 'ಆನ್‌ಲೈನ್ ಸದಸ್ಯತ್ವ ಅರ್ಜಿ ನಮೂನೆ' : 'Online Membership Application'}
            </h2>
          </div>
        </div>

        {/* Basic Info */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="m-name" className="block text-sm font-semibold text-navy-900 mb-1">
              {lang === 'kn' ? 'ಪೂರ್ಣ ಹೆಸರು *' : 'Full Name *'}
            </label>
            <input
              id="m-name"
              name="full_name"
              type="text"
              autoComplete="name"
              placeholder={lang === 'kn' ? 'ಅರ್ಜಿದಾರರ ಪೂರ್ಣ ಹೆಸರು' : 'Applicant full name'}
              className="w-full min-h-[48px] rounded-lg border border-border-strong/70 bg-surface px-3.5 py-2.5 text-ink"
            />
          </div>

          <div>
            <label htmlFor="m-mobile" className="block text-sm font-semibold text-navy-900 mb-1">
              {lang === 'kn' ? 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (OTP) *' : 'Mobile Number (OTP) *'}
            </label>
            <input
              id="m-mobile"
              name="mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 9XXXXXXXXX"
              className="w-full min-h-[48px] rounded-lg border border-border-strong/70 bg-surface px-3.5 py-2.5 text-ink"
            />
          </div>

          <div>
            <label htmlFor="m-otp" className="block text-sm font-semibold text-navy-900 mb-1">
              {lang === 'kn' ? 'OTP ಕೋಡ್ (Phase 3ನಲ್ಲಿ)' : 'OTP Code (Active in Phase 3)'}
            </label>
            <input
              id="m-otp"
              name="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="6-digit OTP"
              className="w-full min-h-[48px] rounded-lg border border-border bg-surface-muted/70 px-3.5 py-2.5 text-ink-muted"
            />
          </div>

          <div>
            <label htmlFor="m-email" className="block text-sm font-semibold text-navy-900 mb-1">
              {lang === 'kn' ? 'ಇಮೇಲ್ (ಐಚ್ಛಿಕ / ಅನುಮೋದಿತಂತೆ)' : 'Email (Optional or as approved)'}
            </label>
            <input
              id="m-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              className="w-full min-h-[48px] rounded-lg border border-border-strong/70 bg-surface px-3.5 py-2.5 text-ink"
            />
          </div>

          <div>
            <label htmlFor="m-dob" className="block text-sm font-semibold text-navy-900 mb-1">
              {lang === 'kn' ? 'ಜನ್ಮ ದಿನಾಂಕ (18+ ಅರ್ಹತೆ ಪರಿಶೀಲನೆ) *' : 'Date of Birth (18+ eligibility check) *'}
            </label>
            <input
              id="m-dob"
              name="dob"
              type="date"
              min="1900-01-01"
              max={todayIso}
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full min-h-[48px] rounded-lg border border-border-strong/70 bg-surface px-3.5 py-2.5 text-ink"
            />
            {ageCheck && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-1.5 text-xs font-semibold flex items-center gap-1 m-0 ${
                  ageCheck.eligible ? 'text-emerald-800' : 'text-red-700'
                }`}
              >
                {ageCheck.invalid ? (
                  <>
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {lang === 'kn' ? 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ನಮೂದಿಸಿ.' : 'Please enter a valid date of birth.'}
                  </>
                ) : ageCheck.eligible ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {lang === 'kn' ? `ವಯಸ್ಸು ${ageCheck.age} — 18+ ಅರ್ಹತೆ ಪೂರೈಸಿದೆ` : `Age ${ageCheck.age} — meets 18+ eligibility`}
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {lang === 'kn' ? `ವಯಸ್ಸು ${ageCheck.age} — 18 ವರ್ಷ ಮೇಲ್ಪಟ್ಟಿರಬೇಕು` : `Age ${ageCheck.age} — must be 18 or older`}
                  </>
                )}
              </p>
            )}
          </div>
        </div>

        {/* Interactive Cascading 6-Level Location Dropdowns */}
        <fieldset className="rounded-xl border border-navy-100 bg-navy-50/60 p-4 sm:p-5 space-y-4">
          <legend className="px-2 text-sm font-bold text-navy-900">
            {lang === 'kn'
              ? 'ಭೌಗೋಳಿಕ ಆಯ್ಕೆ (ಡೆಮೋ Cascading Dropdowns)'
              : 'Location Selection (Interactive Cascading Demo)'}
          </legend>
          <p className="text-xs text-ink-muted m-0">
            {lang === 'kn'
              ? 'ರಾಜ್ಯ → ಜಿಲ್ಲೆ → ತಾಲೂಕು → ಹೋಬಳಿ → ಗ್ರಾಮ ಪಂಚಾಯಿತಿ → ಗ್ರಾಮ.'
              : 'Select District → Taluk → Hobli → GP → Village.'}
          </p>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="loc-state" className="block text-xs font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ರಾಜ್ಯ / State' : 'State'}
              </label>
              <select
                id="loc-state"
                value={stateCode}
                onChange={(e) => {
                  setStateCode(e.target.value);
                  setDistrictCode('');
                  setTalukCode('');
                  setHobliCode('');
                  setGpCode('');
                  setVillageCode('');
                }}
                className="w-full min-h-[46px] rounded-lg border border-border-strong/70 bg-surface px-3 py-2 text-sm"
              >
                {DEMO_LOCATIONS.map((s) => (
                  <option key={s.code} value={s.code}>
                    {lang === 'kn' ? s.nameKn : s.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="loc-district" className="block text-xs font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ಜಿಲ್ಲೆ / District' : 'District'}
              </label>
              <select
                id="loc-district"
                value={districtCode}
                onChange={(e) => {
                  setDistrictCode(e.target.value);
                  setTalukCode('');
                  setHobliCode('');
                  setGpCode('');
                  setVillageCode('');
                }}
                className="w-full min-h-[46px] rounded-lg border border-border-strong/70 bg-surface px-3 py-2 text-sm"
              >
                <option value="">{lang === 'kn' ? '-- ಜಿಲ್ಲೆ ಆಯ್ಕೆ --' : '-- Select District --'}</option>
                {districts.map((d) => (
                  <option key={d.code} value={d.code}>
                    {lang === 'kn' ? d.nameKn : d.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="loc-taluk" className="block text-xs font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ತಾಲೂಕು / Taluk' : 'Taluk'}
              </label>
              <select
                id="loc-taluk"
                value={talukCode}
                disabled={!taluks.length}
                onChange={(e) => {
                  setTalukCode(e.target.value);
                  setHobliCode('');
                  setGpCode('');
                  setVillageCode('');
                }}
                className="w-full min-h-[46px] rounded-lg border border-border-strong/70 bg-surface px-3 py-2 text-sm disabled:bg-surface-muted disabled:text-ink-muted"
              >
                <option value="">{lang === 'kn' ? '-- ತಾಲೂಕು ಆಯ್ಕೆ --' : '-- Select Taluk --'}</option>
                {taluks.map((t) => (
                  <option key={t.code} value={t.code}>
                    {lang === 'kn' ? t.nameKn : t.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="loc-hobli" className="block text-xs font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ಹೋಬಳಿ / Hobli' : 'Hobli'}
              </label>
              <select
                id="loc-hobli"
                value={hobliCode}
                disabled={!hoblis.length}
                onChange={(e) => {
                  setHobliCode(e.target.value);
                  setGpCode('');
                  setVillageCode('');
                }}
                className="w-full min-h-[46px] rounded-lg border border-border-strong/70 bg-surface px-3 py-2 text-sm disabled:bg-surface-muted disabled:text-ink-muted"
              >
                <option value="">{lang === 'kn' ? '-- ಹೋಬಳಿ ಆಯ್ಕೆ --' : '-- Select Hobli --'}</option>
                {hoblis.map((h) => (
                  <option key={h.code} value={h.code}>
                    {lang === 'kn' ? h.nameKn : h.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="loc-gp" className="block text-xs font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ / GP' : 'Gram Panchayat'}
              </label>
              <select
                id="loc-gp"
                value={gpCode}
                disabled={!gps.length}
                onChange={(e) => {
                  setGpCode(e.target.value);
                  setVillageCode('');
                }}
                className="w-full min-h-[46px] rounded-lg border border-border-strong/70 bg-surface px-3 py-2 text-sm disabled:bg-surface-muted disabled:text-ink-muted"
              >
                <option value="">{lang === 'kn' ? '-- ಗ್ರಾ.ಪಂ. ಆಯ್ಕೆ --' : '-- Select GP --'}</option>
                {gps.map((g) => (
                  <option key={g.code} value={g.code}>
                    {lang === 'kn' ? g.nameKn : g.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="loc-village" className="block text-xs font-semibold text-navy-900 mb-1">
                {lang === 'kn' ? 'ಗ್ರಾಮ / Village' : 'Village'}
              </label>
              <select
                id="loc-village"
                value={villageCode}
                disabled={!villages.length}
                onChange={(e) => setVillageCode(e.target.value)}
                className="w-full min-h-[46px] rounded-lg border border-border-strong/70 bg-surface px-3 py-2 text-sm disabled:bg-surface-muted disabled:text-ink-muted"
              >
                <option value="">{lang === 'kn' ? '-- ಗ್ರಾಮ ಆಯ್ಕೆ --' : '-- Select Village --'}</option>
                {villages.map((v) => (
                  <option key={v.code} value={v.code}>
                    {lang === 'kn' ? v.nameKn : v.nameEn}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>

        {/* Membership Category Selection (Radio Group: 2 options per modern web guidance) */}
        <fieldset className="space-y-2.5">
          <legend className="text-sm font-bold text-navy-900 mb-2">
            {lang === 'kn'
              ? 'ಸದಸ್ಯತ್ವ ವರ್ಗ ಆಯ್ಕೆ (ಶುಲ್ಕ ದೃಢೀಕರಣ ಬಾಕಿ)'
              : 'Membership Category (Fees pending final bylaw confirmation)'}
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition ${
              membershipType === 'annual' ? 'border-navy-900 bg-navy-50' : 'border-border bg-surface'
            }`}>
              <input
                type="radio"
                name="membership_type"
                value="annual"
                checked={membershipType === 'annual'}
                onChange={() => setMembershipType('annual')}
                className="mt-1 accent-navy-900 h-4 w-4"
              />
              <div>
                <div className="text-sm font-bold text-navy-900">
                  {lang === 'kn' ? 'ವಾರ್ಷಿಕ ಸದಸ್ಯತ್ವ' : 'Annual Membership'}
                </div>
                <div className="text-lg font-extrabold text-saffron-700 mt-0.5">₹250</div>
                <div className="text-[0.72rem] text-ink-muted">
                  {lang === 'kn' ? 'ಬೈಲಾ/ನಿರ್ಣಯದೊಂದಿಗೆ ಪರಿಶೀಲಿಸಬೇಕಿದೆ' : 'Verify against latest approved resolution'}
                </div>
              </div>
            </label>

            <label className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition ${
              membershipType === 'lifetime' ? 'border-navy-900 bg-navy-50' : 'border-border bg-surface'
            }`}>
              <input
                type="radio"
                name="membership_type"
                value="lifetime"
                checked={membershipType === 'lifetime'}
                onChange={() => setMembershipType('lifetime')}
                className="mt-1 accent-navy-900 h-4 w-4"
              />
              <div>
                <div className="text-sm font-bold text-navy-900">
                  {lang === 'kn' ? 'ಜೀವಮಾನ ಸದಸ್ಯತ್ವ' : 'Lifetime Membership'}
                </div>
                <div className="text-lg font-extrabold text-emerald-800 mt-0.5">₹1,000</div>
                <div className="text-[0.72rem] text-ink-muted">
                  {lang === 'kn' ? 'ಸಕ್ರಿಯಗೊಳಿಸುವ ಮೊದಲು ಬೈಲಾ ಪರಿಶೀಲನೆ' : 'Verify approved bylaws before activation'}
                </div>
              </div>
            </label>
          </div>
        </fieldset>

        {/* Address & Consent */}
        <div>
          <label htmlFor="m-address" className="block text-sm font-semibold text-navy-900 mb-1">
            {lang === 'kn' ? 'ಪ್ರಸ್ತುತ ವಿಳಾಸ' : 'Current Address'}
          </label>
          <textarea
            id="m-address"
            name="address"
            rows={2}
            autoComplete="street-address"
            className="w-full rounded-lg border border-border-strong/70 bg-surface px-3.5 py-2.5 text-ink"
          />
        </div>

        <div className="flex items-start gap-2.5">
          <input id="m-consent" type="checkbox" className="mt-1 h-4 w-4 accent-navy-900 shrink-0" />
          <label htmlFor="m-consent" className="text-xs text-ink-secondary leading-relaxed">
            {lang === 'kn'
              ? 'ನಿಯಮಗಳು, ಗೌಪ್ಯತಾ ನೀತಿ ಮತ್ತು ಸಂಪರ್ಕ ಒಪ್ಪಿಗೆಯನ್ನು ಓದಿ ಒಪ್ಪುತ್ತೇನೆ (ಸಂವೇದನಾಶೀಲ ಅನಗತ್ಯ ಮಾಹಿತಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ).'
              : 'I agree to the Terms, Privacy Notice, and contact consent (no unnecessary sensitive data is collected).'}
          </label>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-saffron-700 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-saffron-600 transition tap-target"
        >
          <UserCheck className="h-4 w-4" aria-hidden="true" />
          {lang === 'kn' ? 'ಅರ್ಜಿ ಪ್ರಿವ್ಯೂ ಪರೀಕ್ಷಿಸಿ (ಡೆಮೋ)' : 'Test Application Preview (Demo)'}
        </button>

        {previewMsg && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl border border-navy-200 bg-navy-50 p-4 text-sm text-navy-900 font-medium"
          >
            {previewMsg}
          </div>
        )}
      </form>

      {/* Workflow Sidebar */}
      <aside className="space-y-4">
        <div className="civic-card p-5 space-y-4">
          <h3 className="text-base font-bold text-navy-900 m-0">
            {lang === 'kn' ? 'ಸದಸ್ಯತ್ವ ಅನುಮೋದನೆ ಹಂತಗಳು' : 'Approval Workflow'}
          </h3>
          <ol className="space-y-3 text-sm text-ink-secondary list-none m-0 p-0">
            {[
              [lang === 'kn' ? 'ಅರ್ಜಿ ಸಲ್ಲಿಕೆ' : 'Application submitted', '01'],
              [lang === 'kn' ? 'ಪಾವತಿ ದೃಢೀಕರಣ (Cashfree webhook)' : 'Payment confirmed (Cashfree webhook)', '02'],
              [lang === 'kn' ? 'ಪರಿಶೀಲನೆ / ಅನುಮೋದನೆ (configurable)' : 'Review / approval (configurable)', '03'],
              [lang === 'kn' ? 'ಸದಸ್ಯತ್ವ ಸಂಖ್ಯೆ, PDF ರಸೀದಿ ಮತ್ತು QR ID' : 'Member No., PDF Receipt & QR ID', '04'],
            ].map(([label, step]) => (
              <li key={step} className="flex items-start gap-3">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.7rem] font-bold text-white">
                  {step}
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="civic-card p-5 bg-emerald-50/60 border-emerald-100 space-y-2">
          <h3 className="text-sm font-bold text-emerald-800 m-0">
            {lang === 'kn' ? 'ಸುರಕ್ಷಿತ ಪಾವತಿ ನಿಯಮಗಳು' : 'Secure Payment Standards'}
          </h3>
          <ul className="text-xs text-ink-secondary space-y-1.5 list-disc ps-4 m-0">
            <li>{lang === 'kn' ? 'UPI / UPI QR / hosted checkout ಮಾತ್ರ.' : 'UPI, UPI QR & trusted hosted checkout.'}</li>
            <li>{lang === 'kn' ? 'ಕಾರ್ಡ್ / UPI PIN / ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.' : 'Never stores card numbers, UPI PIN, or bank passwords.'}</li>
            <li>{lang === 'kn' ? 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಆಧರಿಸಿ ಸ್ವಯಂಚಾಲಿತ ಪಾವತಿ ದೃಢೀಕರಣ ಇಲ್ಲ.' : 'Screenshots never auto-confirm payments.'}</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
