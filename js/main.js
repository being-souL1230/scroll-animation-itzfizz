(function () {
  const { getDom } = window.AppDom;
  const { config, createState } = window.AppState;
  const {
    animateHero,
    animateHeroIntro,
    animateStats,
    animateTitle,
    createStatsAnimator,
    updateTargetProgress,
  } = window.AppAnimations;

  const dom = getDom();
  if (!dom.heroTrack || !dom.visualWrap || !dom.visual) {
    return;
  }

  const state = createState();
  const { showStats, hideStats } = createStatsAnimator(dom, state);

  const render = () => {
    animateHero(dom, state, config);
    animateTitle(dom, state);
    animateStats(state, config, showStats, hideStats);

    state.prevSmooth = state.smoothProgress;
    requestAnimationFrame(render);
  };

  animateHeroIntro(dom);
  updateTargetProgress(dom, state);
  render();

  window.addEventListener("scroll", () => updateTargetProgress(dom, state), { passive: true });
  window.addEventListener("resize", () => updateTargetProgress(dom, state));
})();
