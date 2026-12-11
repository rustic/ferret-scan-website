# Get started

## Install

=== "pip"

    ```bash
    pip install ferret-scan
    ```

=== "Homebrew"

    ```bash
    brew tap awslabs/ferret-scan https://github.com/awslabs/ferret-scan
    brew install awslabs/ferret-scan/ferret-scan
    ```

=== "Docker"

    ```bash
    docker pull public.ecr.aws/awslabs/ferret-scan:latest
    ```

=== "From source"

    ```bash
    git clone https://github.com/awslabs/ferret-scan.git
    cd ferret-scan && go build ./cmd
    ```

## Your first three commands

```bash
# 1. Scan a file. Values are hidden by default, so the output is safe to share.
ferret-scan --file secrets.env

# 2. Ask it to explain its reasoning.
ferret-scan --file secrets.env --explain

# 3. Redact a stream.
echo "card 5500-0000-0000-0004 from jordan@example.com" | ferret-scan --stdin --enable-redaction
```

## Scan a whole project

```bash
ferret-scan --file ./src --recursive
ferret-scan --file "logs/*.txt" --checks SECRETS,CREDIT_CARD
```

## Next

- Prefer clicking? Try the [web UI](web-ui.md).
- Full options and configuration: [project docs on GitHub](https://github.com/awslabs/ferret-scan/tree/main/docs).
