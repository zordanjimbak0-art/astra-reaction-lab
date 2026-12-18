# ASTRA Reaction Lab

High-precision competitive FPS reflex & aim training suite powered by zero-latency browser primitives (`requestAnimationFrame`, `pointerrawupdate`, Web Audio API, and `crypto.getRandomValues` CSPRNG).

## Modes
- **Visual Reflex (5x):** Sub-millisecond visual reaction test with **Chaos MAX** CSPRNG delay (`0.65s – 8.4s`), anti-count fake color shifts, and random teleport `GO!` targets.
- **Aim Tracker (Micro):** Smooth tracking arena against moving micro-targets with 3 difficulty levels:
  - `EZ` (`24px`)
  - `MEDIUM` (`15px`)
  - `HARD` (`9px` micro-dot + burst sprints & erratic CSPRNG zig-zags)
- **Aim Flick (20 Targets):** Distant jump & drift precision clicking across `EZ`, `MEDIUM`, and `HARD`.
- **Trigger Discipline (`Go / Bait`):** Hold-fire training against multi-color bait flashes.
- **Audio Reflex (`Beep`):** Variable-frequency auditory reflex test (`520Hz – 1520Hz`).
- **Rank Ladder & Career:** 8-Tier / 22-Division competitive rank progression (`Iron I` → `Radiant`) with RR progress bar and local career tracking.

## Live Demo
Deployed publicly via GitHub Pages.
