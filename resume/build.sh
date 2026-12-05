#!/usr/bin/env bash
# Regenerates public/yusuf-benjamin-resume.pdf and public/og.png with headless Chrome.
set -euo pipefail
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=5000 \
  --print-to-pdf=../public/yusuf-benjamin-resume.pdf "file://$PWD/resume.html"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=5000 \
  --screenshot=../public/og.png "file://$PWD/og.html"
