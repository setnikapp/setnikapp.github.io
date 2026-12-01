/**
 * Static asset generators for Setnik Web:
 *  - assets/styles.css  (faithful to SETNIK_brand_spec_v1.1.pdf: House Lights / Encore White / Stage Black / Clip Red, Anton + DM Sans)
 *  - assets/player.js   (HTML5 audio preview coordinator + optional Deezer JSONP progressive resolver + hub filter pills)
 *  - assets/favicon.svg (Smooth Arrow waveform-to-play icon from brand spec p.3)
 */

export function buildFaviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Setnik">
  <rect width="64" height="64" rx="14" fill="#F3EAD3"/>
  <rect x="9" y="28" width="3.5" height="8" rx="1.2" fill="#141414"/>
  <rect x="14.5" y="23" width="3.5" height="18" rx="1.2" fill="#141414"/>
  <rect x="20" y="18" width="3.5" height="28" rx="1.2" fill="#141414"/>
  <rect x="25.5" y="13" width="3.5" height="38" rx="1.2" fill="#141414"/>
  <rect x="31" y="16" width="3.5" height="32" rx="1.2" fill="#141414"/>
  <rect x="36.5" y="20" width="3.5" height="24" rx="1.2" fill="#141414"/>
  <path d="M43 20.5 L55.5 30.2 Q57.2 32 55.5 33.8 L43 43.5 Q41.5 44.5 41.5 42.5 L41.5 21.5 Q41.5 19.5 43 20.5 Z" fill="#E4574E"/>
</svg>
`;
}

export function buildStylesCss() {
  return `/* Setnik Web — Brand Spec v1.1 (Daylight & Paper: House Lights, Encore White, Stage Black, Clip Red) */
:root {
  --bg: #F3EAD3;
  --surface: #FBF8F0;
  --surface-2: #EADFC2;
  --line: #D8CCAB;
  --line-strong: #C2B38C;
  --text: #141414;
  --muted: #3A3A3A;
  --faint: #6E6755;
  --accent: #E4574E;
  --accent-hover: #CC433B;
  --accent-text: #FFFFFF;
  --good: #2F7A4D;
  --good-bg: #E5F1E9;
  --warn: #8A5A00;
  --warn-bg: #F7EDD5;
  --danger: #B3261E;
  --danger-bg: #F8E3E1;
  --font-display: 'Anton', Impact, 'Arial Narrow', sans-serif;
  --font-body: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 12px;
  --shadow-card: none;
  --shadow-hover: none;
  --max-w: 980px;
}

*, *::before, *::after {
  box-sizing: border-box;
}

html {
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 14.5px;
  line-height: 1.5;
  -webkit-text-size-adjust: 100%;
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  background-color: var(--bg);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
  display: flex;
  flex-direction: column;
}

a {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
  transition: color 0.12s ease;
}

a:hover {
  color: var(--accent-hover);
}

a:focus-visible, button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* Skip link for keyboard accessibility */
.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  background: var(--text);
  color: var(--bg);
  padding: 8px 14px;
  font-weight: 700;
  z-index: 100;
}
.skip-link:focus {
  left: 12px;
  top: 12px;
}

/* Layout containers */
.wrap {
  width: 100%;
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 18px;
}

main {
  flex: 1 0 auto;
  padding: 16px 0 56px;
}

/* Single editorial masthead (logo + tagline + Google Play badge) */
.site-header {
  background: var(--bg);
  border-bottom: 1px solid var(--line);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;
  flex-wrap: wrap;
  padding: 12px 0;
}

.header-brand {
  display: flex;
  align-items: baseline;
  gap: 10px 14px;
  flex-wrap: wrap;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  color: var(--text);
}

.brand-link:hover {
  color: var(--text);
}

.brand-wordmark {
  height: 24px;
  width: auto;
  display: block;
}

.header-tagline {
  margin: 0;
  font-size: 13.5px;
  color: var(--faint);
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.site-nav a {
  color: var(--text);
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  padding: 4px 0;
  border-bottom: 2px solid transparent;
}

.site-nav a:hover,
.site-nav a[aria-current="page"] {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--accent);
  color: var(--accent-text) !important;
  border-bottom: none !important;
  padding: 8px 14px !important;
  border-radius: 999px;
  font-size: 13px !important;
  font-weight: 700 !important;
  letter-spacing: 0.01em;
  text-decoration: none;
  transition: background-color 0.14s ease, transform 0.14s ease;
}

.nav-cta:hover {
  background: var(--accent-hover);
  color: var(--accent-text) !important;
  transform: translateY(-1px);
}

/* Breadcrumbs */
.breadcrumbs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 13px;
  color: var(--faint);
  margin: 0 0 14px;
  padding: 0;
  list-style: none;
}

.breadcrumbs li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.breadcrumbs li + li::before {
  content: "/";
  color: var(--line-strong);
}

.breadcrumbs a {
  color: var(--muted);
  text-decoration: none;
}

.breadcrumbs a:hover {
  color: var(--accent);
  text-decoration: underline;
}

/* Typography — Strictly Anton (display/section headers) + DM Sans (body/captions) */
.kicker {
  display: block;
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--faint);
  margin: 0 0 6px;
}

h1, .display-title {
  font-family: var(--font-display);
  font-weight: 400;
  letter-spacing: 0.01em;
  line-height: 1.08;
  color: var(--text);
  margin: 0 0 8px;
  font-size: clamp(1.6rem, 3.2vw, 2.15rem);
}

h2, .section-title {
  font-family: var(--font-body);
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.2;
  color: var(--text);
  font-size: 1.15rem;
  margin: 0 0 10px;
}

h3 {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 0.98rem;
  line-height: 1.3;
  color: var(--text);
  margin: 0 0 4px;
}

.lead {
  font-size: 0.96rem;
  color: var(--muted);
  margin: 0 0 14px;
  max-width: 66ch;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.play-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--text);
  color: #FFFFFF;
  text-decoration: none;
  padding: 6px 13px 6px 10px;
  border-radius: 8px;
  border: 1px solid #2A2A2A;
  transition: background-color 0.12s ease;
}

.play-badge:hover {
  background: #2A2A2A;
  color: #FFFFFF;
}

.play-badge-icon {
  flex-shrink: 0;
  width: 18px;
  height: 20px;
  display: block;
}

.play-badge-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
}

.play-badge-sub {
  font-size: 8.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #CFC8B8;
}

.play-badge-main {
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #FFFFFF;
}

/* Immediate City + Date + Genre filter controls above homepage listings */
.explorer-controls {
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}

.filter-row {
  display: flex;
  align-items: center;
  gap: 6px 12px;
  flex-wrap: wrap;
}

.filter-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--faint);
  min-width: 44px;
}

.filter-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.explorer-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
  flex-wrap: wrap;
}

.explorer-more-link {
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.explorer-more-link:hover {
  text-decoration: underline;
}

.copy-link-btn {
  appearance: none;
  background: transparent;
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  color: var(--muted);
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  padding: 3px 9px;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.12s ease, color 0.12s ease, background-color 0.12s ease;
}

.copy-link-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--surface);
}

.copy-link-btn.is-copied {
  border-color: var(--good);
  color: var(--good);
  background: var(--good-bg);
}

.custom-dates-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 9px 12px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
}

.custom-dates-bar[hidden] {
  display: none;
}

.date-field {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--faint);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.date-input {
  font-family: var(--font-body);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--text);
  background: var(--bg);
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  padding: 5px 9px;
}

.date-input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.load-more-wrap {
  margin-top: 16px;
  text-align: center;
}

.load-more-wrap[hidden] {
  display: none;
}

.filter-pill.is-empty {
  opacity: 0.48;
}

/* Compact directory links below listings */
.directory-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
}

.dir-chip {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--line);
  border-radius: 0;
  padding: 2px 0;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text);
  text-decoration: none;
  transition: border-color 0.12s ease, color 0.12s ease;
}

.dir-chip:hover {
  border-bottom-color: var(--accent);
  color: var(--accent);
}

.dir-chip span {
  font-size: 12px;
  font-weight: 400;
  color: var(--faint);
}

/* Hub page header (clean editorial, no heavy box shadow) */
.hero {
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--line);
  border-radius: 0;
  padding: 4px 0 20px;
  box-shadow: none;
  margin-bottom: 22px;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  gap: 24px;
  align-items: center;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}

