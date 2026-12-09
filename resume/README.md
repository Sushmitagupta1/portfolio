# Resume source

`resume.html` is the editable source for `../Resume.pdf`. It reproduces the
resume's original typography and palette:

- Arial for body copy, dates and titles; Cambria for section headings and
  project bullet text
- dark ink `#0F1725`, headings `#355E91` with a `#0D58A7` rule, dates `#528DD3`,
  links `#0563C1`
- US Letter, 0.62–0.64 in margins

Edit the HTML, then rebuild the PDF from the repo root:

```powershell
powershell -File resume/build.ps1
python resume/build_docx.py
```

`build.ps1` uses headless Chrome (or Edge) to produce `Resume.pdf`.
`build_docx.py` produces `Resume.docx` from the same HTML with python-docx, so
the PDF and Word versions stay in sync.

After rebuilding, bump the `?v=` value for `Resume.pdf` in `js/main.js` and for
the CSS/JS assets in `index.html` so returning visitors get the new files
instead of cached copies.

Current output: 4 pages, 18 projects.
