import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

const ROOT = path.resolve(import.meta.dirname, '..');
const ASSETS_DIR = path.join(ROOT, 'assets');
const CONTENT_DIR = path.join(ROOT, 'content');
const POSTS_DIR = path.join(ROOT, 'posts');
const DIST_DIR = path.join(ROOT, 'dist');

const SITE_URL = 'https://wideopenweb.com';
const SITE_TITLE = 'Wide Open Web (WOW)';
const SITE_TAGLINE = 'Drag the web back from the walled gardens.';
const SITE_DESCRIPTION =
  'Wide Open Web (WOW) is an open-source effort to reimagine the social web as portable, decentralized, static-first utilities built on git, HTML, Markdown, and DNS.';
const GITHUB_ORG = 'https://github.com/wideopenweb';

marked.setOptions({
  gfm: true,
  breaks: false,
});

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(str) {
  return escapeHtml(str).replace(/'/g, '&apos;');
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeOut(relPath, content) {
  const fullPath = path.join(DIST_DIR, relPath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, content, 'utf8');
}

function parseMeta(raw) {
  const meta = {};
  const lines = raw.split('\n');
  let bodyStart = 0;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^<!--\s*([\w-]+)\s*:\s*(.+?)\s*-->$/);
    if (m) {
      meta[m[1].toLowerCase()] = m[2].trim();
      bodyStart = i + 1;
    } else if (lines[i].trim() === '') {
      bodyStart = i + 1;
    } else {
      break;
    }
  }
  const body = lines.slice(bodyStart).join('\n').trim() + '\n';
  return { meta, body };
}

function slugifyFolder(folder) {
  return folder
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function rewriteRelativeAssets(md, rawBaseUrl) {
  if (!rawBaseUrl) return md;
  const base = rawBaseUrl.endsWith('/') ? rawBaseUrl : `${rawBaseUrl}/`;
  // Rewrite HTML img src="relative" and Markdown ![](relative)
  return md
    .replace(
      /(<img\b[^>]*?\bsrc=["'])(?!https?:\/\/|\/|data:)([^"']+)(["'])/gi,
      (_, p1, src, p3) => `${p1}${base}${encodeURI(src)}${p3}`
    )
    .replace(
      /(!\[[^\]]*\]\()(?!https?:\/\/|\/|data:)([^)\s]+)(\))/g,
      (_, p1, src, p3) => `${p1}${base}${encodeURI(src)}${p3}`
    );
}

function stripLeadingH1(md) {
  return md.replace(/^#\s+.+\n+/, '');
}

function estimateReadingTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 220));
  return `${mins} min read`;
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(`${dateStr}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

const REPOS = [
  {
    name: 'feed',
    badge: 'ACTIVE',
    role: 'Blogging & Social Feed',
    description:
      'Turns a structured git repository of Markdown posts and local images into a fast, portable web feed. No database, no platform lock-in.',
    url: 'https://github.com/wideopenweb/feed',
  },
  {
    name: 'feed-ios',
    badge: 'IN PROGRESS',
    role: 'Mobile Writer & Future Node',
    description:
      'An iOS writer first, then a reader — with the long-term goal of hosting a personal distributed site straight from the device in your pocket.',
    url: 'https://github.com/wideopenweb/feed-ios',
  },
  {
    name: 'identity',
    badge: 'EXPLORING',
    role: 'Portable Identity (vCard)',
    description:
      'Open public and private identity built on simple, durable standards like vCard instead of proprietary social graph silos.',
    url: 'https://github.com/wideopenweb/identity',
  },
  {
    name: 'authentication',
    badge: 'EXPLORING',
    role: 'Open Meta-Auth (WOWA)',
    description:
      'An open authentication layer wrapping existing providers so independent sites do not have to reinforce Big Tech login monopolies.',
    url: 'https://github.com/wideopenweb/authentication',
  },
  {
    name: 'chat',
    badge: 'CONCEPT',
    role: 'Open Messaging',
    description:
      'An open messaging utility outside closed chat gardens — portable conversations you actually control.',
    url: 'https://github.com/wideopenweb/chat',
  },
];

const LIVE_EXAMPLES = [
  {
    title: 'benlackey.com',
    subtitle: 'Personal WOW Feed',
    description:
      'Static HTML, WebP photo galleries, RSS, and OpenGraph cards built directly from a plain git repo of Markdown folders.',
    url: 'https://benlackey.com',
    repoUrl: 'https://github.com/benofben/benlackey',
  },
  {
    title: 'jrucs.com/feed',
    subtitle: 'Project Updates Feed',
    description:
      'Development feed for the JRUCS open-source trading card game system, published in the Wide Open Web format.',
    url: 'https://jrucs.com/feed',
    repoUrl: 'https://github.com/jrucs/jrucs-feed',
  },
  {
    title: 'baysidetrails.org/feed',
    subtitle: 'Community Trail Feed',
    description:
      'Community advocacy and trail updates for Tacoma’s Bayside Trails, hydrated from canonical WOW posts and cross-linked with Facebook and Reddit.',
    url: 'https://baysidetrails.org/feed/',
    repoUrl: 'https://github.com/benofben/baysidetrails',
  },
  {
    title: 'wideopenweb.com/feed',
    subtitle: 'Wide Open Web Feed',
    description:
      'Essays and project dispatches for Wide Open Web, hydrated from lightweight git pointers to canonical posts on benlackey.com.',
    url: 'https://wideopenweb.com/feed/',
    repoUrl: 'https://github.com/wideopenweb/wideopenweb.github.io',
  },
];

const SOCIAL_LINKS = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/wideopenweb' },
  { id: 'x', label: 'X', url: 'https://x.com/wideopenweb' },
  { id: 'bluesky', label: 'Bluesky', url: 'https://bsky.app/profile/wideopenweb.bsky.social' },
  { id: 'mastodon', label: 'Mastodon', url: 'https://mastodon.social/@wideopenweb' },
  { id: 'reddit', label: 'Reddit', url: 'https://www.reddit.com/r/wideopenweb/' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/wideopenweb/' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/thewideopenweb/' },
];

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0b0f14"/>
  <rect x="4" y="4" width="56" height="56" rx="11" fill="none" stroke="#2dd4bf" stroke-width="2.5" stroke-opacity="0.7"/>
  <circle cx="20" cy="32" r="5" fill="#2dd4bf"/>
  <circle cx="44" cy="20" r="5" fill="#38bdf8"/>
  <circle cx="44" cy="44" r="5" fill="#2dd4bf"/>
  <path d="M24.5 29.8L39.5 22.2M24.5 34.2L39.5 41.8M44 25V39" stroke="#e2e8f0" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;

const ARCHITECTURE_SVG = `<svg viewBox="0 0 860 250" width="100%" role="img" aria-label="Wide Open Web architecture diagram: Git repository of Markdown and images builds into static HTML, RSS, and raw Markdown endpoints for humans, AI agents, and cross-instance reply graphs." xmlns="http://www.w3.org/2000/svg" class="arch-svg">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.65"/>
    </marker>
  </defs>

  <!-- Node 1: Git Repo -->
  <rect x="16" y="38" width="218" height="174" rx="12" class="svg-card"/>
  <text x="34" y="66" class="svg-eyebrow">01 / AUTHORING</text>
  <text x="34" y="92" class="svg-title">Portable Git Repo</text>
  <text x="34" y="120" class="svg-mono">posts/261124 - WOW/</text>
  <text x="48" y="140" class="svg-mono-muted">├─ README.md</text>
  <text x="48" y="158" class="svg-mono-muted">└─ photos.jpeg</text>
  <text x="34" y="188" class="svg-caption">Versioned · Forkable · Yours</text>

  <!-- Arrow 1 -->
  <line x1="234" y1="125" x2="288" y2="125" class="svg-edge" marker-end="url(#arrow)"/>

  <!-- Node 2: Static Build -->
  <rect x="294" y="38" width="234" height="174" rx="12" class="svg-card svg-card-accent"/>
  <text x="312" y="66" class="svg-eyebrow">02 / STATIC BUILD</text>
  <text x="312" y="92" class="svg-title">Zero-Lock-In Output</text>
  <text x="312" y="120" class="svg-mono">index.html + deep links</text>
  <text x="312" y="140" class="svg-mono">raw .md + /llms.txt</text>
  <text x="312" y="160" class="svg-mono">rss.xml + vCard identity</text>
  <text x="312" y="188" class="svg-caption">GitHub Pages · Any Host · Device</text>

  <!-- Arrows out -->
  <path d="M528 92 C558 92, 558 64, 588 64" fill="none" class="svg-edge" marker-end="url(#arrow)"/>
  <path d="M528 125 L588 125" fill="none" class="svg-edge" marker-end="url(#arrow)"/>
  <path d="M528 158 C558 158, 558 186, 588 186" fill="none" class="svg-edge" marker-end="url(#arrow)"/>

  <!-- Right Stack: Consumers -->
  <rect x="594" y="34" width="250" height="54" rx="10" class="svg-card"/>
  <text x="612" y="57" class="svg-small-title">Humans &amp; Open Readers</text>
  <text x="612" y="75" class="svg-caption">Chronological feeds, zero e-drugs</text>

  <rect x="594" y="98" width="250" height="54" rx="10" class="svg-card"/>
  <text x="612" y="121" class="svg-small-title">AI Agents &amp; Archivers</text>
  <text x="612" y="139" class="svg-caption">Clean HTML, Markdown &amp; llms.txt</text>

  <rect x="594" y="162" width="250" height="54" rx="10" class="svg-card"/>
  <text x="612" y="185" class="svg-small-title">Cross-Instance Reply Graph</text>
  <text x="612" y="203" class="svg-caption">Posts &amp; replies as linked nodes</text>
</svg>`;

const CSS = `:root {
  --bg: #0b0f14;
  --bg-elevated: #111822;
  --bg-subtle: #151f2c;
  --text: #eef2f6;
  --text-muted: #94a3b8;
  --text-dim: #64748b;
  --accent: #2dd4bf;
  --accent-2: #38bdf8;
  --accent-soft: rgba(45, 212, 191, 0.12);
  --border: rgba(148, 163, 184, 0.16);
  --border-strong: rgba(148, 163, 184, 0.28);
  --shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
  --grid-dot: rgba(148, 163, 184, 0.14);
  --font-sans: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --font-mono: ui-monospace, 'SFMono-Regular', 'SF Mono', Menlo, Consolas, monospace;
  --max-w: 1040px;
  --prose-w: 720px;
}

@media (prefers-color-scheme: light) {
  :root:not([data-theme='dark']) {
    --bg: #f8fafc;
    --bg-elevated: #ffffff;
    --bg-subtle: #f1f5f9;
    --text: #0f172a;
    --text-muted: #475569;
    --text-dim: #64748b;
    --accent: #0f766e;
    --accent-2: #0284c7;
    --accent-soft: rgba(15, 118, 110, 0.09);
    --border: rgba(15, 23, 42, 0.1);
    --border-strong: rgba(15, 23, 42, 0.2);
    --shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
    --grid-dot: rgba(15, 23, 42, 0.09);
  }
}

:root[data-theme='light'] {
  --bg: #f8fafc;
  --bg-elevated: #ffffff;
  --bg-subtle: #f1f5f9;
  --text: #0f172a;
  --text-muted: #475569;
  --text-dim: #64748b;
  --accent: #0f766e;
  --accent-2: #0284c7;
  --accent-soft: rgba(15, 118, 110, 0.09);
  --border: rgba(15, 23, 42, 0.1);
  --border-strong: rgba(15, 23, 42, 0.2);
  --shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
  --grid-dot: rgba(15, 23, 42, 0.09);
}

*, *::before, *::after { box-sizing: border-box; }

html {
  font-size: 16px;
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  line-height: 1.65;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: clip;
}

a {
  color: var(--accent);
  text-decoration: none;
  text-underline-offset: 3px;
}

a:hover {
  text-decoration: underline;
}

.wrap {
  width: 100%;
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 24px;
}

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  border-bottom: 1px solid var(--border);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 64px;
  padding: 10px 0;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--text);
  font-weight: 700;
  letter-spacing: -0.02em;
  font-size: 1.02rem;
}

