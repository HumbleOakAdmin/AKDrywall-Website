(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ring = document.querySelector(".ring");
  if (ring && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", function (event) {
      ring.style.transform = "translate(" + event.clientX + "px," + event.clientY + "px)";
    });
    document.querySelectorAll("a, button").forEach(function (el) {
      el.addEventListener("pointerenter", function () { ring.classList.add("hot"); });
      el.addEventListener("pointerleave", function () { ring.classList.remove("hot"); });
    });
  }
  if (reduce || !window.lottie) return;
  document.querySelectorAll("[data-lottie]").forEach(function (el) {
    var hover = el.hasAttribute("data-hover");
    var anim = window.lottie.loadAnimation({
      container: el,
      renderer: "svg",
      loop: true,
      autoplay: !hover,
      path: el.getAttribute("data-lottie"),
      rendererSettings: { preserveAspectRatio: "xMidYMid meet" }
    });
    if (!hover) return;
    var card = el.closest(".play") || el;
    card.addEventListener("pointerenter", function () { anim.play(); });
    card.addEventListener("pointerleave", function () { anim.pause(); });
  });
})();
