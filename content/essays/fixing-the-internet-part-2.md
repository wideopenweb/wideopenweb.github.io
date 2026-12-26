<!-- title: Fixing the Internet, Part 2 -->
<!-- date: 2025-11-28 -->
<!-- summary: Broadcast media vs. social media, why algorithmic feeds erode their own users, DNS and email centralization, login lock-in, deep linking, and why git points the way forward. -->
<!-- source: https://benlackey.com/posts/251128-fixing-the-internet-part-2/ -->

# Fixing the Internet, Part 2

*Originally transcribed on a hike nearby Yssingeaux on July 3, 2025.*

There is a notion that the problem with social media is that you're the product because you don't pay for it. That's not accurate.

## Broadcast Media

If you look back, broadcast media is the obvious counterexample — or predecessor, as the case may be. Watching the big networks, you didn't pay. You got free content. The cost was in the advertising. You had to sit through commercials. Presumably some percentage of the audience purchased things to make the whole thing go around.

The problem with social media is something else. You're not paying for it, so you don't get what you want. You get what the vendor wants. That's been the same for decades.

It's similar to broadcast television 50+ years ago in that the vendor is trying to pull you in for as much time as possible. The difference is it's become more insidious. It's become more addictive. That could just be characterized as a change in technology. We've gotten better at it.

I've heard that characterized as providing a Brooks Brothers level of service at Walmart prices. Facebook can cater content to every whim in an extremely personalized way. The cost is low because that process is automated. An expensive salesperson need not be paid.

## Social Media

The issue with social media is something else. It's that consuming the product makes you worse, not better. There should be an opportunity here.

If we cast back to the 90s there was a notion of cyber utopianism. The web was going to make everyone better. It was going to allow us to talk to each other. This would break down barriers, and as such make violence impossible because who wants to fight with someone they know? Instead it's balkanized us — broken us into little hate-filled groups who not only don't understand, but don't want to understand the other. It's unclear how that happened. Everything looked pretty good until the dot-com bust. The bust happened and out of it this new generation of social media came.

## On Killing Your Customers

One issue is the feed. The feed is designed to be as addictive as possible. It's not designed to give you what you want, whatever that may be. It's certainly not designed to teach you anything. It's just there to keep you endlessly scrolling. All this seems to imply an opportunity for web content that doesn't destroy its users, but makes them better.

It's presumably a problem that drug dealers have if they're selling people heroin. Your customers eventually disappear. They die off.

Now that's hyperbolic in the social media case — say the people consuming 12 hours of TikTok a day. They aren't going to die off literally, at least in any near timeframe, but they cease to exist economically. They can't hold down a job for the fact that they spent too much time on the damn thing. Worse, the thing erodes skills that might allow them to hold a job.

Paradoxically, viewing all this media kills critical thinking. You're caught in your own isolated echo chamber, not exposed to new ideas despite constant exposure to media. Beyond that, there are the documented concerns about attention span. Economically productive activities tend to require some sort of attention span. Manual repetitive labor tends to be less economically productive than the attention-span-requiring higher-order jobs.

This brings us back to the original question. Social media as it exists today, and possibly even more broadly the web, is actively making us worse. It would seem there's an opening for things that make us better, if only because the customer base would be prolonged. A better web might enhance their ability to pay versus whittling it down until it disappears into nothingness.

One possible metaphor is college. Good colleges thrive on producing graduates who are economically productive. Those people, decades later, return the gift in the form of contributions to endowments.

Decades is probably too much to hope for from a web business model. But maybe there's an argument to be made that the current generation of social media companies — the ones that came after MySpace and before whatever the next post-TikTok generation is — are trapped in a form of innovator's dilemma.

All the current generation of social media shares a commonality in the walled garden. This is also characterized more positively as the Cathedral versus the Bazaar. The Bazaar was the internet we had before, with people creating GeoCities sites with their own personal website and interests. Each was a very special butterfly with unique design and thoughts.

MySpace provided turnkey ease of use on top of that. For it you paid with less ability to customize your website. People got really clever with CSS configurations and so forth.

