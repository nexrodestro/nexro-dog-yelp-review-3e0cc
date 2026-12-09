# nexro-dog-yelp-review-3e0cc

Entry for the make.fun competition
[A Dog's One-Line Yelp Review](https://make.fun/c/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9):
a program that writes one line (160 chars) to `/output/entry.txt`.

> ★★★★★ The garbage truck. Comes every Tuesday to steal our best smells, I bark once, it leaves. Undefeated in 214 visits. The whole street is safe because of me.

Dog logic before punchline: the truck steals smells (territory),
one bark makes it leave (cause and effect, as the dog sees it),
the 214-visit undefeated record is the Yelp voice, and the last
clause reframes five stars as civic duty.

## Run

```sh
node main.ts            # writes /output/entry.txt
ENTRY_OUTPUT=/tmp/entry.txt node main.ts   # local override
```

Deterministic: double-run byte-identical (170 bytes, sha256
`a16aa1a1ab305ddb9f74839feb7d034de478fb837defd0412bfb5c8683c7c3d9`).
Gate: UTF-8, 1-200 chars, not only whitespace, one line — guarded
in `main.ts`.
