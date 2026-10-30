// Shrinks the images in public/images in place: at most 1600px wide, re-encoded in the same format
// (so no paths change). A file is only replaced when the new version is smaller.
// Usage: npm run images
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const MAX_WIDTH = 1600;
const dir = path.join(import.meta.dirname, "..", "public", "images");

const files = [];
const collect = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) collect(p);
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) files.push(p);
  }
};
collect(dir);

let before = 0;
let after = 0;
for (const file of files) {
  const input = fs.readFileSync(file);
  before += input.length;
  try {
    const img = sharp(input, { failOn: "none" }).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });
    const ext = path.extname(file).toLowerCase();
    const output =
      ext === ".png"
        ? await img.png({ palette: true, quality: 85, effort: 10, compressionLevel: 9 }).toBuffer()
        : ext === ".webp"
          ? await img.webp({ quality: 78 }).toBuffer()
          : await img.jpeg({ quality: 78, mozjpeg: true }).toBuffer();
    if (output.length < input.length) {
      fs.writeFileSync(file, output);
      after += output.length;
    } else after += input.length;
  } catch (e) {
    console.warn("skipped", path.relative(dir, file), e.message);
    after += input.length;
  }
}
const mb = (n) => (n / 1e6).toFixed(1) + "MB";
console.log(`${files.length} images: ${mb(before)} -> ${mb(after)}`);
