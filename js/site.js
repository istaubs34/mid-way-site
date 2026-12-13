(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll(".nav-drop > button").forEach(function (button) {
    button.addEventListener("click", function () {
      var parent = button.parentElement;
      var open = parent.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  document.querySelectorAll("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var error = form.querySelector(".form-error");
      var success = form.parentElement.querySelector(".success");
      var honey = form.querySelector('[name="_honey"]');
      if (error) error.hidden = true;
      if (honey && honey.value) {
        form.hidden = true;
        if (success) success.hidden = false;
        return;
      }
      var button = form.querySelector('[type="submit"]');
      if (button) button.disabled = true;
      var params = new URLSearchParams();
      new FormData(form).forEach(function (value, key) {
        params.append(key, String(value));
      });
      params.set("_subject", form.getAttribute("data-subject") || "Mid-Way site form");
      params.set("_captcha", "false");
      fetch("https://formsubmit.co/ajax/istaubs34@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: params,
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed");
          form.hidden = true;
          if (success) success.hidden = false;
        })
        .catch(function () {
          if (error) error.hidden = false;
          if (button) button.disabled = false;
        });
    });
  });

  var modal = document.getElementById("sermon-modal");
  if (!modal) return;
  var frame = modal.querySelector("iframe");
  var closeBtn = modal.querySelector(".modal-close");
  var lastFocus = null;

  function closeModal() {
    modal.hidden = true;
    frame.src = "";
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll("[data-video]").forEach(function (button) {
    button.addEventListener("click", function () {
      lastFocus = button;
      var id = button.getAttribute("data-video");
      frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1";
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
})();