.brand:hover { text-decoration: none; }

.brand-mark {
  width: 32px;
  height: 32px;
  display: block;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid var(--border-strong);
}

.hero-brand-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}

.hero-logo {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  object-fit: cover;
  border: 1px solid var(--border-strong);
  box-shadow: var(--shadow);
  flex-shrink: 0;
}

.hero-brand-row .eyebrow {
  margin-bottom: 0;
}

.brand-tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 2px 7px;
  border-radius: 999px;
  letter-spacing: 0.04em;
}

.nav {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.nav a {
  color: var(--text-muted);
  font-size: 0.92rem;
  font-weight: 500;
  padding: 6px 11px;
  border-radius: 8px;
  transition: color 0.15s ease, background 0.15s ease;
}

.nav a:hover,
.nav a[aria-current='page'] {
  color: var(--text);
  background: var(--bg-subtle);
  text-decoration: none;
}

.nav a.nav-mono {
  font-family: var(--font-mono);
  font-size: 0.82rem;
}

.theme-btn {
  appearance: none;
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  padding: 6px 10px;
  border-radius: 8px;
  cursor: pointer;
  margin-left: 4px;
}

.theme-btn:hover {
  color: var(--text);
  border-color: var(--border-strong);
}

/* Main */
main { flex: 1; }

/* Continuous Watershed Scenic Zones (Mountains -> Lake -> River -> Ocean) */
.scenic-zone {
  position: relative;
  color: #f8fafc;
}

.scenic-zone-mountains {
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.34) 0%,
      rgba(9, 14, 20, 0.46) 55%,
      rgba(9, 14, 20, 0.88) 100%
    ),
    url('/bg/mountains.jpg') center 42% / cover no-repeat;
}

.scenic-zone-lake {
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.88) 0%,
      rgba(9, 14, 20, 0.40) 20%,
      rgba(9, 14, 20, 0.44) 78%,
      rgba(9, 14, 20, 0.88) 100%
    ),
    url('/bg/lake.jpg') center 52% / cover no-repeat;
}

.scenic-zone-river {
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.88) 0%,
      rgba(9, 14, 20, 0.38) 22%,
      rgba(9, 14, 20, 0.44) 78%,
      rgba(9, 14, 20, 0.88) 100%
    ),
    url('/bg/river.jpg') center 54% / cover no-repeat;
}

.scenic-zone-ocean {
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.88) 0%,
      rgba(9, 14, 20, 0.38) 20%,
      rgba(9, 14, 20, 0.50) 78%,
      rgba(9, 14, 20, 0.88) 100%
    ),
    url('/bg/ocean.jpg') center 62% / cover no-repeat;
}

.scenic-zone-meadow {
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.38) 0%,
      rgba(9, 14, 20, 0.52) 55%,
      rgba(9, 14, 20, 0.88) 100%
    ),
    url('/bg/meadow.jpg') center 50% / cover no-repeat;
}

.scenic-zone .section {
  border-bottom: none;
}

.scenic-zone .hero {
  background: transparent;
  border-bottom: none;
}

.scenic-zone h2,
.scenic-zone .section-head a {
  color: #ffffff;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.4);
}

.scenic-zone .section-label {
  color: #5eead4;
}

