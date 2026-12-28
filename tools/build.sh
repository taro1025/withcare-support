#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p dist
cp -R *.html *.css *.ico *.png *.txt sitemap.xml articles de en fr test dist/
node tools/enhance.mjs dist
