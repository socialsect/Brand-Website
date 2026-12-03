// Mutable scroll state shared between DOM (GSAP ScrollTrigger) and the WebGL scene.
// Deliberately NOT React state: it changes every frame and must never trigger a re-render.

export const stageStore = {
  /** overall progress through the whole stage section, 0..1 */
  p: 0,
  /** how far each backdrop has been flown in. index 0 is the hero backdrop (always 1). */
  fly: [1, 0, 0, 0, 0] as number[],
  /** local progress inside each act, 0..1 */
  act: [0, 0, 0, 0] as number[],
  /** the curtain call at the very end of the stage, 0..1 */
  close: 0,
  /** intro (curtain opening) 0..1, driven by the scene itself */
  intro: 0,
  /** pointer in -1..1 */
  px: 0,
  py: 0,
  /** is the stage in view (pauses rendering when false) */
  active: true,
};
