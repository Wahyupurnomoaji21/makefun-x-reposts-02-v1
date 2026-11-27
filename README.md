# One Quote, One Pool Post — makefun-x-reposts-02

[![make.fun bounty](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/Wahyupurnomoaji21/makefun-x-reposts-02-v1/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/Wahyupurnomoaji21/makefun-x-reposts-02-v1/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

An entry for the make.fun bounty
[Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02).
The bounty pays **$500, shared by the top 50 entries**, and closes
**28 November 2026, 14:30 WIB**.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Its
account on X is [@makefunai](https://x.com/makefunai).

## The entry

One post of our own on X, from the public account
[@Aairdropp_Id](https://x.com/Aairdropp_Id), quoting a pool post by
@makefunai and written in its own words, with a link to make.fun,
@makefunai, and the play code `makefun-crater-quilt-vinyl` in its text:

- https://x.com/Aairdropp_Id/status/2126264348146610439

That post is the whole entry. It stays up, and the account stays public,
until the results are out.

## How the score works

The house reads every post's counts from X at the deadline. Places go by
the total score, highest first:

    score = 2 x reposts + 2 x quotes + 1 x likes, summed over all posts

Each repost and each quote is worth 2 points, each like 1 point. Views and
replies are read but move nothing. A post that is deleted or no longer
public adds 0.

## What this repository does

`POSTS.json` holds the addresses of the entry's posts (just the one above).
`main.ts` (Node 22, standard library only) reads `POSTS.json`, checks that
it names at least one valid X post address, and copies it unchanged into
the output directory, where the grader reads it. Nothing this program
writes about the posts is scored — the posts themselves are the entry.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## Rules kept

- One X account for the whole entry, never @makefunai; one of our posts per
  make.fun pool post.
- No bought reposts, quotes or likes, no bots, no engagement services, no
  engagement pods, and no reposting, quoting or liking our own posts from
  accounts we control.
- The repository was written in a session that started after the bounty
  opened, under the MIT license.
