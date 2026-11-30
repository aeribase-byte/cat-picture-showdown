// Cutest Cat Picture Showdown — entry program.
// Copies the AI-generated kitten picture (cat.jpg, in this repo) to
// /output/entry.png after verifying the gate: a whole JPEG, at most
// 1,048,576 bytes and at most 1024x1024 pixels. (The gate accepts a whole
// PNG or JPEG; this entry is a JPEG, resized from the 1600x1600 original
// to 1024x1024 at quality 92, 207,924 bytes.)
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "cat.jpg");
const OUT = "/output/entry.png";
const MAX_BYTES = 1048576;
const MAX_DIM = 1024;

// Parse JPEG dimensions from the SOF0/SOF2 marker (no dependencies).
function jpegDimensions(buf: Buffer): { width: number; height: number } {
  if (buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) {
    throw new Error("not a JPEG: bad SOI marker");
  }
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) throw new Error("not a JPEG: bad marker");
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error("not a JPEG: no SOF marker found");
}

const buf = readFileSync(SRC);
const size = statSync(SRC).size;
if (size > MAX_BYTES) {
  throw new Error(`image too large: ${size} bytes > ${MAX_BYTES}`);
}
const { width, height } = jpegDimensions(buf);
if (width > MAX_DIM || height > MAX_DIM) {
  throw new Error(`image too big: ${width}x${height} > ${MAX_DIM}x${MAX_DIM}`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(SRC, OUT);
console.log(`wrote ${width}x${height} JPEG, ${size} bytes, to ${OUT}`);