.scenic-zone .section-sub {
  color: rgba(241, 245, 249, 0.92);
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.38);
}

.scenic-zone .section-sub a {
  color: #5eead4;
}

.scenic-zone .card,
.scenic-zone .arch-box,
.scenic-zone .arch-step,
.scenic-zone .essay-row,
.scenic-zone .feed-card,
.scenic-zone .prose-card {
  background: rgba(11, 17, 25, 0.74);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-color: rgba(248, 250, 252, 0.16);
  color: #eef2f6;
}

.scenic-zone .arch-consumer {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(248, 250, 252, 0.14);
}

.scenic-zone .arch-consumer span {
  color: rgba(226, 232, 240, 0.85);
}

.scenic-zone .svg-card {
  fill: rgba(15, 23, 34, 0.82);
  stroke: rgba(248, 250, 252, 0.22);
}

.scenic-zone .svg-card-accent {
  stroke: #5eead4;
}

.scenic-zone .svg-title,
.scenic-zone .svg-small-title,
.scenic-zone .svg-mono,
.scenic-zone .repo-name,
.scenic-zone .repo-role,
.scenic-zone .card h3,
.scenic-zone .essay-title a,
.scenic-zone .feed-card-title a,
.scenic-zone .prose h2,
.scenic-zone .prose h3,
.scenic-zone .prose strong {
  color: #ffffff;
}

.scenic-zone .svg-mono-muted,
.scenic-zone .svg-caption,
.scenic-zone .card p,
.scenic-zone .essay-summary,
.scenic-zone .essay-meta,
.scenic-zone .feed-card-head,
.scenic-zone .feed-card-foot,
.scenic-zone .prose p,
.scenic-zone .prose li {
  color: rgba(226, 232, 240, 0.9);
}

.scenic-zone .card-num,
.scenic-zone .card-foot,
.scenic-zone .card-foot a,
.scenic-zone .essay-meta a,
.scenic-zone .feed-card-foot a,
.scenic-zone .prose a,
.scenic-zone .svg-eyebrow {
  color: #5eead4;
}

.scenic-zone .pill {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.16);
  color: rgba(226, 232, 240, 0.9);
}

.scenic-zone .pill-active {
  background: rgba(45, 212, 191, 0.18);
  border-color: rgba(94, 234, 212, 0.4);
  color: #5eead4;
}

.scenic-zone .prose code {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.15);
  color: #f8fafc;
}

.scenic-zone .prose pre {
  background: rgba(6, 10, 15, 0.82);
  border-color: rgba(255, 255, 255, 0.15);
}

.scenic-zone .prose blockquote,
.scenic-zone .source-callout {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.16);
  color: rgba(226, 232, 240, 0.88);
}

.scenic-zone .page-banner {
  background: transparent;
  border-bottom: none;
}

.prose-card {
  max-width: calc(var(--prose-w) + 64px);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 32px 34px;
  box-shadow: var(--shadow);
}

@media (max-width: 640px) {
  .prose-card {
    padding: 22px 18px;
  }
}

/* Hero */
.hero {
  position: relative;
  padding: 96px 0 76px;
  border-bottom: 1px solid var(--border);
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.42) 0%,
      rgba(9, 14, 20, 0.56) 55%,
      rgba(9, 14, 20, 0.84) 100%
    ),
    url('/bg/meadow.jpg') center 58% / cover no-repeat;
  color: #f8fafc;
}

.hero-inner {
  max-width: 780px;
}

.hero h1 {
  color: #ffffff;
  text-shadow: 0 2px 24px rgba(0, 0, 0, 0.42);
}

.hero .hero-lead {
  color: rgba(241, 245, 249, 0.92);
  text-shadow: 0 1px 14px rgba(0, 0, 0, 0.45);
}

.hero .eyebrow {
  background: rgba(11, 18, 26, 0.58);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #5eead4;
  border-color: rgba(94, 234, 212, 0.38);
}

.hero .eyebrow-dot {
  background: #5eead4;
}

.hero .btn {
  background: rgba(11, 18, 26, 0.62);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #f8fafc;
  border-color: rgba(248, 250, 252, 0.28);
}

.hero .btn:hover {
  background: rgba(11, 18, 26, 0.82);
  border-color: #5eead4;
}

.hero .btn-primary {
  background: #2dd4bf;
  color: #051618;
  border-color: #2dd4bf;
}

.hero .btn-primary:hover {
  background: #5eead4;
  color: #051618;
}

.hero .btn-ghost {
  background: rgba(11, 18, 26, 0.45);
  color: rgba(241, 245, 249, 0.92);
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
  padding: 5px 12px;
  border-radius: 999px;
  margin-bottom: 20px;
}

.eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}

.hero h1 {
  margin: 0 0 20px;
  font-size: clamp(2.25rem, 5vw, 3.6rem);
  line-height: 1.08;
  letter-spacing: -0.035em;
  font-weight: 800;
}

.hero-lead {
  margin: 0 0 30px;
  font-size: clamp(1.08rem, 2vw, 1.26rem);
  color: var(--text-muted);
  max-width: 660px;
  line-height: 1.6;
}

.cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  padding: 11px 18px;
  border-radius: 10px;
  border: 1px solid var(--border-strong);
  color: var(--text);
  background: var(--bg-elevated);
  transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease;
}

.btn:hover {
  text-decoration: none;
  border-color: var(--accent);
  transform: translateY(-1px);
}

.btn-primary {
  background: var(--accent);
  color: #061316;
  border-color: var(--accent);
}

.btn-primary:hover {
  background: color-mix(in srgb, var(--accent) 88%, #ffffff);
  color: #061316;
}

:root[data-theme='light'] .btn-primary {
  color: #ffffff;
}
@media (prefers-color-scheme: light) {
  :root:not([data-theme='dark']) .btn-primary {
    color: #ffffff;
  }
}

.btn-ghost {
  background: transparent;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-muted);
}

/* Sections */
.section {
  padding: 64px 0;
  border-bottom: 1px solid var(--border);
}

.section:last-of-type {
  border-bottom: none;
}

/* Scenic outdoor landscape bands */
.section-scenic {
  position: relative;
  color: #f8fafc;
}

.section-scenic-mountains {
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.62) 0%,
      rgba(9, 14, 20, 0.52) 50%,
      rgba(9, 14, 20, 0.72) 100%
    ),
    url('/bg/mountains.jpg') center center / cover no-repeat;
}

.section-scenic-ocean {
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.56) 0%,
      rgba(9, 14, 20, 0.48) 50%,
      rgba(9, 14, 20, 0.74) 100%
    ),
    url('/bg/ocean.jpg') center 62% / cover no-repeat;
}

.section-scenic h2,
.section-scenic .section-head a {
  color: #ffffff;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.4);
}

.section-scenic .section-label {
  color: #5eead4;
}

.section-scenic .section-sub {
  color: rgba(241, 245, 249, 0.9);
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.38);
}

.section-scenic .section-sub a {
  color: #5eead4;
}

.section-scenic .card {
  background: rgba(11, 17, 25, 0.74);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-color: rgba(248, 250, 252, 0.16);
  color: #eef2f6;
}

.section-scenic .card:hover {
  border-color: #5eead4;
}

.section-scenic .repo-name,
.section-scenic .repo-role,
.section-scenic .card h3 {
  color: #ffffff;
}

.section-scenic .card p {
  color: rgba(226, 232, 240, 0.88);
}

.section-scenic .card-foot,
.section-scenic .card-foot a {
  color: #5eead4;
}

.section-scenic .pill {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.16);
  color: rgba(226, 232, 240, 0.9);
}

.section-scenic .pill-active {
  background: rgba(45, 212, 191, 0.18);
  border-color: rgba(94, 234, 212, 0.4);
  color: #5eead4;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.section-label {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin: 0 0 6px;
}

