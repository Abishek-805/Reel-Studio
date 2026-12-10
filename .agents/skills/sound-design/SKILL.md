---
name: sound-design
description: Mix narration, subtle background music, and synchronized sound effects with FFmpeg loudness normalization while tracking asset licenses.
---

# Sound Design & Audio Mixing

Use this skill during Stage 8 (Sound Design).

## Principles
- **Narration Priority:** Keep spoken narration crisp and dominant (normalized around `-16 LUFS`).
- **Music & SFX Ducking:** Duck subtle background music to `-26` to `-30 dB` under narration, and align short SFX (whooshes, water ripples, clicks, impacts) to exact scene transitions/actions.
- **Licensing:** Never use copyrighted music or SFX without documented permission. Record every external audio file's source URL and license in `assets/assets-manifest.json` and `projects/<slug>/assets-manifest.json`.

## FFmpeg Mixing Pattern
```powershell
ffmpeg -y -i narration.wav -i bgm.mp3 -filter_complex "[0:a]loudnorm=I=-16:TP=-1.5:LRA=11[vo];[1:a]volume=0.14[bg];[vo][bg]amix=inputs=2:duration=first:dropout_transition=2[out]" -map "[out]" -c:a pcm_s16le mixed_audio.wav
```
