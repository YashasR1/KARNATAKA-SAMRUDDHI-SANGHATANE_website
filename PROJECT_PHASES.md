# Karnataka Samruddhi Sanghatane (R.) — Full Project Phases & Implementation Plan

> **Organization:** `ಕರ್ನಾಟಕ ಸಮೃದ್ಧಿ ಸಂಘಟನೆ (ರಿ.)` / `KARNATAKA SAMRUDDHI SANGHATANE (R.)`  
> **Slogan:** `ಸಾರ್ವಜನಿಕರ ಸೇವೆಯೇ ನಮ್ಮ ಧ್ಯೇಯ` / *“Our Mission is Public Service”*  
> **State President:** `ಶ್ರೀಕಾಂತ ಟಿ.ವಿ., ವಕೀಲರು` / `SriKantha T.V., Advocate`  
> **Location / Contact:** `ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ` (`Bengaluru, Karnataka, India`) | Mobile / WhatsApp: `9036362787`  
> **Document Status:** Requirement brief is currently `Draft for verification` (unsigned). See [missing-pending-unspecified.md](./missing-pending-unspecified.md) for all pending items.

---

## Current Project Status

| Phase | Name | Status | Target Hosting |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Public Bilingual Website & Interactive Demo | **IN PROGRESS** | **Netlify** (demo preview) |
| **Phase 2** | Database, Admin Dashboard & Public Grievance | **ON HOLD** | Cloudflare + Supabase |
| **Phase 3** | Membership, Cashfree Payments, Receipts, Digital ID & Donations | **PENDING** | Cloudflare + Supabase + Cashfree + SMS OTP/DLT |
| **Phase 4** | Legal Verification, QA, Training & Full Ownership Handover | **PENDING** | Production Domain + Client Accounts |

---

## Technology Stack Plan

### Demo Stack (Phase 1 — Deployed on Netlify)
- **Framework:** **Astro.js** (static output for instant, zero-blocker Netlify deploys; SSR-ready architecture for later phases)
- **Interactive UI:** **React** islands inside Astro
- **Styling:** **Tailwind CSS v4** with civic design tokens and subtle Indian tricolor accents
- **Typography:** **Noto Sans Kannada** + **Plus Jakarta Sans / Inter** (Kannada Unicode-safe rendering across mobile & desktop)
- **QR Preview:** Open-source `qrcode` library (client-side sample QR pointing only to a minimal mock verification path)
- **Hosting:** **Netlify** (`netlify.toml` building `npm run build` → `dist/`)