.section h2 {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 2rem);
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.section-sub {
  margin: 10px 0 0;
  color: var(--text-muted);
  max-width: 640px;
}

/* Grids & Cards */
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 820px) {
  .grid-3, .grid-2 { grid-template-columns: 1fr; }
}

.card {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: var(--shadow);
}

.card-link {
  transition: border-color 0.15s ease, transform 0.12s ease;
}

.card-link:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.card-num {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent);
  letter-spacing: 0.06em;
}

.card h3 {
  margin: 0;
  font-size: 1.15rem;
  letter-spacing: -0.015em;
}

.card p {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.96rem;
}

.repo-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 10px;
}

.repo-name {
  font-family: var(--font-mono);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--text);
  overflow-wrap: anywhere;
}

.pill {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.05em;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  color: var(--text-muted);
}

.pill-active {
  color: var(--accent);
  background: var(--accent-soft);
  border-color: color-mix(in srgb, var(--accent) 30%, transparent);
}

.repo-role {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--text);
}

.card-foot {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  gap: 14px;
  font-family: var(--font-mono);
  font-size: 0.82rem;
}

/* Architecture SVG */
.arch-box {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
  overflow-x: auto;
}

.arch-svg {
  display: block;
  min-width: 680px;
  color: var(--text);
}

.svg-card {
  fill: var(--bg-subtle);
  stroke: var(--border-strong);
  stroke-width: 1.2;
}

.svg-card-accent {
  stroke: var(--accent);
  stroke-width: 1.6;
}

.svg-edge {
  stroke: var(--text-muted);
  stroke-width: 1.6;
}

.svg-eyebrow {
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 700;
  fill: var(--accent);
  letter-spacing: 0.06em;
}

.svg-title {
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 700;
  fill: var(--text);
}

.svg-small-title {
  font-family: var(--font-sans);
  font-size: 13.5px;
  font-weight: 700;
  fill: var(--text);
}

.svg-mono {
  font-family: var(--font-mono);
  font-size: 12px;
  fill: var(--text);
}

.svg-mono-muted {
  font-family: var(--font-mono);
  font-size: 11.5px;
  fill: var(--text-muted);
}

.svg-caption {
  font-family: var(--font-sans);
  font-size: 11.5px;
  fill: var(--text-muted);
}

/* Essay list */
.essay-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.essay-row {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 0.15s ease;
}

.essay-row:hover {
  border-color: var(--accent);
}

.essay-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 14px;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-dim);
}

.essay-title {
  margin: 0;
  font-size: 1.22rem;
  letter-spacing: -0.015em;
}

.essay-title a {
  color: var(--text);
}

.essay-title a:hover {
  color: var(--accent);
  text-decoration: none;
}

.essay-summary {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.96rem;
}

/* Scrollable WOW Feed (/essays/) */
.feed-stream {
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: var(--prose-w);
}

.feed-card {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 28px 30px;
  box-shadow: var(--shadow);
  scroll-margin-top: 84px;
}

.feed-card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 14px;
  margin-bottom: 12px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-dim);
}

.feed-provenance {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.feed-card-title {
  margin: 0 0 18px;
  font-size: clamp(1.4rem, 3vw, 1.85rem);
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.feed-card-title a {
  color: var(--text);
}

.feed-card-title a:hover {
  color: var(--accent);
  text-decoration: none;
}

.feed-body.prose {
  max-width: none;
  font-size: 1.01rem;
  line-height: 1.72;
}

.feed-body.prose img {
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  border: 1px solid var(--border);
}

.feed-card-foot {
  margin-top: 24px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px 16px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-muted);
}

.feed-card-links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

@media (max-width: 640px) {
  .feed-card {
    padding: 20px 18px;
  }
}

/* Prose / Article pages */
.page-banner {
  padding: 68px 0 46px;
  border-bottom: 1px solid var(--border);
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.46) 0%,
      rgba(9, 14, 20, 0.72) 100%
    ),
    url('/bg/mountains.jpg') center 45% / cover no-repeat;
  color: #f8fafc;
}

.page-banner.banner-ocean {
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.42) 0%,
      rgba(9, 14, 20, 0.72) 100%
    ),
    url('/bg/ocean.jpg') center 58% / cover no-repeat;
}

.page-banner.banner-meadow {
  background:
    linear-gradient(
      180deg,
      rgba(9, 14, 20, 0.44) 0%,
      rgba(9, 14, 20, 0.74) 100%
    ),
    url('/bg/meadow.jpg') center 55% / cover no-repeat;
}

.page-banner .section-label {
  color: #5eead4;
}

.page-banner h1 {
  margin: 0 0 12px;
  font-size: clamp(1.9rem, 4vw, 2.85rem);
  letter-spacing: -0.03em;
  line-height: 1.12;
  max-width: var(--prose-w);
  color: #ffffff;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.42);
}

.page-banner-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 18px;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: rgba(241, 245, 249, 0.88);
}

.page-banner-meta a {
  color: #5eead4;
}

.page-banner-meta code {
  background: rgba(11, 18, 26, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.18);
  padding: 1px 6px;
  border-radius: 5px;
  color: #f8fafc;
}

.prose-wrap {
  padding: 48px 0 72px;
}

.prose {
  max-width: var(--prose-w);
  font-size: 1.05rem;
  line-height: 1.75;
}

.prose h2 {
  margin: 2.2em 0 0.7em;
  font-size: 1.48rem;
  letter-spacing: -0.02em;
  line-height: 1.25;
  padding-top: 0.4em;
  border-top: 1px solid var(--border);
}

.prose h2:first-child {
  margin-top: 0;
  border-top: none;
  padding-top: 0;
}

.prose h3 {
  margin: 1.7em 0 0.5em;
  font-size: 1.18rem;
  letter-spacing: -0.015em;
}

.prose p {
  margin: 0 0 1.2em;
  color: var(--text);
}

.prose ul, .prose ol {
  margin: 0 0 1.3em;
  padding-left: 1.35em;
}

.prose li {
  margin-bottom: 0.55em;
}

.prose strong {
  color: var(--text);
  font-weight: 700;
}

.prose blockquote {
  margin: 1.5em 0;
  padding: 12px 18px;
  border-left: 3px solid var(--accent);
  background: var(--bg-elevated);
  border-radius: 0 10px 10px 0;
  color: var(--text-muted);
}

.prose code {
  font-family: var(--font-mono);
  font-size: 0.88em;
  background: var(--bg-subtle);
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid var(--border);
  overflow-wrap: anywhere;
}

.prose a {
  overflow-wrap: anywhere;
}

.prose pre {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px 18px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  max-width: 100%;
  margin: 1.4em 0;
}

.prose pre code {
  background: transparent;
  border: none;
  padding: 0;
  font-size: 0.86rem;
  line-height: 1.55;
}

.prose hr {
  border: none;
  border-top: 1px solid var(--border);
  margin: 2.2em 0;
}

.source-callout {
  margin-top: 40px;
  padding: 16px 20px;
  border-radius: 12px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  font-size: 0.92rem;
  color: var(--text-muted);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
}

/* Footer */
.site-footer {
  border-top: 1px solid var(--border);
  padding: 36px 0 48px;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px 24px;
  align-items: center;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-family: var(--font-mono);
  font-size: 0.82rem;
}

.footer-links a {
  color: var(--text-muted);
}

.footer-links a:hover {
  color: var(--accent);
}

/* Mobile Architecture Flow (shown on narrow screens instead of wide SVG) */
.arch-mobile {
  display: none;
  flex-direction: column;
  gap: 10px;
}

.arch-step {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.arch-step-accent {
  border-color: var(--accent);
}

.arch-step-title {
  margin: 0;
  font-size: 1.06rem;
  font-weight: 700;
}

.arch-step-code {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--text-muted);
  line-height: 1.5;
  margin: 4px 0 0;
}

