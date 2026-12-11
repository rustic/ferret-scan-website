# Where it fits

## :material-text-box-search: Clean up logs and exports

Pipe data through on its way to a log store, a support ticket or a shared drive.

```bash
cat customer-export.csv \
  | ferret-scan --stdin --enable-redaction --redaction-strategy synthetic > safe-export.csv
```

## :material-source-commit: Stop secrets at commit time

Add the pre-commit hook and a leaked key never reaches the remote.

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/awslabs/ferret-scan
    rev: v2.8.0
    hooks:
      - id: ferret-scan
```

## :material-pipe-leak: Gate your CI pipeline

Emit a report GitHub code scanning, GitLab or your test dashboard already understands.

```bash
ferret-scan --file . --recursive --format sarif --output ferret.sarif --quiet
```

Formats: `text`, `json`, `csv`, `yaml`, `junit`, `gitlab-sast` and `sarif`.

## :material-docker: Scan without installing anything

```bash
docker run --rm -v "$PWD:/data" public.ecr.aws/awslabs/ferret-scan:latest --file /data --recursive
```

## :material-image-search: Check files before you share them

Office documents and photos carry hidden author names, company fields and GPS coordinates. Scan before you send.

## :material-flask: Build safe test data

Use the `synthetic` strategy to turn a production extract into realistic fakes your developers can use freely.

## :material-language-go: Embed it in your own tools

A Go library (`pkg/scan` for detection, `pkg/redact` for redaction) and a Python API let you build it into your own services.
