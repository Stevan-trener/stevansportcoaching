(function () {
  "use strict";

  var seiteGeladen = Date.now();
  var sr = document.documentElement.lang === "sr";
  var menueOffen = sr ? "Otvori meni" : "Menü öffnen";
  var menueZuTxt = sr ? "Zatvori meni" : "Menü schließen";

  var kopf = document.querySelector(".kopf");
  function scroll() {
    if (kopf) kopf.classList.toggle("gescrollt", window.scrollY > 20);
  }
  scroll();
  window.addEventListener("scroll", scroll, { passive: true });

  var knoepfe = document.querySelectorAll(".nav__knopf");
  function zu(ausser) {
    knoepfe.forEach(function (k) {
      if (k !== ausser) k.setAttribute("aria-expanded", "false");
    });
  }
  var desktop = window.matchMedia("(hover: hover) and (min-width: 961px)").matches;
  knoepfe.forEach(function (k) {
    k.addEventListener("click", function () {
      var o = k.getAttribute("aria-expanded") === "true";
      zu(k);
      k.setAttribute("aria-expanded", String(!o));
    });
    if (desktop) {
      var li = k.parentElement, t;
      li.addEventListener("mouseenter", function () {
        clearTimeout(t);
        zu(k);
        k.setAttribute("aria-expanded", "true");
      });
      li.addEventListener("mouseleave", function () {
        t = setTimeout(function () { k.setAttribute("aria-expanded", "false"); }, 120);
      });
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      zu();
      menueZu();
    }
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav__liste > li")) zu();
  });

  var menue = document.querySelector(".menue-knopf");
  var nav = document.getElementById("nav");
  function menueZu() {
    if (!nav || !menue) return;
    nav.classList.remove("offen");
    if (kopf) kopf.classList.remove("menue-offen");
    menue.setAttribute("aria-expanded", "false");
    menue.setAttribute("aria-label", menueOffen);
    document.body.style.overflow = "";
  }
  if (menue && nav) {
    menue.addEventListener("click", function () {
      var o = nav.classList.toggle("offen");
      if (kopf) kopf.classList.toggle("menue-offen", o);
      menue.setAttribute("aria-expanded", String(o));
      menue.setAttribute("aria-label", o ? menueZuTxt : menueOffen);
      document.body.style.overflow = o ? "hidden" : "";
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", menueZu);
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (e) {
      if (e.matches) menueZu();
    });
  }

  var form = document.getElementById("anfrage");
  if (form) {
    var status = form.querySelector(".status");
    var sel = form.programm;
    var senden = form.querySelector("button[type=submit]");
    if (form.elements.t) form.elements.t.value = String(seiteGeladen);

    var params = new URLSearchParams(location.search);
    var w = params.get("leistung") || params.get("programm");
    if (w && sel) {
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === w) sel.selectedIndex = i;
      }
    }

    function farbe() {
      if (sel) sel.classList.toggle("gewaehlt", !!sel.value);
    }
    if (sel) {
      sel.addEventListener("change", farbe);
      farbe();
    }

    function msg(name) {
      return form.getAttribute("data-msg-" + name) || "";
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!status) return;
      status.className = "status";
      if (form.elements.website && form.elements.website.value) return;
      if (!form.checkValidity()) {
        status.textContent = msg("invalid");
        status.classList.add("status--fehler");
        form.reportValidity();
        return;
      }
      var ziel = form.getAttribute("data-endpoint");
      if (!ziel) {
        status.textContent = msg("err");
        status.classList.add("status--fehler");
        return;
      }
      if (senden) {
        senden.disabled = true;
        senden.setAttribute("aria-busy", "true");
        senden.textContent = msg("sending");
      }
      fetch(ziel, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form))
      })
        .then(function (r) {
          if (!r.ok) throw new Error(String(r.status));
          status.textContent = msg("ok");
          status.classList.add("status--ok");
          form.reset();
          if (form.elements.t) form.elements.t.value = String(seiteGeladen);
          farbe();
        })
        .catch(function () {
          status.textContent = msg("err");
          status.classList.add("status--fehler");
        })
        .then(function () {
          if (!senden) return;
          senden.disabled = false;
          senden.removeAttribute("aria-busy");
          senden.textContent = msg("send");
        });
    });
  }

  var ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".frage").forEach(function (f) {
    var b = f.querySelector("button");
    var a = f.querySelector(".frage__antwort");
    if (!b || !a) return;
    b.addEventListener("click", function () {
      var offen = !f.classList.contains("offen");
      f.classList.toggle("offen", offen);
      b.setAttribute("aria-expanded", String(offen));
      if (window.gsap && !ruhig) gsap.to(a, { height: offen ? "auto" : 0, duration: 0.45, ease: "power3.inOut" });
      else a.style.height = offen ? "auto" : "0";
    });
  });

  if (ruhig || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  if (document.querySelector(".ani-auf")) {
    gsap.utils.toArray(".ani-auf").forEach(function (el) {
      gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    });
  }
  if (document.querySelector(".kacheln")) {
    gsap.set(".kachel", { transition: "none" });
    gsap.from(".kachel", { y: 30, opacity: 0, duration: 0.7, ease: "power2.out", stagger: 0.06, clearProps: "all", scrollTrigger: { trigger: ".kacheln", start: "top 85%" } });
  }
  if (document.querySelector(".ueber")) {
    gsap.from(".ueber__bild img", { y: 30, opacity: 0, duration: 1, ease: "power2.out", scrollTrigger: { trigger: ".ueber", start: "top 80%" } });
  }
  if (document.querySelector(".haken")) {
    gsap.from(".haken li", { x: -30, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".haken", start: "top 85%" } });
  }
  if (document.querySelector(".schritte")) {
    var lt = gsap.timeline({ scrollTrigger: { trigger: ".schritte", start: "top 80%" } });
    lt.from(".schritte__linie i", { scaleX: 0, scaleY: 0, duration: 1.2, ease: "power2.inOut" })
      .from(".schritt__nr", { scale: 0, duration: 0.6, stagger: 0.3, ease: "back.out(2)" }, 0)
      .from(".schritt > span:last-child", { y: 12, opacity: 0, duration: 0.5, stagger: 0.3 }, 0.2);
  }
  if (document.querySelector(".kontakt")) {
    gsap.from(".ani-form", { y: 60, opacity: 0, rotate: 1.5, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".kontakt", start: "top 75%" } });
  }
  if (document.querySelector(".faq")) {
    gsap.from(".frage", { y: 24, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: ".faq", start: "top 85%" } });
  }
  if (document.querySelector(".fuss .leine")) {
    gsap.from(".fuss .leine", { scaleX: 0, duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: ".fuss", start: "top 95%" } });
  }

  document.querySelectorAll("[data-zahl]").forEach(function (el) {
    var ziel = +el.dataset.zahl;
    var endung = el.textContent.replace(/[0-9]/g, "");
    var o = { n: 0 };
    gsap.to(o, {
      n: ziel,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
      onUpdate: function () { el.textContent = Math.round(o.n) + endung; }
    });
  });
})();
