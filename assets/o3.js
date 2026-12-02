(function () {
  var bar = document.querySelector(".progress");
  var paint = function () {
    if (!bar) return;
    var height = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (height > 0 ? (window.scrollY / height) * 100 : 0) + "%";
  };
  paint();
  window.addEventListener("scroll", paint, { passive: true });

  var ring = document.querySelector(".ring");
  if (ring && window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("pointermove", function (event) {
      ring.classList.add("on");
      ring.style.transform = "translate(" + event.clientX + "px," + event.clientY + "px)";
    });
  }
})();
