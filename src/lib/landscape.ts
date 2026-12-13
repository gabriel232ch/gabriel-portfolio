// A small, deterministic landscape printmaker. All raster work runs at build
// time. The sky is transparent so the same prints also work on midnight paper.
import sharp from 'sharp';

export const plates = ['daybreak', 'tide', 'dusk'] as const;
export type Plate = typeof plates[number];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
function seedRandom(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Heights at regular intervals, ordered from the furthest peaks to the viewer.
const contours = [
  [72,76,79,83,79,73,69,64,58,49,46,35,41,31,37,23,30],
  [76,77,83,84,80,78,76,68,64,60,52,50,54,44,36,28,32],
  [80,78,81,86,83,80,74,69,65,57,53,45,49,56,48,46,42],
  [74,77,85,88,86,84,83,76,71,68,65,61,51,45,53,47,38],
  [79,79,81,85,88,89,86,79,74,66,65,68,63,59,49,43,39],
  [78,82,85,90,93,93,88,86,82,75,71,75,70,63,58,50,46],
  [84,85,88,91,94,97,97,92,87,85,82,77,71,65,70,65,56],
  [93,94,95,97,99,101,102,98,96,94,90,85,80,76,71,64,58],
];

export async function printLandscape(plate: Plate, width: number) {
  const scale = width / 1600;
  const height = Math.round(800 * scale);
  const random = seedRandom(31 + plates.indexOf(plate) * 231);
  const noise = Float32Array.from({ length: 65536 }, () => random() - 0.5);
  function sample(t: number) {
    const i = Math.floor(t);
    const f = t - i;
    return noise[i & 65535] * (1 - f) + noise[(i + 1) & 65535] * f;
  }
  const ink = Buffer.alloc(width * height * 4);
  const ramp = plate === 'tide' ? [14, 46, 78] : plate === 'dusk' ? [57, 31, 47] : [8, 45, 44];
  for (let layer = 0; layer < contours.length; layer++) {
    const profile = contours[layer];
    const depth = layer / 7;
    const seed = random() * 50000;
    const tone = [0.17, 0.29, 0.4, 0.53, 0.68, 0.77, 0.88, 1][layer];
    const ridge = new Float32Array(width);
    const trees = new Float32Array(width);
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const t = u * 16;
      const i = Math.floor(t);
      const f = t - i;
      const skyline = profile[i] * (1 - f) + profile[i+1] * f;
      const roughness = (.38 + .62 * clamp((u - .33) * 3)) * (1.22 - depth * .65);
      const relief = plate === 'tide' ? .48 : plate === 'dusk' ? .8 : 1;
      let folds = 0;
      for (let octave = 0; octave < 9; octave++) {
        folds += sample(seed + 263 * octave + u * 14 * 2 ** octave) * 76 * .615 ** octave;
      }
      const displacement = plate === 'daybreak' ? 0 :
        Math.sin(17 * u + seed) * 58 * u + (plate === 'tide' ? 46 * u : 0);
      const y = skyline * 8 + roughness * (folds * relief + displacement);
      ridge[x] = y * scale;
      trees[x] = height;
    }
    // Conifers have irregular branches, and grow taller towards the foreground.
    if (layer >= 3 && (plate !== 'tide' || layer >= 6)) {
      const size = [0, 0, 0, 4, 8, 15, 29, 54][layer] * scale;
      for (let x = 0; x < width; x += Math.max(1, Math.floor(random() * size * .21))) {
        const tree = size * (.24 + random() ** 2 * .88) * (.63 + .72 * sample(seed + x / (scale * 44)));
        const y = ridge[x] - tree * .85;
        const lean = (random() - .5) * tree * .14;
        for (let j = 0; j < tree; j++) {
          const r = tree * (.03 + .2 * j / tree) * (.2 + random() * .8);
          const center = Math.floor(x + (1 - j / tree) * lean);
          for (let k = Math.max(0, Math.ceil(center - r)); k <= Math.min(width - 1, center + r); k++) {
            trees[k] = Math.min(trees[k], y + j + Math.abs(k - center) * random());
          }
        }
      }
    }
    for (let x = 0; x < width; x++) {
      const edge = Math.min(ridge[x], trees[x]);
      const start = Math.max(0, Math.floor(edge));
      const side = sample(seed + x / (scale * 98));
      const decay = scale * (115 + 110 * depth + side * 125);
      for (let y = start; y < height; y++) {
        const i = (y * width + x) * 4;
        const d = y - ridge[x];
        const fold = ridge[Math.min(width - 1, Math.max(0, Math.round(x + d * (.6 - side))))] - y;
        const cloud = sample(seed + x / (scale * 150) + sample(y / (scale * 92)) * 1.3)
          + .4 * sample(1.8 * seed + y / (scale * 22) + x / (scale * 106));
        const fog = clamp(d / decay + cloud * .57 + .18 * Math.sin(fold / decay * 6));
        const grain = random() + random() - 1;
        const shade = clamp(tone * (1 - fog * (.72 - depth ** 3 * .7)) + grain * .085);
        const pigment = 1 - shade;
        const warmth = plate === 'dusk' ? 56 : 0;
        const light = 12 * grain;
        ink[i] = Math.round(clamp((ramp[0] + light + pigment * (138 + warmth)) / 255) * 255);
        ink[i + 1] = ramp[1] + light + pigment * 132;
        ink[i + 2] = ramp[2] + light + pigment * 122;
        ink[i + 3] = Math.max(ink[i + 3], 255 * clamp(shade * 1.65) * clamp(y + 1 - edge));
      }
    }
  }
  return sharp(ink, { raw: { width, height, channels: 4 } })
    .webp({ quality: 89, alphaQuality: 80, effort: 4 }).toBuffer();
}
