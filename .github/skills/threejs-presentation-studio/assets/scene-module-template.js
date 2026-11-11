/**
 * Reusable illustrative Three.js scene module.
 *
 * Copy and rename the exported function, then adapt to the host API. The example
 * follows the helper-injection approach used by GHCP-SKD-Prez. This file is a
 * reference asset; adding it alone does not register a slide with the runtime.
 *
 * Story assertion: A boundary allows one proposal and rejects another.
 * Intended metaphor: an illustrative two-stage gateway, not a live validation.
 */
export function createExampleScene({ THREE, root, box, ball, line, reduced }) {
  const group = new THREE.Group();
  root.add(group);

  // Geometry is created once; the frame loop only changes transforms.
  const gate = box(0.28, 2.2, 0.6, 0x566879, 0, 0, 0, group);
  const proposal = ball(0.22, 0xdb8969, -2.25, 0.2, 0, group);
  const result = box(0.6, 0.6, 0.6, 0x8bb69a, 2.3, 0.2, 0, group);
  result.visible = false;
  line([[-3, -0.6, 0], [3, -0.6, 0]], 0x63776b, group);

  let time = reduced ? 4 : 0;
  let paused = false;
  let accepted = true;

  const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));
  const smoothstep = (value) => {
    const t = clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
  };

  function renderState() {
    const phase = smoothstep(time / 3.3);
    const targetX = accepted ? 2.1 : -0.5;
    proposal.position.x = -2.25 + (targetX + 2.25) * phase;
    proposal.position.y = accepted ? 0.2 : 0.2 + Math.sin(phase * Math.PI) * 0.25;
    proposal.material.color.setHex(accepted ? 0xdb8969 : 0xb95c59);
    result.visible = accepted && phase > 0.92;
    gate.rotation.z = accepted ? 0 : 0.08 * Math.sin(phase * Math.PI);
  }

  function animate(dt = 0) {
    if (!paused && !reduced) time = clamp(time + Math.max(0, dt), 0, 4);
    renderState();
  }

  function replay() {
    time = reduced ? 4 : 0;
    paused = false;
    renderState();
  }

  function chooseAllow(value) {
    accepted = Boolean(value);
    replay();
  }

  animate(0);
  return {
    animate,
    replay,
    chooseAllow,
    togglePause() {
      paused = !paused;
      return paused;
    }
    // Central slide teardown in the host should remove and dispose group
    // geometries/materials; if not, supply a dispose() and call it on exit.
  };
}
