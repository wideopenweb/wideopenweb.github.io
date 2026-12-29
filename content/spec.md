# WOW Draft Spec: Nodes, Replies, Custody & Auth

*Working specification for the Wide Open Web (WOW) data model. Designed to stay 100% git-native, static-first, and portable across hosts.*

---

## 1. Unified Node Format (Post = Comment)

WOW does not separate **posts** from **comments**. Both are plain Markdown files with lightweight HTML-comment metadata headers:

```markdown
<!-- id: 01JGK7X9Q2M4N8P6R1S3T5V7W9 -->
<!-- author: mailto:alice@example.com -->
<!-- date: 2026-12-28T17:15:00-08:00 -->
<!-- reply-to: https://benlackey.com/posts/261124-wow/ -->
<!-- custody: https://benlackey.com -->

Great point on static HTML for AI crawlers...
```

### Core Fields
- **`id`** *(required)* — Globally unique, immutable identifier (ULID recommended so IDs are chronologically sortable without a central coordinator).
- **`author`** *(required)* — Identifier for the writer: a domain/vCard URI (`https://alice.com`), a verified provider handle (`github:alice`), or an email/pseudonym before they join WOW.
- **`date`** *(required)* — ISO-8601 timestamp with timezone offset.
- **`reply-to`** *(optional)* — Canonical URL (or `id`) of the parent node. Top-level posts omit this; replies include it. Additional typed edges (e.g., `cites`, `endorses`) can follow the same pattern.
- **`custody`** *(optional)* — Domain/repo currently hosting the file. Defaults to the repo the file lives in.
- **`canonical`** *(optional)* — Pointer to the authoritative location once a custodial node has been claimed by its author.

---

## 2. Custodial-by-Default, Sovereign-on-Opt-In

To avoid forcing casual commenters to set up a git repo before they can participate, WOW splits **authorship** from **custody**:

1. **Before joining WOW (Custodial Mode):**
   - A reader authenticates via WOWA (GitHub, Google, Microsoft, Facebook, or email) and submits a reply on a host site (e.g., `benlackey.com`).
   - The host stores the reply as a standard WOW Markdown node (e.g., `replies/<post-slug>/<id>.md`) with `custody: https://benlackey.com`.
   - The host's static build renders it directly into HTML and raw Markdown alongside the post.

2. **When the user joins WOW (Claim & Pull):**
   - The user creates their own WOW repo (`alice.com`) and proves control of the identity attached to their custodial replies.
   - A `wow claim` tool copies all matching nodes into their own repo, updating `author` and `custody` to `https://alice.com` while **keeping the original `id` and `reply-to` intact**.
   - On the original host repo, the local copy can add `canonical: https://alice.com/...` (or remain as a cached mirror).

3. **Graph Deduplication & Censorship Resistance:**
   - Any reader or crawler assembling the reply graph deduplicates nodes by `id` and treats the copy hosted on the `author`'s own domain as authoritative.
   - A host always controls what they render on their own site, but they can never erase a claimed reply from the broader graph.

---

## 3. WOWA (Wide Open Web Auth) — Architecture Notes

Unlike centralized auth SaaS (Okta/Auth0) that owns the user directory, **WOWA treats OAuth providers as verifiable proofs attached to a portable identity**, not as the identity itself.

### Design Principles
- **Stateless OAuth Broker:** A small, open-source, self-hostable relay (e.g., Cloudflare Worker or tiny Node/Go service) handles OAuth 2.0 / OIDC handshakes with major providers (**GitHub, Google, Microsoft, Facebook**) plus **Email Magic Links** and **IndieAuth** (domain-based login). It stores no user database — it simply verifies the login and issues a short-lived signed attestation (`provider`, `handle`, `timestamp`).
- **Multi-Proof Identity (vCard):** A user's WOW identity file lists multiple verified aliases (e.g., GitHub + Google + personal domain). Strength of identity scales with the number of verified contact methods — and dropping any single walled-garden provider never breaks your identity or comment history.
- **Pragmatic Provider Rollout:**
  1. **Phase 1 (Zero friction, clean OIDC/OAuth):** GitHub, Google, Microsoft, and Email Magic Links.
  2. **Phase 2 (Graduated sovereignty):** Domain-based login (IndieAuth / DNS TXT / vCard proof) for WOW repo owners.
  3. **Phase 3 (Walled-garden bridge):** Facebook Login (heavier Meta App Review / Business Verification overhead, kept cleanly behind the same broker interface).

