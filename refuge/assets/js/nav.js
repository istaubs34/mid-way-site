(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  if (!header || !toggle || !nav) return;

  function setOpen(open) {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1100) setOpen(false);
  });

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();

(function () {
  var form = document.querySelector("form.contact-card");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var error = form.querySelector(".form-error");
    if (!form.checkValidity()) {
      form.classList.add("is-submitted");
      if (error) error.hidden = false;
      var first = form.querySelector(":invalid");
      if (first && first.focus) first.focus();
      return;
    }
    if (error) error.hidden = true;
    var body = new URLSearchParams(new FormData(form)).toString();
    fetch("https://formsubmit.co/ajax/istaubs34@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json" },
      body: body
    }).catch(function () {});
    var fields = form.querySelector(".form-fields");
    var thanks = form.querySelector(".form-thanks");
    if (fields) fields.hidden = true;
    if (thanks) thanks.hidden = false;
  });
})();
