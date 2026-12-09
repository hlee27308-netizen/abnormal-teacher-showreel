# 不正常老师 · Abnormal Teacher

A frame-driven Remotion reconstruction of a 15.83-second motion-graphics excerpt. A single composition, `Showreel`, renders 950 frames at 1920 × 1080 and 60 fps. The artwork and soundtrack are generated locally.

## Run

Install Node.js 22+ and pnpm 11. Chinese fonts are required. Windows uses Microsoft YaHei and KaiTi. On Linux install Noto Sans CJK SC and Noto Serif CJK SC. Glyph shapes vary by font.

```sh
pnpm install --frozen-lockfile
pnpm start
```

## Render

```sh
pnpm render
```

The output is `out/showreel.mp4`. Remotion can download Chrome Headless Shell on first use. To use an installed Chrome, append `--browser-executable="/path/to/chrome"` to the render command.

## Edit map

| Time (s) | Composition and motion |
| --- | --- |
| 0–4.16 | A warm paper writing grid inside a captured player. Brush-style characters fill the last row, red check marks appear, and a push-in isolates a lime 不. A dark circular wipe replaces the paper. |
| 4.16–6.94 | Bold 不正常 slides aside. Six fine cyan rays converge through a translucent lens. |
| 6.94–8.38 | A cursor types the prompt, then a skewed code panel takes over. |
| 8.38–11.32 | A seeded particle cloud contracts into a flare. An eight-blade iris reveals an illustrated sunset in a changing crop. |
| 11.32–13.48 | Eight rapid typography cards move through black, acid green, film perforations and an RGB split. A white flash breaks the sequence. |
| 13.48–15.83 | Outlined letters resolve to the 不正常老师 title. The footer rule and studio credit write on. |

`src/index.jsx` maps the Remotion frame to a canvas draw and synchronized audio. Edit timing, geometry, typography and colors in `src/scenes.js`. `scripts/score.mjs` synthesizes the replacement percussive score before preview and render. The capture controls, paper, optics, iris and sunset are redrawn approximations. No recording or source audio is embedded.
