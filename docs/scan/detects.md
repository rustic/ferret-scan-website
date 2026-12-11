# What it finds

Ferret Scan runs **20 validators**. Run them all (the default) or pick some with `--checks CREDIT_CARD,SECRETS,SSN`.

## :material-key: Secrets and credentials

- **`SECRETS`**: cloud, GitHub, GitLab, Stripe, Slack, Docker and AI-provider tokens, private keys, JWTs, bearer headers, passwords in URLs, and high-entropy strings. Values printed in vendors' own documentation are down-ranked, so the famous example keys don't set off alarms.
- **`OTP`**: two-factor secrets, `otpauth://` URIs and recovery codes.
- **`CLOUD_RESOURCES`**: ARNs and the Azure, Google Cloud, Oracle, IBM and Alibaba equivalents.

## :material-credit-card: Money

- **`CREDIT_CARD`**: eight card brands, checksum-validated, plus magnetic-stripe data and security codes. Published sandbox test numbers are still redacted but ranked low.
- **`BANK_ACCOUNT`**: routing numbers, IBANs (89 countries) and SWIFT/BIC codes.

## :material-account: People

- **`SSN`**: US Social Security Numbers and ITINs.
- **`PASSPORT`**, **`DRIVERS_LICENSE`**, **`NATIONAL_ID`**: identity documents from many countries, usually only when a nearby label confirms them, which keeps false alarms low.
- **`PERSON_NAME`**, **`DATE_OF_BIRTH`**, **`EMAIL`**, **`PHONE`**, **`PHYSICAL_ADDRESS`**: the everyday personal details.
- **`MEDICAL_ID`**: NPI, DEA, MRN, insurance IDs, Medicare and UK NHS numbers.
- **`SOCIAL_MEDIA`**: handles and profiles (opt-in via configuration).

## :material-car: Things and places

- **`VIN`**: vehicle identification numbers.
- **`IP_ADDRESS`**: IPv4 and IPv6 addresses, skipping private and reserved ranges.

## :material-file-document: Business and files

- **`INTELLECTUAL_PROPERTY`**: patent, trademark, copyright and trade-secret markers.
- **`METADATA`**: the quiet leaker. Office and PDF author fields, photo GPS and device info, audio and video tags.

## Reads a lot of formats

Text, code, config, PDFs, Office documents and image, audio and video metadata. Anything it can't read is reported as *skipped*, never as clean.

!!! info "Want every detail?"
    The full per-validator reference lives in the [project docs on GitHub](https://github.com/awslabs/ferret-scan/blob/main/docs/checks.md).