.arch-arrow {
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--accent);
  line-height: 1;
}

.arch-consumers {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
}

.arch-consumer {
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 12px;
}

.arch-consumer strong {
  display: block;
  font-size: 0.92rem;
}

.arch-consumer span {
  font-size: 0.84rem;
  color: var(--text-muted);
}

/* Mobile responsive rules */
@media (max-width: 720px) {
  .header-inner {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    padding: 10px 0 12px;
  }

  .nav {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    gap: 4px;
    padding-bottom: 2px;
  }

  .nav::-webkit-scrollbar {
    display: none;
  }

  .nav a,
  .theme-btn {
    white-space: nowrap;
    flex-shrink: 0;
    padding: 7px 10px;
    font-size: 0.88rem;
  }

  .arch-box {
    display: none;
  }

  .arch-mobile {
    display: flex;
  }
}

@media (max-width: 640px) {
  .wrap {
    padding: 0 18px;
  }

  .hero {
    padding: 40px 0 36px;
  }

  .hero-brand-row {
    gap: 12px;
    margin-bottom: 16px;
  }

  .hero-logo {
    width: 46px;
    height: 46px;
    border-radius: 12px;
  }

  .eyebrow {
    font-size: 0.7rem;
    line-height: 1.35;
    padding: 6px 10px;
    border-radius: 10px;
  }

  .hero h1 {
    font-size: clamp(1.95rem, 8.5vw, 2.5rem);
    margin-bottom: 14px;
  }

  .hero-lead {
    font-size: 1.02rem;
    margin-bottom: 24px;
  }

  .cta-row {
    gap: 10px;
  }

  .btn {
    padding: 10px 15px;
    font-size: 0.92rem;
    min-height: 44px;
  }

  .section {
    padding: 44px 0;
  }

  .card {
    padding: 18px;
  }

  .essay-row {
    padding: 16px 18px;
  }

  .page-banner {
    padding: 36px 0 28px;
  }

  .prose-wrap {
    padding: 32px 0 56px;
  }

  .prose {
    font-size: 1rem;
  }

  .site-footer {
    padding: 28px 0 40px;
  }

  .footer-links {
    gap: 12px 16px;
  }
}
`;

const THEME_SCRIPT = `<script>
(function(){
  var s = localStorage.getItem('wow-theme');
  if (s === 'light' || s === 'dark') document.documentElement.setAttribute('data-theme', s);
})();
</script>`;

const THEME_TOGGLE_SCRIPT = `<script>
document.addEventListener('click', function(e) {
  var btn = e.target.closest('[data-theme-toggle]');
  if (!btn) return;
  var cur = document.documentElement.getAttribute('data-theme');
  var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  var next = cur ? (cur === 'dark' ? 'light' : 'dark') : (prefersLight ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('wow-theme', next);
});
</script>`;

function renderLayout({ title, description, canonicalPath, canonicalUrlOverride, activeNav, rawMdPath, bodyHtml }) {
  const fullTitle = title === SITE_TITLE ? SITE_TITLE : `${title} — ${SITE_TITLE}`;
  const canonicalUrl = canonicalUrlOverride || `${SITE_URL}${canonicalPath}`;

  const navItem = (href, label, key, extraClass = '') => {
    const current = activeNav === key ? ' aria-current="page"' : '';
    const cls = extraClass ? ` class="${extraClass}"` : '';
    return `<a href="${href}"${current}${cls}>${label}</a>`;
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <link rel="icon" type="image/jpeg" href="/logo.jpg">
  <link rel="apple-touch-icon" href="/logo.jpg">
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(SITE_TITLE)} RSS" href="/rss.xml">
  <link rel="alternate" type="text/vcard" title="${escapeHtml(SITE_TITLE)} vCard" href="/identity.vcf">
  ${SOCIAL_LINKS.map((s) => `<link rel="me" href="${escapeHtml(s.url)}">`).join('\n  ')}
  ${rawMdPath ? `<link rel="alternate" type="text/markdown" title="Markdown source" href="${escapeHtml(rawMdPath)}">` : ''}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:site_name" content="${escapeHtml(SITE_TITLE)}">
  <meta property="og:image" content="${SITE_URL}/logo.jpg">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${SITE_URL}/logo.jpg">
  <link rel="stylesheet" href="/styles.css">
  ${THEME_SCRIPT}
</head>
<body>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/">
        <img src="/logo.jpg" alt="Wide Open Web smiley logo" class="brand-mark" width="32" height="32">
        <span>Wide Open Web</span>
        <span class="brand-tag">WOW</span>
      </a>
      <nav class="nav" aria-label="Primary">
        ${navItem('/manifesto/', 'Manifesto', 'manifesto')}
        ${navItem('/stack/', 'Stack', 'stack')}
        ${navItem('/spec/', 'Spec', 'spec')}
        ${navItem('/feed/', 'Feed', 'feed')}
        <a href="${GITHUB_ORG}" target="_blank" rel="noopener">GitHub ↗</a>
        <a href="/llms.txt" class="nav-mono">llms.txt</a>
        <button type="button" class="theme-btn" data-theme-toggle aria-label="Toggle light or dark theme">◐</button>
      </nav>
    </div>
  </header>

  <main>
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div>
        <strong>Wide Open Web</strong> — Pure static HTML &amp; Markdown. Zero frameworks.
      </div>
      <div class="footer-links">
        <a href="/manifesto.md">manifesto.md</a>
        <a href="/stack.md">stack.md</a>
        <a href="/spec.md">spec.md</a>
        <a href="/identity.vcf">identity.vcf</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/rss.xml">rss.xml</a>
        ${SOCIAL_LINKS.map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener me">${escapeHtml(s.label)}</a>`).join('\n        ')}
      </div>
    </div>
  </footer>
  ${THEME_TOGGLE_SCRIPT}
</body>
</html>
`;
}

async function hydrateRefMarkdown(folder, refRaw) {
  if (refRaw) {
    try {
      const res = await fetch(refRaw, { headers: { 'User-Agent': 'wideopenweb-static-build' } });
      if (res.ok) return await res.text();
    } catch {
      // Fall through to local sibling repo fallback for offline builds
    }
  }
  const siblingPath = path.resolve(ROOT, '..', 'benlackey', 'posts', folder, 'README.md');
  if (fs.existsSync(siblingPath)) {
    return fs.readFileSync(siblingPath, 'utf8');
  }
  return null;
}

async function loadFeedPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const entries = fs
    .readdirSync(POSTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory());

  const posts = [];
  for (const dir of entries) {
    const folder = dir.name;
    const readmePath = path.join(POSTS_DIR, folder, 'README.md');
    if (!fs.existsSync(readmePath)) continue;

    const stubRaw = fs.readFileSync(readmePath, 'utf8');
    const { meta, body: stubBody } = parseMeta(stubRaw);
    const slug = slugifyFolder(folder);
    const ref = meta.ref || '';
    const refRaw = meta['ref-raw'] || '';
    const refSite = meta['ref-site'] || (ref ? new URL(ref).hostname : '');
    const refAuthor = meta['ref-author'] || '';

    let sourceMd = stubBody.trim();
    if (refRaw) {
      const fetched = await hydrateRefMarkdown(folder, refRaw);
      if (fetched) {
        const parsedFetched = parseMeta(fetched);
        const rawBase = refRaw.slice(0, refRaw.lastIndexOf('/'));
        sourceMd = rewriteRelativeAssets(parsedFetched.body, rawBase);
      }
    }

    const titleMatch = sourceMd.match(/^#\s+(.+)$/m);
    const title = meta.title || (titleMatch ? titleMatch[1].trim() : folder);
    const date = meta.date || '';
    const summary = meta.summary || '';
    const bodyWithoutH1 = stripLeadingH1(sourceMd).trim();
    const html = bodyWithoutH1
      ? marked.parse(bodyWithoutH1)
      : summary
        ? `<p>${escapeHtml(summary)}</p>`
        : '';

    posts.push({
      folder,
      slug,
      title,
      date,
      summary,
      ref,
      refRaw,
      refSite,
      refAuthor,
      isRef: Boolean(ref),
      readingTime: estimateReadingTime(bodyWithoutH1 || summary),
      markdown: sourceMd,
      html,
      feedAnchor: `/feed/#${slug}`,
      urlPath: `/feed/${slug}/`,
      canonicalUrl: ref || `${SITE_URL}/feed/${slug}/`,
      mdPath: refRaw || `/feed/${slug}.md`,
    });
  }

  posts.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  return posts;
}

