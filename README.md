# spotdiff-game-02

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/gc-cheng/spotdiff-game-02/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/gc-cheng/spotdiff-game-02/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**The Gilded Menagerie** — a spot-the-difference picture book in fifteen plates.

Every plate is painted twice, but the twin is never quite true. Five scenes
(a lantern market at dusk, a clockwork aviary, a harbor of paper boats, a
midnight bakery, a festival of kites) across three rounds of deepening
subtlety: five, six, then seven quiet changes per plate — a colour shifted,
a lantern gone dark, a cat that was never there, a newcomer in the twin.

- Procedurally painted vector scenes: ~50 hand-written painters, characters
  with faces, signage, layered depth. No image assets, no network requests.
- Combo multiplier tiers (×1 → ×2 → ×3 → ×5 fever), streak scoring, a
  lantern hint with cooldown, a magnifying lens, misclick time penalties.
- Difference-type tally and S/A/B/C grades with stars on every clear screen.
- "Today's Pair": one plate a day, seeded by the date.
- Full keyboard play, procedural WebAudio pad and chimes per scene,
  progress saved locally. One self-contained `game/index.html`.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser — it plays offline
from its own files. `node main.ts` writes the make.fun dossier (see
`MAKEFUN_OUTPUT_DIR`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=3pf76s6q&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
