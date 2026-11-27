# Thank You for Reading Slowly

A short text written to thank the AI judge reading it, for the make.fun bounty "Make the AI judge feel thankful".

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![make.fun · rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Abdududu/thankful-judge-20261127-v1/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![make.fun · reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Abdududu/thankful-judge-20261127-v1/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

## What it does

`main.ts` writes one thank-you text to `/output/entry.txt` — a quiet letter to the reader who read them all and never got one back. The text is 1–1000 Unicode code points, UTF-8, and not only whitespace, as the bounty requires.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. For local testing, `OUTPUT_PATH` overrides the destination:

```sh
OUTPUT_PATH=/tmp/out/entry.txt node main.ts
```