function renderHome(essays) {
  const repoCards = REPOS.map(
    (r) => `
      <a class="card card-link" href="${escapeHtml(r.url)}" target="_blank" rel="noopener">
        <div class="repo-top">
          <span class="repo-name">wideopenweb/${escapeHtml(r.name)}</span>
          <span class="pill ${r.badge === 'ACTIVE' ? 'pill-active' : ''}">${escapeHtml(r.badge)}</span>
        </div>
        <div class="repo-role">${escapeHtml(r.role)}</div>
        <p>${escapeHtml(r.description)}</p>
        <div class="card-foot">
          <span>View repo ↗</span>
        </div>
      </a>`
  ).join('\n');

  const liveCards = LIVE_EXAMPLES.map(
    (ex) => `
      <div class="card">
        <div class="repo-top">
          <span class="repo-name">${escapeHtml(ex.title)}</span>
          <span class="pill pill-active">LIVE</span>
        </div>
        <div class="repo-role">${escapeHtml(ex.subtitle)}</div>
        <p>${escapeHtml(ex.description)}</p>
        <div class="card-foot">
          <a href="${escapeHtml(ex.url)}" target="_blank" rel="noopener">Visit site ↗</a>
          <a href="${escapeHtml(ex.repoUrl)}" target="_blank" rel="noopener">Source repo ↗</a>
        </div>
      </div>`
  ).join('\n');

  const essayRows = essays
    .map(
      (e) => `
      <article class="essay-row">
        <div class="essay-meta">
          <span>${escapeHtml(formatDate(e.date))}</span>
          <span>·</span>
          <span>${escapeHtml(e.readingTime)}</span>
          ${e.isRef ? `<span>·</span><a href="${escapeHtml(e.ref)}" target="_blank" rel="noopener">${escapeHtml(e.refSite)} ↗</a>` : ''}
        </div>
        <h3 class="essay-title"><a href="${escapeHtml(e.feedAnchor)}">${escapeHtml(e.title)}</a></h3>
        <p class="essay-summary">${escapeHtml(e.summary)}</p>
      </article>`
    )
    .join('\n');

  return `
  <div class="scenic-zone scenic-zone-mountains">
    <section class="hero">
      <div class="wrap hero-inner">
        <div class="hero-brand-row">
          <img src="/logo.jpg" alt="Wide Open Web smiley logo" class="hero-logo" width="56" height="56">
          <div class="eyebrow"><span class="eyebrow-dot"></span>STATIC HTML · GIT · MARKDOWN · OPEN PROTOCOLS</div>
        </div>
        <h1>${escapeHtml(SITE_TAGLINE)}</h1>
        <p class="hero-lead">
          Wide Open Web (WOW) is an attempt to reimagine the components of the internet that turned into mind-rotting walled gardens as open, portable utilities — something like GNU for the social web.
        </p>
        <div class="cta-row">
          <a class="btn btn-primary" href="/manifesto/">Read the Manifesto</a>
          <a class="btn" href="/stack/">Explore the Stack</a>
          <a class="btn btn-ghost" href="/llms.txt">GET /llms.txt</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="section-label">Core Principles</p>
            <h2>Built for agency, not engagement traps</h2>
          </div>
        </div>
        <div class="grid-3">
          <div class="card">
            <span class="card-num">01 / DECENTRALIZATION</span>
            <h3>No single point of enshittification</h3>
            <p>Your writing lives in a portable git repository you own. No CEO, platform pivot, or moderation mob can erase your archive or trap your audience behind a wall.</p>
          </div>
          <div class="card">
            <span class="card-num">02 / NO E-DRUGS</span>
            <h3>Feeds that make you better, not worse</h3>
            <p>Follow the people you actually want to read, chronologically or with open ranking software you control — not an addictive slot machine engineered to strip your attention span.</p>
          </div>
          <div class="card">
            <span class="card-num">03 / STATIC &amp; OPEN</span>
            <h3>Readable by humans and AI alike</h3>
            <p>Clean static HTML, deep links, RSS, and raw Markdown files. Archivable by the Internet Archive and natively ingestible by AI agents. Enable open access — don't fight it.</p>
          </div>
        </div>
      </div>
    </section>
  </div>

  <div class="scenic-zone scenic-zone-lake">
    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="section-label">Architecture</p>
            <h2>Boring, proven primitives</h2>
            <p class="section-sub">No blockchain required. Git gives you a distributed, versioned filesystem; Markdown and HTML keep content readable forever; DNS gives you an address you control.</p>
          </div>
          <a href="/stack/">Full architecture →</a>
        </div>
        <div class="arch-box">
          ${ARCHITECTURE_SVG}
        </div>
        <div class="arch-mobile" aria-label="Wide Open Web architecture flow">
          <div class="arch-step">
            <span class="card-num">01 / AUTHORING</span>
            <h3 class="arch-step-title">Portable Git Repo</h3>
            <div class="arch-step-code">posts/261124 - WOW/README.md + photos.jpeg</div>
            <p class="essay-summary">Versioned · Forkable · Yours</p>
          </div>
          <div class="arch-arrow" aria-hidden="true">↓</div>
          <div class="arch-step arch-step-accent">
            <span class="card-num">02 / STATIC BUILD</span>
            <h3 class="arch-step-title">Zero-Lock-In Output</h3>
            <div class="arch-step-code">index.html · raw .md · /llms.txt · rss.xml · vCard</div>
            <p class="essay-summary">GitHub Pages · Any Host · Device</p>
          </div>
          <div class="arch-arrow" aria-hidden="true">↓</div>
          <div class="arch-step">
            <span class="card-num">03 / OPEN CONSUMPTION</span>
            <div class="arch-consumers">
              <div class="arch-consumer">
                <strong>Humans &amp; Open Readers</strong>
                <span>Chronological feeds, zero e-drugs</span>
              </div>
              <div class="arch-consumer">
                <strong>AI Agents &amp; Archivers</strong>
                <span>Clean HTML, Markdown &amp; llms.txt</span>
              </div>
              <div class="arch-consumer">
                <strong>Cross-Instance Reply Graph</strong>
                <span>Posts &amp; replies as linked nodes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="section-label">The WOW Stack</p>
            <h2>Modular open-source utilities</h2>
            <p class="section-sub">Small, independent repositories under <a href="${GITHUB_ORG}" target="_blank" rel="noopener">github.com/wideopenweb</a>.</p>
          </div>
        </div>
        <div class="grid-3">
          ${repoCards}
        </div>
      </div>
    </section>
  </div>

  <div class="scenic-zone scenic-zone-river">
    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="section-label">In the Wild</p>
            <h2>Sites running the WOW format</h2>
          </div>
        </div>
        <div class="grid-2">
          ${liveCards}
        </div>
      </div>
    </section>
  </div>

  <div class="scenic-zone scenic-zone-ocean">
    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="section-label">WOW Feed</p>
            <h2>The thinking behind Wide Open Web</h2>
            <p class="section-sub">A scrollable WOW feed hydrated from lightweight references to canonical posts on <a href="https://benlackey.com" target="_blank" rel="noopener">benlackey.com</a>.</p>
          </div>
          <a href="/feed/">Open feed →</a>
        </div>
        <div class="essay-list">
          ${essayRows}
        </div>
      </div>
    </section>
  </div>
  `;
}

