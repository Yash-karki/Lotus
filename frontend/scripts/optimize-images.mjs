import sharp from "sharp";

import {
  readdir,
  access,
} from "node:fs/promises";

import path from "node:path";

const imagesDirectory = path.join(
  process.cwd(),
  "public",
  "images"
);

const supportedExtensions = new Set([
  ".jpg",
  ".jpeg",
  ".png",
]);

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function optimizeDirectory(directory) {
  const entries = await readdir(
    directory,
    {
      withFileTypes: true,
    }
  );

  for (const entry of entries) {
    const fullPath = path.join(
      directory,
      entry.name
    );

    if (entry.isDirectory()) {
      await optimizeDirectory(fullPath);
      continue;
    }

    const extension = path
      .extname(entry.name)
      .toLowerCase();

    if (
      !supportedExtensions.has(extension)
    ) {
      continue;
    }

    const outputPath = fullPath.replace(
      /\.[^.]+$/,
      ".webp"
    );

    if (await exists(outputPath)) {
      console.log(
        `Skipping existing file: ${outputPath}`
      );

      continue;
    }

    await sharp(fullPath)
      .rotate()
      .resize({
        width: 1920,
        withoutEnlargement: true,
      })
      .webp({
        quality: 82,
        effort: 5,
      })
      .toFile(outputPath);

    console.log(
      `Optimized: ${outputPath}`
    );
  }
}

try {
  await optimizeDirectory(
    imagesDirectory
  );

  console.log(
    "\nImage optimization completed."
  );
} catch (error) {
  console.error(error);

  process.exitCode = 1;
}