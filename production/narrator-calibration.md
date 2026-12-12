# Local calibration • 12 December 2026

Both engines read the same two passages in one worker launch each. The scripts tested a familiar question about condensation and a heartbeat explanation with a number and “stethoscope”. Files remain under assets/voice-samples/studio-calibration. Compare turbo-match.wav and ming-match.wav at the same volume. The untouched takes are turbo/take.wav and ming.wav. The user requested all speech and review stay local. Gemini was excluded by choice. No cloud credentials used.

| Single run | Michael | Ming |
|---|---:|---:|
| Dry seconds | 12.417 | 13.300 |
| Worker seconds including loading | 56.64 | 95.05 |
| Sampled process tree RSS, MiB | 1707 | 3411 |
| Sampled whole GPU usage, MiB | 2706 | 3804 |
| F0 estimates, P10 / median / P90 Hz | 94 / 127 / 190 | 99 / 152 / 281 |
| First question ending, semitones | −0.9 | −2.5 |
| Following gap, seconds | 0.38 | 0.58 |

Local raw ASR matched both passages, including “stethoscope”. The pitch estimates can include octave errors. At 0–3.12 s check the question's fall on Ming against Michael's 0–2.64 s. Check that the second passage begins as a fresh thought and that the speaker remains consistent. Different segmentation and one cold run per worker limit speed comparisons. No retries of completed inferences. Ming download required retries. No evidence yet for repeatability, naturalness, maturity or emotional superiority. No independent local audio listener was available.

Michael uses the synthetic reference and hashes in voice-profile.json. [Ming model](https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B) and [runtime](https://github.com/inclusionAI/Ming-3.0-tts/tree/c88c023ea6ccc08fd1e7a1d289cb6246c21deff1) declare MIT. Its test used generated speech without a cloned voice, built-in identity or third-party recording. PyTorch, torchaudio, Transformers and other dependencies remain in a separate local environment with their own terms. No packages or weights redistributed. Clear the intended fixed identity and dependencies before permanent deployment. FREEFORM instruction was “Mature adult male American science narrator. Ask the opening question warmly, connect the explanation, give the two sounds a little surprise, then settle into calm confidence.” The seed controls sampling and cannot guarantee identity across stories.

One successful short sample satisfies the compatibility test only. Skip Qwen and further installs. Keep Candidate 06 temporary, with no permanent selection until the user hears and approves an example. Record the file hash, approved voice settings and revision before switching. Reconfirm any later identity change.
