# Saturday 28 November 2026 in one image

[![make.fun bounty](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/cryptoresetlife/saturday-28-november-2026/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/cryptoresetlife/saturday-28-november-2026/reward.svg)](https://make.fun/bounty/news-image-20261128)

An entry for the make.fun bounty [Sum up 28 November's world news in one image](https://make.fun/bounty/news-image-20261128).

![entry](entry.png)

## How it is made

- `src/day.mjs` holds the day's stories, each checked to be dated 28 November 2026.
- `src/pictos.mjs` draws the small vector pictures; `src/layout.mjs` turns the stories into one HTML page.
- `src/make.mjs` renders that page with headless Chrome at 1024×1024 and `src/indexed.mjs` repacks the PNG with a 256-colour palette.
- `main.ts` only copies the finished `entry.png` to `/output`, so it needs no network and writes the same bytes every run.

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed.
