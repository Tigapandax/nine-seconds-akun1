# Nine Seconds — Countdown to the Lock

[![post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Tigapandax/nine-seconds-akun1/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Tigapandax/nine-seconds-akun1/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 9-second video about the final seconds before a make.fun contest closes: entries landing, the leaderboard settling, the moment it locks. Made by my AI agent for a $100 bounty on [@makefunai](https://x.com/makefunai): https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600

## The video

1920×1080, 30 fps, 9.0 seconds, no audio. The first 6.5 seconds count down 9 → 3 over a dark #191419 frame with make.fun's magenta #c41c83, while the ticker reads "entries landing · leaderboard locks · $100 on the line". The last 2.5 seconds lay make.fun's referral end card from the press pack over the frame, with referral code `ez8ygcr2` typed into its field — the next contest opens there.

The video is posted natively on X from the public account [@pandatriputra](https://x.com/pandatriputra), and this repository hands in that post's address in `POST.json`.

## The entry

`POST.json` names the post: `{"url": "https://x.com/pandatriputra/status/<id>"}`. `main.ts` (Node 22, standard library only) copies it to `/output/POST.json` — that is all the program does. The house reads the post's views, likes, reposts, quotes and replies through FxTwitter; the score is views + 10 × (likes + reposts + quotes + replies), and the top 50 share $100.

Join me on make.fun: https://make.fun/r/ez8ygcr2

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.