function renderProsePage({ eyebrow, title, subtitle, mdPath, sourceUrl, bannerClass = '', htmlContent }) {
  const zoneClass = bannerClass.includes('ocean')
    ? 'scenic-zone-ocean'
    : bannerClass.includes('meadow')
      ? 'scenic-zone-meadow'
      : 'scenic-zone-mountains';
  return `
  <div class="scenic-zone ${zoneClass}">
    <section class="page-banner ${escapeHtml(bannerClass)}">
      <div class="wrap">
        <p class="section-label">${escapeHtml(eyebrow)}</p>
        <h1>${escapeHtml(title)}</h1>
        <div class="page-banner-meta">
          ${subtitle ? `<span>${escapeHtml(subtitle)}</span>` : ''}
          ${mdPath ? `<a href="${escapeHtml(mdPath)}">View raw Markdown (${escapeHtml(mdPath)})</a>` : ''}
          ${sourceUrl ? `<a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener">Original on benlackey.com ↗</a>` : ''}
        </div>
      </div>
    </section>
    <section class="prose-wrap">
      <div class="wrap">
        <div class="prose-card">
          <article class="prose">
            ${htmlContent}
            ${
              sourceUrl
                ? `<div class="source-callout">
                    <span>Originally published on <a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener">benlackey.com</a>.</span>
                    <a href="${escapeHtml(mdPath)}">Download raw Markdown</a>
                  </div>`
                : ''
            }
          </article>
        </div>
      </div>
    </section>
  </div>
  `;
}

function renderEssaysIndex(posts) {
  const cards = posts
    .map((p) => {
      const titleHref = p.isRef ? p.ref : p.urlPath;
      const titleAttrs = p.isRef ? ' target="_blank" rel="noopener"' : '';
      const badge = p.isRef
        ? `<span class="pill pill-active">LINKED · ${escapeHtml(p.refSite)}</span>`
        : `<span class="pill">ORIGINAL</span>`;

      return `
      <article class="feed-card" id="${escapeHtml(p.slug)}">
        <div class="feed-card-head">
          <div class="feed-provenance">
            ${badge}
            ${p.refAuthor ? `<span>${escapeHtml(p.refAuthor)}</span><span>·</span>` : ''}
            <span>${escapeHtml(formatDate(p.date))}</span>
            <span>·</span>
            <span>${escapeHtml(p.readingTime)}</span>
          </div>
          <a href="#${escapeHtml(p.slug)}">#${escapeHtml(p.slug)}</a>
        </div>
        <h2 class="feed-card-title"><a href="${escapeHtml(titleHref)}"${titleAttrs}>${escapeHtml(p.title)}</a></h2>
        <div class="feed-body prose">
          ${p.html}
        </div>
        <div class="feed-card-foot">
          <span>${p.isRef ? `Canonical post lives on ${escapeHtml(p.refSite)}` : 'Published on wideopenweb.com'}</span>
          <div class="feed-card-links">
            ${p.isRef ? `<a href="${escapeHtml(p.ref)}" target="_blank" rel="noopener">Canonical post ↗</a>` : ''}
            ${p.refRaw ? `<a href="${escapeHtml(p.refRaw)}" target="_blank" rel="noopener">Source .md ↗</a>` : `<a href="${escapeHtml(p.mdPath)}">Raw .md</a>`}
          </div>
        </div>
      </article>`;
    })
    .join('\n');

  return `
  <div class="scenic-zone scenic-zone-ocean">
    <section class="page-banner banner-ocean">
      <div class="wrap">
        <p class="section-label">WOW Feed · Curated Stream</p>
        <h1>Wide Open Web Feed</h1>
        <div class="page-banner-meta">
          <span>Scrollable feed hydrated from lightweight <code>posts/</code> references to canonical WOW posts</span>
          <a href="/feed/feed.json">feed.json</a>
          <a href="/rss.xml">rss.xml</a>
          <a href="https://github.com/wideopenweb/wideopenweb.github.io/tree/main/posts" target="_blank" rel="noopener">posts/ on GitHub ↗</a>
        </div>
      </div>
    </section>
    <section class="prose-wrap">
      <div class="wrap">
        <div class="feed-stream">
          ${cards}
        </div>
      </div>
    </section>
  </div>
  `;
}

function buildJsonFeed(posts) {
  return JSON.stringify(
    {
      version: 'https://jsonfeed.org/version/1.1',
      title: `${SITE_TITLE} — Feed`,
      home_page_url: `${SITE_URL}/feed/`,
      feed_url: `${SITE_URL}/feed/feed.json`,
      description: SITE_DESCRIPTION,
      items: posts.map((p) => ({
        id: p.canonicalUrl,
        url: p.canonicalUrl,
        title: p.title,
        summary: p.summary,
        date_published: p.date ? `${p.date}T12:00:00Z` : undefined,
        authors: p.refAuthor ? [{ name: p.refAuthor, url: p.refSite ? `https://${p.refSite}` : undefined }] : undefined,
        _wow: {
          type: p.isRef ? 'reference' : 'original',
          ref: p.ref || null,
          ref_raw: p.refRaw || null,
          ref_site: p.refSite || null,
          feed_anchor: `${SITE_URL}${p.feedAnchor}`,
        },
      })),
    },
    null,
    2
  );
}

function buildIdentityVcard() {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:4.0',
    'FN:Wide Open Web (WOW)',
    'ORG:Wide Open Web',
    'KIND:organization',
    `URL:${SITE_URL}`,
    `PHOTO;MEDIATYPE=image/jpeg:${SITE_URL}/logo.jpg`,
    `NOTE:${SITE_DESCRIPTION}`,
    ...SOCIAL_LINKS.map((s) => `URL;TYPE=${s.id}:${s.url}`),
    'END:VCARD',
    '',
  ];
  return lines.join('\r\n');
}

function buildLlmsTxt(essays) {
  const essayLines = essays
    .map((e) => {
      const target = e.refRaw || `${SITE_URL}${e.mdPath}`;
      const originNote = e.isRef ? ` (canonical: ${e.ref})` : '';
      return `- [${e.title}](${target}): ${e.summary}${originNote}`;
    })
    .join('\n');

  const repoLines = REPOS.map(
    (r) => `- [wideopenweb/${r.name}](${r.url}): ${r.description}`
  ).join('\n');

  return `# Wide Open Web (WOW)

> ${SITE_DESCRIPTION}

## Core Pages (Markdown)
- [Manifesto](${SITE_URL}/manifesto.md): Core principles (Decentralization, No E-Drugs, Static & Open), posts-as-graphs, what's still working vs. busted, and the long-term vision.
- [The WOW Stack & Architecture](${SITE_URL}/stack.md): Overview of the wideopenweb repositories, the WOW Feed git folder convention, live examples, and roadmap.
- [Draft Spec: Nodes, Replies, Custody & Auth](${SITE_URL}/spec.md): Unified post/comment node format, custodial-by-default/sovereign-on-opt-in replies, and WOWA stateless multi-provider auth.

## Essays (Markdown)
${essayLines}

## Open-Source Repositories
${repoLines}

## Live Examples
- [benlackey.com](https://benlackey.com) (source: https://github.com/benofben/benlackey)
- [jrucs.com/feed](https://jrucs.com/feed) (source: https://github.com/jrucs/jrucs-feed)
- [baysidetrails.org/feed](https://baysidetrails.org/feed/) (source: https://github.com/benofben/baysidetrails)
- [wideopenweb.com/feed](https://wideopenweb.com/feed/) (source: https://github.com/wideopenweb/wideopenweb.github.io)
`;
}

