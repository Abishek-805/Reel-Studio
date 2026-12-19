# 031 Orange Balloon — Voice Rejection Root Cause & Audition Report

- **Project:** `projects/031-orange-balloon` (*Can an Orange Pop a Balloon?*)
- **Gate Status:** **PENDING OWNER LISTENING REVIEW** — Pick `take-a`, `take-b`, or `take-c` (or request direction adjustments).
- **Preservation Status:** Completed animation, `projects/031-orange-balloon/audio/`, `renders/YouTube.mp4`, `renders/Follow.mp4`, `assets/audio/studio/subscribe/audio/dry.wav`, `assets/audio/studio/youtube.wav`, and `production/voice-profile.json` remain unmodified.
- **Voice & Speed Policy:** Locked `Qwen3-TTS-1.7B-Aiden` (`seed: 1895`, `language: en`, natural speed `tempo = 1.0`, zero artificial pitch shifting, zero tempo scaling, zero post-FX EQ hacks).

---

## 1. Root-Cause Diagnosis: Why the Initial 031 Narration Sounded Breathy & Whisper-Like

Forensic acoustic comparison across raw synthesis (`native.wav`), pipeline RMS-balanced speech (`dry.wav`), and final audio mix (`mix.wav`) proves the whisper-like tone originated **100% in raw TTS generation (`audio/native.wav`)**, not in `aiden.py balance()` or `sound_design.py` mixing:

| Sample / Reference | Duration | Raw `volumedetect` Mean / Max | Balanced/Ref `volumedetect` Mean / Max | Active Speech RMS (`ActRMS`) | Spectral Bands (`100–350` / `350–1.2k` / `1.2k–3.5k` / `4k–10k`) | Mid Share (`0.5–2.5k`) | Presence–Air (`1.2k–3.5k` minus `4k–10k`) | `F0` `[p10, p50, p90]` Hz |
| :--- | ---: | ---: | ---: | ---: | :--- | ---: | ---: | :--- |
| **`010-popcorn` (`aiden.wav` raw ref)** | 31.76 s | -18.4 / -1.3 dB | -18.4 / -1.3 dB | -14.89 dBFS | `23.4 / 17.4 / +5.7 / -6.9` | 30.3% | +12.6 dB | `129.7 / 192.0 / 258.1` |
| **`023-raisins` v2 `take-a` (`dry.wav`)** | 26.80 s | — | -18.0 / -1.3 dB | -14.38 dBFS | `24.1 / 16.8 / +4.2 / -5.8` | 20.2% (`23.7%` raw) | +10.0 dB | `103.2 / 144.1 / 231.9` |
| **`020-chilli-codex` (`dry.wav`)** | 27.60 s | — | -18.3 dB RMS | -14.72 dBFS | `23.8 / 16.2 / +3.9 / -8.7` | 18.9% | +12.6 dB | — |
| **`027-paper-towel` (`dry.wav`)** | 27.28 s | — | -18.3 dB RMS | -15.04 dBFS | `24.2 / 16.2 / +1.8 / -9.5` | 19.7% | +11.3 dB | — |
| **Rejected `031` (`native.wav` raw)** | 25.04 s | **-23.2 / -5.8 dB** | — | **-19.42 dBFS** | **`20.9 / 8.9 / -6.9 / -13.5`** | **6.5%** | +6.6 dB | **drops to `132.2 / 125.0` (Beat 4)** |
| **Rejected `031` (`dry.wav` / `mix.wav`)** | 25.04 s | — | **-18.8 / -3.5 dB** | **-15.95 dBFS** | **`25.0 / 11.8 / -2.9 / -8.8`** | **6.0%** (`6.1%` mix) | **+5.9 dB** | collapsed formant ratio |

### Three Verified Root Causes
1. **Prompt Suppression & Length in `projects/031-orange-balloon/narration-direction.json`:**
   - The prompt grew to **791 characters** (nearly 3× the `244–297` char instructions on approved `010`, `020`, `023`, `027`), dropped the proven projection anchor (`"Tell a curious friend a kitchen science story in a warm, mature, confident American voice."`), inserted an abstract file reference (`"Raisins take-a"`), and stacked negative/lowering tokens (`"without shouting"` twice, `"Drop smoothly into a slightly quieter, curious tone"`, `"without exaggerating"`).
   - `speech.exe` (`Qwen3-TTS-1.7B-Aiden`, default voice timbre: `"Sunny American male voice with a clear midrange"`) responded directly to those lowering tokens by shifting phonation into sub-vocal, breathy speech (`92.9%` of raw energy trapped in `120–500 Hz`, decaying per second from `15–24 s` down to `-27.8, -29.0, -30.8, -25.7, -29.3, -33.1 dB`).
2. **Double-Newline (`\n\n`) Paragraph Splits in `projects/031-orange-balloon/script.txt`:**
   - Unlike `010`, `020`, and `027` (single continuous paragraph) and `023` (single `\n`), `031` inserted blank `\n\n` lines between all 5 sentences, repeatedly resetting prosody and contributing to wide `1.04 s` and `0.88 s` inter-sentence energy drops.