### Full Production Stack (Phases 2–4)
- **Frontend / API / Admin:** Astro.js (SSR/hybrid) + React islands + Tailwind CSS + *Noto Sans Kannada*
- **Hosting, Email, Spam Protection & PDFs:** **Cloudflare (Workers Paid)**
  - Workers / Pages hosting + SSL/HTTPS + CDN
  - **Cloudflare Turnstile** (spam/bot protection on login, registration, grievance, OTP)
  - **Cloudflare Email Service** (transactional emails: renewal reminders, grievance acknowledgements, support messages, and Supabase Custom SMTP)
  - **Cloudflare Browser Rendering** (Headless Chromium HTML → PDF with *Noto Sans Kannada* so Kannada ligatures/*ottakshara* render crisply)
- **Database, Auth, Roles & Storage:** **Supabase** (Mumbai `ap-south-1` region)
  - PostgreSQL database (6-level Karnataka location hierarchy, 48 departments, committees, members, separate membership vs. donation tables, receipt/ID reissue history, audit logs)
  - Auth + Row Level Security (RLS) for all 5 admin roles
  - Private Storage with signed URLs for member photos/documents & grievance attachments (optionally paired with Cloudflare R2 for public media/PDFs)
  - Standard `pg_dump` backups & export
- **Payment Gateway:** **Cashfree** (UPI, UPI QR, hosted checkout, server-side webhook verification, refunds, Sandbox testing; subscriptions if recurring donations are enabled)
- **Mobile SMS OTP:** Indian DLT-compliant SMS gateway (e.g., **MSG91** / **Exotel** / **Textlocal**) integrated via **Supabase Send SMS Auth Hook** + mandatory **TRAI DLT** entity, header & template registration
- **QR Code:** Open-source `qrcode` library (encodes only minimal verification URL — never phone, address, or sensitive data)
- **Domain Registrar:** `.org` / `.com` supported directly on Cloudflare Registrar; `.in` / `.org.in` must be registered via a NIXI-accredited registrar and pointed to Cloudflare DNS
- **Ownership Mandate:** Domain, hosting, website, source code, database, admin access, Cashfree, SMS/DLT, and all credentials must remain owned by **Karnataka Samruddhi Sanghatane (R.)**.

---

## Phase 1 — Public Bilingual Website & Interactive Demo *(ACTIVE — Netlify Demo)*

### Goal
Deliver a fast, dignified, trustworthy, Kannada-first bilingual demo website covering all **26 sitemap destinations**, rich interactive directories, and polished UI previews of upcoming member/donation/grievance workflows — with **zero external blockers** and clear draft/pending badges on unverified legal info.

### Design & UX Standards
- **Direction:** *Dignified Civic Trust* — warm off-white/crisp white surfaces, deep navy ink, subtle restrained saffron & emerald tricolor accents (thin accent line, active highlights, subtle badge tones).
- **Kannada-first Bilingual Switch:** Kannada loads by default (`/`), English at `/en/`. The header toggle switches language **on the exact same route** (e.g., `/departments` ↔ `/en/departments`).
- **Accessibility & Performance:** High contrast, readable Kannada Unicode line-height (`1.6–1.75`), clear main menu + mobile hamburger drawer, keyboard-accessible dialogs/tabs/lightboxes, semantic HTML, fast page load, responsive across iPhone, iPad, Android, laptop, and desktop.
- **Honesty with Unverified Data:** Single config toggle (`VERIFICATION_MODE = "draft"`) marks pending legal details (registration number, office address, logo slot, sample names, draft policy texts) clearly as *Pending Verification* / *Sample Preview* — never presenting unverified details as official fact.
- **Staging SEO Guard:** Keep `noindex` on the Netlify demo URL until official verification and sign-off are complete; full SEO meta tags, OpenGraph tags, and structured headings remain wired and ready for launch.

### All 26 Sitemap Pages Included in Phase 1
| No. | Kannada / English Route | Phase 1 Status |
| :--- | :--- | :--- |
| 01 | ಮುಖಪುಟ / Home (`/`, `/en/`) | Full interactive page (Hero, slogan, 4 primary quick CTAs, About teaser, 6-level Committee band, 48-Dept search preview, 13 Special Wings cards, News/Events/Gallery/Report strip, Footer) |
| 02 | ನಮ್ಮ ಬಗ್ಗೆ / About Us (`/about`) | Full page with verified-vs-planned caution |
| 03 | ಧ್ಯೇಯ ಮತ್ತು ಉದ್ದೇಶಗಳು / Mission & Objectives (`/mission`) | Full page covering all 10 objectives |
| 04 | ರಾಜ್ಯ ಸಮಿತಿ / State Committee (`/state-committee`) | Hierarchy explorer + designations + clearly tagged placeholder slots |
| 05 | ಜಿಲ್ಲಾ ಸಮಿತಿಗಳು / District Committees (`/district-committees`) | Interactive committee view + voluntary disclaimer |
| 06 | ತಾಲೂಕು ಸಮಿತಿಗಳು / Taluk Committees (`/taluk-committees`) | Interactive committee view + voluntary disclaimer |
| 07 | ಹೋಬಳಿ ಸಮಿತಿಗಳು / Hobli Committees (`/hobli-committees`) | Interactive committee view + voluntary disclaimer |
| 08 | ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಸಮಿತಿಗಳು / Gram Panchayat Committees (`/gram-panchayat-committees`) | Interactive committee view + non-govt disclaimer |
| 09 | ಗ್ರಾಮ ಮಟ್ಟದ ಪ್ರತಿನಿಧಿಗಳು / Village Representatives (`/village-representatives`) | Interactive committee view + voluntary disclaimer |
| 10 | ವಿಶೇಷ ಘಟಕಗಳು / Special Wings (`/special-wings`) | All 13 wings + note to confirm Consumer Protection vs. Consumer Rights |
| 11 | ಸದಸ್ಯತ್ವ ನೋಂದಣಿ / Membership Registration (`/membership`) | **Interactive UI preview** (demo cascading 6-level location dropdowns, ₹250/₹1,000 fee cards tagged pending verification, Phase 3 notice) |
| 12 | ಸದಸ್ಯರ Login / Member Portal (`/member-portal`) | **UI preview** (OTP/password login layout, status, receipts, renewal, support preview) |
| 13 | ಡಿಜಿಟಲ್ ಸದಸ್ಯತ್ವ ID / Digital Member ID (`/digital-id`) | **Interactive UI preview** (sample mobile ID card + real generated sample QR code linking to minimal `/verify-demo` preview!) |
| 14 | ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು / Public Services (`/public-services`) | Full info & guidance layout |
| 15 | ಇಲಾಖಾವಾರು ಮಾರ್ಗದರ್ಶಿ / Department Directory (`/departments`) | **All 48 departments** (Kannada + English), live bilingual search, detail drawer showing State → GP slots |
| 16 | ಸಾರ್ವಜನಿಕ ಕುಂದುಕೊರತೆ / Public Grievance (`/grievance`) | **Interactive UI preview** (all 8 fields, sample tracking-number generator preview, non-govt disclaimer) |
| 17 | ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು / Government Schemes (`/schemes`) | Search + category filter UI with clearly marked sample template entries, source/updated date & disclaimer |
| 18 | ಸುದ್ದಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು / News & Events (`/news`) | Sample news/events/notices + archive search filter + share buttons |
| 19 | ಚಿತ್ರ ಗ್ಯಾಲರಿ / Photo Gallery (`/gallery`) | Responsive album gallery + accessible lightbox modal |
| 20 | ವಾರ್ಷಿಕ ವರದಿಗಳು / Annual Reports (`/reports`) | April 1 – March 31 financial year structure + sample PDF card slots |
| 21 | ದೇಣಿಗೆ / Donate (`/donate`) | **UI preview** (voluntary one-time UI, anonymous toggle preview, separate-accounting & no-tax-claim notice) |
| 22 | ಸಂಪರ್ಕಿಸಿ / Contact Us (`/contact`) | `9036362787`, working **WhatsApp click-to-chat**, social slots, pending address/email tags |
| 23 | ಗೌಪ್ಯತಾ ನೀತಿ / Privacy Policy (`/privacy-policy`) | Structured draft template pending legal review |
| 24 | ನಿಯಮಗಳು / Terms & Conditions (`/terms`) | Structured draft template pending legal review |
| 25 | Refund & Cancellation Policy (`/refund-policy`) | Structured draft template pending legal review |
| 26 | Disclaimer (`/disclaimer`) | Clear non-government department & information-only assistance statement |

### Phase 1 Build Steps
1. **Project Scaffold & Netlify Config:** Initialize Astro + React + Tailwind + `qrcode` + `netlify.toml` + `src/config/site.ts`.
2. **Design System & Shell:** Tricolor civic tokens, *Noto Sans Kannada* font loading, Header with route-preserving language switcher, mobile navigation drawer, Footer, floating WhatsApp button, `DraftPendingTag`, non-government disclaimer banner.
3. **Structured Bilingual Data Layer (`src/data/`):** Exact PDF text for 48 departments, 13 special wings, 6 organizational levels, 9 designations, 10 objectives, sample schemes/news/events/reports, and sample cascading Karnataka location hierarchy (structured cleanly to migrate directly to Supabase in Phase 2).
4. **All 26 Public Pages:** Home, About, Mission, 6 Committee Directory pages, Special Wings, Departments, Public Services, Schemes, News/Events, Gallery, Reports, Contact, 4 Legal Drafts, plus Membership/Portal/Digital-ID/Grievance/Donate previews.
5. **Interactive Islands:** Live bilingual 48-department search + detail dialog, Schemes search/category filter, Committee hierarchy explorer, News archive filter, Photo gallery lightbox, Share buttons, Cascading location demo, Sample QR Digital ID card preview + mock minimal verification view, Grievance UI tracking preview.
6. **Build, Audit & QA:** `npm run build` verification, visual & responsive checks across desktop and mobile viewports, live Kannada/English toggle verification, keyboard/accessibility verification, ready for drag-and-drop or Git deploy to **Netlify**.

---

## Phase 2 — Database, Admin Dashboard & Public Grievance *(ON HOLD)*

> **Status:** **ON HOLD** per client/project direction. Do not begin until instructed.

### Scope When Resumed
1. **Supabase Setup (`ap-south-1` Mumbai):**
   - PostgreSQL schema for locations, committees, 48 departments, department representatives, special wings, pages/banners/announcements, schemes, news/events, gallery albums, annual reports, grievances, and audit logs.
   - Row Level Security (RLS) policies enforcing least-privilege access.
2. **Authentication & 5 Admin Roles:**
   - `Super Admin`
   - `Membership Admin`
   - `Accounts`
   - `Content Editor`
   - `District/Taluk coordinator`
   - Strong password rules, login rate limiting, **Cloudflare Turnstile** CAPTCHA, and full **Audit Log** recording important admin changes and logins.
3. **Admin Dashboard Modules (CMS & Grievance):**
   - **Page & Content Management:** Create/edit/delete pages, Kannada/English text, banners, announcements, and menu items.
   - **Committee Management:** Add/update office bearers and committee levels; publish only approved details.
   - **Department Directory Management:** Manage 48 departments and representative records.
   - **Government Schemes Management:** Manage scheme info, eligibility, documents, official links, last-updated dates, and sources.
   - **News, Events, Gallery & Reports:** Bilingual publishing, photo album uploads, PDF uploads (financial year April 1 – March 31), archive & search.
   - **Grievance Management (Live Module):**
     - All 8 fields: applicant name, mobile (+ OTP hook wired when DLT is active), issue category, district/taluk/village, description, optional attachment with safe file size/type limits, privacy/contact consent, automatic tracking number.
     - Assign to internal coordinator, update status (`Received` / `Under Review` / `Guidance Provided` / `Closed`), send acknowledgement (Cloudflare Email Service).
     - Explicit disclaimer that the organization provides information/assistance only and does not resolve government complaints.
4. **Backup & Storage Setup:**
   - Automatic scheduled database backups & tested restore procedure.
   - Private storage buckets with signed URLs for restricted documents.

---

## Phase 3 — Membership, Cashfree Payments, Receipts, Digital ID Cards & Donations *(PENDING)*

### Scope & External Prerequisites
Requires verified registration documents, confirmed bylaws/fees, Cashfree merchant KYC, and TRAI DLT registration for SMS OTP.

1. **Full 6-Level Cascading Karnataka Location Data:**
   - Real `State → District → Taluk → Hobli → Gram Panchayat → Village` tables (Karnataka initially; configurable for future states).
2. **Online Membership Registration:**
   - All 11 fields: Full Name, Mobile (OTP verification), Email (optional/required as confirmed), Date of Birth (18+ validation), Address, Cascading Location Dropdowns, Membership Type (`Annual ₹250` / `Lifetime ₹1,000` / other approved category — verify before activation), Committee/Level, Photo upload (size/type validated), Supporting docs (only if approved; avoid unnecessary sensitive data), Consent checkbox.
   - Configurable approval mode: **instant auto-approval** (only if permitted by bylaws) or **authorized admin approval**.
3. **Indian SMS OTP Integration:**
   - DLT-approved entity, header, and OTP template registered under the organization.
   - Indian SMS gateway (e.g., MSG91 / Exotel) connected via **Supabase Send SMS Auth Hook** + Cloudflare Turnstile + strict OTP rate limits.
4. **Cashfree Payment Gateway:**
   - UPI, UPI QR, and hosted checkout (never store card numbers, UPI PIN, or bank passwords).
   - Server-side webhook signature verification (never auto-mark paid based on screenshots).
   - Record `success` / `failure` / `pending` status, gateway reference, amount, date, membership type, reconciliation.
   - Separate **manual bank transfer** workflow where receipts generate only after admin verification.
   - Refund/cancellation flow tested in Cashfree Sandbox before going live.
5. **Automatic PDF Receipts (Cloudflare Browser Rendering + *Noto Sans Kannada*):**
   - Generate receipt number and PDF immediately after payment confirmation.
   - Fields: org name, verified reg. no., receipt no., date, member name, membership ID, category, amount, payment mode, transaction reference.
   - Watermark stamping: `“ಮೂಲ ಪ್ರತ / ORIGINAL”` (confirm preferred Kannada spelling `ಪ್ರತಿ` vs `ಪ್ರತ`) on original; `“ನಕಲಿ ಪ್ರತ / DUPLICATE COPY”` on re-downloads; admin reissue history.
6. **Digital Membership ID Card + Minimal QR Verification:**
   - Fields: photo, name, membership ID, approved designation, location, membership type, validity, issue date, org logo, approved signature/seal, QR code.
   - Mobile-friendly digital card + PDF download.
   - QR encodes **only** minimal verification URL; public verification page shows **only** member ID, name, and active/expired status (no address, phone, or sensitive data).
   - Duplicate/reissued cards stamped `“DUPLICATE / ನಕಲಿ ಪ್ರತ”` + reissue date.
7. **Member Portal:**
   - Mobile OTP or secure password login, profile view/update request, application status, payment history & receipts, Digital ID re-download, renewal & renewal reminders (via Cloudflare Email Service), privacy & account support requests.
8. **Online Donation System:**
   - Dedicated Donate page; voluntary one-time donation (recurring only if gateway supports).
   - UPI QR, Cashfree hosted checkout, approved bank details.
   - Donor name display vs. anonymous option (subject to accounting rules).
   - Automatic donation receipt PDF + re-download option.
   - Membership fees and donations recorded **strictly separately**.
   - **No** tax deduction claim advertised unless valid approval/certificate is held.
9. **Admin Reports & Exports:**
   - Membership, payment, donation, renewal, and activity reports with **CSV / PDF export** and reconciliation.

---

## Phase 4 — Legal Verification, Launch Checklist, Training & Handover *(PENDING)*

### Replace Verified Info & Finalize Policies
- Replace all pending placeholders with verified registration certificate values (name/English spelling, `DRB3/SOR/563/2023-2024`, date `02/01/2024`, class `GENERAL`, warning against old `563/2024-25`), verified 2026 amended address & letter, annual record purpose, latest bylaws/fees, approved Special Wings, member names & consents, logo, signature/seal, official email, Facebook/Telegram/WhatsApp links, bank details, and legally reviewed Privacy/Terms/Refund/Disclaimer pages.
- Ensure no unauthorized `"Government approved"`, `"Government department"`, `"official government representative"`, or `"government authority"` claims appear anywhere.
- Remove `noindex` and submit sitemap for Google basic SEO indexing.

### Developer Deliverables (Section 26)
- [ ] Completed bilingual website (Kannada + English)
- [ ] Domain registration and hosting setup in organization’s name
- [ ] SSL certificate and security configuration
- [ ] Admin dashboard and role-based admin accounts
- [ ] Membership form, payment gateway, receipts, digital ID card, and member portal
- [ ] Donation system and donation receipts
- [ ] Committee, department, special wings, and grievance modules
- [ ] Mobile / tablet / desktop testing
- [ ] Source code, database backup/export, and technical documentation
- [ ] Admin training (online or in person) and short user manual in Kannada/English
- [ ] Warranty/support period, maintenance charges, and renewal costs in writing
- [ ] All credentials handed over securely to the organization

### Website Launch Checklist (Section 27 — 15 Items)
- [ ] Organization name and English spelling verified against certificate
- [ ] Registration number, date, and current office address verified
- [ ] Membership fee and eligibility confirmed from latest bylaws/resolution
- [ ] Committee names, designations, and member consent verified
- [ ] 48 department names reviewed against current official directory
- [ ] All special wings approved by organization resolution
- [ ] Payment gateway test payment and refund/cancellation flow tested
- [ ] Receipt PDF and duplicate receipt tested
- [ ] Digital ID, QR verification, and duplicate ID tested
- [ ] Member login and OTP tested
- [ ] Donation receipt and accounting separation tested
- [ ] Privacy, Terms, Refund Policy, and Disclaimer published
- [ ] Website tested on iPhone, iPad, Android, and desktop
- [ ] Admin access, backups, and recovery tested
- [ ] All social media links and contact details checked
