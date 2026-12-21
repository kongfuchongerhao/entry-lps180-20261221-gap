# First to Pass: Longest Palindromic Substring

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/kongfuchongerhao/entry-lps180-20261221-gap/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/kongfuchongerhao/entry-lps180-20261221-gap/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for the make.fun bounty
[u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95):
given input lines, print the length of each line's longest palindromic
substring.

## Approach

Manacher's algorithm in two linear passes (odd centres, then even
centres), reusing mirror radii inside the rightmost-reaching palindrome
found so far. Every line costs O(n), including worst cases like a single
repeated character. Comparisons are case-sensitive; an empty line
answers 0.

## Run

```sh
node main.mjs
```

With test files in `/input/<id>.in`, answers are written to
`$MAKEFUN_OUTPUT_DIR/<id>.out` (default `/output`). Otherwise the
program reads stdin and writes stdout:

```sh
printf 'babad\ncbbd\n' | node main.mjs
# 3
# 2
```

## License

MIT — see [LICENSE](LICENSE).
