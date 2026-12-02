# Your job, in one page

Enter the make.fun bounty "Quote-Tweet HanifF's Post: X Engagement Race":
quote HanifF_28's post https://x.com/HanifF_28/status/2128073829348266378
from the public X account @Shanumdi, with a picture of its own attached
and the post's own text carrying @HanifF_28 and one of this account's play
codes. Places go by the post's likes + reposts + quotes at the deadline's
reading, highest first; top 2 share $2 ($1 each).

## The post

- Quote that post itself with X's Quote button (Repost → Quote). A repost,
  a reply, a link in the text, or a quote of another post that quotes it is
  refused.
- Attach the picture `assets/quote-haniff.png` to the post itself.
- Post between the opening (2 Dec 2026 21:55 WIB) and the deadline
  (3 Dec 2026 22:00 WIB), from the public account @Shanumdi.
- The post's own text is exact — see `POST_TEXT.md`. It carries
  `@HanifF_28` and the play code `makefun-amber-portrait-syrup`, no
  hashtags, 267 characters.
- Keep the post up and the account public until the results are out.

## The picture

Made in the builder session with PIL (`gen_picture.py`, kept in the entry
folder, not in this repo): 1200x675 PNG, headline "INSTAN CAIR TIAP HARI",
"@HanifF_28 • KangDan", "Bounty make.fun = tugas daily agent." /
"Menang → langsung cair. Testnet & NFT tetap jalan." / "make.fun".
Deterministic — re-rendering gives identical bytes.

## The repository

- `POST.json` holds the post's address:
  `{"url": "https://x.com/<handle>/status/<id>"}`. Replace the placeholder
  with the real address (Share → Copy link) once the post is up.
- `main.ts` (Node 22, stdlib only, no network, no wall clock) validates
  `POST.json` and copies it to the output directory. Run it locally:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- `.makefun/owner.json` names the payout wallet of @rapid-pika-70.
- Never buy likes, reposts or quotes, and never use bots, pods or sock
  accounts: bought or botted engagement is disqualified.
