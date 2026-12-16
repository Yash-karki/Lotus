
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();

const ORBIT_VIDEO = path.join(
  ROOT,
  "public/animations/orbit/orbit.mp4"
);

const WALKTHROUGH_VIDEO = path.join(
  ROOT,
  "public/animations/walkthrough/walkthrough.mp4"
);

const DESKTOP_DIR = path.join(
  ROOT,
  "public/animations/walkthrough/desktop"
);

const MOBILE_DIR = path.join(
  ROOT,
  "public/animations/walkthrough/mobile"
);

const POSTER_PATH = path.join(
  ROOT,
  "public/animations/orbit/poster.webp"
);

// ==========================================
// CONFIGURATION
// ==========================================

const FPS = 24;

const DESKTOP = {
  width: 2560,
  height: 1440,
  quality: 94,
};

const MOBILE = {
  width: 1920,
  height: 1080,
  quality: 90,
};

const POSTER_QUALITY = 96;

const TEMP_DIR = fs.mkdtempSync(
  path.join(os.tmpdir(), "lotus-animation-")
);

// ==========================================
// EXECUTE FFMPEG
// ==========================================

function runFFmpeg(args) {
  const result = spawnSync(
    "ffmpeg",
    [
      "-hide_banner",
      "-loglevel", "error",
      "-nostdin",
      "-y",
      ...args,
    ],
    {
      stdio: "inherit",
    }
  );

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error("FFmpeg execution failed.");
  }
}

// ==========================================
// VERIFY SOURCE FILE
// ==========================================

