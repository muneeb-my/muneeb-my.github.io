(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var roles = [
    "joget_developer",
    "joget_dx_architect",
    "senior_java_developer",
    "enterprise_workflow",
    "fintech_specialist"
  ];

  var commands = [
    { id: "home", label: "Go to Home", hint: "gh", action: function () { go("#home"); } },
    { id: "about", label: "Go to About", hint: "ga", action: function () { go("#about"); } },
    { id: "resume", label: "Go to Resume", hint: "gr", action: function () { go("#resume"); } },
    { id: "portfolio", label: "Go to Portfolio", hint: "gp", action: function () { go("#portfolio"); } },
    { id: "contact", label: "Go to Contact", hint: "gc", action: function () { go("#contact"); } },
    { id: "theme", label: "Toggle theme", hint: "t", action: toggleTheme },
    { id: "cv", label: "Download CV", hint: "pdf", action: function () { window.location.href = "files/Muneeb-Mahmood-CV.pdf"; closePalette(); } },
    { id: "email", label: "Email Muneeb", hint: "@", action: function () { window.location.href = "mailto:muneeb.mahmood.17@gmail.com"; closePalette(); } },
    { id: "call", label: "Call +60 17 277 0605", hint: "tel", action: function () { window.location.href = "tel:+60172770605"; closePalette(); } },
    { id: "upwork", label: "Open Upwork", hint: "hire", action: function () { openExt("https://www.upwork.com/freelancers/~01265d9f7d0d86d48b"); } },
    { id: "linkedin", label: "Open LinkedIn", hint: "li", action: function () { openExt("https://www.linkedin.com/in/muneebmahmood/"); } },
    { id: "github", label: "Open GitHub", hint: "gh", action: function () { openExt("https://github.com/MuneebMahmood"); } },
    { id: "help", label: "Keyboard shortcuts", hint: "?", action: openHelp }
  ];

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (e) {}
    syncThemeIcons();
  }

  function toggleTheme() {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  }

  function syncThemeIcons() {
    var dark = currentTheme() === "dark";
    document.querySelectorAll("[data-icon-dark]").forEach(function (el) {
      el.style.display = dark ? "block" : "none";
    });
    document.querySelectorAll("[data-icon-light]").forEach(function (el) {
      el.style.display = dark ? "none" : "block";
    });
  }

  function go(hash) {
    var el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    closeDrawer();
    closePalette();
  }

  function openExt(url) {
    window.open(url, "_blank", "noopener");
    closePalette();
  }

  var topbar = document.getElementById("topbar");
  function onScroll() {
    if (!topbar) return;
    topbar.classList.toggle("scrolled", window.scrollY > 8);
    var ids = ["home", "about", "resume", "portfolio", "contact"];
    var active = ids[0];
    var offset = (topbar.offsetHeight || 66) + 28;
    ids.forEach(function (id) {
      var node = document.getElementById(id);
      if (node && node.getBoundingClientRect().top - offset <= 0) active = id;
    });
    document.querySelectorAll("[data-section]").forEach(function (link) {
      link.classList.toggle("on", link.getAttribute("data-section") === active);
    });
  }

  var drawer = document.getElementById("drawer");
  var veil = document.getElementById("veil");

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("on");
    veil.classList.add("on");
    document.body.classList.add("lock");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("on");
    veil.classList.remove("on");
    document.body.classList.remove("lock");
    drawer.setAttribute("aria-hidden", "true");
  }

  var palette = document.getElementById("palette");
  var paletteInput = document.getElementById("palette-input");
  var paletteList = document.getElementById("palette-list");
  var filtered = commands.slice();
  var cursor = 0;

  function renderPalette() {
    if (!paletteList) return;
    paletteList.innerHTML = "";
    if (!filtered.length) {
      paletteList.innerHTML = '<div class="opt">No matches</div>';
      return;
    }
    filtered.forEach(function (cmd, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt" + (i === cursor ? " on" : "");
      btn.innerHTML = "<span>" + cmd.label + "</span><small>" + cmd.hint + "</small>";
      btn.addEventListener("click", function () { cmd.action(); });
      paletteList.appendChild(btn);
    });
  }

  function filterPalette(q) {
    q = (q || "").toLowerCase().trim();
    filtered = commands.filter(function (cmd) {
      return !q || cmd.label.toLowerCase().indexOf(q) !== -1 || cmd.hint.toLowerCase().indexOf(q) !== -1;
    });
    cursor = 0;
    renderPalette();
  }

  function openPalette() {
    if (!palette) return;
    closeDrawer();
    palette.showModal();
    filterPalette("");
    paletteInput.value = "";
    setTimeout(function () { paletteInput.focus(); }, 10);
  }

  function closePalette() {
    if (palette && palette.open) palette.close();
  }

  var help = document.getElementById("help");
  function openHelp() {
    closePalette();
    if (help && !help.open) help.showModal();
  }
  function closeHelp() {
    if (help && help.open) help.close();
  }

  function rotateRole() {
    var el = document.getElementById("role-rotator");
    if (!el) return;
    var i = 0;
    setInterval(function () {
      i = (i + 1) % roles.length;
      el.textContent = roles[i];
    }, 2400);
  }

  function reveal() {
    var nodes = document.querySelectorAll(".rise");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });
    nodes.forEach(function (n) { io.observe(n); });
    setTimeout(function () {
      nodes.forEach(function (n) { n.classList.add("in"); });
    }, 1200);
  }

  function bindFilters() {
    var pills = document.querySelectorAll("[data-filter]");
    var cards = document.querySelectorAll("[data-cat]");
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        var filter = pill.getAttribute("data-filter");
        pills.forEach(function (p) {
          p.classList.toggle("on", p === pill);
          p.setAttribute("aria-selected", p === pill ? "true" : "false");
        });
        cards.forEach(function (card) {
          var cats = (card.getAttribute("data-cat") || "").split(" ");
          var show = filter === "all" || cats.indexOf(filter) !== -1;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  var pendingG = false;
  var gTimer = null;

  function onKey(e) {
    var typing = /input|textarea/i.test((e.target.tagName || "")) || e.target.isContentEditable;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      palette && palette.open ? closePalette() : openPalette();
      return;
    }
    if (e.key === "Escape") {
      closePalette();
      closeHelp();
      closeDrawer();
      return;
    }
    if (palette && palette.open) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cursor = Math.min(cursor + 1, Math.max(filtered.length - 1, 0));
        renderPalette();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cursor = Math.max(cursor - 1, 0);
        renderPalette();
      } else if (e.key === "Enter" && filtered[cursor]) {
        e.preventDefault();
        filtered[cursor].action();
      }
      return;
    }
    if (typing) return;
    if (e.key === "t") { toggleTheme(); return; }
    if (e.key === "?" || (e.shiftKey && e.key === "/")) { openHelp(); return; }
    if (e.key.toLowerCase() === "g") {
      pendingG = true;
      clearTimeout(gTimer);
      gTimer = setTimeout(function () { pendingG = false; }, 800);
      return;
    }
    if (pendingG) {
      pendingG = false;
      var map = { h: "#home", a: "#about", r: "#resume", p: "#portfolio", c: "#contact" };
      if (map[e.key.toLowerCase()]) go(map[e.key.toLowerCase()]);
    }
  }

  document.querySelectorAll("[data-open-palette]").forEach(function (el) {
    el.addEventListener("click", openPalette);
  });
  document.querySelectorAll("[data-toggle-theme]").forEach(function (el) {
    el.addEventListener("click", toggleTheme);
  });
  document.querySelectorAll("[data-open-drawer]").forEach(function (el) {
    el.addEventListener("click", openDrawer);
  });
  document.querySelectorAll("[data-close-drawer]").forEach(function (el) {
    el.addEventListener("click", closeDrawer);
  });
  document.querySelectorAll("[data-open-help]").forEach(function (el) {
    el.addEventListener("click", openHelp);
  });
  document.querySelectorAll("[data-close-help]").forEach(function (el) {
    el.addEventListener("click", closeHelp);
  });
  if (veil) veil.addEventListener("click", closeDrawer);
  if (paletteInput) paletteInput.addEventListener("input", function () { filterPalette(paletteInput.value); });
  document.addEventListener("keydown", onKey);
  window.addEventListener("scroll", onScroll, { passive: true });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
  var years = document.getElementById("years-exp");
  if (years) years.textContent = String(new Date().getFullYear() - 2017);

  syncThemeIcons();
  rotateRole();
  reveal();
  bindFilters();
  onScroll();

  if (location.hash === "#cmd") {
    setTimeout(openPalette, 80);
  }
})();
