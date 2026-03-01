(function () {
  const getDom = () => ({
    titleChars: document.querySelectorAll(".title-char"),
    stats: document.querySelectorAll(".stat-card"),
    heroTrack: document.getElementById("hero-track"),
    visualWrap: document.getElementById("visual-wrap"),
    visual: document.getElementById("car-visual"),
    roadLines: document.querySelectorAll(".road-line"),
  });

  window.AppDom = { getDom };
})();
