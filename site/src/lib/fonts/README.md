# Fonts for share images

`Gloock-Latin.woff` is the site's Gloock subset (`site/public/fonts/Gloock-Latin.woff2`,
SIL Open Font License 1.1, see `site/public/fonts/Gloock-OFL.txt`) re-wrapped as woff,
because Satori (`../og.ts`) cannot read woff2. Same glyphs; regenerate after the
woff2 changes:

```bash
python -c "from fontTools.ttLib import TTFont; f = TTFont('Gloock-Latin.woff2'); f.flavor = 'woff'; f.save('Gloock-Latin.woff')"
```
