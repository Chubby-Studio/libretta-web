// A drawn cover stands on one flat colour. The mass around it takes that same colour, read from the
// drawing when the site is built, so the page and the drawing are one surface and a new post needs
// no colour of its own. A cover without a flat start keeps the colour of its category.
import sharp from "sharp";

const cache = new Map<string, Promise<string | undefined>>();

const channel = (v: number) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);

async function read(file: string): Promise<string | undefined> {
  const { width, height } = await sharp(file).metadata();
  if (!width || !height) return undefined;
  const start = await sharp(file).extract({ left: 0, top: 0, width: Math.round(width * 0.2), height }).removeAlpha().toBuffer();
  const { channels } = await sharp(start).stats();
  if (channels.length < 3 || channels.some((c) => c.stdev > 6)) return undefined;
  const [r, g, b] = channels.map((c) => Math.round(c.mean));
  const light = 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  // Black or white, whichever reads better on it.
  const ink = (light + 0.05) / 0.053 > 1.05 / (light + 0.05) ? "#0A0A0A" : "#FFFFFF";
  // A light colour needs more of itself for its breath on a card to be seen.
  return `--mark: rgb(${r} ${g} ${b}); --on-mark: ${ink}; --breath: ${ink === "#FFFFFF" ? "11%" : "26%"}`;
}

export function ground(image?: ImageMetadata): Promise<string | undefined> {
  const file = (image as (ImageMetadata & { fsPath?: string }) | undefined)?.fsPath;
  if (!file) return Promise.resolve(undefined);
  if (!cache.has(file)) cache.set(file, read(file));
  return cache.get(file)!;
}
