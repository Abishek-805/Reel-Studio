#!/usr/bin/env node
/**
 * Deterministic studio project auditor for UnknownEnergy (Viral Reel Studio).
 * Adapted cleanly from ZetaZeroHub/agentic-video-foundry (MIT, commit 10226bd24005)
 * for Windows + local offline Remotion pipelines (no paid cloud keys or shell-only traps).
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join, relative, resolve } from "node:path";

const argv = process.argv.slice(2);
const valueOf = (flag) => {
  const eq = argv.find((e) => e.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  const idx = argv.indexOf(flag);
  return idx >= 0 ? argv[idx + 1] : undefined;
};

const projectDir = resolve(valueOf("--project") ?? ".");
const compDir = valueOf("--comp-dir") ? resolve(valueOf("--comp-dir")) : null;
const videoFile = valueOf("--video") ? resolve(valueOf("--video")) : null;

const findings = [];
const add = (level, msg) => findings.push({ level, msg });

const walkFiles = (dir, out = []) => {
  if (!existsSync(dir) || !statSync(dir).isDirectory()) return out;
  const ignore = new Set(["node_modules", ".git", "renders", "_qc"]);
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignore.has(entry.name)) walkFiles(join(dir, entry.name), out);
    } else {
      out.push(join(dir, entry.name));
    }
  }
  return out;
};

// 1. Secret & nondeterministic animation scan across composition TSX/TS/JS files
const secretRegex = /(?:sk_[A-Za-z0-9_-]{20,}|xi-api-key\s*[:=]|ELEVENLABS_API_KEY\s*=\s*["'][^"']+["'])/i;
const nondetRegex = /\b(?:Date\.now|Math\.random)\s*\(/;

for (const dir of [projectDir, compDir].filter(Boolean)) {
  for (const file of walkFiles(dir)) {
    const ext = extname(file).toLowerCase();
    if (![".ts", ".tsx", ".js", ".jsx", ".json", ".md"].includes(ext) && basename(file) !== ".env") {
      continue;
    }
    const text = readFileSync(file, "utf8");
    if (secretRegex.test(text)) {
      add("FAIL", `Potential embedded secret in ${relative(dir, file)}`);
    }
    if ([".ts", ".tsx", ".js", ".jsx"].includes(ext) && nondetRegex.test(text)) {
      add("FAIL", `Nondeterministic animation call (Math.random/Date.now) in ${relative(dir, file)}`);
    }
  }
}

// 2. Project documentation & licensing completeness
for (const reqFile of ["research.md", "assets-manifest.json"]) {
  if (!existsSync(join(projectDir, reqFile))) {
    add("WARN", `Missing ${reqFile} inside ${projectDir}`);
  }
}

// 3. Rendered MP4 stream validation via ffprobe
if (videoFile) {
  if (!existsSync(videoFile)) {
    add("FAIL", `Rendered MP4 not found: ${videoFile}`);
  } else {
    try {
      const raw = execFileSync(
        "ffprobe",
        ["-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels", "-show_entries", "format=duration,size", "-of", "json", videoFile],
        { encoding: "utf8" }
      );
      const parsed = JSON.parse(raw);
      const streams = parsed.streams || [];
      const v = streams.find((s) => s.codec_type === "video");
      const a = streams.find((s) => s.codec_type === "audio");
      if (!v) add("FAIL", "MP4 missing video stream");
      else if (v.width !== 1080 || v.height !== 1920) add("WARN", `Expected 1080x1920, got ${v.width}x${v.height}`);
      if (!a) add("FAIL", "MP4 missing audio stream");
      add("PASS", `Stream check OK (${v?.codec_name ?? "?"} ${v?.width}x${v?.height} ${v?.r_frame_rate}, ${a?.codec_name ?? "no-audio"}, ${Number(parsed.format?.duration ?? 0).toFixed(2)}s)`);
    } catch (err) {
      add("FAIL", `ffprobe execution failed: ${err.message}`);
    }
  }
}

for (const f of findings) {
  console.log(`[${f.level}] ${f.msg}`);
}
const hasFail = findings.some((f) => f.level === "FAIL");
if (!hasFail) {
  console.log("[OK] UnknownEnergy studio audit passed.");
}
process.exit(hasFail ? 1 : 0);
