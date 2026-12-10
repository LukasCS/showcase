/**
 * The image loader of this site. next/image asks for a picture in a width; tools/pictures.mjs made every
 * picture in exactly the widths the configuration allows, so the answer is a file name.
 */
export const WIDTHS = [240, 480, 960, 1280];

export default function shotLoader({ src, width }: { src: string; width: number }): string {
  const fitting = WIDTHS.find((candidate) => candidate >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `${process.env.NEXT_PUBLIC_BASE ?? ''}/shots/${src}-${fitting}.webp`;
}
