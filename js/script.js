/**
 * Kshitiz Jain — Personal Developer Portfolio
 * Minimal vanilla JavaScript for navigation, restrained reveal, and safe placeholders.
 */

(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  /* ------------------------------------------------------------------------
     1. Footer Year
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  var header = document.querySelector(".site-header");
  var navToggle = document.getElementById("nav-toggle");
  var siteNav = document.getElementById("site-nav");
  var navLinks = document.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    if (!navToggle || !siteNav) return;
    siteNav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        siteNav.classList.contains("is-open") &&
        header &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720 && siteNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Link Highlighting
     ------------------------------------------------------------------------ */
  var navMap = new Map();
  navLinks.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      var target = document.getElementById(href.slice(1));
      if (target) {
        navMap.set(target, link);
      }
    }
  });

  if ("IntersectionObserver" in window && navMap.size > 0) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (link) {
              link.classList.remove("is-active");
              link.removeAttribute("aria-current");
            });
            var activeLink = navMap.get(entry.target);
            if (activeLink) {
              activeLink.classList.add("is-active");
              activeLink.setAttribute("aria-current", "true");
            }
          }
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0
      }
    );

    navMap.forEach(function (_link, section) {
      sectionObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     4. Restrained Scroll Reveal
     ------------------------------------------------------------------------ */
  var revealElements = document.querySelectorAll(".reveal");
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     5. Safe Placeholder Link Guard & Email Copy Utility
     ------------------------------------------------------------------------ */
  function showSectionFeedback(originElement, message) {
    var section = originElement.closest("section");
    if (!section) return;
    var feedback = section.querySelector(".action-feedback");
    if (!feedback) return;
    feedback.textContent = message;
  }

  var placeholderLinks = document.querySelectorAll('a[data-placeholder="true"]');
  placeholderLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      var label = link.getAttribute("data-placeholder-label") || "link";
      showSectionFeedback(
        link,
        "Placeholder: update " +
          label +
          ' in index.html and remove data-placeholder="true".'
      );
    });
  });

  var copyEmailBtn = document.getElementById("copy-email-btn");
  var emailLink = document.getElementById("email-link");

  if (copyEmailBtn && emailLink) {
    copyEmailBtn.addEventListener("click", function () {
      if (emailLink.getAttribute("data-placeholder") === "true") {
        showSectionFeedback(
          copyEmailBtn,
          'Placeholder: replace the email in index.html and remove data-placeholder="true" before copying.'
        );
        return;
      }

      var rawHref = emailLink.getAttribute("href") || "";
      var emailAddress = rawHref.replace(/^mailto:/i, "").trim();
      if (!emailAddress) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(emailAddress)
          .then(function () {
            copyEmailBtn.textContent = "Copied";
            showSectionFeedback(copyEmailBtn, "Copied " + emailAddress);
            window.setTimeout(function () {
              copyEmailBtn.textContent = "Copy";
            }, 2000);
          })
          .catch(function () {
            showSectionFeedback(
              copyEmailBtn,
              "Email address: " + emailAddress
            );
          });
      } else {
        showSectionFeedback(copyEmailBtn, "Email address: " + emailAddress);
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Looping Background Video Wallpaper Control
     ------------------------------------------------------------------------ */
  (function initBackgroundVideo() {
    var video = document.getElementById("bg-video");
    var layer = document.querySelector(".bg-video-layer");
    var toggleBtn = document.getElementById("bg-video-toggle");
    if (!video || !layer) return;

    var enabled = true;
    video.muted = true;
    video.loop = true;

    function syncVideoState() {
      layer.classList.toggle("is-paused", !enabled);

      if (toggleBtn) {
        toggleBtn.textContent = enabled ? "Background: On" : "Background: Off";
        toggleBtn.setAttribute("aria-pressed", String(enabled));
      }

      if (enabled && document.visibilityState === "visible") {
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {});
        }
      } else {
        video.pause();
      }
    }

    document.addEventListener("visibilitychange", syncVideoState);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        enabled = !enabled;
        syncVideoState();
      });
    }

    syncVideoState();

    var clarityBtn = document.getElementById("bg-clarity-toggle");
    var showcase = false;
    if (clarityBtn) {
      clarityBtn.addEventListener("click", function () {
        showcase = !showcase;
        layer.classList.toggle("is-showcase", showcase);
        clarityBtn.textContent = showcase
          ? "Wallpaper: Clear"
          : "Wallpaper: Matte";
        clarityBtn.setAttribute("aria-pressed", String(showcase));
      });
    }
  })();

  /* ------------------------------------------------------------------------
     7. Scroll Progress Rail & Card Cursor Highlight
     ------------------------------------------------------------------------ */
  var scrollBar = document.getElementById("scroll-progress");
  if (scrollBar) {
    var updateScrollProgress = function () {
      var doc = document.documentElement;
      var maxScroll = doc.scrollHeight - window.innerHeight;
      var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    };
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  if (!prefersReducedMotion) {
    var glowCards = document.querySelectorAll(".project-card, .focus-card");
    glowCards.forEach(function (card) {
      card.addEventListener("mousemove", function (event) {
        var rect = card.getBoundingClientRect();
        var x = ((event.clientX - rect.left) / rect.width) * 100;
        var y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", x.toFixed(1) + "%");
        card.style.setProperty("--my", y.toFixed(1) + "%");
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  (function initCommandPalette() {
    var overlay = document.getElementById("cmd-overlay");
    var input = document.getElementById("cmd-input");
    var list = document.getElementById("cmd-list");
    var closeBtn = document.getElementById("cmd-close");
    var openTriggers = document.querySelectorAll("#cmd-trigger, [data-open-cmd='true']");

    if (!overlay || !input || !list) return;

    var lastFocused = null;
    var selectedIndex = 0;

    var commands = [
      { label: "Go to Hero / Top", tag: "Section", run: function () { jumpTo("#home"); } },
      { label: "Go to About & NextDev", tag: "Section", run: function () { jumpTo("#about"); } },
      { label: "Go to Projects", tag: "Section", run: function () { jumpTo("#projects"); } },
      { label: "Project: SPIDEY-MEDIA", tag: "Build", run: function () { jumpTo("#projects"); } },
      { label: "Project: SPIDEY-LYRICS", tag: "Build", run: function () { jumpTo("#projects"); } },
      { label: "Project: ULTRON", tag: "Build", run: function () { jumpTo("#projects"); } },
      { label: "Project: StudyApp", tag: "Build", run: function () { jumpTo("#projects"); } },
      { label: "Go to Skills", tag: "Section", run: function () { jumpTo("#skills"); } },
      { label: "Go to Learning Journey", tag: "Section", run: function () { jumpTo("#journey"); } },
      { label: "Go to Contact", tag: "Section", run: function () { jumpTo("#contact"); } },
      {
        label: "Copy Email Address",
        tag: "Action",
        run: function () {
          var btn = document.getElementById("copy-email-btn");
          jumpTo("#contact");
          if (btn) btn.click();
        }
      },
      {
        label: "Toggle Background Video",
        tag: "Action",
        run: function () {
          var btn = document.getElementById("bg-video-toggle");
          if (btn) btn.click();
        }
      },
      {
        label: "Switch Wallpaper Scrim (Matte / Clear)",
        tag: "Action",
        run: function () {
          var btn = document.getElementById("bg-clarity-toggle");
          if (btn) btn.click();
        }
      },
      {
        label: "Open GitHub (NextDev-Kshitiz)",
        tag: "Link",
        run: function () { window.open("https://github.com/NextDev-Kshitiz", "_blank", "noopener,noreferrer"); }
      },
      {
        label: "Open LinkedIn",
        tag: "Link",
        run: function () { window.open("https://www.linkedin.com/in/kshitiz-jain-nextdev/", "_blank", "noopener,noreferrer"); }
      },
      {
        label: "Open NextDev (nextdevelopers.in)",
        tag: "Link",
        run: function () { window.open("https://nextdevelopers.in", "_blank", "noopener,noreferrer"); }
      }
    ];

    var filtered = commands.slice();

    function jumpTo(selector) {
      var el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    }

    function renderList() {
      list.innerHTML = "";
      if (filtered.length === 0) {
        var empty = document.createElement("li");
        empty.className = "cmd-empty";
        empty.textContent = "No matching commands.";
        list.appendChild(empty);
        return;
      }

      if (selectedIndex >= filtered.length) selectedIndex = 0;
      if (selectedIndex < 0) selectedIndex = filtered.length - 1;

      filtered.forEach(function (cmd, idx) {
        var li = document.createElement("li");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmd-item" + (idx === selectedIndex ? " is-selected" : "");
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", String(idx === selectedIndex));

        var labelSpan = document.createElement("span");
        labelSpan.textContent = cmd.label;

        var tagSpan = document.createElement("span");
        tagSpan.className = "cmd-item-tag";
        tagSpan.textContent = cmd.tag;

        btn.appendChild(labelSpan);
        btn.appendChild(tagSpan);

        btn.addEventListener("click", function () {
          closePalette();
          cmd.run();
        });

        li.appendChild(btn);
        list.appendChild(li);
      });
    }

    function openPalette() {
      lastFocused = document.activeElement;
      overlay.hidden = false;
      input.value = "";
      filtered = commands.slice();
      selectedIndex = 0;
      renderList();
      input.focus();
    }

    function closePalette() {
      overlay.hidden = true;
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    openTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", openPalette);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closePalette);
    }

    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) {
        closePalette();
      }
    });

    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      filtered = commands.filter(function (cmd) {
        return (
          cmd.label.toLowerCase().indexOf(q) !== -1 ||
          cmd.tag.toLowerCase().indexOf(q) !== -1
        );
      });
      selectedIndex = 0;
      renderList();
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        selectedIndex += 1;
        renderList();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        selectedIndex -= 1;
        renderList();
      } else if (event.key === "Enter" && filtered[selectedIndex]) {
        event.preventDefault();
        var chosen = filtered[selectedIndex];
        closePalette();
        chosen.run();
      }
    });

    document.addEventListener("keydown", function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (overlay.hidden) {
          openPalette();
        } else {
          closePalette();
        }
      } else if (event.key === "Escape" && !overlay.hidden) {
        event.preventDefault();
        closePalette();
      }
    });
  })();
})();
