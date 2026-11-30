// Entry for the make.fun bounty "Cutest Cat Picture Showdown".
// Takes the repo's cat.jpg (a fluffy ginger kitten), checks it against the
// bounty gate, and copies it byte-for-byte to /output/entry.png.
// Gate: a whole PNG or JPEG, at most 1,048,576 bytes, at most 1024x1024.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

const source = new URL("./cat.jpg", import.meta.url);
const destination = "/output/entry.png";
const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const photo = readFileSync(source);

// A JPEG must open with the bytes FF D8 FF.
if (photo.length < 3 || photo[0] !== 0xff || photo[1] !== 0xd8 || photo[2] !== 0xff) {
  console.error("entry rejected: cat.jpg does not start with the JPEG magic bytes FF D8 FF");
  process.exit(1);
}

if (photo.length > MAX_BYTES) {
  console.error(`entry rejected: ${photo.length} bytes, gate allows at most ${MAX_BYTES}`);
  process.exit(1);
}

// Walk the JPEG marker segments until the Start-Of-Frame marker, which
// carries the image height and width. Everything before the first SOF
// marker is metadata (APP segments, quantization and Huffman tables),
// so the walk skips each segment by its declared length.
function readJpegDimensions(buf: Buffer): { width: number; height: number } {
  let offset = 2; // skip the SOI marker (FF D8)
  while (offset + 9 <= buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    // Standalone markers carry no length field.
    if (marker === 0x01 || marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const segmentLength = buf.readUInt16BE(offset + 2);
    // SOF markers (C0-CF, except DHT/C8/DAC) hold precision, height, width.
    const isStartOfFrame =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isStartOfFrame) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
    }
    offset += 2 + segmentLength;
  }
  throw new Error("entry rejected: no Start-Of-Frame marker found in cat.jpg");
}

const { width, height } = readJpegDimensions(photo);
if (width > MAX_SIDE || height > MAX_SIDE) {
  console.error(`entry rejected: ${width}x${height}, gate allows at most ${MAX_SIDE}x${MAX_SIDE}`);
  process.exit(1);
}

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(source, destination);
console.log(`wrote ${width}x${height} JPEG (${photo.length} bytes) to ${destination}`);
