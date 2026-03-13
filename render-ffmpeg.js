import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tmpDir = path.join(__dirname, '.tmp_slides');
fs.mkdirSync(tmpDir, { recursive: true });

const FPS = 30, DURATION = 5;

const slides = [
  { lines: ["Today's News", "March 12, 2026"],                                   fontSize: 90 },
  { lines: ["UK troops at Iraq base shot down Iranian drones",
            "– Defence Secretary John Healey."],                                  fontSize: 54 },
  { lines: ["What on earth is going on with the oil price?"],                     fontSize: 64 },
  { lines: ["Suspect dead after ramming vehicle into Jewish temple in Michigan."], fontSize: 54 },
  { lines: ["Winners, Sinners and record breakers:",
            "17 fun facts about this year's Oscars."],                            fontSize: 54 },
  { lines: ["Boy charged over stabbing of teenage girl at Norfolk school."],       fontSize: 58 },
];

// 1. Generate PNGs via Python + Pillow
console.log('Generating slide images...');
const pngInput = JSON.stringify(slides);
execSync(
  `echo '${pngInput.replace(/'/g, "'\\''")}' | uv run --with pillow "${path.join(__dirname, 'make_slides.py')}" "${tmpDir}"`,
  { stdio: 'inherit', shell: true }
);

// 2. Build individual video segments from PNGs
const segPaths = [];
for (let i = 0; i < slides.length; i++) {
  const png = path.join(tmpDir, `slide_${String(i).padStart(2, '0')}.png`);
  const seg = path.join(tmpDir, `seg_${i}.mp4`);
  segPaths.push(seg);
  console.log(`Encoding segment ${i + 1}/${slides.length}...`);
  execSync(
    `ffmpeg -y -loop 1 -framerate ${FPS} -i "${png}" -t ${DURATION} -c:v libx264 -preset fast -pix_fmt yuv420p "${seg}"`,
    { stdio: 'inherit' }
  );
}

// 3. Concat list
const concatTxt = path.join(tmpDir, 'concat.txt');
fs.writeFileSync(concatTxt, segPaths.map(p => `file '${p}'`).join('\n'));

// 4. Merge
const outMp4 = path.join(__dirname, 'out.mp4');
console.log('Concatenating...');
execSync(`ffmpeg -y -f concat -safe 0 -i "${concatTxt}" -c copy "${outMp4}"`, { stdio: 'inherit' });

// 5. Cleanup
fs.rmSync(tmpDir, { recursive: true });
console.log(`\nDone! → ${outMp4}`);
