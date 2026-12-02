document.querySelectorAll("[data-menu]").forEach(function (button) {
  var nav = document.getElementById(button.getAttribute("aria-controls"));
  if (!nav) return;
  button.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", open ? "true" : "false");
  });
});
