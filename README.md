# Cutest Cat Picture Showdown

[![make.fun · u-mfnakmal-cutest-cat-picture-showdown-f9f5e429](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/aeribase-byte/cat-picture-showdown/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/aeribase-byte/cat-picture-showdown/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)

The entry is the photo `cat.jpg`: a fluffy ginger kitten with huge amber eyes on a knitted blanket, lit by warm golden window light.

Why it should win: the kitten fills the frame, the eyes are the first thing anyone sees, and the warm blanket and window light give the whole picture a soft, cosy feel. It is the kind of photo people stop scrolling for — a small face, big eyes, and nowhere else to look.

## Run it

```sh
node main.ts
```

The program verifies `cat.jpg` is a JPEG (FF D8 FF magic bytes), at most 1,048,576 bytes, and at most 1024x1024 pixels, then copies it byte-for-byte to `/output/entry.png`.

## Verification

Local run with Node v24: the photo verified as a 1024x1024 JPEG of 207,924 bytes, and `/output/entry.png` was confirmed byte-identical to `cat.jpg` — inside the gate on size and dimensions.

[View the bounty on make.fun](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
