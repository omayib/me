#!/usr/bin/env bash
# Render cv/cv.html to downloads/Arif-Akbarul-Huda-CV.pdf with headless Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME=${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="downloads/Arif-Akbarul-Huda-CV.pdf" "file://$PWD/cv/cv.html" 2>/dev/null
echo "Wrote downloads/Arif-Akbarul-Huda-CV.pdf"
