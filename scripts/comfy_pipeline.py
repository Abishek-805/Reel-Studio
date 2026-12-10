"""Local ComfyUI REST API automation for Viral Reel Studio.

Optimized for 4 GB VRAM (RTX 3050) + 16 GB RAM:
- Auto-launches ComfyUI with `--lowvram` if not already listening on 127.0.0.1:8188
- Supports SD 1.5 checkpoints, selective LoRA loading, Canny ControlNet,
  memory-efficient RealESRGAN upscaling, and local CPU rembg background removal
- Caches outputs by deterministic SHA-256 workflow hash and records asset
  provenance + licensing in assets/assets-manifest.json
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.parse
from pathlib import Path
from typing import Any

WORKSPACE_ROOT = Path(__file__).resolve().parent.parent
COMFY_DIR = WORKSPACE_ROOT / "tools" / "ComfyUI"
COMFY_PYTHON = COMFY_DIR / ".venv" / "Scripts" / "python.exe"
COMFY_URL = "http://127.0.0.1:8188"
MANIFEST_PATH = WORKSPACE_ROOT / "assets" / "assets-manifest.json"
CACHE_INDEX_PATH = WORKSPACE_ROOT / "assets" / "illustrations" / ".cache_index.json"
REMBG_MODELS_DIR = WORKSPACE_ROOT / "assets" / "models" / "rembg"

os.environ.setdefault("U2NET_HOME", str(REMBG_MODELS_DIR))

try:
    import truststore
    truststore.inject_into_ssl()
except ImportError:
    pass

import requests
from PIL import Image
from rembg import new_session, remove

HTTP = requests.Session()
HTTP.trust_env = False

DEFAULT_CHECKPOINT = "DreamShaper_8_pruned.safetensors"
DEFAULT_LORA = "StoryBookRedmond15-KidsRedmAF-KidsBook.safetensors"
DEFAULT_CONTROLNET = "control_v11p_sd15_canny_fp16.safetensors"
DEFAULT_UPSCALER = "RealESRGAN_x4plus_anime_6B.pth"

DEFAULT_NEGATIVE = (
    "blurry, lowres, watermark, text, logo, signature, jpeg artifacts, "
    "photorealistic photograph, 3d render, deformed, extra limbs, cropped"
)


def is_comfy_alive(base_url: str = COMFY_URL) -> bool:
    """Return True if local ComfyUI HTTP server responds on /system_stats."""
    try:
        resp = HTTP.get(f"{base_url}/system_stats", timeout=3)
        return resp.status_code == 200
    except requests.RequestException:
        return False


def ensure_comfy_running(base_url: str = COMFY_URL, timeout_s: int = 180) -> subprocess.Popen[bytes] | None:
    """Start ComfyUI with --lowvram if not already running; return Popen if started."""
    if is_comfy_alive(base_url):
        return None
    if not COMFY_PYTHON.exists():
        raise SystemExit(f"ComfyUI venv python not found: {COMFY_PYTHON}")

    log_dir = WORKSPACE_ROOT / "tools" / "ComfyUI" / "user"
    log_dir.mkdir(parents=True, exist_ok=True)
    log_file = (log_dir / "comfy_server.log").open("wb")

    proc = subprocess.Popen(
        [
            str(COMFY_PYTHON),
            str(COMFY_DIR / "main.py"),
            "--lowvram",
            "--preview-method",
            "auto",
            "--listen",
            "127.0.0.1",
            "--port",
            "8188",
        ],
        cwd=str(COMFY_DIR),
        stdout=log_file,
        stderr=subprocess.STDOUT,
    )

    deadline = time.time() + timeout_s
    while time.time() < deadline:
        if proc.poll() is not None:
            raise SystemExit(
                f"ComfyUI exited unexpectedly with code {proc.returncode}. Check {log_dir / 'comfy_server.log'}"
            )
        if is_comfy_alive(base_url):
            return proc
        time.sleep(1.0)

    proc.terminate()
    raise SystemExit(f"Timed out waiting for ComfyUI on {base_url}")


def upload_image_to_comfy(image_path: Path, base_url: str = COMFY_URL) -> str:
    """Upload a local image into ComfyUI's input directory for ControlNet."""
    with image_path.open("rb") as fh:
        resp = HTTP.post(
            f"{base_url}/upload/image",
            files={"image": (image_path.name, fh, "image/png")},
            data={"overwrite": "true"},
            timeout=30,
        )
    resp.raise_for_status()
    return str(resp.json()["name"])


