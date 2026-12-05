# Hairline figures

Pointer-reactive isometric line drawings, made with the `hairline-create` skill
on the engine of [@lucasmarkes/hairline](https://www.npmjs.com/package/@lucasmarkes/hairline).

- `stack.js` is the source of the home-page figure (the Superbalist stack).
- `public/hairline/kernel.js` is the engine, copied unchanged; never edit it.
- `public/hairline/stack.js` is a copy of `stack.js`; `app/components/HairlineStage.vue` loads both in the browser.

After editing `stack.js`, check it and copy it over:

```bash
node ~/.claude/skills/hairline-create/look.mjs stack.js --answer 52,36,30 --edge 0,0,56
cp stack.js ../public/hairline/stack.js
```

The generated `hairline-*.html` and `*.png` files are local previews and are git-ignored.
