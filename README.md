# Ferret Scan website

Source for the Ferret Scan and Ferret Scan Mobile site (MkDocs Material). Unofficial community site; the projects live at [awslabs/ferret-scan](https://github.com/awslabs/ferret-scan) and [awslabs/ferret-scan-mobile](https://github.com/awslabs/ferret-scan-mobile).

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
NO_MKDOCS_2_WARNING=1 mkdocs serve          # preview at http://127.0.0.1:8000
NO_MKDOCS_2_WARNING=1 mkdocs build --strict # what CI runs
```

Cloudflare build command: `pip install -r requirements.txt && mkdocs build`, output directory `site`.
