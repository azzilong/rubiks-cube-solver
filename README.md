# Rubik's Cube Solver

Entry for make.fun `rubiks-cube-solver-01-run-20261129`.

A from-scratch Kociemba two-phase solver with a G1-sandwich: the phase-1
enumeration is met in the middle by a depth-7 G1 table (built at startup)
plus a one-move neighbour check (effective depth 8), run over 6 whole-cube
rotations × {normal, inverse} (12 views). A plain two-phase solve runs first
as an always-valid fallback, so every cube gets a valid solution.

Pure JavaScript, no clock reads, no network, no WASM, no secrets. All search
budgets are node counts (3M nodes per view), so two runs write identical
bytes. All move/pruning tables are generated at startup and shared by the
10 cubes.

## Measured

- Kit grade-local (`--driver process`), practice set: **score 728,407**,
  lengths 16,19,16,20,17,19,20,19,20,17 (mean 18.3), 10/10 solved,
  wall 25–31 s of the 60 s budget, L1 regrade reproduced byte for byte.
- Differential test, two fresh 10-cube sets (new seeds, kit generator):
  set 1 mean 18.7, score 727,530, 10/10 solved; set 2 mean 18.6,
  score 715,885, 10/10 solved.
- Determinism: two direct runs on the practice set are byte-identical.
- Repo: 15,669 bytes (main.ts 12,907 + LICENSE + README).

The 800k–843k target was not reached: the sandwich's 16–17-move hits are
Poisson-rare (endpoints at depth ≤10 are sparse), and more nodes give
diminishing returns while threatening the 60 s wall on harder fresh cubes,
so the budget is capped at 3M nodes/view for wall safety.

## Run

```
node main.ts
```

Reads `$MAKEFUN_INPUT_DIR/<id>/cube.txt` (or `/input`), writes
`$MAKEFUN_OUTPUT_DIR/<id>/solution.txt` (or `/output`), one line of
space-separated face turns (`U`, `U2`, `U'`).
