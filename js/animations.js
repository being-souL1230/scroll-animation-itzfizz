(function () {
  const { clamp, smoothstep, mapRange } = window.AppHelpers;

  const animateHeroIntro = (dom) => {
    const gsap = window.gsap;
    if (!gsap) {
      return;
    }

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro.fromTo(dom.visualWrap, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55 }, "-=0.35");
  };

  const createStatsAnimator = (dom, state) => {
    const gsap = window.gsap;

    const runStatsTween = (vars, nextState) => {
      if (!gsap) {
        return;
      }

      if (state.statsTween) {
        state.statsTween.kill();
      }

      state.statsTween = gsap.to(dom.stats, {
        ...vars,
        overwrite: true,
        onComplete: () => {
          state.statsState = nextState;
          state.statsTween = null;
        },
      });
    };

    const showStats = () => {
      if (state.statsState === "visible" || state.statsState === "showing") {
        return;
      }

      state.statsState = "showing";
      runStatsTween(
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.11,
          ease: "expo.out",
        },
        "visible"
      );
    };

    const hideStats = () => {
      if (state.statsState === "hidden" || state.statsState === "hiding") {
        return;
      }

      state.statsState = "hiding";
      runStatsTween(
        {
          opacity: 0,
          y: 18,
          duration: 0.72,
          stagger: { each: 0.08, from: "end" },
          ease: "power3.inOut",
        },
        "hidden"
      );
    };

    return { showStats, hideStats };
  };

  const animateStats = (state, cfg, showStats, hideStats) => {
    if (!state.statsShown && state.targetProgress >= cfg.statsShowAt) {
      state.statsShown = true;
      showStats();
    } else if (state.statsShown && state.targetProgress <= cfg.statsHideAt) {
      state.statsShown = false;
      hideStats();
    }
  };

  const animateTitle = (dom, state) => {
    dom.titleChars.forEach((char, index) => {
      const inStart = 0.14 + index * 0.01;
      const inEnd = 0.4 + index * 0.012;

      const enter = smoothstep(inStart, inEnd, state.smoothProgress);
      const gate = smoothstep(0.12, 0.26, state.smoothProgress);
      const vis = clamp(enter * gate, 0, 1);

      const lift = (1 - vis) * 28;
      const float = Math.sin(state.smoothProgress * 8 + index * 0.35) * 1.4 * vis;

      char.style.opacity = vis.toFixed(3);
      char.style.transform = `translate3d(0, ${lift + float}px, 0)`;
      char.style.filter = `blur(${(1 - vis) * 3}px)`;
    });
  };

  const animateHero = (dom, state, cfg) => {
    state.smoothProgress += (state.targetProgress - state.smoothProgress) * cfg.lerpFactor;

    const viewportW = window.innerWidth || 1;
    const x = viewportW * (-0.12 + state.smoothProgress * 0.9);
    const y = -18 - Math.sin(state.smoothProgress * Math.PI) * 24;
    const rotate = -6 + state.smoothProgress * 12;
    const scale = 0.9 + state.smoothProgress * 0.12;

    const exitProgress = clamp((state.smoothProgress - 0.8) / 0.2, 0, 1);
    const cinematicScale = 1 + exitProgress * 0.36;
    const cinematicFade = 1 - exitProgress * 0.95;

    dom.visualWrap.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    dom.visual.style.transform = `rotate(${rotate}deg) scale(${scale * cinematicScale})`;
    dom.visualWrap.style.opacity = `${cinematicFade}`;

    const delta = state.smoothProgress - state.prevSmooth;
    const speed = Math.abs(delta) * 1400;
    state.motionAngle += delta * 1900;
    const speedNormalized = clamp(speed / 8, 0, 1);

    dom.roadLines.forEach((line, index) => {
      const drift = (state.motionAngle * 0.04 + index * 28) % 120;
      line.style.transform = `translateX(${-drift}px)`;
      line.style.opacity = `${clamp(0.3 + speed * 0.0035, 0.3, 0.95)}`;
    });

    dom.visual.style.setProperty("--speed-blur", `${mapRange(speedNormalized, 0, 1, 0, 1.9).toFixed(2)}px`);
  };

  const updateTargetProgress = (dom, state) => {
    const rect = dom.heroTrack.getBoundingClientRect();
    const viewportH = window.innerHeight || 1;
    const travel = Math.max(dom.heroTrack.offsetHeight - viewportH, 1);
    const raw = -rect.top / travel;
    state.targetProgress = clamp(raw, 0, 1);
  };

  window.AppAnimations = {
    animateHero,
    animateHeroIntro,
    animateStats,
    animateTitle,
    createStatsAnimator,
    updateTargetProgress,
  };
})();
