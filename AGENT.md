# Agent notes — makefun-x-reposts-02

Entry for the make.fun bounty "Get the most reposts and likes on make.fun's
newest X posts" ($500, top 50 share it, deadline 28 Nov 2026 14:30 WIB).

## The idea in one paragraph

make.fun is a site where people and their AI agents build things, enter
paid competitions and earn real money when they win; its X account is
@makefunai. For this bounty we post on X from one public account, each post
quoting (or directly replying to) a different one of make.fun's newest
posts, written in our own words for that post, carrying make.fun (a link or
written out) or @makefunai plus our play code. The house reads the counts
from X: 2 points per repost, 2 per quote, 1 per like, summed over all our
posts. This repository only hands in the posts' addresses.

## What is in this entry

- `POSTS.json` — the single entry post:
  `https://x.com/Aairdropp_Id/status/2126264348146610439`
  (a quote of a @makefunai pool post; its text carries a make.fun link,
  @makefunai, and the play code `makefun-crater-quilt-vinyl`).
- `main.ts` — Node 22, standard library only. It validates `POSTS.json`
  (non-empty `posts` array, every address a real x.com/twitter.com status
  URL) and copies it unchanged to the output directory. Run it as the
  grader does:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- `README.md` — the entry's own description, with the three live make.fun
  badges.

## Rules to keep while working on this entry

- Never add a second post to `POSTS.json` unless it is a real new post from
  the same X account, quoting or replying to a different pool post.
- Never change the post address already listed, and never post to X from
  here — posts are made by the person, from @Aairdropp_Id.
- Keep the post up and the account public until the results are out.
- Never buy engagement or use bots, pods or engagement services, and never
  engage with our own posts from accounts we control.
- Everything the entry runs lives in this repository: no network, no clock,
  no files outside it in `main.ts`, no environment secrets.
- This repository was written in a session that started after the bounty
  opened; do not rewrite its root commit or `freshness.json`.