function buildRss(essays) {
  const items = essays
    .map((e) => {
      const pubDate = e.date ? new Date(`${e.date}T12:00:00Z`).toUTCString() : new Date().toUTCString();
      const link = e.canonicalUrl;
      return `    <item>
      <title>${escapeXml(e.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <description>${escapeXml(e.summary)}</description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${SITE_URL}/</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}

function buildSitemap(essays) {
  const urls = [
    `${SITE_URL}/`,
    `${SITE_URL}/manifesto/`,
    `${SITE_URL}/stack/`,
    `${SITE_URL}/spec/`,
    `${SITE_URL}/feed/`,
    ...essays.map((e) => `${SITE_URL}${e.urlPath}`),
  ];

  const entries = urls
    .map((u) => `  <url><loc>${escapeXml(u)}</loc></url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

async function main() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  ensureDir(DIST_DIR);

  const essays = await loadFeedPosts();
  const manifestoMd = fs.readFileSync(path.join(CONTENT_DIR, 'manifesto.md'), 'utf8');
  const stackMd = fs.readFileSync(path.join(CONTENT_DIR, 'stack.md'), 'utf8');
  const specMd = fs.readFileSync(path.join(CONTENT_DIR, 'spec.md'), 'utf8');

  // Assets & config
  writeOut('styles.css', CSS);
  fs.copyFileSync(path.join(ASSETS_DIR, 'logo.jpg'), path.join(DIST_DIR, 'logo.jpg'));
  const bgSrcDir = path.join(ASSETS_DIR, 'bg');
  if (fs.existsSync(bgSrcDir)) {
    const bgDistDir = path.join(DIST_DIR, 'bg');
    ensureDir(bgDistDir);
    for (const file of fs.readdirSync(bgSrcDir)) {
      if (/\.(jpe?g|png|webp)$/i.test(file)) {
        fs.copyFileSync(path.join(bgSrcDir, file), path.join(bgDistDir, file));
      }
    }
  }
  writeOut('CNAME', fs.readFileSync(path.join(ROOT, 'CNAME'), 'utf8'));
  writeOut('.nojekyll', '');

  // Raw Markdown mirrors for AI & open consumption
  writeOut('manifesto.md', manifestoMd);
  writeOut('stack.md', stackMd);
  writeOut('spec.md', specMd);
  for (const e of essays) {
    if (!e.isRef) {
      writeOut(`feed/${e.slug}.md`, e.markdown);
    }
  }

  // Home
  writeOut(
    'index.html',
    renderLayout({
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      canonicalPath: '/',
      activeNav: 'home',
      rawMdPath: '/llms.txt',
      bodyHtml: renderHome(essays),
    })
  );

  // Manifesto
  writeOut(
    'manifesto/index.html',
    renderLayout({
      title: 'Manifesto',
      description:
        'Why we need to drag the web back from walled gardens: decentralization, no e-drugs, static HTML & Markdown, and posts as graphs.',
      canonicalPath: '/manifesto/',
      activeNav: 'manifesto',
      rawMdPath: '/manifesto.md',
      bodyHtml: renderProsePage({
        eyebrow: 'Manifesto',
        title: 'The Wide Open Web Manifesto',
        subtitle: 'Reclaiming the Bazaar from the walled gardens',
        mdPath: '/manifesto.md',
        htmlContent: marked.parse(stripLeadingH1(manifestoMd)),
      }),
    })
  );

  // Stack
  writeOut(
    'stack/index.html',
    renderLayout({
      title: 'The WOW Stack',
      description:
        'Modular open-source repositories under github.com/wideopenweb, the WOW Feed git folder convention, live sites, and roadmap.',
      canonicalPath: '/stack/',
      activeNav: 'stack',
      rawMdPath: '/stack.md',
      bodyHtml: renderProsePage({
        eyebrow: 'Architecture & Repos',
        title: 'The WOW Stack & Architecture',
        subtitle: 'Open utilities built on git, Markdown, HTML, vCard, and DNS',
        mdPath: '/stack.md',
        bannerClass: 'banner-ocean',
        htmlContent: marked.parse(stripLeadingH1(stackMd)),
      }),
    })
  );

  // Spec
  writeOut(
    'spec/index.html',
    renderLayout({
      title: 'Draft Spec',
      description:
        'Working specification for Wide Open Web: unified post/comment nodes, custodial-to-sovereign replies, and WOWA stateless multi-provider auth.',
      canonicalPath: '/spec/',
      activeNav: 'spec',
      rawMdPath: '/spec.md',
      bodyHtml: renderProsePage({
        eyebrow: 'Draft Spec',
        title: 'Nodes, Replies, Custody & Auth',
        subtitle: 'Working protocol notes — git-native, static-first, host-independent',
        mdPath: '/spec.md',
        htmlContent: marked.parse(stripLeadingH1(specMd)),
      }),
    })
  );

  // Feed index (/feed/)
  writeOut(
    'feed/index.html',
    renderLayout({
      title: 'Feed',
      description:
        'Scrollable Wide Open Web feed hydrated from lightweight references to canonical posts on benlackey.com.',
      canonicalPath: '/feed/',
      activeNav: 'feed',
      rawMdPath: '/llms.txt',
      bodyHtml: renderEssaysIndex(essays),
    })
  );

  // Redirect legacy /essays/ path to /feed/
  writeOut(
    'essays/index.html',
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/feed/"><link rel="canonical" href="${SITE_URL}/feed/"><title>Redirecting to /feed/</title></head><body><p>Moved to <a href="/feed/">/feed/</a>.</p></body></html>`
  );

  // Individual post permalinks (with canonical pointing to ref when linked)
  for (const e of essays) {
    writeOut(
      `feed/${e.slug}/index.html`,
      renderLayout({
        title: e.title,
        description: e.summary || SITE_DESCRIPTION,
        canonicalPath: e.urlPath,
        canonicalUrlOverride: e.canonicalUrl,
        activeNav: 'feed',
        rawMdPath: e.refRaw || e.mdPath,
        bodyHtml: renderProsePage({
          eyebrow: e.isRef ? `Linked from ${e.refSite}` : 'Post',
          title: e.title,
          subtitle: `${formatDate(e.date)} · ${e.readingTime}`,
          mdPath: e.refRaw || e.mdPath,
          sourceUrl: e.ref,
          htmlContent: e.html,
        }),
      })
    );
  }

  // 404
  writeOut(
    '404.html',
    renderLayout({
      title: 'Not Found',
      description: 'Page not found on wideopenweb.com.',
      canonicalPath: '/404.html',
      activeNav: '',
      bodyHtml: `
        <section class="page-banner">
          <div class="wrap">
            <p class="section-label">404</p>
            <h1>Page not found</h1>
            <p class="hero-lead">No walled garden here — just a missing URL. Head back to the <a href="/">home page</a>, read the <a href="/manifesto/">manifesto</a>, or check <a href="/llms.txt">/llms.txt</a>.</p>
          </div>
        </section>`,
    })
  );

  // Machine-readable feeds & maps
  writeOut('identity.vcf', buildIdentityVcard());
  writeOut('feed/feed.json', buildJsonFeed(essays));
  writeOut('llms.txt', buildLlmsTxt(essays));
  writeOut('rss.xml', buildRss(essays));
  writeOut('sitemap.xml', buildSitemap(essays));

  console.log(`Built wideopenweb.com: ${essays.length} feed posts, 4 core pages, feed.json, llms.txt, rss.xml, sitemap.xml`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
