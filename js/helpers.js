(function () {
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const smoothstep = (edge0, edge1, value) => {
    const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  const mapRange = (value, inMin, inMax, outMin, outMax) => {
    const normalized = clamp((value - inMin) / (inMax - inMin), 0, 1);
    return outMin + (outMax - outMin) * normalized;
  };

  window.AppHelpers = { clamp, smoothstep, mapRange };
})();
