(function () {
  "use strict";

  // Add a project with one object: { title, line, href }.
  // Optional: highlights (up to 3), tags, links, image: { src, alt, width, height }.
  var projects = [
    {
      id: "chatbot",
      title: "AR Movie & Series Chatbot",
      line: "A movie and series recommendation chatbot with a custom persona, sourced trivia and memes, rating and language filters, a quiz and a watchlist. Built with Blazor WebAssembly and C#, with a weekly catalog refresh and optional Gemini answers.",
      href: "https://alexander-e-relano.github.io/AR_Movie_Series_Chatbot/",
      image: {
        src: "assets/ar-movie-chat.webp",
        alt: "Mr. Poopybutthole chat after a request for something cozy, recommending Barbie and Frozen.",
        width: 1280,
        height: 800
      },
      highlights: [
        "A chat with Mr. Poopybutthole that recommends movies and series and shares sourced trivia and memes.",
        "A catalog of 760+ titles from TVmaze, Wikidata, and Wikipedia, refreshed weekly by a C# builder through GitHub Actions.",
        "Optional Gemini answers rephrase the grounded results and fall back to rules, plus rating and language filters, a spoiler-safe quiz, and a browser watchlist."
      ],
      tags: ["C#", ".NET", "Blazor WebAssembly", "GitHub Actions", "GitHub Pages", "TVmaze", "Wikidata", "Wikipedia", "Gemini API"],
      notes: [
        "Rules-first IChatBrain answers from the catalog. Gemini may only rephrase a grounded reply, and a missing key or a failed call falls back to those rules, so the rewrite cannot add facts.",
        "A C# catalog builder ingests Wikidata, TVmaze, and Wikipedia. GitHub Actions refreshes that catalog every week.",
        "The app is Blazor WebAssembly on .NET 10 and deploys as static files on GitHub Pages.",
        "The domain suite runs 150+ xUnit tests, including the Gemini fallback and the catalog checks."
      ],
      links: [
        { label: "Live demo", href: "https://alexander-e-relano.github.io/AR_Movie_Series_Chatbot/" },
        { label: "Source", href: "https://github.com/alexander-e-relano/AR_Movie_Series_Chatbot" }
      ]
    },
    {
      id: "library",
      title: "AR Library",
      line: "A library and inventory management system: a public browse catalog plus a staff console for circulation, receiving, and repairs.",
      href: "https://alexander-e-relano.github.io/AR_Library_Management_System/",
      image: {
        src: "assets/ar-library-browse.webp",
        alt: "AR Library browse home, with search, subject links, and the New arrivals collection.",
        width: 1280,
        height: 800
      },
      highlights: [
        "An append-only stock ledger, so on-hand counts are derived rather than stored.",
        "Atomic issue/return rules with automatic overdue fines and a repair queue.",
        "Reviews, light/dark theme, and an admin-gated staff desk."
      ],
      tags: ["C#", ".NET 10", "Blazor WebAssembly", "xUnit", "GitHub Actions", "GitHub Pages"],
      notes: [
        "Stock is an append-only ledger. On-hand counts are derived from those entries, and a correction is a new ledger entry.",
        "Issue and return check every rule before any state changes, so a copy cannot sit on two open loans.",
        "The domain model computes overdue fines and keeps a repair queue, in a Blazor WebAssembly app on .NET 10.",
        "An xUnit suite runs in CI, and the app deploys as static files on GitHub Pages."
      ],
      links: [
        { label: "Live demo", href: "https://alexander-e-relano.github.io/AR_Library_Management_System/" },
        { label: "Source", href: "https://github.com/alexander-e-relano/AR_Library_Management_System" }
      ]
    },
    {
      id: "weather",
      title: "AR Weather",
      line: "A zero-cost .NET 10 Blazor WebAssembly weather app with live Open-Meteo forecasts, a 48-hour chart, RainViewer radar, MET Norway fallback, historical comparison, coastal marine data, reorderable cards, and offline PWA support.",
      href: "https://alexander-e-relano.github.io/AR_Weather_Dashboard/",
      image: {
        src: "assets/ar-weather-dashboard.webp",
        alt: "AR Weather dashboard for Manila, with current conditions, the next 48 hours, and the forecast chart.",
        width: 1280,
        height: 800
      },
      highlights: [
        "Live forecasts from Open-Meteo, with a 48-hour chart and RainViewer radar.",
        "MET Norway is the automatic fallback, with historical comparison and coastal marine data.",
        "Dashboard cards can be reordered, and the installable PWA keeps a short offline cache."
      ],
      tags: ["C#", ".NET 10", "Blazor WebAssembly", "xUnit", "GitHub Actions", "GitHub Pages"],
      notes: [
        "The Blazor WebAssembly app runs in the browser and calls Open-Meteo directly, with MET Norway as the automatic fallback when that forecast fails.",
        "RainViewer radar tiles render on a Leaflet map.",
        "localStorage keeps the offline forecast cache and the dashboard card order.",
        "104 xUnit tests run in GitHub Actions before the static GitHub Pages deploy."
      ],
      links: [
        { label: "Live demo", href: "https://alexander-e-relano.github.io/AR_Weather_Dashboard/" },
        { label: "Source", href: "https://github.com/alexander-e-relano/AR_Weather_Dashboard" }
      ]
    }
  ];

  var root = document.documentElement;
  var live = document.querySelector("[data-live]");

  function say(message) {
    if (live) live.textContent = message;
  }

  var themeButtons = Array.prototype.slice.call(document.querySelectorAll("[data-theme-choice]"));

  function syncTheme(theme) {
    var dark = theme === "dark";
    themeButtons.forEach(function (button) {
      var on = button.getAttribute("data-theme-choice") === theme;
      button.setAttribute("aria-checked", on ? "true" : "false");
      button.tabIndex = on ? 0 : -1;
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#23201c" : "#fdfbf7");
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      /* The choice still applies for this view. */
    }
    syncTheme(theme);
  }

  syncTheme(root.getAttribute("data-theme") || "light");

  themeButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      setTheme(button.getAttribute("data-theme-choice"));
    });
    button.addEventListener("keydown", function (event) {
      var next = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        next = themeButtons[(index + 1) % themeButtons.length];
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        next = themeButtons[(index - 1 + themeButtons.length) % themeButtons.length];
      }
      if (!next) return;
      event.preventDefault();
      setTheme(next.getAttribute("data-theme-choice"));
      next.focus();
    });
  });

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var sections = ["irely", "skills", "education", "projects", "contact"].map(function (id) {
    return document.getElementById(id);
  }).filter(Boolean);

  function setCurrent(id) {
    navLinks.forEach(function (link) {
      var on = link.getAttribute("href") === "#" + id;
      if (on) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function sectionInView() {
    var marker = 96;
    var current = "";
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= marker) current = section.id;
    });
    if (current === "irely" || current === "accenture" || current === "eclaro") {
      var accenture = document.getElementById("accenture");
      var eclaro = document.getElementById("eclaro");
      if (eclaro && eclaro.getBoundingClientRect().top <= marker) return "eclaro";
      if (accenture && accenture.getBoundingClientRect().top <= marker) return "accenture";
      return "irely";
    }
    var doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 3 && sections.length) {
      return sections[sections.length - 1].id;
    }
    return current;
  }

  function refreshCurrent() {
    var id = sectionInView();
    setCurrent(id === "accenture" || id === "eclaro" ? "irely" : id);
  }

  window.addEventListener("scroll", refreshCurrent, { passive: true });
  window.addEventListener("resize", refreshCurrent);
  refreshCurrent();

  function fallbackCopy(value) {
    var field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.left = "-9999px";
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    field.remove();
    return ok;
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    var label = button.textContent;
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy");
      var name = button.getAttribute("data-copy-name") || "Text";
      function done(ok) {
        button.textContent = ok ? "Copied" : label;
        say(ok ? name + " copied" : name + " copy failed");
        window.setTimeout(function () { button.textContent = label; }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () { done(true); }).catch(function () {
          done(fallbackCopy(value));
        });
      } else {
        done(fallbackCopy(value));
      }
    });
  });

  function markExternal(link) {
    if (/^https?:/i.test(link.href)) link.rel = "noopener noreferrer";
  }

  var lightbox = null;
  var lightboxImage = null;
  var lightboxOpener = null;

  function ensureLightbox() {
    if (lightbox) return;
    lightbox = document.createElement("dialog");
    lightbox.className = "lightbox";
    var bar = document.createElement("div");
    bar.className = "lightbox-bar";
    var close = document.createElement("button");
    close.type = "button";
    close.className = "lightbox-close";
    close.textContent = "Close";
    close.addEventListener("click", function () {
      lightbox.close();
    });
    bar.appendChild(close);
    lightboxImage = document.createElement("img");
    lightboxImage.className = "lightbox-image";
    lightbox.appendChild(bar);
    lightbox.appendChild(lightboxImage);
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", function () {
      lightboxImage.removeAttribute("src");
      if (lightboxOpener && lightboxOpener.focus) lightboxOpener.focus();
      lightboxOpener = null;
    });
    document.body.appendChild(lightbox);
  }

  function openLightbox(opener, source) {
    ensureLightbox();
    lightboxOpener = opener;
    lightboxImage.src = source.currentSrc || source.src;
    lightboxImage.alt = source.alt || "";
    lightboxImage.width = source.naturalWidth || source.width || 1280;
    lightboxImage.height = source.naturalHeight || source.height || 800;
    lightbox.setAttribute("aria-label", source.alt || "Project image");
    lightbox.showModal();
    var close = lightbox.querySelector(".lightbox-close");
    if (close) close.focus();
  }

  function buildProjectCard(item) {
    var card = document.createElement("article");
    card.className = "project-card";
    card.setAttribute("data-skill-target", item.id || "");

    if (item.image && item.image.src) {
      var opener = document.createElement("button");
      opener.type = "button";
      opener.className = "project-shot-button";
      var img = document.createElement("img");
      img.className = "project-shot";
      img.src = item.image.src;
      img.alt = item.image.alt || "";
      if (item.image.width) img.width = item.image.width;
      if (item.image.height) img.height = item.image.height;
      img.loading = "lazy";
      opener.appendChild(img);
      opener.addEventListener("click", function () {
        openLightbox(opener, img);
      });
      card.appendChild(opener);
    }

    var body = document.createElement("div");
    body.className = "project-body";

    var title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = item.title;

    var line = document.createElement("p");
    line.className = "project-line";
    line.textContent = item.line;

    body.appendChild(title);
    body.appendChild(line);

    if (item.highlights && item.highlights.length) {
      var highlights = document.createElement("ul");
      highlights.className = "project-highlights";
      item.highlights.slice(0, 3).forEach(function (text) {
        var point = document.createElement("li");
        point.textContent = text;
        highlights.appendChild(point);
      });
      body.appendChild(highlights);
    }

    if (item.tags && item.tags.length) {
      var tags = document.createElement("ul");
      tags.className = "tags";
      item.tags.forEach(function (tag) {
        var chip = document.createElement("li");
        chip.textContent = tag;
        tags.appendChild(chip);
      });
      body.appendChild(tags);
    }

    var entries = item.links && item.links.length ? item.links : [{ label: item.title, href: item.href }];
    var links = document.createElement("div");
    links.className = "project-links";
    entries.forEach(function (entry) {
      if (!entry || !entry.href || !entry.label) return;
      var anchor = document.createElement("a");
      anchor.className = "pill";
      anchor.href = entry.href;
      anchor.textContent = entry.label;
      markExternal(anchor);
      links.appendChild(anchor);
    });
    body.appendChild(links);

    if (item.notes && item.notes.length) {
      var notes = document.createElement("details");
      notes.className = "under-hood";
      var summary = document.createElement("summary");
      summary.textContent = "Under the hood";
      notes.appendChild(summary);
      var noteList = document.createElement("ul");
      item.notes.forEach(function (text) {
        var point = document.createElement("li");
        point.textContent = text;
        noteList.appendChild(point);
      });
      notes.appendChild(noteList);
      body.appendChild(notes);
    }

    card.appendChild(body);
    return card;
  }

  function renderProjects() {
    var section = document.getElementById("projects");
    if (!section) return;
    var list = section.querySelector("[data-project-list]");
    list.textContent = "";
    projects.forEach(function (item) {
      if (!item || !item.title || !item.line || !item.href) return;
      var li = document.createElement("li");
      if (item.image || item.highlights || item.tags || (item.links && item.links.length)) {
        li.appendChild(buildProjectCard(item));
      } else {
        var link = document.createElement("a");
        link.href = item.href;
        markExternal(link);
        var title = document.createElement("span");
        title.className = "project-title";
        title.textContent = item.title;
        var line = document.createElement("span");
        line.className = "project-line";
        line.textContent = item.line;
        link.appendChild(title);
        link.appendChild(line);
        li.appendChild(link);
      }
      list.appendChild(li);
    });
    section.hidden = list.children.length === 0;
    refreshCurrent();
  }

  renderProjects();

  var skillMap = {
    "C#": ["irely", "accenture", "chatbot", "library", "weather"],
    ".NET": ["irely", "accenture", "chatbot", "library", "weather"],
    ".NET 10": ["chatbot", "library", "weather"],
    ".NET Core": ["accenture"],
    ".NET Framework": ["irely"],
    "ASP.NET Web API": ["irely"],
    "Entity Framework": ["irely"],
    "T-SQL": ["irely"],
    "SQL Server": ["irely", "eclaro"],
    "Ext JS": ["irely"],
    "Sencha": ["irely"],
    "DevExpress": ["irely"],
    "Angular": ["accenture"],
    "Blazor WebAssembly": ["chatbot", "library", "weather"],
    "xUnit": ["chatbot", "library", "weather"],
    "JavaScript": ["irely", "accenture", "weather"],
    "HTML": ["irely", "accenture", "chatbot", "library", "weather"],
    "CSS": ["irely", "accenture", "chatbot", "library", "weather"],
    "Azure DevOps": ["irely", "accenture"],
    "Azure App Services": ["accenture"],
    "Azure Functions": ["accenture"],
    "Git": ["irely", "chatbot", "library", "weather"],
    "GitHub Actions": ["chatbot", "library", "weather"],
    "GitHub Pages": ["chatbot", "library", "weather"],
    "Liquibase": ["irely"],
    "SSDT": ["irely"]
  };

  var activeSkill = "";
  var skillButtons = Array.prototype.slice.call(document.querySelectorAll("[data-skill]"));
  var skillFilter = document.querySelector("[data-skill-filter]");
  var skillFilterLabel = document.querySelector("[data-skill-filter-label]");
  var skillClear = document.querySelector("[data-skill-clear]");

  function skillTargets() {
    return Array.prototype.slice.call(document.querySelectorAll("[data-skill-target]"));
  }

  function applySkill(skill) {
    activeSkill = skill || "";
    var matches = activeSkill ? skillMap[activeSkill] || [] : [];
    skillButtons.forEach(function (button) {
      var on = button.getAttribute("data-skill") === activeSkill;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    skillTargets().forEach(function (node) {
      var id = node.getAttribute("data-skill-target");
      var match = !activeSkill || matches.indexOf(id) !== -1;
      node.classList.toggle("is-match", !!activeSkill && match);
      node.classList.toggle("is-dim", !!activeSkill && !match);
    });
    if (skillFilter && skillFilterLabel) {
      if (activeSkill) {
        skillFilter.hidden = false;
        skillFilterLabel.textContent = "Filtering by " + activeSkill + " · ";
      } else {
        skillFilter.hidden = true;
        skillFilterLabel.textContent = "";
      }
    }
    say(activeSkill ? "Filtering by " + activeSkill : "Skill filter cleared");
  }

  skillButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var skill = button.getAttribute("data-skill");
      applySkill(activeSkill === skill ? "" : skill);
    });
  });

  if (skillClear) {
    skillClear.addEventListener("click", function () {
      applySkill("");
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && activeSkill && !(lightbox && lightbox.open)) applySkill("");
  });

  var printOpened = [];
  window.addEventListener("beforeprint", function () {
    printOpened = [];
    document.querySelectorAll("details.under-hood").forEach(function (node) {
      if (!node.open) {
        node.open = true;
        printOpened.push(node);
      }
    });
  });
  window.addEventListener("afterprint", function () {
    printOpened.forEach(function (node) { node.open = false; });
    printOpened = [];
  });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    nodes.forEach(function (node) {
      if (node.getBoundingClientRect().top > window.innerHeight * 0.92) node.classList.add("prep");
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("prep");
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14 });
    nodes.forEach(function (node) { observer.observe(node); });
  }
})();
