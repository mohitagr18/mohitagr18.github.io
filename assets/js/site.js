"use strict";

(function () {
  function copyText(text, onDone) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          onDone();
        },
        function () {
          fallbackCopy(text, onDone);
        }
      );
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (e) {
      // ignore
    }
    document.body.removeChild(ta);
  }

  // Mobile navigation drawer
  var toggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");

  if (toggle && navLinks) {
    toggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (navLinks.classList.contains("is-open")) {
          navLinks.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // Archive expand/collapse
  var archiveBtn = document.getElementById("archive-toggle");
  var archivePanel = document.getElementById("archive-panel");

  if (archiveBtn && archivePanel) {
    archiveBtn.addEventListener("click", function () {
      var expanded = archiveBtn.getAttribute("aria-expanded") === "true";
      archiveBtn.setAttribute("aria-expanded", String(!expanded));
      archivePanel.hidden = expanded;
      archiveBtn.textContent = expanded
        ? "View Earlier Projects Archive (2019–2025)"
        : "Hide Earlier Projects Archive";
    });
  }

  // Copy BibTeX helper
  document.querySelectorAll("[data-copy-bibtex], [data-copy-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy-bibtex");
      if (!text) {
        var targetId = btn.getAttribute("data-copy-target");
        var targetEl = targetId ? document.getElementById(targetId) : null;
        text = targetEl ? targetEl.textContent : "";
      }
      if (!text) return;
      var original = btn.textContent;
      copyText(text, function () {
        btn.textContent = "Copied BibTeX";
        setTimeout(function () {
          btn.textContent = original;
        }, 2000);
      });
    });
  });

  // Email button: copies email to clipboard with immediate visual feedback
  document.querySelectorAll("[data-copy-email]").forEach(function (el) {
    el.addEventListener("click", function () {
      var email = el.getAttribute("data-copy-email");
      if (!email) return;
      var original = el.textContent;
      copyText(email, function () {
        el.textContent = "Copied: " + email;
        var modalStatus = document.getElementById("release-dialog-status");
        if (modalStatus && el.closest("#release-notify-dialog")) {
          modalStatus.textContent = "Copied " + email + " to your clipboard.";
        }
        setTimeout(function () {
          el.textContent = original;
        }, 2400);
      });
    });
  });

  // Release Notification Modal (<dialog>)
  var notifyDialog = document.getElementById("release-notify-dialog");
  if (notifyDialog && typeof notifyDialog.showModal === "function") {
    document.querySelectorAll("[data-open-notify-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var status = document.getElementById("release-dialog-status");
        if (status) status.textContent = "";
        notifyDialog.showModal();
      });
    });

    notifyDialog.querySelectorAll("[data-close-notify-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        notifyDialog.close();
      });
    });

    notifyDialog.addEventListener("click", function (event) {
      if (event.target === notifyDialog) {
        notifyDialog.close();
      }
    });
  }

  // Active nav highlighting on scroll
  var sections = document.querySelectorAll("main section[id]");
  if (sections.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute("id");
            document.querySelectorAll(".nav-links a[href^='#']").forEach(function (a) {
              a.classList.toggle("active", a.getAttribute("href") === "#" + id);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }
})();