3. **Why Balance + Mix Couldn't Rescue It:**
   - `aiden.py balance()` applies slow RMS gain (capped at `+11 dB`), and `sound_design.py` adds no corrective vocal EQ. Boosting an intrinsically muted raw performance raised overall level to `-15.95 dBFS` active / `-3.5 dB` peak while leaving `91.7%` mix energy below `500 Hz` and `350–1200 Hz` speech projection weak (`11.8 dB` vs `16.2–17.4 dB` on approved episodes).

---

## 2. Clean 3-Take Audition Suite Comparison

All three auditions use the exact locked 58-word script written as one continuous paragraph (no `\n\n` breaks), synthesized cleanly on `Qwen3-TTS-1.7B-Aiden` (`seed: 1895`) with positive `275–297` char instructions anchored on `"Tell a curious friend a kitchen science story in a warm, mature, confident American voice."`, verified at **100% raw Whisper word coverage (58/58 words, 0 missing runs)** and **0.919–0.943 `"limonene,"` raw Whisper probability**.

*(Early experimental drafts testing `"chest resonance"` and multi-line pauses caused `"limonuni"` slurring or `-42 dB` late-take drop-offs and were discarded prior to packaging this clean suite.)*

| Metric | **Take A (`Recommended`)** | **Take B** | **Take C** | **Ref: `023-raisins` v2 `take-a`** | **Ref: `010-popcorn`** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Profile / Character** | Popcorn-Bright Storyteller | Chilli-Pace Punchy Discovery | Warm Balanced Science Educator | Approved Cinematic Benchmark | Canonical Aiden Reference |
| **Narration Duration** | `22.96 s` (`~151.6 WPM`) | `20.16 s` (`~172.6 WPM`) | `22.40 s` (`~155.4 WPM`) | `26.80 s` | `31.76 s` |
| **Raw `volumedetect` Mean / Max** | `-23.3 dB / -4.0 dB` | **`-19.9 dB / -1.3 dB`** | `-21.2 dB / -1.5 dB` | — | `-18.4 dB / -1.3 dB` |
| **Balanced `dry.wav` Mean / Max** | `-18.4 dB / -1.3 dB` | `-18.7 dB / -1.5 dB` | `-18.3 dB / -1.3 dB` | `-18.0 dB / -1.3 dB` | `-18.4 dB / -1.3 dB` |
| **`F0` `[p10, p50, p90]` Hz** | **`144.1 / 207.8 / 262.3`** | `111.1 / 164.9 / 210.5` | `125.0 / 161.6 / 205.1` | `103.2 / 144.1 / 231.9` | `129.7 / 192.0 / 258.1` |
| **Dry Spectral Bands (`100–350 / 350–1.2k / 1.2k–3.5k / 4k–10k`)** | **`23.1 / 17.3 / +2.7 / -9.9`** | `22.6 / 17.4 / +0.7 / -10.5` | `24.0 / 16.0 / +0.2 / -7.0` | `24.1 / 16.8 / +4.2 / -5.8` | `23.4 / 17.4 / +5.7 / -6.9` |
| **Raw Spectral Bands** | `18.0 / 13.2 / -1.1 / -15.4` | `20.5 / 17.0 / +0.3 / -13.2` | `21.2 / 13.6 / -2.7 / -9.7` | — | `23.4 / 17.4 / +5.7 / -6.9` |
| **Presence–Air (`1.2k–3.5k` minus `4k–10k`)** | **`+14.3 dB` raw / `+12.6 dB` dry** | `+13.5 dB` raw / `+11.2 dB` dry | `+7.0 dB` raw / `+7.2 dB` dry | `+10.0 dB` dry | `+12.6 dB` raw |
| **Raw Whisper Coverage / `"limonene,"` prob** | `58/58` (`1.0`) / `0.9229` | `58/58` (`1.0`) / **`0.9431`** | `58/58` (`1.0`) / `0.9186` | — | — |
| **Hook Beat (`0.0s`) Level & Pitch** | `-15.2 dBFS` / `250.0 Hz` (`touching` `275.9 Hz`) | `-16.2 dBFS` / `142.9 Hz` (`touching` `173.9 Hz`) | `-14.9 dBFS` / `168.4 Hz` (`peel` `170.2 Hz`) | — | — |
| **Payoff Land (`Its oil did all the work!`)** | **`-11.7 dBFS` / `266.7 Hz` (`work!` `285.7 Hz`, `+1.4 st`)** | `-12.0 dBFS` / `210.5 Hz` (`work!` `252.0 Hz`, `+3.0 st`) | `-13.0 dBFS` / `182.9 Hz` (`work.` `179.8 Hz`, `+1.8 st`) | — | — |
| **Payoff→Subscribe Clip (`dur` / `I` / `Peak`)** | `7.267 s` / `-14.4 LUFS` / `-2.7 dBFS` | `6.433 s` / `-15.1 LUFS` / `-2.7 dBFS` | `6.833 s` / `-15.6 LUFS` / `-2.7 dBFS` | — | — |

