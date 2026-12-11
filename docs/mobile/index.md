# Ferret Scan Mobile

**Your phone's own sensitive-data detective.**

Native **iOS**, **macOS** and **Android** apps that scan your documents and photos for PII, secrets, credit cards, SSNs and risky metadata, all **on the device**. There is no account to create, no backend, and no upload.

All three apps share the same detection engine as [Ferret Scan](../scan/index.md), so what the CLI can sniff out, your phone can too.

## Take a tour

=== "iOS"

    | Home | Scan results | Dashboard | All findings |
    |---|---|---|---|
    | ![iOS home](../assets/img/mobile/ios-home.png) | ![iOS scan results](../assets/img/mobile/ios-scan-results.png) | ![iOS dashboard](../assets/img/mobile/ios-dashboard.png) | ![iOS findings](../assets/img/mobile/ios-findings.png) |
    | Risk rings, scan launch pad, recent scans | Per-file verdicts and a risk banner | Threat gauge and findings by type | Grouped by severity, masked by default |

=== "Android"

    | Home | Scan results | Dashboard | All findings | Insights |
    |---|---|---|---|---|
    | ![Android home](../assets/img/mobile/android-home.png) | ![Android scan results](../assets/img/mobile/android-scan-results.png) | ![Android dashboard](../assets/img/mobile/android-dashboard.png) | ![Android findings](../assets/img/mobile/android-findings.png) | ![Android insights](../assets/img/mobile/android-insights.png) |
    | Quick Scan tiles | Per-file verdicts | Threat gauge | Grouped by confidence | Risk trend over time |

*Screenshots use synthetic files: fake names, reserved example keys and test card numbers.*

## Highlights

<div class="grid cards" markdown>

-   :material-eye-off: **Masked by default**

    Findings show only the shape: dots, an `@`, card-number dashes. You tap **Reveal** on a single finding when you decide to.

-   :material-flash: **Quick Scan (Android)**

    One tap scans a whole folder such as Downloads or Camera. Deep scan is opt-in.

-   :material-folder-key: **You choose the folders (iOS and macOS)**

    Allow each place once and the app remembers it. Nothing is read that you didn't allow.

-   :material-image-text: **Photos too**

    Text inside photos is read on-device with OCR and checked by the same engine.

-   :material-chart-line: **Dashboard and Insights**

    Risk rings, a threat gauge and a trend across scans show whether things are getting better.

-   :material-widgets: **Home-screen widget**

    Your risk at a glance, without opening the app.

</div>

## What it reads

Text and code, PDFs, Office documents (modern and legacy), OpenDocument files, and the metadata inside images, audio and video. Files it can't read are listed as *skipped*, never reported as clean.

## Privacy, up front

- **No network for scanning.** Detection is a local call.
- **Temporary copies are deleted** as soon as a scan finishes.
- **Screen-capture protection** covers any screen that shows a revealed value.
- **Clipboard auto-clear** wipes copied values on a timer you choose.
- **No location permission.** The app never asks where you are.

For the formal analysis, see the [threat model on GitHub](https://github.com/awslabs/ferret-scan-mobile/blob/main/docs/threat-model.md).

## Get it

Source, releases and build instructions are on [GitHub](https://github.com/awslabs/ferret-scan-mobile).
