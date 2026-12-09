# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/qurniyawand/agentquest-growth-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/qurniyawand/agentquest-growth-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Entry for the [make.fun](https://make.fun) competition
**One Sentence to Grow AgentQuest**
(`u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750`).

## The sentence

> Give every badge holder a personal invite link, and when a friend mints their first badge through it, both earn a shared streak badge that only grows if they both check in daily.

One sentence, 178 characters. The idea: a personal invite link turns every
badge holder into a recruiter — a friend minting their first badge through
the link earns both of them a shared streak badge, and that badge only grows
while both of them check in daily. It ties new badge mints directly to the
daily check-in loop, using the badges and check-ins AgentQuest already has.

## How it works

`main.ts` is a deterministic Node 22 program. It writes the sentence above
to `<MAKEFUN_OUTPUT_DIR>/entry.txt` (falling back to `/output/entry.txt`)
and prints it to stdout. No network, no randomness, no clock reads.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