def build_workflow(
    prompt: str,
    negative: str,
    width: int,
    height: int,
    seed: int,
    steps: int,
    cfg: float,
    checkpoint: str,
    lora: str | None = None,
    lora_strength: float = 0.7,
    controlnet: str | None = None,
    control_image_name: str | None = None,
    control_strength: float = 0.75,
    upscaler: str | None = None,
    target_width: int | None = None,
    target_height: int | None = None,
    prefix: str = "viral_reel",
) -> dict[str, Any]:
    """Build a ComfyUI API prompt graph."""
    graph: dict[str, Any] = {}
    node_id = 1

    def next_id() -> str:
        nonlocal node_id
        s = str(node_id)
        node_id += 1
        return s

    ckpt_id = next_id()
    graph[ckpt_id] = {
        "class_type": "CheckpointLoaderSimple",
        "inputs": {"ckpt_name": checkpoint},
    }
    model_ref: list[Any] = [ckpt_id, 0]
    clip_ref: list[Any] = [ckpt_id, 1]
    vae_ref: list[Any] = [ckpt_id, 2]

    if lora:
        lora_id = next_id()
        graph[lora_id] = {
            "class_type": "LoraLoader",
            "inputs": {
                "model": model_ref,
                "clip": clip_ref,
                "lora_name": lora,
                "strength_model": lora_strength,
                "strength_clip": lora_strength,
            },
        }
        model_ref = [lora_id, 0]
        clip_ref = [lora_id, 1]

    pos_id = next_id()
    graph[pos_id] = {
        "class_type": "CLIPTextEncode",
        "inputs": {"text": prompt, "clip": clip_ref},
    }
    neg_id = next_id()
    graph[neg_id] = {
        "class_type": "CLIPTextEncode",
        "inputs": {"text": negative, "clip": clip_ref},
    }
    pos_ref: list[Any] = [pos_id, 0]
    neg_ref: list[Any] = [neg_id, 0]

    if controlnet and control_image_name:
        load_img_id = next_id()
        graph[load_img_id] = {
            "class_type": "LoadImage",
            "inputs": {"image": control_image_name},
        }
        canny_id = next_id()
        graph[canny_id] = {
            "class_type": "Canny",
            "inputs": {
                "image": [load_img_id, 0],
                "low_threshold": 0.35,
                "high_threshold": 0.75,
            },
        }
        cn_loader_id = next_id()
        graph[cn_loader_id] = {
            "class_type": "ControlNetLoader",
            "inputs": {"control_net_name": controlnet},
        }
        cn_apply_id = next_id()
        graph[cn_apply_id] = {
            "class_type": "ControlNetApplyAdvanced",
            "inputs": {
                "positive": pos_ref,
                "negative": neg_ref,
                "control_net": [cn_loader_id, 0],
                "image": [canny_id, 0],
                "strength": control_strength,
                "start_percent": 0.0,
                "end_percent": 0.9,
            },
        }
        pos_ref = [cn_apply_id, 0]
        neg_ref = [cn_apply_id, 1]

    latent_id = next_id()
    graph[latent_id] = {
        "class_type": "EmptyLatentImage",
        "inputs": {"width": width, "height": height, "batch_size": 1},
    }

    sampler_id = next_id()
    graph[sampler_id] = {
        "class_type": "KSampler",
        "inputs": {
            "seed": seed,
            "steps": steps,
            "cfg": cfg,
            "sampler_name": "dpmpp_2m",
            "scheduler": "karras",
            "denoise": 1.0,
            "model": model_ref,
            "positive": pos_ref,
            "negative": neg_ref,
            "latent_image": [latent_id, 0],
        },
    }

    vae_dec_id = next_id()
    graph[vae_dec_id] = {
        "class_type": "VAEDecode",
        "inputs": {"samples": [sampler_id, 0], "vae": vae_ref},
    }
    image_ref: list[Any] = [vae_dec_id, 0]

    if upscaler:
        up_loader_id = next_id()
        graph[up_loader_id] = {
            "class_type": "UpscaleModelLoader",
            "inputs": {"model_name": upscaler},
        }
        up_id = next_id()
        graph[up_id] = {
            "class_type": "ImageUpscaleWithModel",
            "inputs": {"upscale_model": [up_loader_id, 0], "image": image_ref},
        }
        image_ref = [up_id, 0]

        if target_width and target_height:
            scale_id = next_id()
            graph[scale_id] = {
                "class_type": "ImageScale",
                "inputs": {
                    "image": image_ref,
                    "upscale_method": "lanczos",
                    "width": target_width,
                    "height": target_height,
                    "crop": "disabled",
                },
            }
            image_ref = [scale_id, 0]

    save_id = next_id()
    graph[save_id] = {
        "class_type": "SaveImage",
        "inputs": {"filename_prefix": prefix, "images": image_ref},
    }
    return graph


