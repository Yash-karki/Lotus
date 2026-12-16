
export function resizeCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  maxPixelRatio = 2
) {
  if (width <= 0 || height <= 0) return;

  const pixelRatio = Math.min(
    window.devicePixelRatio || 1,
    maxPixelRatio
  );

  const targetWidth = Math.round(
    width * pixelRatio
  );

  const targetHeight = Math.round(
    height * pixelRatio
  );

  // Avoid unnecessary canvas resets.
  if (canvas.width !== targetWidth) {
    canvas.width = targetWidth;
  }

  if (canvas.height !== targetHeight) {
    canvas.height = targetHeight;
  }

  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
}

export function drawImageCover(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement
) {
  const context = canvas.getContext("2d", {
    alpha: false,
  });

  if (!context) return;

  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;

  const imageWidth = image.naturalWidth;
  const imageHeight = image.naturalHeight;

  if (
    !canvasWidth ||
    !canvasHeight ||
    !imageWidth ||
    !imageHeight
  ) {
    return;
  }

  // Maintain aspect ratio while covering
  // the entire viewport.
  const scale = Math.max(
    canvasWidth / imageWidth,
    canvasHeight / imageHeight
  );

  const width = imageWidth * scale;
  const height = imageHeight * scale;

  const x = (canvasWidth - width) / 2;
  const y = (canvasHeight - height) / 2;

  // High-quality image interpolation.
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";

  // No clearRect required because the
  // opaque video frame covers the canvas.
  context.drawImage(
    image,
    x,
    y,
    width,
    height
  );
}