.stat-box {
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 10px 12px;
}

.stat-num {
  display: block;
  font-family: var(--font-display);
  font-size: 1.65rem;
  line-height: 1.05;
  color: var(--text);
}

.stat-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--faint);
  margin-top: 2px;
}

/* Primary Conversion CTA Band / Card */
.cta-box {
  background: var(--text);
  color: var(--bg);
  border-radius: var(--radius-lg);
  padding: clamp(20px, 3.2vw, 28px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 6px 24px rgba(20, 20, 20, 0.14);
}

.cta-box .kicker {
  color: #C7BEA8;
  margin-bottom: 0;
}

.cta-box h2, .cta-box h3 {
  color: var(--bg);
  margin: 0;
}

.cta-box p {
  margin: 0;
  color: #DFD7C3;
  font-size: 0.95rem;
}

.cta-banner {
  background: var(--text);
  color: var(--bg);
  border-radius: var(--radius-lg);
  padding: clamp(22px, 3.5vw, 32px);
  margin: 34px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.cta-banner-copy {
  max-width: 56ch;
}

.cta-banner-copy h2 {
  color: var(--bg);
  margin: 4px 0 8px;
}

.cta-banner-copy p {
  color: #DFD7C3;
  margin: 0;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--accent);
  color: var(--accent-text);
  text-decoration: none;
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 0.9rem;
  line-height: 1.25;
  padding: 10px 16px;
  border-radius: 8px;
  border: 0;
  cursor: pointer;
  transition: background-color 0.12s ease;
}

.btn-primary:hover {
  background: var(--accent-hover);
  color: var(--accent-text);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  background: var(--surface);
  color: var(--text);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.88rem;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid var(--text);
  cursor: pointer;
  transition: background-color 0.12s ease, color 0.12s ease;
}

.btn-secondary:hover {
  background: var(--text);
  color: var(--bg);
}

.cta-note {
  font-size: 12px;
  color: #B9B09A;
}

/* Hub navigation chips & filter bar */
.section {
  margin-top: 28px;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  border-bottom: 1px solid var(--line);
  padding-bottom: 6px;
  margin-bottom: 12px;
}

.section-head h2 {
  margin: 0;
}

.section-more {
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}

.hub-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 10px;
}

.hub-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  text-decoration: none;
  color: var(--text);
  transition: border-color 0.12s ease;
}

.hub-card:hover {
  border-color: var(--accent);
  color: var(--text);
}

.hub-card-title {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 0.98rem;
  line-height: 1.25;
  color: var(--text);
}

.hub-card-meta {
  font-size: 12.5px;
  color: var(--faint);
}

.hub-card-cta {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--accent);
}

/* Filter buttons — Setnik brand-guide rounded squares */
.filter-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin: 0 0 18px;
}

.filter-pill {
  appearance: none;
  background: var(--surface);
  border: 1px solid var(--line-strong);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease;
}

.filter-pill:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--surface);
}

.filter-pill[aria-pressed="true"] {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-text);
}

.filter-status {
  font-size: 12.5px;
  color: var(--faint);
  margin-left: auto;
}

/* Date-grouped editorial concert rows (hairline-ruled, zero cards or drop shadows) */
.day-group {
  margin-bottom: 22px;
}

.day-heading {
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text);
  margin: 0;
  padding: 6px 0;
  border-bottom: 1.5px solid var(--text);
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.day-count {
  font-family: var(--font-body);
  font-size: 11.5px;
  font-weight: 500;
  color: var(--faint);
  letter-spacing: 0.03em;
  text-transform: none;
}

.show-list {
  display: block;
  list-style: none;
  margin: 0;
  padding: 0;
}

.show-card {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: start;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--line);
  border-radius: 0;
  padding: 11px 4px;
  transition: background-color 0.1s ease;
}

.show-card:hover {
  background: rgba(251, 248, 240, 0.72);
}

.show-card[hidden] {
  display: none;
}

.date-stamp {
  background: transparent;
  border: 0;
  border-radius: 0;
  text-align: left;
  padding: 2px 0 0;
  line-height: 1.15;
}

.date-stamp-month {
  display: block;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--faint);
}

.date-stamp-day {
  display: block;
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--text);
  margin: 0;
}

.date-stamp-dow {
  display: block;
  font-size: 10.5px;
  font-weight: 500;
  color: var(--faint);
}

.show-card-main {
  min-width: 0;
}

.show-card-title {
  display: block;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.2rem, 2.4vw, 1.48rem);
  line-height: 1.12;
  letter-spacing: 0.015em;
  color: var(--text);
  text-decoration: none;
  margin-bottom: 4px;
}

.show-card-title:hover {
  color: var(--accent);
}

.show-card-supports {
  font-size: 0.9rem;
  color: var(--muted);
  margin: 0 0 4px;
}

.show-card-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  font-size: 12.5px;
  color: var(--faint);
}

.show-card-meta a {
  color: var(--muted);
  font-weight: 600;
  text-decoration: none;
}

.show-card-meta a:hover {
  color: var(--accent);
  text-decoration: underline;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 6px;
}

.tag {
  display: inline-block;
  background: var(--surface-2);
  border: 0;
  color: var(--muted);
  font-size: 11.5px;
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 5px;
  text-decoration: none;
  transition: background-color 0.12s ease, color 0.12s ease;
}

a.tag:hover {
  background: var(--text);
  color: var(--bg);
}

.badge {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 2px 6px;
  border-radius: 5px;
  margin-right: 6px;
  vertical-align: middle;
}

.badge-free {
  background: var(--good-bg);
  color: var(--good);
}

.badge-cancelled {
  background: var(--danger-bg);
  color: var(--danger);
}

.badge-moved {
  background: var(--warn-bg);
  color: var(--warn);
}

.show-card-action {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  padding-top: 2px;
}

.price-chip {
  font-size: 13px;
  font-weight: 700;
  color: var(--text);
  white-space: nowrap;
}

.details-link {
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.row-triggers {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.row-trigger-btn {
  appearance: none;
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.2;
  padding: 5px 10px;
  border-radius: 7px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease;
}

.row-preview-btn {
  background: var(--surface);
  border: 1px solid var(--accent);
  color: var(--accent);
}

.row-preview-btn:hover,
.row-preview-btn.is-playing {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-text);
}

.row-preview-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.row-save-btn {
  background: var(--surface);
  border: 1px solid var(--line-strong);
  color: var(--text);
}

.row-save-btn:hover {
  border-color: var(--text);
}

.row-save-btn.is-saved {
  background: var(--good-bg);
  border-color: var(--good);
  color: var(--good);
}

.row-feedback {
  margin-top: 7px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--muted);
}

.row-feedback[hidden] {
  display: none;
}

.row-feedback a {
  font-weight: 700;
  color: var(--accent);
  text-decoration: none;
}

.row-feedback a:hover {
  text-decoration: underline;
}

/* Leaf Show Page */
.leaf-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}

.leaf-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: clamp(20px, 3.5vw, 32px);
  box-shadow: var(--shadow-card);
}

.leaf-poster {
  margin: 0 0 18px;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--surface-2);
}

.leaf-poster img {
  width: 100%;
  max-height: 360px;
  object-fit: cover;
}

.leaf-facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
  margin: 20px 0;
  padding: 16px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.fact-item dt {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--faint);
  margin: 0 0 4px;
}

.fact-item dd {
  margin: 0;
  font-size: 0.96rem;
  color: var(--text);
  font-weight: 500;
}

.fact-sub {
  display: block;
  font-size: 13px;
  color: var(--faint);
  font-weight: 400;
  margin-top: 2px;
}

.lineup-list {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.act-row {
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.act-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.act-name {
  font-family: var(--font-display);
  font-weight: 400;
  letter-spacing: 0.015em;
  font-size: 1.2rem;
  line-height: 1.15;
  color: var(--text);
}

.act-role {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--faint);
  margin-left: 8px;
}

.preview-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: var(--accent);
  color: var(--accent-text);
  border: 0;
  border-radius: 8px;
  padding: 7px 13px;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.14s ease, transform 0.14s ease;
}

.preview-btn:hover {
  background: var(--accent-hover);
  transform: translateY(-1px);
}

.preview-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.preview-audio {
  width: 100%;
  height: 40px;
  accent-color: var(--accent);
}

