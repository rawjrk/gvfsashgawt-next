import { getImageMimeType } from "./mime";

// `crypto.getRandomValues` accepts at most 65536 bytes per call.
const MAX_RANDOM_CHUNK = 65536;

const fillRandom = (bytes: Uint8Array) => {
  for (let i = 0; i < bytes.length; i += MAX_RANDOM_CHUNK) {
    crypto.getRandomValues(bytes.subarray(i, i + MAX_RANDOM_CHUNK));
  }
};

/**
 * Keeps an image as raw bytes and produces copies with a byte range randomized.
 *
 * The original bytes are never touched. Moshing happens in a single reusable
 * working buffer: before each new frame, only the previously randomized range
 * is restored from the original, so the cost of a frame is proportional to the
 * moshed range rather than the whole file.
 */
export class DatamoshedImage {
  private _original?: Uint8Array<ArrayBuffer>;
  private _working?: Uint8Array<ArrayBuffer>;
  private _originalBlob?: Blob;
  private _mimeType?: string;
  private _moshedBytes: [number, number] = [0, 1];
  /** Range currently randomized inside `_working`. */
  private _dirtyBytes: [number, number] = [0, 0];
  /** Object URL last passed to `apply` in `renderDecodedFrame`. */
  private _objectUrl?: string;
  private _decoding = false;
  /** Bumped by `dispose()` so in-flight decodes know to drop their frame. */
  private _generation = 0;

  async loadFromBlob(imageBlob: Blob) {
    const mimeType = getImageMimeType(imageBlob);
    const bytes = new Uint8Array(await imageBlob.arrayBuffer());

    this._mimeType = mimeType;
    this._original = bytes;
    this._working = bytes.slice();
    this._originalBlob = new Blob([bytes], { type: mimeType });
    this._dirtyBytes = [0, 0];
  }

  getMimeType() {
    if (!this._mimeType) {
      throw Error("Failed to load MIME-type");
    }
    return this._mimeType;
  }

  setDatamoshRange(fromByte: number, toByte: number) {
    if (isNaN(fromByte) || isNaN(toByte)) {
      return;
    }
    this._moshedBytes = [fromByte, toByte];
  }

  getOriginalBlob() {
    if (!this._originalBlob) {
      throw Error("Failed to load original image");
    }
    return this._originalBlob;
  }

  generateMoshedBlob(): Blob {
    const original = this._original;
    const working = this._working;
    if (!original || !working) {
      throw Error("Failed to load image for datamosh");
    }

    // Undo the previous frame's randomization.
    const [dirtyFrom, dirtyTo] = this._dirtyBytes;
    working.set(original.subarray(dirtyFrom, dirtyTo), dirtyFrom);

    const length = working.length;
    const from = Math.min(
      Math.max(0, Math.floor(this._moshedBytes[0])),
      length,
    );
    const to = Math.min(
      Math.max(from, Math.floor(this._moshedBytes[1])),
      length,
    );

    fillRandom(working.subarray(from, to));
    this._dirtyBytes = [from, to];

    // Blob copies the bytes, so `working` can be safely reused next frame.
    return new Blob([working], { type: this._mimeType });
  }

  /**
   * Generates a moshed frame, waits until the browser has decoded it, and only
   * then hands its object URL to `apply` (e.g. to set a CSS `background`).
   *
   * Swapping in an undecoded `blob:` URL makes the browser drop the current
   * image while the new one loads, which shows up as flicker. Decoding first
   * keeps the previous frame on screen until the next one is ready to paint.
   *
   * Resolves to `false` without calling `apply` when the frame is skipped:
   * another frame is still decoding, the moshed bytes cannot be decoded, or
   * `dispose()` was called meanwhile. The URL passed to the previous `apply`
   * is revoked once the new one is applied; call `dispose()` when done.
   */
  async renderDecodedFrame(apply: (url: string) => void): Promise<boolean> {
    if (this._decoding) {
      return false;
    }
    this._decoding = true;
    const generation = this._generation;
    const url = URL.createObjectURL(this.generateMoshedBlob());
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
    } catch {
      URL.revokeObjectURL(url);
      return false;
    } finally {
      this._decoding = false;
    }

    if (generation !== this._generation) {
      URL.revokeObjectURL(url);
      return false;
    }

    apply(url);
    this._revokeObjectUrl();
    this._objectUrl = url;
    return true;
  }

  /**
   * Revokes the last applied URL and drops any frame still decoding. The
   * instance stays usable afterwards (React may re-run an effect with it).
   */
  dispose() {
    this._generation++;
    this._revokeObjectUrl();
  }

  private _revokeObjectUrl() {
    if (this._objectUrl) {
      URL.revokeObjectURL(this._objectUrl);
      this._objectUrl = undefined;
    }
  }
}
