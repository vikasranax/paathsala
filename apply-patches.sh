#!/bin/bash
# Run once from the project root, after the files are extracted: bash apply-patches.sh
# Safe to run again: every step checks first.
set -e

# 1. register the new words
if ! grep -q "i18nArt" src/lib/i18n.ts; then
  sed -i "1i import { artEn, artHi } from './i18nArt';" src/lib/i18n.ts
  printf 'Object.assign(translations.en, artEn);\nObject.assign(translations.hi, artHi);\n' >> src/lib/i18n.ts
fi

# 2. skyline art styles
if ! grep -q "footer-skyline" src/app/globals.css; then
  cat >> src/app/globals.css << 'CSS'

/* Skyline art: a silhouette painted in whatever colour is set on the element */
.skyline { -webkit-mask: url(/art/skyline.svg) repeat-x left bottom / auto 100%; mask: url(/art/skyline.svg) repeat-x left bottom / auto 100%; }
.footer-skyline { height: clamp(46px, 7vw, 84px); margin-top: 60px; background: var(--hero-bg); }
CSS
fi

# 3. skyline behind the hero board
if ! grep -q "ch-skyline" src/components/ClassroomHero.tsx; then
  sed -i 's#^      <div className="ch-floor" aria-hidden="true" />#&\n      <div className="skyline ch-skyline" aria-hidden="true" />#' src/components/ClassroomHero.tsx
  sed -i 's#^\.ch-floor{.*#&\n.ch-skyline{position:absolute;left:0;right:0;bottom:30px;height:clamp(70px,12vw,120px);background:rgba(0,0,0,.26)}#' src/components/ClassroomHero.tsx
fi

# 4. skyline on the exam page banner
EXAM="src/app/exams/[examId]/page.tsx"
if ! grep -q "ex-banner::after" "$EXAM"; then
  sed -i 's#^@media (max-width:980px){#.ex-banner{position:relative;overflow:hidden}\n.ex-banner::after{content:"";position:absolute;right:0;bottom:0;width:min(560px,70%);height:78%;background:rgba(255,255,255,.08);-webkit-mask:url(/art/skyline.svg) no-repeat right bottom / auto 100%;mask:url(/art/skyline.svg) no-repeat right bottom / auto 100%;pointer-events:none}\n.ex-id,.ex-prog{position:relative;z-index:1}\n&#' "$EXAM"
fi

echo "Patches applied. Now run: npm run lint && npm run typecheck && npm run test"