.preview-meta {
  font-size: 12px;
  color: var(--faint);
}

.leaf-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.leaf-sidebar {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.side-panel {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 18px;
  box-shadow: var(--shadow-card);
}

.side-panel h2 {
  font-size: 1.25rem;
  margin-bottom: 10px;
}

.side-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.side-list li {
  border-top: 1px solid var(--line);
  padding-top: 10px;
}

.side-list li:first-child {
  border-top: 0;
  padding-top: 0;
}

.side-list a {
  display: block;
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
  font-size: 0.94rem;
}

.side-list a:hover {
  color: var(--accent);
}

.side-list span {
  display: block;
  font-size: 12px;
  color: var(--faint);
  margin-top: 2px;
}

/* Empty state */
.empty-state {
  background: var(--surface);
  border: 1px dashed var(--line-strong);
  border-radius: var(--radius-md);
  padding: 28px 20px;
  text-align: center;
  color: var(--muted);
}

.hub-more-callout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 18px;
  flex-wrap: wrap;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 14px 16px;
  margin: 14px 0 24px;
}

.hub-more-callout p {
  margin: 0;
  font-size: 0.92rem;
  color: var(--muted);
}

/* Footer */
.site-footer {
  border-top: 1px solid var(--line);
  background: var(--surface);
  padding: 28px 0 40px;
  font-size: 13px;
  color: var(--faint);
}

.footer-grid {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  flex-wrap: wrap;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: 8px 0 0;
}

.footer-links a {
  color: var(--muted);
  text-decoration: none;
}

.footer-links a:hover {
  color: var(--accent);
  text-decoration: underline;
}

/* Android-only sticky bottom app-download bar (shown via JS on Android devices) */
body.has-android-bar {
  padding-bottom: 74px;
}

.android-sticky-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 60;
  background: var(--text);
  color: var(--bg);
  border-top: 1px solid #2A2A2A;
  padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px));
  box-shadow: 0 -4px 18px rgba(20, 20, 20, 0.22);
}

.android-sticky-bar[hidden] {
  display: none;
}

.android-bar-inner {
  max-width: var(--max-w);
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 10px;
}

.android-bar-icon {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 8px;
}

.android-bar-copy {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.android-bar-copy strong {
  font-size: 13.5px;
  font-weight: 700;
  color: #FFFFFF;
}

.android-bar-copy span {
  font-size: 11.5px;
  color: #CFC8B8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.android-bar-cta {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--accent);
  color: var(--accent-text);
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  padding: 8px 14px;
  border-radius: 8px;
  white-space: nowrap;
  transition: background-color 0.12s ease;
}

.android-bar-cta:hover {
  background: var(--accent-hover);
  color: var(--accent-text);
}

.android-bar-close {
  flex-shrink: 0;
  appearance: none;
  background: transparent;
  border: 0;
  color: #B9B09A;
  font-size: 20px;
  line-height: 1;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.android-bar-close:hover {
  color: #FFFFFF;
  background: rgba(255, 255, 255, 0.1);
}

/* iOS sticky early-access bar (mirrors Android sticky bar) */
body.has-ios-bar {
  padding-bottom: 74px;
}

.ios-sticky-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 60;
  background: var(--text);
  color: var(--bg);
  border-top: 1px solid #2A2A2A;
  padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px));
  box-shadow: 0 -4px 18px rgba(20, 20, 20, 0.22);
}

.ios-sticky-bar[hidden] {
  display: none;
}

/* Thursday weekend picks + iPhone early-access email capture card */
.waitlist-card {
  margin: 30px 0 0;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: clamp(20px, 3.2vw, 28px);
}

.waitlist-card h2 {
  margin: 2px 0 6px;
}

.waitlist-card p {
  margin: 0;
  color: var(--muted);
  font-size: 0.94rem;
  max-width: 62ch;
}

.waitlist-form {
  display: flex;
  align-items: stretch;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 14px;
}

.waitlist-input {
  flex: 1 1 240px;
  min-width: 0;
  font-family: var(--font-body);
  font-size: 0.95rem;
  color: var(--text);
  background: var(--bg);
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  padding: 10px 13px;
}

.waitlist-input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
  border-color: var(--accent);
}

.waitlist-submit {
  appearance: none;
  background: var(--accent);
  color: var(--accent-text);
  border: 0;
  border-radius: 8px;
  font-family: var(--font-body);
  font-size: 0.92rem;
  font-weight: 700;
  padding: 10px 18px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.12s ease;
}

.waitlist-submit:hover {
  background: var(--accent-hover);
}

.waitlist-status {
  margin-top: 10px !important;
  font-size: 0.86rem !important;
  color: var(--good) !important;
  font-weight: 600;
}

.waitlist-status[hidden] {
  display: none;
}

/* Responsive */
@media (max-width: 820px) {
  .hero-grid,
  .leaf-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .show-card {
    grid-template-columns: 46px minmax(0, 1fr);
    align-items: start;
  }
  .show-card-action {
    grid-column: 2;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 4px;
    padding-top: 8px;
    border-top: 1px solid var(--line);
  }
  .row-triggers {
    justify-content: flex-start;
  }
  .hero-stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .stat-num {
    font-size: 1.35rem;
  }
}
`;
}

export function buildPlayerJs() {
  return `/* Setnik Web — lightweight HTML5 audio previews + hub filter pills (zero dependencies) */
