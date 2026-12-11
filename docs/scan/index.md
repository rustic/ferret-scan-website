# Ferret Scan

**Find and redact sensitive data before it leaks.**

Sensitive data escapes through the seams: an SSN pasted into a log line, an AWS key committed in a diff, a support transcript archived to a bucket, a photo with GPS tags attached to a ticket. Ferret Scan is the control you put in front of those seams.

It is a single binary with no runtime dependencies. It also ships with a local web UI and a Go library.

![Ferret Scan finding sensitive values](../assets/img/scan-demo.svg)

## What makes it fun to use

<div class="grid cards" markdown>

-   :material-gauge: **It tells you how sure it is**

    Findings land in **HIGH**, **MEDIUM** and **LOW** bands. The score is context-aware, so test data is down-ranked instead of crying wolf.

-   :material-lightbulb-on: **It explains itself**

    Add `--explain` for a plain-language reason and a verdict: `likely_real`, `likely_test` or `uncertain`. It runs offline, with no AI service involved.

-   :material-pipe: **It plays well with pipes**

    Redacted text goes to stdout and findings to stderr, so it drops into any shell pipeline or CI step.

-   :material-eye-off: **It's discreet**

    Matched values are hidden by default, so reports are safe to paste into a ticket.

</div>

## Three redaction styles

| Strategy | What you get | Good for |
|---|---|---|
| `simple` | Values blanked out | Quick sanitising |
| `format_preserving` (default) | `****-****-****-0004`, `j*****@example.com` | Logs and pipelines that must keep their shape |
| `synthetic` | Realistic fakes | Building safe test datasets |

## Keep exploring

- [What it finds](detects.md): all 20 validators, in plain language
- [Where it fits](use-cases.md): logs, CI, pre-commit, shared exports and more
- [Get started](get-started.md): install and run your first scan in 30 seconds
- [The web UI](web-ui.md): point-and-click scanning on your own machine
