# The WOW Stack & Architecture

Wide Open Web is organized as a modular collection of small, open-source repositories under [`github.com/wideopenweb`](https://github.com/wideopenweb). Each component tackles one piece of the walled-garden stack without forcing lock-in to the rest.

---

## Core Repositories

### 1. `wideopenweb/feed` — Open Blogging & Social Feed
- **Repository:** [github.com/wideopenweb/feed](https://github.com/wideopenweb/feed)
- **What it does:** Turns a structured git repository of Markdown posts and local images into a clean, readable web feed.
- **How it works:** Authors commit posts into `posts/YYMMDD - Title/README.md` alongside any local images. A static generator (or feed renderer) turns that repository into fast HTML, RSS, and machine-readable Markdown — hosted on GitHub Pages or any static web server.
- **Live examples:**
  - [benlackey.com](https://benlackey.com) ([source repo](https://github.com/benofben/benlackey))
  - [jrucs.com/feed](https://jrucs.com/feed) ([source repo](https://github.com/jrucs/jrucs-feed))
  - [baysidetrails.org/feed](https://baysidetrails.org/feed/) ([source repo](https://github.com/benofben/baysidetrails))
  - [wideopenweb.com/feed](https://wideopenweb.com/feed/) ([source repo](https://github.com/wideopenweb/wideopenweb.github.io/tree/main/posts))

### 2. `wideopenweb/feed-ios` — Mobile Writer, Reader & Future Node
- **Repository:** [github.com/wideopenweb/feed-ios](https://github.com/wideopenweb/feed-ios)
- **What it does:** Publishing via git works great for long-form writing on a laptop, but short posts and photos need a mobile client. `feed-ios` is designed to be a mobile writer first, then a reader, and ultimately a lightweight distributed host on the device itself.

### 3. `wideopenweb/identity` — Open Public & Private Identity
- **Repository:** [github.com/wideopenweb/identity](https://github.com/wideopenweb/identity)
- **What it does:** Explores portable identity built on simple, ubiquitous standards like **vCard**, separating *public identity* (the domain, email, and social aliases you want to share) from *private identity* (burner accounts and sensitive credentials). Strength of identity can be verified through multiple linked contact methods rather than a single corporate gatekeeper.

### 4. `wideopenweb/authentication` — Open Meta-Auth (WOWA)
- **Repository:** [github.com/wideopenweb/authentication](https://github.com/wideopenweb/authentication)
- **What it does:** Explores an open authentication wrapper across existing identity providers (GitHub, Microsoft, social logins, and independent domains) so small sites don't have to reinforce Big Tech login monopolies.

### 5. `wideopenweb/chat` — Open Messaging
- **Repository:** [github.com/wideopenweb/chat](https://github.com/wideopenweb/chat)
- **What it does:** Early exploration toward an open, portable messaging utility outside closed chat silos.

---

## The WOW Feed Convention

Anyone can start a WOW-compatible site with a plain git repository:

```text
my-site/
├── CNAME
├── identity/              # Optional avatar & vCard / profile metadata
└── posts/
    ├── 251127 - Fixing the Interweb Tubes/
    │   └── README.md
    └── 251128 - Fixing the Internet Part 2/
        ├── README.md
        └── IMG_1794.jpeg
```

Each post folder follows three simple rules:
1. Folder named `YYMMDD - Post Title` (chronological, human-readable, zero database required).
2. A `README.md` starting with `# Title` (and an optional `<!-- date: YYYY-MM-DDTHH:MM:SS-08:00 -->` comment for exact timestamps).
3. Local images stored right next to `README.md` so the post is completely self-contained and portable across git hosts (GitHub, GitLab, Codeberg, or your own server).

---

## Roadmap

Drawn from the open issues and essays across the project:

1. **Static-First Feeds & Previews** — Clean static HTML, WebP media optimization, OpenGraph cards, RSS, and `llms.txt` / raw `.md` endpoints.
2. **Intermingled Feeds** — Subscribe to multiple independent WOW repos and read them in a unified chronological (or user-customized) stream.
3. **Graph Replies Across Instances** — Break down the post/comment barrier so replies live as linked nodes on each author's own repo.
4. **Walled-Garden Bridges** — Pull historical posts out of closed platforms (Facebook, etc.) into portable git repos, and optionally cross-post back to help friends migrate out.
5. **Mobile Clients (`feed-ios` & Android)** — Frictionless photo and short-form posting straight to git.
6. **Git Host Independence & Distributed Hosting** — Avoid deep lock-in to proprietary GitHub features so repos stay trivially portable to any git host or self-hosted device.
