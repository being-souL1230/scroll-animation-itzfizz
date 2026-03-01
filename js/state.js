(function () {
  const config = {
    lerpFactor: 0.11,
    statsShowAt: 0.84,
    statsHideAt: 0.8,
  };

  const createState = () => ({
    targetProgress: 0,
    smoothProgress: 0,
    motionAngle: 0,
    prevSmooth: 0,
    statsShown: false,
    statsState: "hidden",
    statsTween: null,
  });

  window.AppState = { config, createState };
})();
