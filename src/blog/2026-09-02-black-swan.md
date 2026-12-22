---
title: "Black Swan"
summary: "The event was never the point. The chain was."
---

I read this one fifteen, twenty years back. What it actually did was put language on something I was already doing and had a personal axiom.

In software design, you can’t think of every scenario. Nobody can. A user hands you maybe 40% of what they actually need. You dig, ask the right follow-ups, pull out another 40%. That’s 80%, and it feels like coverage.

It isn’t. The remaining 20% is what you don’t know that you don’t know. Doesn’t matter how good your questions are. That 20% doesn’t live in a question you forgot to ask. It lives in a question you don’t know exists.

In one of my projects, I had to replicate data from Oracle 8 to Oracle 10g. Direct replication was not possible due to ownership/ territory issues - two different departments. So I had to use DML queries. Oracle 8 only ever knew seconds. TIMESTAMP arrived somewhere along the way, resolution down to the millisecond, and suddenly the system did not work. Because the update query came ahead of the insert query. So I had to modify the protocol - with an extra identifier - Add or Update or Delete.

Just the 20%, showing up exactly where nobody had a slot for it.

I’d already learned about seams from an earlier book, I’m OK, You’re OK, the gap between something happening and how you react to it. This book gave me a different seam.

Not inside a person this time. Inside a system. Everything’s fine, fine, fine... and then just beyond a limit you didn’t know existed, it breaks, and you find out where the edge was by falling off it.

But there’s a second thing this book gave me.

It’s not just the moment the black swan shows up. There’s a whole chain of events that had to happen first, to get to that one point in time. Taleb goes into the Levant, its history, at some length, and I realised, reading it, I genuinely didn’t know that history well enough to see anything there objectively. I was looking at a single point on a map with no chain behind it.

Macroeconomics does the same thing to you, if you’re not careful. Policies get set today. Results show up three, four, five years later. By the time they fructify, the government that gets the applause is rarely the one that initiated the policies.

India, 2008. The global crash hit hard, everywhere, except here it didn’t hit nearly as hard. And that wasn’t luck arriving in 2008. That was 1998 to 2003, showing up late. Nuclear tests in ’98. The Golden Quadrilateral. New telecom policy. Financial sector reforms actually held when the test came. None of that ripened in the year it was planted. It ripened years later, in a headline that credited whoever happened to be sitting in office the day the result finally showed.

That’s the actual lesson under the seam. The event was never the point. The chain was.

So now, whether it’s a system, or a country, or myself, I try to ask the second question, not just what broke, or what worked, but what actually built up to this, quietly, over years, before it ever became visible enough to have a headline attached to it.

Broaden the horizon. For history. And, honestly, for yourself too.
