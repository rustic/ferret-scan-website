---
title: Ferret Scan
hide:
  - navigation
  - toc
---

<div class="hero" markdown>
![Ferret Scan](assets/img/logo.png){ .hero-logo }

# Sniff out sensitive data. Before it escapes.

Ferret Scan hunts through your files for **secrets, personal data and payment details**, tells you how sure it is, and can **mask them in place** so everything else keeps working. Nothing ever leaves your machine.

[Meet the CLI :material-console:](scan/index.md){ .md-button .md-button--primary }
[Meet the mobile app :material-cellphone:](mobile/index.md){ .md-button }
</div>

## Pick your ferret

<div class="grid cards" markdown>

-   :material-console:{ .lg .middle } **Ferret Scan**

    ---

    One tiny binary for your terminal, CI pipeline, pre-commit hook or a local web UI. Scan a repo, redact a pipe, block a leaked key.

    [:octicons-arrow-right-24: Explore Ferret Scan](scan/index.md)

-   :material-cellphone-lock:{ .lg .middle } **Ferret Scan Mobile**

    ---

    The same engine on **iOS, macOS and Android**. Scan your documents and photos for sensitive data, entirely on-device, with no account.

    [:octicons-arrow-right-24: Explore Mobile](mobile/index.md)

</div>

## Why people like it

<div class="grid cards" markdown>

-   :material-target:{ .lg .middle } **Confidence you can act on**

    Every finding gets a score, not just a yes or no. A card number in a finance doc outranks the same digits in a test fixture.

-   :material-drama-masks:{ .lg .middle } **Masks, doesn't just alarm**

    `5500-0000-0000-0004` becomes `****-****-****-0004`. The shape survives, so your logs and pipelines keep working.

-   :material-shield-lock:{ .lg .middle } **Private by design**

    Runs locally. Matched values are hidden unless you ask to see them. No cloud, no accounts.

-   :material-magnify-scan:{ .lg .middle } **20 kinds of nose**

    Credit cards, API keys, SSNs, passports, IBANs, medical IDs, photo GPS tags and more.

</div>

## See it work

```console
$ echo "card 5500-0000-0000-0004 from jordan@example.com" | ferret-scan --stdin --enable-redaction
card ****-****-****-0004 from j*****@example.com
```

*(Example values are reserved test data. Nothing real appears on this site.)*

## Learn by watching

<div class="video">
  <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Ferret Scan in five minutes" loading="lazy"
    allow="accelerometer; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

More on the [Learn page](learn.md).
