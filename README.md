# ASTRA Reaction Lab (20-Game FPS Reflex, 3D Aim & Replay Telemetry Suite)

High-precision browser training & benchmark suite powered by `requestAnimationFrame`, `pointerrawupdate`, Pointer Lock 3D projection, Web Audio API, IndexedDB, and `crypto.getRandomValues` CSPRNG.

## 20 Competitive Modes (with `EZ / MEDIUM / HARD` & `Chaos MAX`)
### Aim & 3D Range (12 Modes)
- **3D FPS Flick (20 Targets):** Perspective 3D firing range with `Pointer Lock`, Valorant/CS2 sensitivity converter (`cm/360°`), and center-crosshair hitscan checks.
- **180° Flick Turn (18 Wide Turns):** Wide-angle `115°–175°` 3D turn range with directional radar indicators (`TURN LEFT / RIGHT`) to benchmark high-Hz mice and monitors.
- **Aim Tracker (Micro):** Continuous 20s cursor tracking on `24px (EZ)`, `15px (MEDIUM)`, or `9px (HARD)` orbs with CSPRNG strafing & burst sprints.
- **Gridshot Frenzy (30s):** 3 concurrent targets (`54px / 34px / 19px`) with instant CSPRNG respawn.
- **Tile Frenzy (30s):** `4x4 / 5x5` high-speed tap matrix with 3 concurrent lit tiles and accuracy penalty.
- **Target Switch (25s):** Track-and-lock elimination against 3 continuously gliding targets (`34px / 24px / 15px`).
- **Aim Flick (20 Targets):** Distant jump (`>180px`) & drift targets (`42px / 24px / 11px`).
- **Spidershot Reset:** Center anchor ⇄ random peripheral micro-target (`38px / 22px / 12px`).
- **Moving Peeker:** Headshot targets peeking out from cover pillars (`34px / 22px / 12px`) for brief windows.
- **Spray Control (3×15):** Inverted AK/Vandal recoil pattern compensation drill (`34px / 24px / 15px` precision rings).
- **Counter-Strafe (15 Kills):** Horizontal `A / D` parallax movement with live `DEADZONE` stop-and-shoot accuracy enforcement.
- **Peek & Prefire (15 Angles):** Tactical corner cover swing (`A / D`) with enemy reaction timer rings and counter-strafe prefire scoring.

### Reflex, Keyboard & Cognitive (8 Modes)
- **Visual Reflex (5x):** Sub-millisecond reaction test with extreme `0.65s–8.4s` CSPRNG delays and anti-count decoys.
- **Trigger Discipline (`Go / Bait`):** Shoot green, hold fire against multi-color bait flashes.
- **Audio Reflex (`Beep`):** Variable-frequency (`520Hz–1520Hz`) audio reaction drill.
- **Peripheral Ping (10x):** Center fixation cross with peripheral radar pings (`18px / 12px / 8px`).
- **WASD Key Dash:** Rapid-trigger keyboard dash (`5 / 8 / 13` random key pool).
- **Stroop Color Trap:** Click the ink color (`1–4` or mouse) while ignoring mismatched text traps.
- **Chimp Memory Blitz:** Flash-memorize `1..N` (`5 / 7 / 10` starting digits) across 5 stages before numbers vanish.
- **Sequence Matrix:** Replicate CSPRNG grid patterns across `3x3 / 4x4` cognitive memory pads.

## Pro Tools, Hardware Diagnostics & Live 1v1
- **Mouse Polling Rate (Hz) & Switch Diagnostic:** Live `pointerrawupdate` Hz histogram & `<60ms` switch bounce/double-click fault tester.
- **Hitmarker X, Floating Telemetry & Hit Sounds:** Crisp `Crisp`, `Thock`, and `Bell` audio feedback with `ms` / `MISS` popups.
- **Daily 4-Stage Pro Warmup:** Guided sequential routine (`Gridshot -> Tracker -> Target Switch -> Visual`).
- **Custom FPS Crosshair Studio:** Unified zero-latency SVG/Canvas crosshair with 5 pro presets, custom hex color, length/thickness/gap/dot/opacity sliders, outline, T-shape mode, lock flash, and shareable import/export codes.
- **Live Online Callsign & 1v1 Duel Room:** Zero-PII real-time player counter, custom callsign, and room-code synchronized 1v1 score duels over MQTT-over-WSS.
- **Auto Gameplay Video Recorder (`High-Hz rAF WebM` + `Auto/VP9/VP8` + SFX Audio + IndexedDB):** Captures gameplay via `requestAnimationFrame` (`60 FPS` stream + HUD + crosshair + hitmarkers + WebAudio SFX), supports `Auto / VP9 / VP8` codec switching, persists up to 12 clips (`20 MB` cap) in `IndexedDB`, and offers `0.5x` slow-motion & `.webm` download.
- **Global Top-10 Leaderboard (`WebCrypto SHA-256 Proof-of-Play`):** Real-time per-mode Top-10 rankings over MQTT-over-WSS retained topics with cryptographic `SHA-256` Proof-of-Play (`✓PoP`) verification and human plausibility anti-spoof gates.
- **Shot Heatmap & Aim Bias Analytics:** Records radial shot offsets `(dx, dy)` across Aim modes (`localStorage`) and renders a diagnostic target scatter plot showing horizontal/vertical bias and spread advice.
- **Installable PWA (`Service Worker` + Manifest):** Offline-capable static asset caching (`sw.js`) and desktop/mobile `Install App` support (`manifest.webmanifest`).
- **Full Responsive UI & PNG Scorecard:** Mobile/tablet breakpoints + one-click PNG Scorecard & JSON telemetry export.
- **ASTRA Music Deck:** Built-in Web Audio Phonk/Synth Beats (126–150 BPM), direct HTML5 `<audio>` Pop & Phonk streaming with live Audius/Apple song search, and local `.mp3`/`.wav` drop-in playback.
- **Live Online Player Counter:** Zero-PII real-time online count & mode/rank presence powered by MQTT-over-WebSockets (`EMQX` + `HiveMQ` automatic failover) with tab synchronization.
- **100% Client-Side & Privacy-Safe:** Zero tracking, zero analytics, and zero backend dependencies; scores stay strictly in browser `localStorage`.
