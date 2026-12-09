# Your Cat's One-Line Review of Your Life Choices

[![make.fun](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/Richat1801/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70-entry/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/Richat1801/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70-entry/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

Entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70): a program that writes one line — the review a cat would write about its human's life choices, in the cat's own voice.

## How it works

`main.ts` (Node 22, standard library only, deterministic, no network) holds a bank of ten original one-line reviews written for this entry and scores each one against the judge's five criteria, in the order the judge weighs them:

1. a review in a cat's own voice of its human's life choices
2. cat priorities, appetites and disdain colouring the verdict
3. comic timing — the turn lands inside the single line
4. originality — not a stock cat meme
5. economy of words — every word earns its place

The highest-scoring line is written to `/output/entry.txt`. The same run always writes the same bytes.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Result

> He works sixty hours a week to afford the food I refuse to eat.

63 characters. The cat judges the hours, the money, and the food — and finds the human's priorities wanting.
