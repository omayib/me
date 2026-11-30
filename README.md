
## Editing content

Page content lives in `contents/*.md` and `contents/config.yml`. After editing, run:

```bash
node scripts/build.js
```

This renders the content straight into `index.html`, so the page is readable without JavaScript (search engines, link previews, AI tools). The *Build page from contents* GitHub Action also runs it on every push to `master` that touches `contents/`.

## Features

### CV (PDF)
The **CV** buttons link to `downloads/Arif-Akbarul-Huda-CV.pdf`. Its source is `cv/cv.html`; after editing, rebuild the PDF with:

```bash
bash cv/build.sh
```

## Credit to
![Github Forks](https://img.shields.io/github/forks/senli1073/senli1073.github.io?style=flat)
![Github Stars](https://img.shields.io/github/stars/senli1073/senli1073.github.io?style=flat)
![License](https://img.shields.io/github/license/senli1073/senli1073.github.io)
![Last Commit](https://img.shields.io/github/last-commit/senli1073/senli1073.github.io)