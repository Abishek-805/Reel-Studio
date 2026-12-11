<#
.SYNOPSIS
Reproducible Windows bootstrap script for Viral Reel Studio.
Restores Python virtual environments, Node.js projects, and verifies system prerequisites.
#>
param(
    [switch]$SkipDownloads
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

Write-Host "=== Viral Reel Studio Windows Bootstrap ===" -ForegroundColor Cyan

# 1. Verify Core System Tools
$requiredCmds = @("node", "npm", "python", "uv", "git", "ffmpeg", "ffprobe")
foreach ($cmd in $requiredCmds) {
    if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) {
        throw "Required tool '$cmd' not found on PATH. Install it before running setup."
    }
}

# 2. Restore HyperFrames root packages & Remotion video-engine packages
Write-Host "Installing root HyperFrames dependencies..." -ForegroundColor Yellow
npm ci

Write-Host "Installing video-engine Remotion dependencies..." -ForegroundColor Yellow
Push-Location (Join-Path $Root "video-engine")
npm ci
npx remotion browser ensure
Pop-Location

# 3. Restore primary .venv (Piper, Edge TTS, faster-whisper, ComfyUI client deps)
if (-not (Test-Path (Join-Path $Root ".venv"))) {
    Write-Host "Creating .venv via uv..." -ForegroundColor Yellow
    uv venv .venv
}
uv pip install --python .\.venv\Scripts\python.exe -r requirements.txt

# 4. Restore isolated .venv-kokoro (Python 3.12 CPU runtime for Kokoro-82M)
if (-not (Test-Path (Join-Path $Root ".venv-kokoro"))) {
    Write-Host "Creating isolated Python 3.12 .venv-kokoro via uv..." -ForegroundColor Yellow
    uv venv --python 3.12 .venv-kokoro
}
uv pip install --python .\.venv-kokoro\Scripts\python.exe kokoro-onnx==0.6.1 soundfile==0.14.0 onnxruntime==1.32.0 espeakng-loader==0.2.4 phonemizer==3.6.0 numpy==2.5.5 truststore==0.10.5

# 4b. Restore isolated .venv-chatterbox (Python 3.12 CPU runtime for Chatterbox-Turbo-ONNX)
if (-not (Test-Path (Join-Path $Root ".venv-chatterbox"))) {
    Write-Host "Creating isolated Python 3.12 .venv-chatterbox via uv..." -ForegroundColor Yellow
    uv venv --python 3.12 .venv-chatterbox
}
uv pip install --python .\.venv-chatterbox\Scripts\python.exe onnxruntime==1.32.0 transformers==5.27.0 huggingface-hub==2.7.0 numpy==2.5.5 librosa==1.0.1 soundfile==0.14.0 tqdm==4.70.1 truststore==0.10.5

# 5. Model Weights Check
$requiredModels = @(
    "assets/models/chatterbox-turbo-onnx/onnx/conditional_decoder_quantized.onnx",
    "assets/models/chatterbox-turbo-onnx/onnx/language_model_quantized.onnx",
    "assets/models/chatterbox-turbo-onnx/onnx/speech_encoder_quantized.onnx",
    "assets/models/chatterbox-turbo-onnx/onnx/embed_tokens_quantized.onnx",
    "assets/models/kokoro/kokoro-v1.0.onnx",
    "assets/models/kokoro/voices-v1.0.bin",
    "assets/models/piper/en_US-libritts_r-medium.onnx",
    "assets/models/checkpoints/DreamShaper_8_pruned.safetensors",
    "assets/models/loras/StoryBookRedmond15-KidsRedmAF-KidsBook.safetensors",
    "assets/models/controlnet/control_v11p_sd15_canny_fp16.safetensors",
    "assets/models/upscale_models/RealESRGAN_x4plus_anime_6B.pth"
)
Write-Host "`nChecking model files in assets/models/..." -ForegroundColor Cyan
foreach ($rel in $requiredModels) {
    $exists = Test-Path (Join-Path $Root $rel)
    $tag = if ($exists) { "[OK]" } else { "[MISSING]" }
    Write-Host "  $tag $rel"
}
if (-not $SkipDownloads) {
    Write-Host "`nSee docs/SETUP_AND_RECOVERY.md for official URLs/SHA checks to restore any missing model weights or ComfyUI." -ForegroundColor Gray
}
Write-Host "Bootstrap complete." -ForegroundColor Green
