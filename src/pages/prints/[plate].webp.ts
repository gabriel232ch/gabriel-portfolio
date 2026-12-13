import { plates, printLandscape, type Plate } from '../../lib/landscape';

export function getStaticPaths() {
  return plates.flatMap(plate => [1200, 2400].map(width => ({
    params: { plate: plate + '-' + width }, props: { plate, width },
  })));
}

export async function GET({ props }: { props: { plate: Plate; width: number } }) {
  const print = await printLandscape(props.plate, props.width);
  return new Response(new Uint8Array(print), { headers: { 'Content-Type': 'image/webp' } });
}
