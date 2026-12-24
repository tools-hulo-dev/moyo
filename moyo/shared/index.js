/* moyo shared fixes */
(function () {
  const all = function () {};
  const templates = {
    aurea: function () {}
  };

  function run() {
    all();
    const fix = templates[document.documentElement.dataset.template];
    if (fix) fix();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
