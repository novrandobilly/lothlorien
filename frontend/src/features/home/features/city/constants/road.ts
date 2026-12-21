import kota from "./kota.json";

const { points } = kota.roadPath;
const { anchorY, tiltFactor, widthFractionOfImage } = kota.car;

export const CAR_WIDTH = `${widthFractionOfImage * 100}%`;

export interface CarPose {
  /** Moves a layer as large as the city, so percentages are fractions of the image. */
  layer: string;
  car: string;
}

/** The car at a point on the road. `position` may fall between two path points. */
export function carPose(position: number, direction: 1 | -1): CarPose {
  const from = Math.max(0, Math.min(points.length - 1, Math.floor(position)));
  const to = Math.min(points.length - 1, from + 1);
  const mix = (axis: number) =>
    points[from][axis] + (points[to][axis] - points[from][axis]) * (position - from);

  return {
    layer: `translate(${(mix(0) * 100).toFixed(3)}%, ${(mix(1) * 100).toFixed(3)}%)`,
    car: `translate(-50%, -${anchorY * 100}%) rotate(${(mix(2) * tiltFactor).toFixed(2)}deg) scaleX(${direction})`,
  };
}

/** One duration for the car and the city, so both arrive together. */
export function driveDuration(from: number, to: number): number {
  return Math.round(Math.min(2200, 500 + Math.abs(to - from) * 14));
}

export function easeInOutQuad(x: number): number {
  return x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
}
