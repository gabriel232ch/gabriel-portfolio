import sharp from 'sharp';
import { album, variants } from '../../lib/photography';

export function getStaticPaths() {
  return album.flatMap(photo => variants(photo).map(({ name, width }) => ({
    params: { photo: name }, props: { width, src: photo.src },
  })));
}

export async function GET({ props }: { props: { src: string; width: number } }) {
  const bytes = await sharp('public' + props.src).autoOrient()
    .resize({ width: props.width, withoutEnlargement: true })
    .webp({ quality: 81 }).toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } });
}