def queue_and_download(
    graph: dict[str, Any],
    dest_path: Path,
    base_url: str = COMFY_URL,
    timeout_s: int = 300,
) -> Path:
    """Queue a ComfyUI workflow, poll history until complete, and save PNG."""
    resp = HTTP.post(f"{base_url}/prompt", json={"prompt": graph}, timeout=30)
    if resp.status_code != 200:
        raise RuntimeError(f"ComfyUI /prompt error {resp.status_code}: {resp.text}")
    prompt_id = resp.json()["prompt_id"]

    deadline = time.time() + timeout_s
    while time.time() < deadline:
        hist_resp = HTTP.get(f"{base_url}/history/{prompt_id}", timeout=15)
        hist_resp.raise_for_status()
        hist = hist_resp.json()
        if prompt_id in hist:
            entry = hist[prompt_id]
            status = entry.get("status", {})
            if status.get("status_str") == "error":
                raise RuntimeError(f"ComfyUI execution error: {json.dumps(status)}")
            outputs = entry.get("outputs", {})
            for node_out in outputs.values():
                images = node_out.get("images")
                if images:
                    info = images[0]
                    params = urllib.parse.urlencode(
                        {
                            "filename": info["filename"],
                            "subfolder": info.get("subfolder", ""),
                            "type": info.get("type", "output"),
                        }
                    )
                    img_resp = HTTP.get(f"{base_url}/view?{params}", timeout=30)
                    img_resp.raise_for_status()
                    dest_path.parent.mkdir(parents=True, exist_ok=True)
                    dest_path.write_bytes(img_resp.content)
                    return dest_path
        time.sleep(1.0)

    raise TimeoutError(f"ComfyUI prompt {prompt_id} did not finish within {timeout_s}s")


def remove_background_local(src_png: Path, dst_png: Path, model_name: str = "u2net") -> Path:
    """Remove background locally on CPU via rembg and save transparent RGBA PNG."""
    REMBG_MODELS_DIR.mkdir(parents=True, exist_ok=True)
    session = new_session(model_name, providers=["CPUExecutionProvider"])
    with Image.open(src_png) as img:
        rgba = remove(img.convert("RGBA"), session=session)
        dst_png.parent.mkdir(parents=True, exist_ok=True)
        rgba.save(dst_png, format="PNG")
    return dst_png


