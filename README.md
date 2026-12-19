# Dusk Archipelago

[![make.fun bounty](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/V1iolet/dusk-archipelago/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/V1iolet/dusk-archipelago/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

An original pseudo-3D flight game built for the make.fun bounty
**“Make the best flight game”** (`best-flight-game-20261219-1200`).

Thread all **8 glowing rings** over a sunset island chain, then bring the
plane home and land on the runway. Combo scoring rewards smooth flying;
stalls, sink-rate warnings, terrain strikes and ditching in the lagoon are
all modelled.

## Play

Open `game/index.html` in any desktop browser — it is a single static file,
works fully offline, and makes no network requests.

| Control | Action |
| --- | --- |
| `W`/`S` or `↑`/`↓` | Pitch |
| `A`/`D` or `←`/`→` | Bank & turn |
| `Shift` / `Ctrl` | Throttle up / down |
| Mouse drag / wheel | Steer / throttle |
| `C` | Chase ⇄ cockpit camera |
| `P` / `R` / `M` | Pause / restart / mute |

## Highlights

- Hand-rolled perspective projection on Canvas 2D: 14 islands with
  altitude-banded terrain, pine speckle, beach halos, a lit runway with
  approach lights, tower and hangars, drifting dusk clouds, sun glitter.
- Vector-drawn hero plane with bank animation, nav lights, strobe,
  wingtip vapour and ground shadow; cockpit view with live gauges and yoke.
- HUD: airspeed, altitude, heading, vertical speed, attitude indicator,
  mission plate with ring distance/combo, and an archipelago minimap.
- Synthesised WebAudio engine, chimes and fanfare — zero asset files.

## Package

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22+
```

Copies `game/` and `screenshots/` (4 JPEG renders, each under the
256 KiB cap) into `MAKEFUN_OUTPUT_DIR` (or `./out`) and writes
`dossier.json` with `buildDossier` from `vendor/makefun-game.ts` —
the make.fun library copied byte-for-byte from the official bounty
kit — so the dossier matches what the scorer rebuilds.

## Before submitting

The entry files are complete. Submission itself still needs: a public
GitHub repository (the entered commit is snapshotted), a make.fun
account, and the AI session transcript bundle that proves the entry
was built by the entrant's own agent.

## License

MIT — see `LICENSE`.