### Audition Files to Listen To
- **Take A (Recommended — Popcorn-Bright Storyteller):**
  - Opening hook + clue (`7.40 s`): `projects/031-orange-balloon/voice-audition/clips/take-a-opening.wav`
  - Final payoff + approved Subscribe transition (`7.267 s`): `projects/031-orange-balloon/voice-audition/clips/take-a-payoff-to-subscribe.wav`
  - Full balanced dry narration (`22.96 s`): `projects/031-orange-balloon/voice-audition/take-a/dry.wav` (`native.wav` also preserved)
- **Take B (Chilli-Pace Punchy Discovery):**
  - Opening hook + clue (`6.70 s`): `projects/031-orange-balloon/voice-audition/clips/take-b-opening.wav`
  - Final payoff + approved Subscribe transition (`6.433 s`): `projects/031-orange-balloon/voice-audition/clips/take-b-payoff-to-subscribe.wav`
  - Full balanced dry narration (`20.16 s`): `projects/031-orange-balloon/voice-audition/take-b/dry.wav` (`native.wav` also preserved)
- **Take C (Warm Balanced Science Educator):**
  - Opening hook + clue (`7.42 s`): `projects/031-orange-balloon/voice-audition/clips/take-c-opening.wav`
  - Final payoff + approved Subscribe transition (`6.833 s`): `projects/031-orange-balloon/voice-audition/clips/take-c-payoff-to-subscribe.wav`
  - Full balanced dry narration (`22.40 s`): `projects/031-orange-balloon/voice-audition/take-c/dry.wav` (`native.wav` also preserved)

### Recommendation Rationale & Honest Trade-Offs
- **Recommended: `take-a` (`22.96 s`)**
  - Matches `010-popcorn` pitch tessitura (`p50 = 207.8 Hz` vs `Popcorn 192.0 Hz`), opens energetically (`250.0 Hz`, `-15.2 dBFS`), drops modestly without collapsing on Beat 2 (`219.2 Hz`, `-16.9 dBFS`) and Beat 3–4 mechanism/tension (`177.8 Hz`, rising into `"burst."` at `202.5 Hz`), and closes with the strongest celebratory punch (`-11.7 dBFS`, `266.7 Hz`, `work!` at `285.7 Hz`) before handing off to the approved `"Stay curious. Subscribe for more."` stem.
  - **Honest note:** Raw `take-a/native.wav` starts with a `-23.3 dB` full-track mean (due to expressive contrast and clean silences) before `aiden.py balance()` normalizes cleanly to `-18.4 dB` mean / `-1.3 dB` peak (matching `010-popcorn`). If on listening `take-a` feels too high-pitched or dynamic, **`take-b` (`20.16 s`)** offers the strongest native raw output (`-19.9 dB` mean, `-1.3 dB` peak, `350–1200 Hz` at `17.0 dB` raw) in Aiden's crisper lower-midrange register (`164.9 Hz` median, `+3.0 st` upward snap into `"work!"`), though its `172.6 WPM` pace moves ~2.8 s faster than `take-a` and will compress visual beat windows slightly more. `take-c` (`22.40 s`) sits mid-register (`161.6 Hz` median) with gentler air-band softness (`+7.2 dB` presence-minus-air) and an exclamatory flattening on `"work."`.

---

## 3. Reproducible Locked Aiden Generation Guidance (For Future Episodes)

1. **Format `script.txt` as a single continuous paragraph** (no `\n\n` breaks between sentences; use `!` and `.` cleanly).
2. **Keep `narration-direction.json` `"instruction"` around `240–300` characters** and always start from the locked anchor:
   `"Tell a curious friend a kitchen science story in a warm, mature, confident American voice."`
3. **Use positive vocal direction only:** Avoid `"without shouting"`, `"quieter"`, `"whisper"`, `"without exaggerating"`, literal take labels (`"Raisins take-a"`), and bodily resonance words (`"chest resonance"` caused `"limonuni"` pronunciation drift).
4. **Synthesize strictly with `production/voice-profile.json`** (`Qwen3-TTS-1.7B-Aiden`, `--seed 1895`, natural speed `tempo = 1.0`). Inspect `native.wav` raw Whisper words + `350–1200 Hz` formant energy and perform actual listening comparison against `010-popcorn` / `023-raisins take-a` before proceeding to alignment or mixing.

---

## 4. Action Plan Upon Owner Approval

Once the owner picks a take (or approves a tuned variant):
1. Copy the approved take (`native.wav`, `dry.wav`, `raw.json`, `aiden.json`, `script.txt`, `narration-direction.json`, `performance.json`) into `projects/031-orange-balloon/audio/` and root configs.
2. Regenerate `words.json`, `YouTube.srt`, `Follow.srt`, and Remotion `KineticCaptions` timing against the newly aligned `raw.json` / `dry.wav`.
3. Retime `sfx_cues.json`, `storyboard.json`, and the `031-orange-balloon` TSX shot cues cleanly to the aligned beats, re-run `scripts/sound_design.py` (`-16 ±1 LUFS`, `<= -1 dBTP`), and render + inspect both `YouTube.mp4` and `Follow.mp4` before final delivery approval.