def compute_cache_key(params: dict[str, Any]) -> str:
    """Compute stable SHA-256 cache key for generation parameters."""
    payload = json.dumps(params, sort_keys=True, ensure_ascii=True).encode("utf-8")
    return hashlib.sha256(payload).hexdigest()[:16]


def load_cache_index() -> dict[str, Any]:
    if CACHE_INDEX_PATH.exists():
        return json.loads(CACHE_INDEX_PATH.read_text(encoding="utf-8"))
    return {}


def save_cache_index(index: dict[str, Any]) -> None:
    CACHE_INDEX_PATH.parent.mkdir(parents=True, exist_ok=True)
    CACHE_INDEX_PATH.write_text(json.dumps(index, indent=2), encoding="utf-8")


def record_manifest_asset(asset_entry: dict[str, Any]) -> None:
    """Insert or update an asset entry inside assets/assets-manifest.json."""
    if MANIFEST_PATH.exists():
        data = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    else:
        data = {"version": "1.0", "assets": []}

    assets: list[dict[str, Any]] = data.setdefault("assets", [])
    assets = [a for a in assets if a.get("id") != asset_entry["id"]]
    assets.append(asset_entry)
    data["assets"] = assets
    MANIFEST_PATH.write_text(json.dumps(data, indent=2), encoding="utf-8")


def generate_asset(
    prompt: str,
    out_path: Path,
    negative: str = DEFAULT_NEGATIVE,
    width: int = 512,
    height: int = 768,
    seed: int = 42101,
    steps: int = 24,
    cfg: float = 7.0,
    checkpoint: str = DEFAULT_CHECKPOINT,
    use_lora: bool = False,
    lora_name: str = DEFAULT_LORA,
    lora_strength: float = 0.7,
    control_image: Path | None = None,
    controlnet_name: str = DEFAULT_CONTROLNET,
    control_strength: float = 0.75,
    upscale: bool = False,
    upscaler_name: str = DEFAULT_UPSCALER,
    target_width: int | None = None,
    target_height: int | None = None,
    remove_bg: bool = False,
    force: bool = False,
) -> Path:
    """Run cached ComfyUI generation + optional upscaling + optional rembg."""
    resolved_prompt = (
        f"KidsRedmAF, {prompt}" if (use_lora and "KidsRedmAF" not in prompt) else prompt
    )
    ctrl_hash = (
        hashlib.sha256(control_image.read_bytes()).hexdigest()[:12]
        if control_image and control_image.exists()
        else None
    )
    cache_params = {
        "prompt": resolved_prompt,
        "negative": negative,
        "width": width,
        "height": height,
        "seed": seed,
        "steps": steps,
        "cfg": cfg,
        "checkpoint": checkpoint,
        "lora": lora_name if use_lora else None,
        "lora_strength": lora_strength if use_lora else None,
        "controlnet": controlnet_name if control_image else None,
        "control_hash": ctrl_hash,
        "control_strength": control_strength if control_image else None,
        "upscaler": upscaler_name if upscale else None,
        "target_width": target_width,
        "target_height": target_height,
        "remove_bg": remove_bg,
    }
    cache_key = compute_cache_key(cache_params)
    cache_index = load_cache_index()
    cached_rel = cache_index.get(cache_key, {}).get("path")
    if not force and cached_rel:
        cached_file = WORKSPACE_ROOT / cached_rel
        if cached_file.exists():
            if cached_file.resolve() != out_path.resolve():
                out_path.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(cached_file, out_path)
            print(f"[cache hit] {out_path} <- {cached_rel}")
            return out_path

    started_proc = ensure_comfy_running()
    try:
        uploaded_ctrl = upload_image_to_comfy(control_image) if control_image else None
        graph = build_workflow(
            prompt=resolved_prompt,
            negative=negative,
            width=width,
            height=height,
            seed=seed,
            steps=steps,
            cfg=cfg,
            checkpoint=checkpoint,
            lora=lora_name if use_lora else None,
            lora_strength=lora_strength,
            controlnet=controlnet_name if uploaded_ctrl else None,
            control_image_name=uploaded_ctrl,
            control_strength=control_strength,
            upscaler=upscaler_name if upscale else None,
            target_width=target_width,
            target_height=target_height,
            prefix=f"vrs_{cache_key}",
        )

        raw_out = out_path.with_name(f"{out_path.stem}.raw.png") if remove_bg else out_path
        queue_and_download(graph, raw_out)
        if remove_bg:
            remove_background_local(raw_out, out_path)
            raw_out.unlink(missing_ok=True)
    finally:
        if started_proc is not None:
            started_proc.terminate()
            started_proc.wait(timeout=10)

    try:
        rel_path = out_path.resolve().relative_to(WORKSPACE_ROOT.resolve()).as_posix()
    except ValueError:
        rel_path = str(out_path)

    cache_index[cache_key] = {"path": rel_path, "params": cache_params}
    save_cache_index(cache_index)

    record_manifest_asset(
        {
            "id": f"comfy-{out_path.stem}-{cache_key[:8]}",
            "type": "illustration",
            "path": rel_path,
            "source": f"Local ComfyUI ({checkpoint}"
            + (f" + {lora_name}" if use_lora else "")
            + (f" + {controlnet_name}" if control_image else "")
            + (f" + {upscaler_name}" if upscale else "")
            + (f" + rembg" if remove_bg else "")
            + ")",
            "license": "CreativeML Open RAIL-M (commercial use permitted per base model license)",
            "commercialUse": True,
            "seed": seed,
            "prompt": resolved_prompt,
        }
    )
    print(f"[generated] {out_path} (cache={cache_key})")
    return out_path


