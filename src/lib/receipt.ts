// Geometry in 400 × 500 paper space. Both sides share the same rolled edge.
// Keep the teeth and the barcode on the stationary side of the last crease.
const teeth = 'l2.5 -1.8 2.5 1.8'.repeat(27);
export function foldedPaper(lift: number) {
  const reach = 74 + 114 * lift;
  const x = 365 - reach;
  const point = (u: number, v: number) =>
    (x + u * reach).toFixed(2) + ' ' + (475 - v * reach).toFixed(2);
  const seam = point(.87, .61);
  const edge = 'C' + point(.21, .045) + ' ' + point(.67, .38) + ' ' + seam;
  const bend = .35 + .19 * lift;
  return {
    front: `M35 28V475${teeth}H${x} ${edge} Q365 ${475 - reach * .72} 365 ${475 - reach} V28Z`,
    back: `M${x} 475 ${edge} C${point(.74, .48)} ${point(.43, bend + .09)} ${point(.32, bend)}
      C${point(.17, bend - .10)} ${point(.16, .047)} ${x} 475Z`,
  };
}