Facebook and its analogs went further, initially exposing some ability for customization. As the platform matured those APIs were increasingly closed off. Because the platform is hosted by Meta with no openness and no ability to take it and host elsewhere, the APIs were really the only way to get at your data. Facebook has consistently raised the height of the wall around their garden. That makes it difficult for competitors to take their data and profit off it — while making inevitable some sort of displacement from an innovator.

## Back to the Future

There's an interesting difference between the current crop of Silicon Valley entrepreneurs and the earlier creators of the internet. Look at organizations like DARPA and Bell Labs: the nerds who created the internet, and UNIX for that matter, were doing so to try to build a beautiful thing. This wasn't because they saw an opportunity for personal enrichment.

They did build a beautiful thing. They built a lot of infrastructure that was later used to build the cathedral / walled gardens we have today. However, the underlying infrastructure still remains. In many cases it is more robust than what was initially built.

This raises the question of what new things should potentially be created if we are to reopen the internet and make it something that serves the user, in contrast to the rent seeker selling advertising that is served today.

## It's Always DNS...

The network stack is really interesting in the wall-gardening of the internet. If we go back to the late 90s it was still relatively common for a user to have a static IP address. As the internet grew, users served less and less and operated clients more and more. That allowed DHCP and NAT to take over.

This was the move from every internet participant being a server to internet participants being clients. We now live in a world where your device has an IP assigned, buried under many layers of NAT, making it unreachable from other devices on the internet. That change alone killed the peer-to-peer, anarchic or democratic — depending on how you perceive it — original nature of the internet.

Meanwhile, parts of the internet remain largely functional. A user can today register a new domain name. Even in the comically polluted DNS namespace, a user can find something, and inexpensive services will provide hosted DNS with custom records. DNS remains a bright spot in the internet, still functioning robustly.

Other parts of the internet have been less resilient to rent seeking. Email stands out in particular. In the late 90s, it was quite possible to plug a server in and begin running your own email server. As large ad-supported providers took off, they became increasingly restrictive about what email they would accept — hiding monopolistic centralization inside legitimate spam concerns, and starving end-to-end encryption because encrypted mail can't be read to target ads.

## Auth and Auth

A new form of lock-in has been developing faster and faster during the last decade: authentication and authorization vendors with a large walled garden. Facebook and Google spring to mind. They leverage that walled garden to have users authenticate everywhere else, turning login itself into a tracking mechanism and reinforcing a vicious cycle.

## Escaping the Walled Garden

How do we fix all this? That's a technological question mixed with business. High-level concerns about openness aren't enough on their own — the more expedient question is what is missing in the internet today that an individual user actually wants.

One easy thing missing today is the ability to follow the friends and writers you know and want to follow, presented in a way *you* choose — chronologically, searchable, without an algorithm deciding whether you're allowed to scroll back five years.

Also missing from social media is the ability to present static, curated, re-edited content — the homepage. That is a core difference between the old open web and the modern closed web. Previously it was possible to intentionally browse to uncover an item that interested you and follow it deeper. The feed-based experience is passive; there is no continuity of a single idea.

## Deep Linking

As the web has gotten increasingly dynamic, a new phrase came to be: *deep linking*. A few decades ago that would've meant nothing. Everything was a deep link. Any webpage could be accessed simply by passing a URL.

Back in the late 90s, someone might read a page, write comments on their own page, and link the original page. You could uncover who had written about what by following referral paths. With dynamic, auth-walled apps, that's no longer possible — and even the Internet Archive struggles to capture pages that look different for every logged-in user.

## Web 3.0

Many of the ideas in Web 3.0 are interesting, but there isn't meaningful technical grounding. The solutions start with a solution — crypto — and then attempt to find a problem it can solve. Unfortunately it's ill-suited for the problem.

## Decentralization & GitHub

I do think decentralization is key. That's part of why the web was initially successful: it was designed to be resilient. Today, the phone in your pocket is significantly more powerful than early web servers — easily capable of serving static sites.

Feeds could be taken by a user and combined into subscriptions. That's essentially a reinvention of RSS, ideally while preserving the look and feel an author creates around their content.

And there's another part of the web that's still working quite well: **git**. Originally a version control system, git brings along versioning and is a truly portable format. You can take a repo existing on GitHub, clone it, and do whatever you want with it.
