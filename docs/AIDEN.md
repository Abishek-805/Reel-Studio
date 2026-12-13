# Aiden | approved voice

Use the built-in English speaker aiden with seed 1895, natural speed and one connected request. The original popcorn audition is the listening reference; the balanced spoon story confirmed the selection. No cloning. Treat a speaker, model, runtime or speed change as a new approval decision.

From the studio root, after script comparison and first-watch:

    .venv/Scripts/python.exe scripts/voice_pipeline.py aiden projects/NNN-topic

Then follow production/topic-to-post.md. Direct a warm, curious friend explaining a discovery. Replace the popcorn-specific pressure and split cues with the real turning point of the story. Never read stage directions aloud. Keep the final word clear. Do not force excitement. Check local raw transcription, level changes and listening separately.

Restore the pinned Q5_K GGUF from https://huggingface.co/sakasegawa/Qwen3-TTS-12Hz-1.7B-CustomVoice-GGUF (Apache 2.0) under .cache/qvoice. Restore speech.exe and speech.dll from https://github.com/nyosegawa/speech.cpp/releases/tag/v0.18.0 Windows x64 Vulkan (MIT) under .cache/qvoice/win. Verify file hashes against production/voice-profile.json. Restore the original audition WAV at the profile reference path from local backup. No model or voice files go in Git.

Balance speech by measuring the 80th percentile of 100 ms energy over about 5.6 s. Smooth gain over 2.1 s, cap it at -6/+11 dB and limit peaks. Do not stretch speech. Retain native.wav on new recordings. Use dry.wav for alignment. Verify the encoded mix separately.
