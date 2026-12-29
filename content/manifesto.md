# The Wide Open Web Manifesto

This isn't the future we were promised.

In the late 1990s, cyber-utopianism held a simple premise: open protocols and public web pages would let anyone publish, link, and talk to anyone else. Instead, the walls went up around the gardens. Public pages made of static plain text were replaced by dynamically generated gunk hidden behind authentication. We moved from the Bazaar to a handful of carefully crafted company towns designed to extract maximum value from tenants who can never leave.

**Wide Open Web (WOW)** is an attempt to drag the web back from those walled gardens — reimagining the social layer of the internet as a collection of open, portable utilities, much like GNU did for the operating system.

---

## Three Core Principles

### 1. Decentralization
No single platform, CEO, or moderation mob should be able to torpedo a network, deplatform a voice, or pull the rug via enshittification. Your content should live in a portable repository you control. If someone chooses to censor their own instance, that is their right — and everyone else can still reply on theirs.

### 2. No E-Drugs
Traditional broadcast media was ad-supported, too, but social media crossed a different line: consuming the product actively makes you worse. Algorithmic feeds are engineered to strip your attention span, erode critical thinking, and trap you in outrage echo chambers. Reddit already proved you do not need an addictive short-form video slot machine to sustain a network. By default, a feed should simply be chronological updates from the people you chose to follow — and if you want an algorithm, it should be open software that *you* control.

### 3. Static and Open (Human + AI Native)
Especially in the era of AI, static sites matter more than ever. Dynamic, login-walled pages break deep linking, defeat the Internet Archive, and lock human knowledge behind proprietary apps. Publishing rendered HTML alongside clean Markdown makes every post durable, forkable, deep-linkable, and directly readable by both humans and the AI agents people increasingly use to navigate information. Enable it — don't fight it.

---

## Posts as Graphs, Not Silos

Most platforms enforce an artificial hierarchy between a *post* and a *comment*, trapping the conversation inside the host's database.

WOW explores breaking down that barrier: treating posts and replies simply as **nodes and relationships** in an open graph that can span across independent sites and instances.

- You publish a node on your own site.
- Someone else replies on theirs, linking back to your canonical URL.
- Open crawlers and readers can assemble the conversation graph across instances, weighting signal using transparent, user-chosen heuristics — blending ideas like Ray Dalio's believability-weighted decision making and Cory Doctorow's Whuffie score, rather than opaque engagement bait.

---

## What's Still Working

Before inventing anything new, it pays to look at the pieces of the stack that survived the walled-garden era intact:

- **Linux** — Portable, open, and resilient. Even massive corporate acquisitions haven't broken it.
- **HTML & Markdown** — Under mountains of obfuscated JavaScript, HTML is still hanging in there. Markdown brought back human-readable conciseness.
- **DNS** — Despite a polluted namespace, anyone can still register a domain, point custom records, and own an address on the internet.
- **git** — Built for version control, git turned out to be something much bigger: a distributed, cryptographically versioned, truly portable database. You can clone a repo and take your entire history anywhere.
- **vCard** — Simple, unglamorous, and so universally supported that Apple, Google, and everyone else still grudgingly honor it. A surprisingly practical foundation for portable identity.

---

## What's Busted

- **NAT & Dynamic IPs** — Every internet participant used to be a peer capable of serving content. NAT and IPv4 scarcity turned everyone into passive clients behind non-routable addresses, breaking the original peer-to-peer architecture.
- **Locked-Down Mobile OSes** — The phone in your pocket is vastly more powerful than early web servers, yet restrictive OS policies and the DMCA keep you from freely running background services on hardware you own.
- **Centralized Email** — Major providers used spam filtering to quietly monopolize mail delivery, blocking small independent servers and starving end-to-end encryption because encrypted mail can't be mined for ads.
- **Login Lock-In (Auth & Auth)** — "Sign in with Google" and "Sign in with Facebook" extend walled gardens across the rest of the web, turning authentication itself into a tracking funnel.
- **Broken Deep Linking & Unarchivable Pages** — State-heavy, auth-gated apps mean you can no longer reliably link to an idea, trace who responded to it, or preserve a shared public record.

---

## Why Not Blockchain / Web3?

Web3 diagnosed some of the right problems, then started with a hammer — crypto — and went looking for nails. Blockchains are poorly suited for publishing, social graphs, or high-volume everyday interaction. We don't need speculative tokens to reclaim the web. We already have boring, battle-tested primitives: **git, Markdown, HTML, RSS, vCard, and DNS**.

---

## The Long-Term Vision

Start practical, grow distributed:

1. **Today (Git-backed Static Feeds):** Authors commit Markdown and photos to a portable git repository. A lightweight static build renders fast HTML, RSS, and Markdown endpoints hosted on GitHub Pages or any static host.
2. **Bridges Out of the Walled Gardens:** Open import/export tools let you pull your history out of closed platforms and optionally cross-post back into them to draw friends out to the open web.
3. **Reader & Graph Layer:** Subscribe to friends' feeds chronologically or with your own open ranking rules, and link replies across domains.
4. **Edge & Device Hosting:** Ultimately, mobile apps and personal devices serve your website, feed, and identity directly from hardware you own — returning the internet to a network of peers.

*Synthesized from [Fixing the Interweb Tubes](/essays/#251127-fixing-the-interweb-tubes), [Fixing the Internet, Part 2](/essays/#251128-fixing-the-internet-part-2), and [Decentralization, E-Drugs, and the Static Web](/essays/#261124-wow) on [benlackey.com](https://benlackey.com).*
