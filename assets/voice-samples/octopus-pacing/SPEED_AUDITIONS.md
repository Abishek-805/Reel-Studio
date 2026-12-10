# Kokoro `am_fenrir` Speed & Pacing Auditions (`002-octopus-three-hearts`)

Measured directly with `ffprobe` (`words / duration_s * 60`). Coherent multi-sentence synthesis avoids choppy phrase transitions while controlling real WPM.

## 1. Opening Hook Excerpt (`26` words, `--sentence-pause 0.16 --clause-pause 0.07`)
| Setting | File | Duration | Measured WPM | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `--speed 1.10` | `hook_speed_1_10.wav` | `7.893s` | `197.6 WPM` | Very crisp and snappy opening punch; slightly brisk if carried unchanged through complex anatomy. |
| `--speed 1.15` | `hook_speed_1_15.wav` | `7.723s` | `202.0 WPM` | Noticeably fast on short hook; reduces breathing space between clauses. |
| `--speed 1.20` | `hook_speed_1_20.wav` | `7.509s` | `207.7 WPM` | Too rushed for dense anatomical terms (`hemocyanin`, `branchial`). |

## 2. Full 112-Word V3 Script (`--sentence-pause 0.16 --clause-pause 0.06`)
| Setting | File | Duration | Measured WPM | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `--speed 1.04` (flat) | `full_speed_1_04.wav` | `34.763s` | `193.3 WPM` | Slightly above `185 WPM` target when synthesized as one unpaused block. |
| `--speed 1.08` (flat) | `full_speed_1_08.wav` | `34.251s` | `196.2 WPM` | Energetic, slightly hurried. |
| `--speed 1.12` (flat) | `full_speed_1_12.wav` | `33.547s` | `200.3 WPM` | Too tight between biological explanations. |
| Directed test (`1.04 / 1.02 / 1.01`, `0.16s` gaps) | (test run) | `40.235s` | `167.0 WPM` | Lower edge of `165–185 WPM`; clear and natural. |
| **Selected V3** (`1.10 / 1.08 / 1.06`, `0.14s` gaps) | `video-engine/public/octopus-three-hearts/narration.wav` | **`39.171s`** | **`171.6 WPM`** | Crisp storytelling energy dead-center in `165–185 WPM` with natural phrasing. |
