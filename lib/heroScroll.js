/* Shared scroll-progress + camera choreography for the 3D hero film.
   Written by the rAF loop in Hero.jsx, read by the Three.js rig in Hero3D.jsx —
   shared via refs so nothing re-renders per frame. */

export const heroProgress = { current: 0 };

export const heroDrag = { az: 0, targetAz: 0, active: false };

/* Camera waypoints along the film (scene units).
   p: 0 -> 1 across the scroll of the hero section. */
export const CAM = [
  { p: 0.0, pos: [56, 25, 76], look: [0, 11, -2] },
  { p: 0.35, pos: [-54, 21, 68], look: [-4, 11, -2] },
  { p: 0.68, pos: [28, 15, 82], look: [18, 6, 22] },
  { p: 1.0, pos: [4, 76, 108], look: [0, 6, 8] },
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
    out[0] *= 1.16;
    out[1] *= 1.1;
    out[2] *= 1.16;
  }
  return out;
}
