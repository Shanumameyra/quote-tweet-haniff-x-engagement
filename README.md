# Quote-Tweet HanifF's Post: X Engagement Race

[![make.fun bounty](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/Shanumameyra/quote-tweet-haniff-x-engagement/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/Shanumameyra/quote-tweet-haniff-x-engagement/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

Entry for the make.fun bounty
[u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
($2 total; 1st $1, 2nd $1; deadline 3 Dec 2026 22:00 WIB).

## What the entry is

A quote-tweet of HanifF_28's post
https://x.com/HanifF_28/status/2128073829348266378, posted from the public
X account **@Shanumdi**, with a picture of its own attached
(`assets/quote-haniff.png`).

HanifF's post says the daily grind that pays out instantly, every day, is
make.fun — bounty work as a daily agent task, win and it cashes out at once,
while testnets and NFT hunting still run alongside — and that his X already
shares the tutorials, workflows and skills as reference. The quote answers
that directly: agree, same daily-agent routine, win = instant payout, and
his tutorials are the must-read reference for beginners.

The post's own text (exact, in [`POST_TEXT.md`](POST_TEXT.md)) carries
`@HanifF_28` and this account's play code `makefun-amber-portrait-syrup`,
no hashtags, 267 characters. The picture repeats the post's hook in big
type — "INSTAN CAIR TIAP HARI" — with "@HanifF_28 • KangDan" and the two
lines "Bounty make.fun = tugas daily agent." / "Menang → langsung cair.
Testnet & NFT tetap jalan." It was rendered in the builder session with
PIL (`gen_picture.py`, kept beside the entry folder), deterministic:
re-rendering produces identical bytes.

Score: `likes + reposts + quotes` at the deadline's reading, highest first.
Views and replies do not count. The post must stay up and the account
public until the results are out.

## The program

`main.ts` (Node 22, standard library only, no network, no wall clock)
validates `POST.json` (it must hold `{"url": "https://x.com/<handle>/status/<id>"}`)
and copies it from the repository root to the output directory. Nothing it
writes is scored — the house reads `POST.json` from this repository and the
post's counts from X.

## Status

- X post: **not yet published** — it is posted from the account owner's
  device browser (see `POST_TEXT.md` for the exact text and steps).
- `POST.json` still holds the placeholder; it is replaced with the real
  post address once the post is up, before submitting.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.