(function () {
  'use strict';

  // Ensure only one <audio> preview plays at a time.
  document.addEventListener('play', function (e) {
    if (!e.target || e.target.tagName !== 'AUDIO') return;
    document.querySelectorAll('audio').forEach(function (el) {
      if (el !== e.target && !el.paused) el.pause();
    });
  }, true);

  // Hub page client-side genre/price filters (static HTML remains 100% crawlable).
  var filterBar = document.querySelector('[data-filter-bar]');
  if (filterBar) {
    var buttons = Array.prototype.slice.call(filterBar.querySelectorAll('[data-filter-value]'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-show-card]'));
    var groups = Array.prototype.slice.call(document.querySelectorAll('[data-day-group]'));
    var statusEl = filterBar.querySelector('[data-filter-status]');

    function applyFilter(kind, value) {
      var visible = 0;
      cards.forEach(function (card) {
        var match = true;
        if (kind === 'genre' && value !== 'all') {
          var genres = (card.getAttribute('data-genres') || '').split('|');
          match = genres.indexOf(value) !== -1;
        } else if (kind === 'price' && value === 'free') {
          match = card.getAttribute('data-free') === '1';
        } else if (kind === 'price' && value === 'under20') {
          var p = Number(card.getAttribute('data-price'));
          match = card.getAttribute('data-free') === '1' || (!Number.isNaN(p) && p > 0 && p <= 20);
        }
        card.hidden = !match;
        if (match) visible++;
      });

      groups.forEach(function (g) {
        var hasVisible = g.querySelector('[data-show-card]:not([hidden])');
        g.hidden = !hasVisible;
      });

      if (statusEl) {
        statusEl.textContent = visible + (visible === 1 ? ' show' : ' shows');
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        applyFilter(btn.getAttribute('data-filter-kind') || 'genre', btn.getAttribute('data-filter-value') || 'all');
      });
    });
  }

  // Homepage City + Date + Genre explorer backed by full per-metro JSON indices (/data/{metro}.json)
  // so 100% of upcoming shows (never truncated) are searchable across Tonight, Tomorrow, Weekend, This/Next Week, Custom Dates, and every Genre.
  var explorer = document.querySelector('[data-home-explorer]');
  if (explorer) {
    var basePath = explorer.getAttribute('data-base-path') || '';
    var deezerEnabled = explorer.getAttribute('data-deezer-enabled') !== '0';
    var allMetroIds = (explorer.getAttribute('data-metros') || '').split(',').filter(Boolean);
    var cityBtns = Array.prototype.slice.call(explorer.querySelectorAll('[data-city-btn]'));
    var whenBtns = Array.prototype.slice.call(explorer.querySelectorAll('[data-when-btn]'));
    var genreBtns = Array.prototype.slice.call(explorer.querySelectorAll('[data-genre-btn]'));
    var customBar = explorer.querySelector('[data-custom-dates]');
    var dateFromInput = explorer.querySelector('[data-date-from]');
    var dateToInput = explorer.querySelector('[data-date-to]');
    var listEl = explorer.querySelector('[data-explorer-list]');
    var loadMoreWrap = explorer.querySelector('[data-explorer-load-more]');
    var loadMoreBtn = explorer.querySelector('[data-load-more-btn]');
    var expStatus = explorer.querySelector('[data-explorer-status]');
    var expMore = explorer.querySelector('[data-explorer-more]');
    var expEmpty = explorer.querySelector('[data-explorer-empty]');
    var expReset = explorer.querySelector('[data-explorer-reset]');
    var copyLinkBtn = explorer.querySelector('[data-copy-filter-link]');

    var defaultCity = explorer.getAttribute('data-default-metro') || 'all';
    var defaultWhen = explorer.getAttribute('data-default-when') || 'this-week';
    var activeCity = defaultCity;
    var activeWhen = defaultWhen;
    var activeGenre = 'all';
    var PAGE_SIZE = 40;
    var renderLimit = PAGE_SIZE;
    var PAST_GRACE_MS = 3 * 60 * 60 * 1000;
    var metroCache = {};
    var requestSeq = 0;
    var customDatesTouched = false;

    function addDaysYmd(ymd, days) {
      var parts = String(ymd || '').split('-');
      if (parts.length !== 3) return '';
      var dt = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]) + days));
      return Number.isNaN(dt.getTime()) ? '' : dt.toISOString().slice(0, 10);
    }

    function dayOfWeekYmd(ymd) {
      var parts = String(ymd || '').split('-');
      if (parts.length !== 3) return 0;
      return new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]))).getUTCDay();
    }

    function effectiveLocalYmd(nowDate, tz) {
      try {
        var opts = {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          hourCycle: 'h23'
        };
        if (tz) opts.timeZone = tz;
        var parts = new Intl.DateTimeFormat('en-US', opts).formatToParts(nowDate);
        var map = {};
        for (var i = 0; i < parts.length; i++) map[parts[i].type] = parts[i].value;
        if (!map.year || !map.month || !map.day) return '';
        var ymd = map.year + '-' + map.month + '-' + map.day;
        var hour = Number(map.hour) % 24;
        return hour < 5 ? addDaysYmd(ymd, -1) : ymd;
      } catch (_) {
        return '';
      }
    }

    function computeLiveDates(nowDate, tz, fallbackDates) {
      var today = effectiveLocalYmd(nowDate, tz);
      if (!today) return fallbackDates || null;
      var tomorrow = addDaysYmd(today, 1);
      var dow = dayOfWeekYmd(today);
      var weekendStart;
      var weekendEnd;
      if (dow === 5) {
        weekendStart = today;
        weekendEnd = addDaysYmd(today, 2);
      } else if (dow === 6) {
        weekendStart = today;
        weekendEnd = addDaysYmd(today, 1);
      } else if (dow === 0) {
        weekendStart = today;
        weekendEnd = today;
      } else {
        weekendStart = addDaysYmd(today, 5 - dow);
        weekendEnd = addDaysYmd(weekendStart, 2);
      }
      return {
        today: today,
        tomorrow: tomorrow,
        weekendStart: weekendStart,
        weekendEnd: weekendEnd,
        weekEnd: addDaysYmd(today, 6),
        nextWeekStart: addDaysYmd(today, 7),
        nextWeekEnd: addDaysYmd(today, 13)
      };
    }

    function syncCustomDateDefaults(liveToday) {
      if (!dateFromInput && !dateToInput) return false;
      var changed = false;
      if (!customDatesTouched) {
        if (liveToday) {
          if (dateFromInput) {
            dateFromInput.min = liveToday;
            if (dateFromInput.value !== liveToday) {
              dateFromInput.value = liveToday;
              changed = true;
            }
          }
          var nextTo = addDaysYmd(liveToday, 7);
          if (dateToInput) {
            dateToInput.min = liveToday;
            if (nextTo && dateToInput.value !== nextTo) {
              dateToInput.value = nextTo;
              changed = true;
            }
          }
        } else if (dateFromInput && dateToInput && dateFromInput.value) {
          if (!dateToInput.value || dateToInput.value <= dateFromInput.value) {
            var fallbackTo = addDaysYmd(dateFromInput.value, 7);
            if (fallbackTo && dateToInput.value !== fallbackTo) {
              dateToInput.value = fallbackTo;
              changed = true;
            }
          }
        }
      }
      return changed;
    }

    syncCustomDateDefaults(effectiveLocalYmd(new Date(), ''));

    function syncPressedButtons() {
      cityBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-city-btn') === activeCity ? 'true' : 'false'); });
      whenBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-when-btn') === activeWhen ? 'true' : 'false'); });
      genreBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-genre-btn') === activeGenre ? 'true' : 'false'); });
    }

    function applyUrlParams() {
      if (typeof URLSearchParams === 'undefined') return;
      var params = new URLSearchParams(window.location.search || '');
      var qCity = (params.get('city') || '').trim().toLowerCase();
      var qWhen = (params.get('when') || '').trim().toLowerCase();
      var qGenre = (params.get('genre') || '').trim().toLowerCase();
      var qFrom = (params.get('from') || '').trim();
      var qTo = (params.get('to') || '').trim();

      if (qCity) {
        var matchedCityBtn = cityBtns.find(function (b) {
          return (b.getAttribute('data-city-btn') || '').toLowerCase() === qCity ||
            (b.getAttribute('data-metro-slug') || '').toLowerCase() === qCity;
        });
        if (matchedCityBtn) activeCity = matchedCityBtn.getAttribute('data-city-btn') || defaultCity;
      }

      if (qWhen) {
        var matchedWhenBtn = whenBtns.find(function (b) {
          return (b.getAttribute('data-when-btn') || '').toLowerCase() === qWhen;
        });
        if (matchedWhenBtn) activeWhen = matchedWhenBtn.getAttribute('data-when-btn') || defaultWhen;
      }

      if (qGenre) {
        var matchedGenreBtn = genreBtns.find(function (b) {
          return (b.getAttribute('data-genre-btn') || '').toLowerCase() === qGenre;
        });
        if (matchedGenreBtn) activeGenre = matchedGenreBtn.getAttribute('data-genre-btn') || 'all';
      }

      var ymdRx = /^\\d{4}-\\d{2}-\\d{2}$/;
      if (activeWhen === 'custom') {
        if (dateFromInput && ymdRx.test(qFrom)) {
          dateFromInput.value = qFrom;
          customDatesTouched = true;
        }
        if (dateToInput && ymdRx.test(qTo)) {
          dateToInput.value = qTo;
          customDatesTouched = true;
        }
      }

      syncPressedButtons();
    }

    function buildFilterUrl(alwaysExplicit) {
      var url = new URL(window.location.href);
      var params = new URLSearchParams();
      var isDefault = activeCity === defaultCity && activeWhen === defaultWhen && activeGenre === 'all';
      if (alwaysExplicit || !isDefault) {
        params.set('city', activeCity);
        params.set('when', activeWhen);
        if (activeGenre !== 'all') params.set('genre', activeGenre);
        if (activeWhen === 'custom') {
          if (dateFromInput && dateFromInput.value) params.set('from', dateFromInput.value);
          if (dateToInput && dateToInput.value) params.set('to', dateToInput.value);
        }
      }
      var qs = params.toString();
      return url.pathname + (qs ? '?' + qs : '') + (url.hash || '');
    }

    function syncUrl() {
      if (!window.history || typeof window.history.replaceState !== 'function') return;
      try {
        var next = buildFilterUrl(false);
        if (next !== window.location.pathname + window.location.search + window.location.hash) {
          window.history.replaceState(null, '', next);
        }
      } catch (_) {}
    }

    function loadMetro(id) {
      if (metroCache[id]) return Promise.resolve(metroCache[id]);
      return fetch(basePath + '/data/' + encodeURIComponent(id) + '.json')
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (data) {
          var entry = {
            tz: (data && typeof data.tz === 'string') ? data.tz : '',
            dates: (data && data.dates && typeof data.dates === 'object') ? data.dates : null,
            shows: (data && Array.isArray(data.shows)) ? data.shows : []
          };
          metroCache[id] = entry;
          return entry;
        })
        .catch(function () { return { tz: '', dates: null, shows: [] }; });
    }

    function loadShowsForCity(city) {
      if (city === 'all') {
        return Promise.all(allMetroIds.map(loadMetro)).then(function (entries) {
          var merged = [];
          entries.forEach(function (entry) { Array.prototype.push.apply(merged, entry.shows); });
          merged.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
          return merged;
        });
      }
      return loadMetro(city).then(function (entry) { return entry.shows; });
    }

    function showNightDate(show) {
      return show.nd || show.d || '';
    }

    function matchesWhen(show, when, customFrom, customTo, liveDates, nowMs) {
      if (show.ts && (nowMs - show.ts) > PAST_GRACE_MS) return false;
      var nd = showNightDate(show);
      if (when === 'custom') {
        return Boolean(nd && (!customFrom || nd >= customFrom) && (!customTo || nd <= customTo));
      }
      if (when === 'all') return true;
      if (liveDates) {
        if (!nd) return false;
        if (when === 'tonight') return nd === liveDates.today;
        if (when === 'tomorrow') return nd === liveDates.tomorrow;
        if (when === 'weekend') return nd >= liveDates.weekendStart && nd <= liveDates.weekendEnd;
        if (when === 'this-week') return nd >= liveDates.today && nd <= liveDates.weekEnd;
        if (when === 'next-week') return nd >= liveDates.nextWeekStart && nd <= liveDates.nextWeekEnd;
      }
      if (when === 'tonight') return show.tn === 1;
      if (when === 'tomorrow') return show.tm === 1;
      if (when === 'weekend') return show.wk === 1;
      if (when === 'this-week') return show.tw === 1;
      if (when === 'next-week') return show.nw === 1;
      return true;
    }

    function el(tag, className, text) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined && text !== null) node.textContent = String(text);
      return node;
    }

    function buildShowRow(s) {
      var li = el('li', 'show-card');

      var stamp = el('div', 'date-stamp');
      stamp.appendChild(el('span', 'date-stamp-month', s.mo || ''));
      stamp.appendChild(el('span', 'date-stamp-day', s.dy || '—'));
      stamp.appendChild(el('span', 'date-stamp-dow', s.dw || ''));
      li.appendChild(stamp);

      var main = el('div', 'show-card-main');
      var titleLink = el('a', 'show-card-title');
      titleLink.href = basePath + s.p;
      if (s.st === 'cancelled') titleLink.appendChild(el('span', 'badge badge-cancelled', 'Cancelled'));
      else if (s.st === 'moved') titleLink.appendChild(el('span', 'badge badge-moved', 'Rescheduled'));
      titleLink.appendChild(document.createTextNode(s.n || ''));
      main.appendChild(titleLink);

      if (s.sup) main.appendChild(el('p', 'show-card-supports', s.sup));

      var meta = el('div', 'show-card-meta');
      var vLink = el('a', '', s.v || '');
      vLink.href = basePath + s.vp;
      meta.appendChild(vLink);
      if (s.nb) meta.appendChild(el('span', '', s.nb));
      if (s.t) meta.appendChild(el('span', '', s.t));
      main.appendChild(meta);

      if (s.g && s.g.length) {
        var tagRow = el('div', 'tag-row');
        s.g.forEach(function (pair) {
          var a = el('a', 'tag', pair[0]);
          a.href = basePath + '/genres/' + pair[1] + '/';
          tagRow.appendChild(a);
        });
        main.appendChild(tagRow);
      }

      var feedback = el('div', 'row-feedback');
      feedback.setAttribute('data-row-feedback', '');
      feedback.hidden = true;
      main.appendChild(feedback);
      li.appendChild(main);

      var action = el('div', 'show-card-action');
      if (s.pr) {
        var priceChip = el('span', 'price-chip');
        if (s.fr === 1) priceChip.appendChild(el('span', 'badge badge-free', 'Free'));
        else priceChip.textContent = s.pr;
        action.appendChild(priceChip);
      }

      var triggers = el('div', 'row-triggers');
      var headName = s.hn || s.n || '';
      if (s.pv || deezerEnabled) {
        var prevBtn = el('button', 'row-trigger-btn row-preview-btn', '▶ Preview');
        prevBtn.type = 'button';
        prevBtn.setAttribute('data-row-preview', '');
        prevBtn.setAttribute('data-act-name', headName);
        prevBtn.setAttribute('data-deezer-id', s.dz || '');
        prevBtn.setAttribute('data-preview-url', s.pv || '');
        prevBtn.setAttribute('data-show-slug', s.sl || 'show');
        prevBtn.setAttribute('aria-label', 'Play 30-second preview of ' + headName);
        triggers.appendChild(prevBtn);
      }

      var saveBtn = el('button', 'row-trigger-btn row-save-btn', '+ Save');
      saveBtn.type = 'button';
      saveBtn.setAttribute('data-row-save', '');
      saveBtn.setAttribute('data-event-name', s.n || '');
      saveBtn.setAttribute('data-starts-at', s.sa || '');
      saveBtn.setAttribute('data-venue-name', s.v || '');
      saveBtn.setAttribute('data-venue-loc', s.vl || s.nb || '');
      saveBtn.setAttribute('data-show-path', basePath + s.p);
      saveBtn.setAttribute('data-show-slug', s.sl || 'show');
      saveBtn.setAttribute('aria-label', 'Save ' + (s.n || 'show') + ' to calendar');
      triggers.appendChild(saveBtn);
      action.appendChild(triggers);

      var det = el('a', 'details-link', 'Lineup & details →');
      det.href = basePath + s.p;
      action.appendChild(det);
      li.appendChild(action);

      return li;
    }

    function renderMatched(shows) {
      if (!listEl) return;
      var slice = shows.slice(0, renderLimit);
      var frag = document.createDocumentFragment();
      var groups = [];
      var groupMap = {};

      slice.forEach(function (s) {
        var key = s.d || 'unknown';
        if (!groupMap[key]) {
          groupMap[key] = { label: s.dl || 'Upcoming', items: [] };
          groups.push(groupMap[key]);
        }
        groupMap[key].items.push(s);
      });

      groups.forEach(function (g) {
        var sec = el('section', 'day-group');
        var h2 = el('h2', 'day-heading');
        h2.appendChild(el('span', '', g.label));
        h2.appendChild(el('span', 'day-count', g.items.length + (g.items.length === 1 ? ' show' : ' shows')));
        sec.appendChild(h2);

        var ul = el('ul', 'show-list');
        g.items.forEach(function (s) { ul.appendChild(buildShowRow(s)); });
        sec.appendChild(ul);
        frag.appendChild(sec);
      });

      listEl.textContent = '';
      listEl.appendChild(frag);

      if (loadMoreWrap && loadMoreBtn) {
        var remaining = shows.length - slice.length;
        loadMoreWrap.hidden = remaining <= 0;
        if (remaining > 0) {
          loadMoreBtn.textContent = 'Show more (' + remaining + ' remaining)';
        }
      }
    }

    function updateGenreCounts(whenFiltered) {
      var counts = {};
      whenFiltered.forEach(function (s) {
        (s.g || []).forEach(function (pair) {
          counts[pair[1]] = (counts[pair[1]] || 0) + 1;
        });
      });

      genreBtns.forEach(function (btn) {
        var slug = btn.getAttribute('data-genre-btn') || 'all';
        var label = btn.getAttribute('data-genre-label') || btn.textContent;
        if (slug === 'all') {
          btn.textContent = 'All (' + whenFiltered.length + ')';
          btn.classList.remove('is-empty');
        } else {
          var c = counts[slug] || 0;
          btn.textContent = c > 0 ? label + ' (' + c + ')' : label;
          btn.classList.toggle('is-empty', c === 0);
        }
      });
    }

    function updateMoreLink() {
      var selectedCityBtn = cityBtns.find(function (b) { return b.getAttribute('data-city-btn') === activeCity; });
      if (!expMore || !selectedCityBtn) return;
      var name = selectedCityBtn.getAttribute('data-metro-name') || '';
      var total = selectedCityBtn.getAttribute('data-metro-total') || '';
      var hubHref = selectedCityBtn.getAttribute('data-hub-href') || '/';
      var tonightHref = selectedCityBtn.getAttribute('data-tonight-href') || hubHref;
      var wkHref = selectedCityBtn.getAttribute('data-weekend-href') || hubHref;
      if (activeCity === 'all') {
        expMore.href = hubHref;
        expMore.textContent = 'Browse all venues →';
      } else if (activeWhen === 'tonight') {
        expMore.href = tonightHref;
        expMore.textContent = 'All ' + name + ' concerts tonight →';
      } else if (activeWhen === 'weekend') {
        expMore.href = wkHref;
        expMore.textContent = 'All ' + name + ' weekend shows →';
      } else {
        expMore.href = hubHref;
        expMore.textContent = 'Full ' + name + ' calendar (' + total + ') →';
      }
    }

    var lastMatched = [];

    function syncExplorer(resetPage, shouldUpdateUrl) {
      if (resetPage !== false) renderLimit = PAGE_SIZE;
      if (customBar) customBar.hidden = activeWhen !== 'custom';
      updateMoreLink();
      if (shouldUpdateUrl !== false) syncUrl();

      var seq = ++requestSeq;

      if (expStatus) expStatus.textContent = 'Loading…';

      loadShowsForCity(activeCity).then(function (cityShows) {
        if (seq !== requestSeq) return;
        var now = new Date();
        var nowMs = now.getTime();
        var liveDatesByMetro = {};
        function getLiveDatesForMetro(metroId) {
          if (!Object.prototype.hasOwnProperty.call(liveDatesByMetro, metroId)) {
            var entry = metroCache[metroId];
            liveDatesByMetro[metroId] = computeLiveDates(now, entry && entry.tz, entry && entry.dates);
          }
          return liveDatesByMetro[metroId];
        }

        var pickerToday = activeCity !== 'all'
          ? ((getLiveDatesForMetro(activeCity) || {}).today || effectiveLocalYmd(now, ''))
          : effectiveLocalYmd(now, '');
        var datesChanged = syncCustomDateDefaults(pickerToday);
        if (datesChanged && activeWhen === 'custom' && shouldUpdateUrl !== false) {
          syncUrl();
        }

        var customFrom = dateFromInput ? dateFromInput.value : '';
        var customTo = dateToInput ? dateToInput.value : '';

        var whenMatched = cityShows.filter(function (s) {
          var mId = s.m || (activeCity !== 'all' ? activeCity : '');
          var liveDates = getLiveDatesForMetro(mId);
          return matchesWhen(s, activeWhen, customFrom, customTo, liveDates, nowMs);
        });
        updateGenreCounts(whenMatched);

        var matched = activeGenre === 'all'
          ? whenMatched
          : whenMatched.filter(function (s) {
              return (s.g || []).some(function (pair) { return pair[1] === activeGenre; });
            });

        lastMatched = matched;
        renderMatched(matched);
        if (expEmpty) expEmpty.hidden = matched.length > 0;
        if (expStatus) {
          expStatus.textContent = matched.length + (matched.length === 1 ? ' show' : ' shows');
        }
      });
    }

    cityBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCity = btn.getAttribute('data-city-btn') || 'all';
        syncPressedButtons();
        syncExplorer(true, true);
      });
    });

    whenBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeWhen = btn.getAttribute('data-when-btn') || 'all';
        syncPressedButtons();
        syncExplorer(true, true);
      });
    });

    if (dateFromInput) {
      dateFromInput.addEventListener('change', function () {
        customDatesTouched = true;
        if (dateToInput && dateToInput.value && dateFromInput.value && dateToInput.value < dateFromInput.value) {
          dateToInput.value = dateFromInput.value;
        }
        syncExplorer(true, true);
      });
    }
    if (dateToInput) {
      dateToInput.addEventListener('change', function () {
        customDatesTouched = true;
        if (dateFromInput && dateFromInput.value && dateToInput.value && dateToInput.value < dateFromInput.value) {
          dateFromInput.value = dateToInput.value;
        }
        syncExplorer(true, true);
      });
    }

    genreBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeGenre = btn.getAttribute('data-genre-btn') || 'all';
        syncPressedButtons();
        syncExplorer(true, true);
      });
    });

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', function () {
        renderLimit += PAGE_SIZE;
        renderMatched(lastMatched);
      });
    }

    if (expReset) {
      expReset.addEventListener('click', function () {
        activeWhen = 'all';
        activeGenre = 'all';
        syncPressedButtons();
        syncExplorer(true, true);
      });
    }

    if (copyLinkBtn) {
      var copyTimer = null;
      copyLinkBtn.addEventListener('click', function () {
        var shareUrl = window.location.origin + buildFilterUrl(true);
        function markCopied() {
          copyLinkBtn.textContent = 'Link copied!';
          copyLinkBtn.classList.add('is-copied');
          clearTimeout(copyTimer);
          copyTimer = setTimeout(function () {
            copyLinkBtn.textContent = 'Share link';
            copyLinkBtn.classList.remove('is-copied');
          }, 1800);
        }
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(shareUrl).then(markCopied).catch(function () {
            window.prompt('Copy shareable filter link:', shareUrl);
          });
        } else {
          window.prompt('Copy shareable filter link:', shareUrl);
        }
      });
    }

    window.addEventListener('popstate', function () {
      activeCity = defaultCity;
      activeWhen = defaultWhen;
      activeGenre = 'all';
      customDatesTouched = false;
      applyUrlParams();
      syncExplorer(true, false);
    });

    applyUrlParams();
    syncExplorer(true, false);
  }

  // Cookieless funnel event tracking (GoatCounter + CustomEvent 'setnik:track')
  function trackEvent(name, detail) {
    var cleanName = String(name || '').trim();
    var cleanDetail = String(detail || cleanName);
    if (!cleanName) return;
    try {
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({
          path: '/event/' + cleanName,
          title: cleanDetail,
          event: true
        });
      }
    } catch (_) {}
    try {
      if (typeof CustomEvent === 'function' && document.dispatchEvent) {
        document.dispatchEvent(new CustomEvent('setnik:track', {
          detail: { name: cleanName, detail: cleanDetail }
        }));
      }
    } catch (_) {}
  }

  // Platform detection (Android + iOS including iPadOS MacIntel touch + preview overrides)
  var ua = (navigator.userAgent || '');
  var pageSearch = (window.location && window.location.search) || '';
  var pageBasePath = (document.body && document.body.getAttribute ? (document.body.getAttribute('data-base-path') || '') : '');
  var isIos = /iPhone|iPad|iPod/i.test(ua) ||
    (/MacIntel/i.test(navigator.platform || '') && Number(navigator.maxTouchPoints || 0) > 1) ||
    pageSearch.indexOf('preview_ios=1') !== -1;
  var isAndroid = !isIos && (/Android/i.test(ua) || pageSearch.indexOf('preview_android_bar=1') !== -1);
  var waitlistHref = (typeof document.getElementById === 'function' && document.getElementById('weekend-picks'))
    ? '#weekend-picks'
    : (pageBasePath + '/#weekend-picks');

  // Dismissible sticky bars (Android download bar + iOS early-access bar)
  var androidBar = document.querySelector('[data-android-bar]');
  var iosBar = document.querySelector('[data-ios-bar]');

  if (androidBar) {
    var androidDismissed = false;
    try {
      androidDismissed = sessionStorage.getItem('setnik_android_bar_dismissed') === '1';
    } catch (_) {}

    if (isAndroid && !androidDismissed) {
      androidBar.hidden = false;
      document.body.classList.add('has-android-bar');
    }

    var closeBarBtn = androidBar.querySelector('[data-android-bar-close]');
    if (closeBarBtn) {
      closeBarBtn.addEventListener('click', function () {
        androidBar.hidden = true;
        document.body.classList.remove('has-android-bar');
        try {
          sessionStorage.setItem('setnik_android_bar_dismissed', '1');
        } catch (_) {}
      });
    }
  }

  if (iosBar) {
    var iosBarCta = iosBar.querySelector('[data-ios-bar-cta]');
    if (iosBarCta) iosBarCta.href = waitlistHref;

    var iosDismissed = false;
    try {
      iosDismissed = sessionStorage.getItem('setnik_ios_bar_dismissed') === '1';
    } catch (_) {}

    if (isIos && !iosDismissed) {
      iosBar.hidden = false;
      document.body.classList.add('has-ios-bar');
    }

    var closeIosBtn = iosBar.querySelector('[data-ios-bar-close]');
    if (closeIosBtn) {
      closeIosBtn.addEventListener('click', function () {
        iosBar.hidden = true;
        document.body.classList.remove('has-ios-bar');
        try {
          sessionStorage.setItem('setnik_ios_bar_dismissed', '1');
        } catch (_) {}
      });
    }
  }

  // On iOS, swap Google Play CTAs to the #weekend-picks waitlist / Thursday picks section
  if (isIos) {
    document.querySelectorAll('[data-platform-cta]').forEach(function (cta) {
      var kind = cta.getAttribute('data-platform-cta') || '';
      cta.href = waitlistHref;
      cta.removeAttribute('target');
      if (kind === 'badge') {
        cta.setAttribute('aria-label', 'Join Setnik iPhone waitlist and Thursday picks');
        var sub = cta.querySelector('.play-badge-sub');
        var main = cta.querySelector('.play-badge-main');
        if (sub) sub.textContent = 'COMING TO IOS';
        if (main) main.textContent = 'iPhone Waitlist';
      } else {
        cta.textContent = 'Get Thursday Picks + iPhone Early Access';
      }
    });
    document.querySelectorAll('[data-cta-kicker]').forEach(function (el) {
      el.textContent = 'iPhone Coming Soon · Thursday Picks';
    });
  }

  function showStickyNudge(titleText, subText) {
    if (isAndroid && androidBar) {
      var aTitle = androidBar.querySelector('[data-android-bar-title]');
      var aSub = androidBar.querySelector('[data-android-bar-sub]');
      if (aTitle && titleText) aTitle.textContent = titleText;
      if (aSub && subText) aSub.textContent = subText;
      androidBar.hidden = false;
      document.body.classList.add('has-android-bar');
      return;
    }
    if (isIos && iosBar) {
      var iTitle = iosBar.querySelector('[data-ios-bar-title]');
      var iSub = iosBar.querySelector('[data-ios-bar-sub]');
      if (iTitle && titleText) iTitle.textContent = titleText;
      if (iSub && subText) iSub.textContent = subText;
      iosBar.hidden = false;
      document.body.classList.add('has-ios-bar');
    }
  }

  var sessionPreviewCount = 0;
  function recordPreviewPlay(detail) {
    sessionPreviewCount += 1;
    trackEvent('preview_play', detail);
    if (sessionPreviewCount === 3) {
      if (isIos) {
        showStickyNudge('Enjoying the 30s previews?', 'Get Thursday picks + iPhone early access');
      } else {
        showStickyNudge('Like sampling shows fast?', 'Swipe full local bills with auto-play on Setnik');
      }
    }
  }

  // Track Thursday picks / iPhone waitlist email signups (with mailto fallback when unconfigured)
  document.querySelectorAll('[data-waitlist-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      var slug = form.getAttribute('data-page-slug') || 'waitlist';
      var metroLabel = form.getAttribute('data-metro-label') || 'NYC';
      var supportEmail = form.getAttribute('data-support-email') || 'setnik.app@gmail.com';
      var input = form.querySelector('input[type="email"]');
      var email = input ? String(input.value || '').trim() : '';
      var card = form.closest ? form.closest('.waitlist-card') : null;
      var statusEl = card ? card.querySelector('[data-waitlist-status]') : null;

      trackEvent('email_signup', slug);

      var action = form.getAttribute('action') || '';
      if (!action) {
        e.preventDefault();
        var subject = 'Setnik Thursday ' + metroLabel + ' Picks + iPhone Early Access';
        var body = 'Please add me to Setnik Thursday ' + metroLabel + ' weekend picks and the iOS early access list.' +
          (email ? '\\nEmail: ' + email : '') +
          '\\nSource: ' + slug;
        var mailto = 'mailto:' + encodeURIComponent(supportEmail) +
          '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(body);
        if (statusEl) {
          statusEl.textContent = '';
          statusEl.appendChild(document.createTextNode('Opening your email app to confirm — or '));
          var link = document.createElement('a');
          link.href = mailto;
          link.textContent = 'click here to send your signup';
          statusEl.appendChild(link);
          statusEl.appendChild(document.createTextNode('.'));
          statusEl.hidden = false;
        }
        try { window.location.href = mailto; } catch (_) {}
        return;
      }

      if (statusEl) {
        statusEl.textContent = 'You’re in! Check your inbox to confirm Thursday ' + metroLabel + ' picks & iPhone early access.';
        statusEl.hidden = false;
      }
    });
  });

  // Progressive Deezer 30-second preview lookup via JSONP (mirrors the Setnik app's src/lib/deezer.ts).
  // Used only when an act has no static previewUrl baked into the page and deezer_enabled is ON.
  function normalizeName(name) {
    return String(name || '')
      .normalize('NFD')
      .replace(/[\\u0300-\\u036f]/g, '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .replace(/\\s+/g, ' ');
  }

  function namesMatch(a, b) {
    var x = normalizeName(a);
    var y = normalizeName(b);
    if (!x || !y) return false;
    var strip = function (s) { return s.replace(/^the /, ''); };
    return x === y || strip(x) === strip(y);
  }

  function isCollab(name) {
    return /\\s\\/\\s|\\bw\\/|\\bpresents?\\b|\\bfeat\\.?\\b/i.test(String(name || ''));
  }

  var cbCounter = 0;
  function jsonp(url) {
    return new Promise(function (resolve, reject) {
      var cbName = '__setnikDz_' + (++cbCounter) + '_' + Date.now();
      var script = document.createElement('script');
      var timer = setTimeout(function () {
        cleanup();
        reject(new Error('timeout'));
      }, 9000);

      function cleanup() {
        clearTimeout(timer);
        try { delete window[cbName]; } catch (_) { window[cbName] = undefined; }
        if (script.parentNode) script.parentNode.removeChild(script);
      }

      window[cbName] = function (data) {
        cleanup();
        resolve(data);
      };
      script.onerror = function () {
        cleanup();
        reject(new Error('network'));
      };
      script.src = url + (url.indexOf('?') === -1 ? '?' : '&') + 'output=jsonp&callback=' + cbName;
      document.head.appendChild(script);
    });
  }

  async function resolveDeezerPreview(actName, explicitArtistId) {
    if (!explicitArtistId && isCollab(actName)) return null;
    var artistId = explicitArtistId;
    if (!artistId) {
      var res = await jsonp('https://api.deezer.com/search/artist?q=' + encodeURIComponent(actName) + '&limit=8');
      var candidates = (res && Array.isArray(res.data)) ? res.data : [];
      var exact = candidates.filter(function (c) {
        return namesMatch(actName, c.name) && Number(c.nb_album || 0) > 0;
      });
      if (!exact.length) return null;
      exact.sort(function (a, b) { return Number(b.nb_fan || 0) - Number(a.nb_fan || 0); });
      artistId = exact[0].id;
    }
    var top = await jsonp('https://api.deezer.com/artist/' + encodeURIComponent(artistId) + '/top?limit=5');
    var tracks = (top && Array.isArray(top.data)) ? top.data : [];
    var track = tracks.find(function (t) { return typeof t.preview === 'string' && t.preview.length > 0; });
    if (!track) return null;
    return {
      title: track.title_short || track.title || '',
      artist: (track.artist && track.artist.name) || actName,
      previewUrl: track.preview
    };
  }

  document.querySelectorAll('[data-preview-btn]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      var row = btn.closest('[data-act-row]');
      if (!row) return;
      var audio = row.querySelector('audio');
      var status = row.querySelector('[data-preview-meta]');
      var actName = btn.getAttribute('data-act-name') || '';
      var artistId = btn.getAttribute('data-deezer-id') || '';

      if (audio && audio.src) {
        audio.hidden = false;
        if (audio.paused) {
          audio.play().catch(function () {});
          recordPreviewPlay(actName || 'leaf-preview');
        } else {
          audio.pause();
        }
        return;
      }

      btn.disabled = true;
      if (status) status.textContent = 'Finding 30-second preview…';
      try {
        var found = await resolveDeezerPreview(actName, artistId);
        if (!found) {
          btn.disabled = false;
          btn.textContent = 'No preview found';
          if (status) status.textContent = 'No catalog preview available — discover more local bills on Setnik.';
          return;
        }
        if (audio) {
          audio.src = found.previewUrl;
          audio.hidden = false;
          audio.play().catch(function () {});
        }
        recordPreviewPlay(actName || found.artist || 'leaf-preview');
        btn.disabled = false;
        btn.textContent = 'Playing preview';
        if (status) status.textContent = '30s clip: “' + found.title + '” by ' + found.artist + ' (via Deezer)';
      } catch (_) {
        btn.disabled = false;
        if (status) status.textContent = 'Preview unavailable right now — listen directly in the Setnik Android app.';
      }
    });
  });

  // In-list 30-second audio preview & calendar save triggers (works on SSR hubs + dynamic homepage rows)
  var rowAudio = null;
  var activeRowBtn = null;
  var rowPreviewCache = {};

  function buildPlayCtaUrl(campaign) {
    var clean = String(campaign || 'list').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').slice(0, 64) || 'list';
    return 'https://play.google.com/store/apps/details?id=com.setnik.app&referrer=' +
      encodeURIComponent('utm_source=setnik_web&utm_medium=seo&utm_campaign=' + clean);
  }

  function setRowFeedback(card, prefixText, linkText, campaign) {
    if (!card) return;
    var fb = card.querySelector('[data-row-feedback]');
    if (!fb) return;
    fb.textContent = '';
    if (prefixText) fb.appendChild(document.createTextNode(prefixText + ' '));
    if (linkText) {
      var a = document.createElement('a');
      if (isIos) {
        a.href = waitlistHref;
        a.textContent = 'Get Thursday picks + iPhone early access →';
      } else {
        a.href = buildPlayCtaUrl(campaign);
        a.rel = 'noopener';
        a.textContent = linkText;
      }
      fb.appendChild(a);
    }
    fb.hidden = false;
  }

  function stopRowAudio() {
    if (rowAudio && !rowAudio.paused) {
      try { rowAudio.pause(); } catch (_) {}
    }
    if (activeRowBtn) {
      activeRowBtn.classList.remove('is-playing');
      activeRowBtn.textContent = '▶ Preview';
      activeRowBtn = null;
    }
  }

  // Pause in-list audio if any inline <audio> element starts playing
  document.addEventListener('play', function (e) {
    if (e.target && e.target.tagName === 'AUDIO') stopRowAudio();
  }, true);

  function escapeIcs(str) {
    return String(str || '')
      .replace(/\\\\/g, '\\\\\\\\')
      .replace(/;/g, '\\\\;')
      .replace(/,/g, '\\\\,')
      .replace(/\\r?\\n/g, '\\\\n');
  }

  function toIcsUtc(dateObj) {
    return dateObj.toISOString().replace(/[-:]/g, '').replace(/\\.\\d{3}Z$/, 'Z');
  }

  function downloadShowIcs(opts) {
    var start = new Date(opts.startsAt || '');
    if (Number.isNaN(start.getTime())) start = new Date();
    var end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    var now = new Date();
    var loc = opts.venueLoc && opts.venueLoc.toLowerCase().indexOf(opts.venueName.toLowerCase()) === -1
      ? (opts.venueName + ', ' + opts.venueLoc)
      : (opts.venueLoc || opts.venueName);
    var showUrl = opts.showPath ? (window.location.origin + opts.showPath) : window.location.href;
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Setnik//Live Music Listings//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:' + (opts.slug || Date.now()) + '@setnikapp.github.io',
      'DTSTAMP:' + toIcsUtc(now),
      'DTSTART:' + toIcsUtc(start),
      'DTEND:' + toIcsUtc(end),
      'SUMMARY:' + escapeIcs(opts.eventName + ' @ ' + opts.venueName),
      'LOCATION:' + escapeIcs(loc),
      'URL:' + showUrl,
      'DESCRIPTION:' + escapeIcs('Found via Setnik — never miss a set. Full lineup & band previews: ' + showUrl),
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ];
    var blob = new Blob([lines.join('\\r\\n')], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = (opts.slug || 'setnik-show') + '.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  document.addEventListener('click', async function (e) {
    var playLink = e.target && e.target.closest ? e.target.closest('a[href*="play.google.com/store/apps/details"]') : null;
    if (playLink) {
      trackEvent('app_cta_click', playLink.id || playLink.getAttribute('href') || 'play');
    }

    var prevBtn = e.target && e.target.closest ? e.target.closest('[data-row-preview]') : null;
    if (prevBtn) {
      var card = prevBtn.closest('.show-card');
      var slug = prevBtn.getAttribute('data-show-slug') || 'list';

      if (activeRowBtn === prevBtn && rowAudio && !rowAudio.paused) {
        stopRowAudio();
        return;
      }

      stopRowAudio();
      document.querySelectorAll('audio').forEach(function (el) {
        if (!el.paused) el.pause();
      });

      var directUrl = prevBtn.getAttribute('data-preview-url') || '';
      var actName = prevBtn.getAttribute('data-act-name') || '';
      var artistId = prevBtn.getAttribute('data-deezer-id') || '';
      var cacheKey = directUrl || (artistId ? 'dz:' + artistId : 'act:' + normalizeName(actName));

      prevBtn.disabled = true;
      prevBtn.textContent = 'Loading…';

      try {
        var found = null;
        if (directUrl) {
          found = { title: '', artist: actName, previewUrl: directUrl };
        } else if (Object.prototype.hasOwnProperty.call(rowPreviewCache, cacheKey)) {
          found = rowPreviewCache[cacheKey];
        } else {
          found = await resolveDeezerPreview(actName, artistId);
          rowPreviewCache[cacheKey] = found;
        }

        prevBtn.disabled = false;

        if (!found || !found.previewUrl) {
          prevBtn.textContent = 'No preview';
          setRowFeedback(
            card,
            'No catalog clip for ' + (actName || 'this act') + ' ·',
            'Swipe full local bills with auto-play in the Setnik app →',
            'preview-' + slug
          );
          return;
        }

        if (!rowAudio) {
          rowAudio = new Audio();
          rowAudio.addEventListener('ended', function () {
            if (activeRowBtn) {
              activeRowBtn.classList.remove('is-playing');
              activeRowBtn.textContent = '▶ Preview';
              activeRowBtn = null;
            }
          });
          rowAudio.addEventListener('error', function () {
            stopRowAudio();
          });
        }

        rowAudio.src = found.previewUrl;
        activeRowBtn = prevBtn;
        prevBtn.classList.add('is-playing');
        prevBtn.textContent = '■ Stop';
        await rowAudio.play();
        recordPreviewPlay(slug || actName || 'row-preview');

        var label = found.title
          ? 'Playing “' + found.title + '” by ' + found.artist + ' (30s) ·'
          : 'Playing 30s preview of ' + (found.artist || actName) + ' ·';
        setRowFeedback(
          card,
          label,
          'Swipe full bills with auto-play in the Setnik app →',
          'preview-' + slug
        );
      } catch (_) {
        prevBtn.disabled = false;
        stopRowAudio();
        setRowFeedback(
          card,
          'Preview unavailable in browser ·',
          'Swipe full bills with auto-play in the Setnik app →',
          'preview-' + slug
        );
      }
      return;
    }

    var saveBtn = e.target && e.target.closest ? e.target.closest('[data-row-save]') : null;
    if (saveBtn) {
      var saveCard = saveBtn.closest('.show-card');
      var saveSlug = saveBtn.getAttribute('data-show-slug') || 'save';
      downloadShowIcs({
        eventName: saveBtn.getAttribute('data-event-name') || 'Live Show',
        startsAt: saveBtn.getAttribute('data-starts-at') || '',
        venueName: saveBtn.getAttribute('data-venue-name') || '',
        venueLoc: saveBtn.getAttribute('data-venue-loc') || '',
        showPath: saveBtn.getAttribute('data-show-path') || '',
        slug: saveSlug,
      });
      trackEvent('save', saveSlug);
      if (isIos) {
        showStickyNudge('Saved to your calendar!', 'Get Thursday picks + iPhone early access');
      } else {
        showStickyNudge('Saved to your calendar!', 'Get one-tap saves & auto-playing previews in Setnik');
      }
      saveBtn.classList.add('is-saved');
      saveBtn.textContent = '✓ Saved';
      setRowFeedback(
        saveCard,
        'Calendar invite downloaded ·',
        'Get one-tap saves & auto-playing previews in the Setnik app →',
        'save-' + saveSlug
      );
    }
  });
})();
`;
}
