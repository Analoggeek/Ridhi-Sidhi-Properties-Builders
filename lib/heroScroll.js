/* Shared scroll-progress + camera choreography for the 3D hero film.
   Written by the rAF loop in Hero.jsx, read by the Three.js rig in Hero3D.jsx —
   shared via refs so nothing re-renders per frame. */

export const heroProgress = { current: 0 };

export const heroDrag = { az: 0, targetAz: 0, active: false };

/* Camera waypoints along the film (scene units).
   p: 0 -> 1 across the scroll of the hero section. */
export const CAM = [
  { p: 0.0, pos: [72, 34, 96], look: [0, 8, 6] },
  { p: 0.35, pos: [-72, 27, 90], look: [-6, 7, 8] },
  { p: 0.68, pos: [36, 19, 110], look: [26, 3, 30] },
  { p: 1.0, pos: [2, 94, 134], look: [0, 4, 12] },
];

function pieceLerp(keys, p, out) {
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i].p) {
      const t = (p - keys[i - 1].p) / (keys[i].p - keys[i - 1].p);
      const e = t * t * (3 - 2 * t); // smoothstep between waypoints
      for (let k = 0; k < 3; k++) {
        out[k] = keys[i - 1].pos[k] + (keys[i].pos[k] - keys[i - 1].pos[k]) * e;
        out[k + 3] = keys[i - 1].look[k] + (keys[i].look[k] - keys[i - 1].look[k]) * e;
      }
      return out;
    }
  }
  const last = keys[keys.length - 1];
  for (let k = 0; k < 3; k++) {
    out[k] = last.pos[k];
    out[k + 3] = last.look[k];
  }
  return out;
}

export function camAt(p, mobile, out) {
  pieceLerp(CAM, p, out);
  if (mobile) {
    // pull back on small screens so the model stays framed
    out[0] *= 1.32;
    out[1] *= 1.18;
    out[2] *= 1.32;
  }
  return out;
}