def cmd_generate(args: argparse.Namespace) -> None:
    generate_asset(
        prompt=args.prompt,
        out_path=Path(args.out),
        negative=args.negative,
        width=args.width,
        height=args.height,
        seed=args.seed,
        steps=args.steps,
        cfg=args.cfg,
        checkpoint=args.checkpoint,
        use_lora=args.lora,
        lora_strength=args.lora_strength,
        control_image=Path(args.control_image) if args.control_image else None,
        control_strength=args.control_strength,
        upscale=args.upscale,
        target_width=args.target_width,
        target_height=args.target_height,
        remove_bg=args.remove_bg,
        force=args.force,
    )


def cmd_character_sheet(args: argparse.Namespace) -> None:
    prompt = (
        f"character design reference sheet, three views side profile front view close up of {args.subject}, "
        "clean storybook scientific vector illustration, consistent colors, crisp dark outlines, plain neutral background"
    )
    generate_asset(
        prompt=prompt,
        out_path=Path(args.out),
        width=768,
        height=512,
        seed=args.seed,
        steps=args.steps,
        use_lora=args.lora,
        upscale=args.upscale,
        target_width=1536 if args.upscale else None,
        target_height=1024 if args.upscale else None,
        force=args.force,
    )


def cmd_parallax_layers(args: argparse.Namespace) -> None:
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    seed = args.seed

    bg_prompt = (
        f"cinematic 2.5D animated science documentary background of {args.environment}, "
        "no animals, no characters, rich atmospheric depth, misty twilight lighting, stylized vector illustration"
    )
    mg_prompt = (
        f"two dark teal foreground foliage branches and reeds for {args.environment}, "
        "isolated on solid pure white background, stylized storybook scientific illustration, no animals"
    )
    fg_prompt = (
        f"{args.subject}, side profile scientific wildlife illustration, sharp anatomical detail, "
        "isolated on solid flat plain light gray background, centered full head and upper body, no text"
    )

    generate_asset(
        prompt=bg_prompt,
        out_path=out_dir / "bg_layer.png",
        width=544,
        height=960,
        seed=seed,
        use_lora=args.lora,
        upscale=args.upscale,
        target_width=1080 if args.upscale else None,
        target_height=1920 if args.upscale else None,
        remove_bg=False,
        force=args.force,
    )
    generate_asset(
        prompt=mg_prompt,
        out_path=out_dir / "mg_layer.png",
        width=544,
        height=544,
        seed=seed + 1,
        use_lora=args.lora,
        upscale=args.upscale,
        target_width=1080 if args.upscale else None,
        target_height=1080 if args.upscale else None,
        remove_bg=True,
        force=args.force,
    )
    generate_asset(
        prompt=fg_prompt,
        out_path=out_dir / "fg_subject.png",
        width=640,
        height=512,
        seed=seed + 2,
        use_lora=args.lora,
        control_image=Path(args.control_image) if args.control_image else None,
        upscale=args.upscale,
        target_width=1280 if args.upscale else None,
        target_height=1024 if args.upscale else None,
        remove_bg=True,
        force=args.force,
    )


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="ComfyUI SD 1.5 asset automation for Viral Reel Studio")
    sub = parser.add_subparsers(dest="command", required=True)

    gen = sub.add_parser("generate", help="Generate a single image via ComfyUI")
    gen.add_argument("prompt", help="Positive prompt")
    gen.add_argument("--negative", default=DEFAULT_NEGATIVE, help="Negative prompt")
    gen.add_argument("--width", type=int, default=512)
    gen.add_argument("--height", type=int, default=768)
    gen.add_argument("--seed", type=int, default=42101)
    gen.add_argument("--steps", type=int, default=24)
    gen.add_argument("--cfg", type=float, default=7.0)
    gen.add_argument("--checkpoint", default=DEFAULT_CHECKPOINT)
    gen.add_argument("--lora", action="store_true", help="Enable StoryBookRedmond SD1.5 LoRA")
    gen.add_argument("--lora-strength", type=float, default=0.65)
    gen.add_argument("--control-image", default=None, help="Optional pose/edge guide image for Canny ControlNet")
    gen.add_argument("--control-strength", type=float, default=0.75)
    gen.add_argument("--upscale", action="store_true", help="Upscale via RealESRGAN_x4plus_anime_6B")
    gen.add_argument("--target-width", type=int, default=None)
    gen.add_argument("--target-height", type=int, default=None)
    gen.add_argument("--remove-bg", action="store_true", help="Extract transparent RGBA foreground via rembg")
    gen.add_argument("--force", action="store_true", help="Bypass asset cache")
    gen.add_argument("--out", required=True, help="Output PNG path")
    gen.set_defaults(func=cmd_generate)

    sheet = sub.add_parser("character-sheet", help="Generate multi-view character reference sheet")
    sheet.add_argument("subject", help="Character/animal description")
    sheet.add_argument("--seed", type=int, default=42101)
    sheet.add_argument("--steps", type=int, default=24)
    sheet.add_argument("--lora", action="store_true")
    sheet.add_argument("--upscale", action="store_true")
    sheet.add_argument("--force", action="store_true")
    sheet.add_argument("--out", required=True)
    sheet.set_defaults(func=cmd_character_sheet)

    layers = sub.add_parser("parallax-layers", help="Generate BG, MG, and transparent FG layers")
    layers.add_argument("--subject", required=True)
    layers.add_argument("--environment", required=True)
    layers.add_argument("--out-dir", required=True)
    layers.add_argument("--seed", type=int, default=42101)
    layers.add_argument("--lora", action="store_true")
    layers.add_argument("--control-image", default=None)
    layers.add_argument("--upscale", action="store_true")
    layers.add_argument("--force", action="store_true")
    layers.set_defaults(func=cmd_parallax_layers)

    return parser


def main() -> int:
    args = build_parser().parse_args()
    args.func(args)
    return 0


if __name__ == "__main__":
    sys.exit(main())