---

## 4. Reference Nodes & Curated Feeds (`ref` / `ref-raw`)

A WOW feed does not need to duplicate prose from another author's repo to include it in a scrollable stream. Instead, a post folder under `posts/YYMMDD - Title/README.md` can be a lightweight **Reference Node**:

```markdown
<!-- title: Decentralization, E-Drugs, and the Static Web -->
<!-- date: 2026-11-24 -->
<!-- ref: https://benlackey.com/posts/261124-wow/ -->
<!-- ref-raw: https://raw.githubusercontent.com/benofben/benlackey/master/posts/261124%20-%20WOW/README.md -->
<!-- ref-author: Ben Lackey -->
<!-- ref-site: benlackey.com -->
```

- **Zero duplicated prose in git:** The repo stores only the pointer edge (`ref` + `ref-raw`), just like a graph relationship (`[:REFERENCES]`).
- **Scrollable reader experience:** At static build time, the feed generator hydrates the latest Markdown from `ref-raw` (rewriting relative image paths to the source repo) so readers can scroll the entire feed seamlessly.
- **Authoritative provenance:** Every rendered item credits the origin site, sets `<link rel="canonical">` to `ref`, and links directly to the canonical post and raw source Markdown. Original posts and reference posts live side-by-side in the same `posts/` directory.

---

## 4. Portable Identity (`identity/README.md`)

A WOW site defines its author's public identity in a single human-readable file, `identity/README.md` (alongside an optional avatar image), using the same HTML-comment metadata convention as posts and replies:

```markdown
<!-- name: Ben Lackey -->
<!-- id: https://benlackey.com -->
<!-- email: ben@example.com -->
<!-- proof: github:benofben -->
<!-- key: ssh-ed25519 AAAA... -->

# benlackey

![](benlackey.jpg)

Short bio paragraph...

* [Website](https://benlackey.com)
* [GitHub](https://github.com/benofben)
```

### Metadata Fields
- **`name`** *(recommended)* — Human display name.
- **`id`** *(recommended)* — Canonical identity URL (defaults to the site's origin).
- **`email`** *(optional)* — Public contact email address.
- **`proof`** *(optional, repeatable)* — Explicit provider handle (`github:benofben`, `google:...`) used by WOWA and `wow claim` to unambiguously match signed OAuth attestations to this domain.
- **`key`** *(optional, repeatable)* — Public cryptographic key (e.g., Ed25519 / ES256 JWK or SSH/PGP public key) for domain-independent signing of posts, replies, and identity claims.

### Published Machine-Readable Outputs
Rather than asking authors to maintain duplicate config files by hand, a WOW static build compiles `identity/README.md` into standard discovery endpoints:

1. **HTML `rel="me"` Links** — `<link rel="me" href="..." />` in `<head>` and `rel="me"` on rendered profile links, enabling bidirectional verification with IndieAuth, Mastodon, and WOWA Phase 2 domain login.
2. **vCard 4.0 (`/identity.vcf`)** — Standard RFC 6350 contact card (`FN`, `N`, `NICKNAME`, `URL`, `PHOTO`, `NOTE`, plus optional `EMAIL`, `KEY`, and social profiles) so any phone or address book can import the profile natively.
3. **JSON Discovery (`/.well-known/wow-identity.json`)** — Normalized JSON document exposing `id`, `name`, `handle`, `bio`, `avatar`, `links`, `proofs`, `keys`, and `vcard` for WOWA brokers, feed readers, and `wow claim`.
4. **Raw Markdown (`/identity/README.md`)** — Served verbatim alongside the compiled artifacts for humans and LLMs.