function verifyFile(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing file: ${filePath}`);
  }
}

// ==========================================
// GET ORIGINAL VIDEO INFORMATION
// ==========================================

function getVideoInfo(filePath) {
  const result = spawnSync(
    "ffprobe",
    [
      "-v", "error",
      "-select_streams", "v:0",
      "-show_entries",
      "stream=width,height,r_frame_rate:format=duration,size,bit_rate",
      "-of", "json",
      filePath,
    ],
    {
      encoding: "utf8",
    }
  );

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(
      `Unable to inspect video: ${filePath}`
    );
  }

  const data = JSON.parse(result.stdout);
  const stream = data.streams?.[0];

  if (!stream) {
    throw new Error(
      `No video stream found: ${filePath}`
    );
  }

  return {
    width: Number(stream.width),
    height: Number(stream.height),
    duration: Number(data.format?.duration),
    fps: stream.r_frame_rate,
    bitrate: Number(data.format?.bit_rate),
    size: Number(data.format?.size),
  };
}

// ==========================================
// PRINT VIDEO INFORMATION
// ==========================================

function printVideoInfo(name, info) {
  console.log(`\n${name}`);
  console.log("------------------------------");
  console.log(
    `Resolution: ${info.width} × ${info.height}`
  );

  console.log(
    `Duration: ${info.duration.toFixed(2)} seconds`
  );

  console.log(`Frame rate: ${info.fps}`);

  console.log(
    `Bitrate: ${(info.bitrate / 1000000).toFixed(2)} Mbps`
  );

  console.log(
    `File size: ${(info.size / 1024 / 1024).toFixed(2)} MB`
  );
}

// ==========================================
// BUILD HIGH-QUALITY VIDEO FILTER
// ==========================================

function createFilter(width, height) {
  return [
    `fps=${FPS}`,

    // High-quality resizing.
    `scale=${width}:${height}:force_original_aspect_ratio=increase:flags=lanczos+accurate_rnd`,

    // Maintain consistent 16:9 composition.
    `crop=${width}:${height}`,

    // Preserve original detail.
    // No aggressive denoising or sharpening.

    "setsar=1",

    // Reset timestamps before concatenation.
    "setpts=PTS-STARTPTS",

  ].join(",");
}

// ==========================================
// EXTRACT INDIVIDUAL VIDEO FRAMES
// ==========================================

function extractVideo(
  videoPath,
  directory,
  width,
  height,
  quality,
  startNumber = 1
) {
  fs.mkdirSync(directory, {
    recursive: true,
  });

  runFFmpeg([
    "-i", videoPath,

    "-map", "0:v:0",

    "-vf", createFilter(width, height),

    "-an",
    "-sn",
    "-dn",

    "-c:v", "libwebp",

    "-lossless", "0",

    "-quality", String(quality),

    "-compression_level", "6",

    "-start_number", String(startNumber),

    path.join(directory, "%04d.webp"),
  ]);
}

// ==========================================
// COUNT GENERATED FRAMES
// ==========================================

function countFrames(directory) {
  return fs.readdirSync(directory).filter(
    (file) => /^\d+\.webp$/.test(file)
  ).length;
}

// ==========================================
// EXTRACT COMPLETE ANIMATION SEQUENCE
// ==========================================

function extractSequence(name, settings) {
  const directory = path.join(TEMP_DIR, name);

  fs.mkdirSync(directory, {
    recursive: true,
  });

  console.log(`\nExtracting ${name} orbit frames...`);

  extractVideo(
    ORBIT_VIDEO,
    directory,
    settings.width,
    settings.height,
    settings.quality,
    1
  );

  const orbitCount = countFrames(directory);

  if (orbitCount === 0) {
    throw new Error(
      `No ${name} orbit frames generated.`
    );
  }

  console.log(`Orbit frames: ${orbitCount}`);

  console.log(
    `Extracting ${name} walkthrough frames...`
  );

  extractVideo(
    WALKTHROUGH_VIDEO,
    directory,
    settings.width,
    settings.height,
    settings.quality,
    orbitCount + 1
  );

  const totalCount = countFrames(directory);

  const walkthroughCount =
    totalCount - orbitCount;

  if (walkthroughCount === 0) {
    throw new Error(
      `No ${name} walkthrough frames generated.`
    );
  }

  return {
    directory,
    orbitCount,
    walkthroughCount,
    totalCount,
  };
}

// ==========================================
// GENERATE HIGH-QUALITY POSTER
// ==========================================

function generatePoster(width, height) {
  const temporaryPoster = path.join(
    TEMP_DIR,
    "poster.webp"
  );

  runFFmpeg([
    "-i", ORBIT_VIDEO,

    "-map", "0:v:0",

    "-frames:v", "1",

    "-vf",
    [
      `scale=${width}:${height}:force_original_aspect_ratio=increase:flags=lanczos+accurate_rnd`,
      `crop=${width}:${height}`,
      "setsar=1",
    ].join(","),

    "-c:v", "libwebp",

    "-quality", String(POSTER_QUALITY),

    "-compression_level", "6",

    temporaryPoster,
  ]);

  return temporaryPoster;
}

// ==========================================
// REPLACE GENERATED FRAMES
// ==========================================

function replaceFrames(source, destination) {
  fs.mkdirSync(destination, {
    recursive: true,
  });

  // Remove only previously generated frames.
  // Other files remain untouched.

  for (const file of fs.readdirSync(destination)) {
    if (/^\d+\.webp$/.test(file)) {
      fs.rmSync(
        path.join(destination, file),
        { force: true }
      );
    }
  }

  fs.cpSync(source, destination, {
    recursive: true,
    force: true,
  });
}

// ==========================================
// CALCULATE STORAGE REQUIREMENTS
// ==========================================

function getDirectorySize(directory) {
  let total = 0;

  for (const file of fs.readdirSync(directory)) {
    if (!/^\d+\.webp$/.test(file)) {
      continue;
    }

    const filePath = path.join(directory, file);

    total += fs.statSync(filePath).size;
  }

  return total;
}

function formatMB(bytes) {
  return (bytes / 1024 / 1024).toFixed(2);
}

// ==========================================
// MAIN EXECUTION
// ==========================================

try {
  verifyFile(ORBIT_VIDEO);
  verifyFile(WALKTHROUGH_VIDEO);

  const orbitInfo = getVideoInfo(ORBIT_VIDEO);

  const walkthroughInfo = getVideoInfo(
    WALKTHROUGH_VIDEO
  );

  printVideoInfo("ORBIT VIDEO", orbitInfo);

  printVideoInfo(
    "WALKTHROUGH VIDEO",
    walkthroughInfo
  );

  // Avoid unnecessarily upscaling low-resolution
  // source footage.

  const sourceWidth = Math.min(
    orbitInfo.width,
    walkthroughInfo.width
  );

  const sourceHeight = Math.min(
    orbitInfo.height,
    walkthroughInfo.height
  );

  const maxNativeWidth = Math.min(
    sourceWidth,
    sourceHeight * (16 / 9)
  );

  function getOutputSettings(settings) {
    const width = Math.floor(
      Math.min(
        settings.width,
        maxNativeWidth
      ) / 32
    ) * 32;

    if (width < 32) {
      throw new Error(
        "Source video resolution is too small."
      );
    }

    return {
      ...settings,
      width,
      height: (width / 16) * 9,
    };
  }

  const desktopSettings =
    getOutputSettings(DESKTOP);

  const mobileSettings =
    getOutputSettings(MOBILE);

  console.log("\nOUTPUT SETTINGS");
  console.log("------------------------------");

  console.log(
    `Desktop: ${desktopSettings.width} × ${desktopSettings.height}`
  );

  console.log(
    `Mobile: ${mobileSettings.width} × ${mobileSettings.height}`
  );

  console.log(
    `Desktop quality: ${desktopSettings.quality}`
  );

  console.log(
    `Mobile quality: ${mobileSettings.quality}`
  );

  console.log(`FPS: ${FPS}`);

  // Generate both sequences before modifying
  // existing public assets.

  const desktop = extractSequence(
    "desktop",
    desktopSettings
  );

  const mobile = extractSequence(
    "mobile",
    mobileSettings
  );

  if (
    desktop.totalCount !== mobile.totalCount ||
    desktop.orbitCount !== mobile.orbitCount ||
    desktop.walkthroughCount !== mobile.walkthroughCount
  ) {
    throw new Error(
      "Desktop and mobile frame count mismatch."
    );
  }

  console.log("\nGenerating hero poster...");

  const poster = generatePoster(
    desktopSettings.width,
    desktopSettings.height
  );

  replaceFrames(
    desktop.directory,
    DESKTOP_DIR
  );

  replaceFrames(
    mobile.directory,
    MOBILE_DIR
  );

  fs.mkdirSync(path.dirname(POSTER_PATH), {
    recursive: true,
  });

  fs.copyFileSync(poster, POSTER_PATH);

  const desktopSize = getDirectorySize(
    DESKTOP_DIR
  );

  const mobileSize = getDirectorySize(
    MOBILE_DIR
  );

  const orbitEnd =
    desktop.orbitCount /
    Math.max(1, desktop.totalCount - 1);

  console.log("\n================================");
  console.log("LOTUS ANIMATION READY");
  console.log("================================");

  console.log(
    `Orbit frames: ${desktop.orbitCount}`
  );

  console.log(
    `Walkthrough frames: ${desktop.walkthroughCount}`
  );

  console.log(
    `Desktop frames: ${desktop.totalCount}`
  );

  console.log(
    `Mobile frames: ${mobile.totalCount}`
  );

  console.log(
    `Total images: ${desktop.totalCount + mobile.totalCount}`
  );

  console.log(
    `Desktop storage: ${formatMB(desktopSize)} MB`
  );

  console.log(
    `Mobile storage: ${formatMB(mobileSize)} MB`
  );

  console.log(
    `Total storage: ${formatMB(desktopSize + mobileSize)} MB`
  );

  console.log("\nUpdate src/constants/animation.ts:");

  console.log(
    `frameCount: ${desktop.totalCount},`
  );

  console.log(
    `orbitEnd: ${orbitEnd.toFixed(6)},`
  );

  console.log("================================\n");

} catch (error) {
  console.error(
    "\nProcessing failed:",
    error.message
  );

  process.exitCode = 1;

} finally {
  fs.rmSync(TEMP_DIR, {
    recursive: true,
    force: true,
  });
}
