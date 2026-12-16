export class FrameCache {
  private frames = new Map<
    number,
    HTMLImageElement
  >();

  private maxSize: number;

  constructor(maxSize = 36) {
    this.maxSize = Math.max(1, maxSize);
  }

  get(index: number) {
    const image = this.frames.get(index);

    if (!image) return undefined;

    this.frames.delete(index);
    this.frames.set(index, image);

    return image;
  }

  set(
    index: number,
    image: HTMLImageElement
  ) {
    this.frames.delete(index);
    this.frames.set(index, image);

    while (this.frames.size > this.maxSize) {
      const oldestKey =
        this.frames.keys().next().value;

      if (oldestKey === undefined) break;

      this.frames.delete(oldestKey);
    }
  }

  has(index: number): boolean {
    return this.frames.has(index);
  }

  getNearest(index: number) {
    let nearestIndex: number | undefined;
    let minimumDistance = Infinity;

    for (const key of this.frames.keys()) {
      const distance = Math.abs(key - index);

      if (distance < minimumDistance) {
        minimumDistance = distance;
        nearestIndex = key;
      }
    }

    if (nearestIndex === undefined) {
      return undefined;
    }

    return {
      index: nearestIndex,
      image: this.get(nearestIndex)!,
    };
  }

  clear() {
    this.frames.clear();
  }

  get size() {
    return this.frames.size;
  }
}