# ASTRA Reaction Lab (11-Game FPS Reflex & Aim Arcade)

High-precision browser training & benchmark suite powered by `requestAnimationFrame`, `pointerrawupdate`, Web Audio API, and `crypto.getRandomValues` CSPRNG.

## 11 Competitive Modes (with `EZ / MEDIUM / HARD` & `Chaos MAX`)
### Aim & Tracking
- **Aim Tracker (Micro):** Continuous 20s cursor tracking on `24px (EZ)`, `15px (MEDIUM)`, or `9px (HARD)` orbs with CSPRNG strafing & burst sprints.
- **Gridshot Frenzy (30s):** 3 concurrent targets (`54px / 34px / 19px`) with instant CSPRNG respawn.
- **Aim Flick (20 Targets):** Distant jump (`>180px`) & drift targets (`42px / 24px / 11px`).
- **Spidershot Reset:** Center anchor ⇄ random peripheral micro-target (`38px / 22px / 12px`).
- **Moving Peeker:** Headshot targets peeking out from cover pillars (`34px / 22px / 12px`) for brief windows.

### Reflex, Keyboard & Cognitive
- **Visual Reflex (5x):** Sub-millisecond reaction test with extreme `0.65s–8.4s` CSPRNG delays and anti-count decoys.
- **Trigger Discipline (`Go / Bait`):** Shoot green, hold fire against multi-color bait flashes.
- **Audio Reflex (`Beep`):** Variable-frequency (`520Hz–1520Hz`) audio reaction drill.
- **WASD Key Dash:** Rapid-trigger keyboard dash (`5 / 8 / 13` random key pool).
- **Stroop Color Trap:** Click the ink color (`1–4` or mouse) while ignoring mismatched text traps.
- **Chimp Memory Blitz:** Flash-memorize `1..N` (`5 / 7 / 10` starting digits) across 5 stages before numbers vanish.

## Rank System & Music Deck
- **22 Transparent Division Badges:** `Iron I–III` → `Bronze I–III` → `Silver I–III` → `Gold I–III` → `Platinum I–III` → `Ascendant I–III` → `Immortal I–III` → `Radiant`.
- **ASTRA Music Deck:** Built-in Web Audio Phonk/Synth Beats (126–150 BPM), direct HTML5 `<audio>` Pop & Phonk streaming with live Audius/Apple song search, and local `.mp3`/`.wav` drop-in playback.
- **Live Online Player Counter:** Zero-PII real-time online count & mode/rank presence powered by MQTT-over-WebSockets (`EMQX` + `HiveMQ` automatic failover) with tab synchronization.
- **100% Client-Side & Privacy-Safe:** Zero tracking, zero analytics, and zero backend dependencies; scores stay strictly in browser `localStorage`.
