<!-- title: Portable Identity on the Open Web -->
<!-- date: 2026-12-30 -->
<!-- summary: Why identity shouldn't live inside a walled garden, the split between public and private identity, and how boring primitives like vCard, DNS, and multi-proof auth (WOWA) give you an identity you actually own. -->

# Portable Identity on the Open Web

Every time you click **"Sign in with Google"** or **"Sign in with Facebook,"** the walls around the gardens get a little higher.

Over the last decade, authentication quietly turned into one of the strongest forms of platform lock-in on the internet. Even municipal portals and small independent sites default to Big Tech logins because building identity from scratch feels hard. The result is a vicious cycle: your identity lives inside someone else's database, your activity feeds their ad graph, and if a platform locks you out—or simply enshittifies—you lose the ability to prove who you are everywhere else.

## Two Kinds of Identity

Before trying to fix identity, it helps to separate two very different problems:

1. **Public identity** — The domain, email, writing, and social accounts you *want* to share with the world.
2. **Private identity** — Burner accounts, banking logins, and sensitive credentials you want to keep compartmentalized.

Password managers already do a solid job with private credentials. **Public, portable identity** is what the modern web broke.

## Boring Primitives That Already Work

You don't need a blockchain or a speculative token to own your identity on the internet. Two unglamorous, battle-tested standards already exist:

- **DNS** — Anyone can still register a domain name and control what lives at that address.
- **vCard (`.vcf`)** — A ridiculously simple contact standard that is so universally supported that Apple, Google, and everyone else still grudgingly honor it.

A Wide Open Web identity starts with a plain **`identity.vcf`** hosted on your own domain (you can view ours right now at [wideopenweb.com/identity.vcf](https://wideopenweb.com/identity.vcf)), paired with `<link rel="me">` links in your site's HTML pointing to your outposts across the web.

## Strength of Identity = Multiple Verified Proofs

In a centralized system, your identity is only as durable as one corporate account. In an open system, **strength of identity comes from the number of independent contact methods and accounts you have verified**.

That is also the idea behind **[WOWA (Wide Open Web Auth)](https://github.com/wideopenweb/authentication)**: instead of acting like Okta and owning a user directory, WOWA is a stateless OAuth broker that treats GitHub, Google, Microsoft, and Facebook purely as **verifiable proofs** attached to your portable identity—never as the identity itself.

- If you haven't spun up your own WOW repo yet, you can still sign in with a legacy provider and leave comments or participate.
- When you're ready to host your own domain and vCard, you attach your verified proofs and pull your history into your own repo.
- And if any single walled garden cuts you off—or you decide to walk away from it—you simply drop it from your vCard. Your identity, your archive, and your other proofs stay intact.

The goal isn't to build another silo that replaces the old ones. It's to make your identity a plain text file in a git repo you own, anchored to a domain you control.
