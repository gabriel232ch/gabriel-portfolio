import { HOME_STATE } from '../data/home';

export const album = [
  HOME_STATE.intro.portrait,
  ...Object.values(HOME_STATE.photography),
  ...HOME_STATE.now.personalTrip.photos,
  ...HOME_STATE.now.personalMoments.photos,
];
export type Photograph = typeof album[number];
export const variants = (photo: Photograph) => [240, 480, 960, 1600]
  .filter(width => width <= photo.width)
  .map(width => ({
    width,
    name: photo.src.split('/').pop()!.split('.')[0] + '-' + width,
  }));
