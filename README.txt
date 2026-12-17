PAATHSALA UPDATE: teachers in the hero, hint buddy, Indian skyline, new profile page

1. Put this zip in your project folder (the one with package.json) and extract it there.
   Git Bash:   powershell -Command "Expand-Archive -Force paathsala-update.zip ."
   It merges into your public/ and src/ folders. Then delete the zip.
2. bash apply-patches.sh
3. npm run lint && npm run typecheck && npm run test
4. git add . && git commit -m "Teachers, hint buddy, skyline art, profile page" && git push

Inside: public/hero (5 teacher cutouts), public/hints (2 round hint avatars), public/art/skyline.svg (original art),
and the code files under src/.
