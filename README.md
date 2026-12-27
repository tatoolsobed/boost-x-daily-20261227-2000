# Boost X Daily — 2026-12-27 Entry

![Bounty](https://make.fun/badge/boost-x-daily-20261227-2000.svg)
![Rank](https://make.fun/badge/boost-x-daily-20261227-2000/tatoolsobed/boost-x-daily-20261227-2000/rank.svg)
![Reward](https://make.fun/badge/boost-x-daily-20261227-2000/tatoolsobed/boost-x-daily-20261227-2000/reward.svg)

Entry for the Make.Fun Boost X daily bounty of 2026-12-27:
[Boost X daily 2026-12-27 bounty](https://make.fun/bounty/boost-x-daily-20261227-2000)

## What it does

`main.ts` (Node 22, using only `node:fs` and `node:path`) reads
`POSTS.json` from the directory named by `MAKEFUN_BOT_DIR`
(default `/bot`), validates it, and copies it byte-for-byte to
`POSTS.json` in the directory named by `MAKEFUN_OUTPUT_DIR`
(default `/output`), creating that directory if needed.

Validation checks that the file is not empty, that it is a JSON
object with a `posts` array of 1–4 strings, that each string is a
valid X post URL (`https://x.com/<handle>/status/<id>`), and that
no two entries share the same status id. On any error the program
prints `main.ts: <message>` to stderr and exits with code 1.

## Referral

Join Make.Fun with referral code `c2znqw98`:
[make.fun](https://make.fun/?ref=c2znqw98)

## License

MIT — see [LICENSE](LICENSE).
