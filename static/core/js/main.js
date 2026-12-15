document.addEventListener("DOMContentLoaded", function () {
  var navbar = document.getElementById("navbar");
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");

  // Sticky navbar shadow on scroll
  function onScroll() {
    if (!navbar) return;
    if (window.scrollY > 10) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", onScroll);
  onScroll();

  // Mobile hamburger menu
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("open");
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
      });
    });
  }

  // Active nav link highlighting based on scroll position
  var sections = document.querySelectorAll("main section[id]");
  var links = document.querySelectorAll(".nav-link");

  function onSectionScroll() {
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        links.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href").endsWith("#" + section.id));
        });
      }
    });
  }
  window.addEventListener("scroll", onSectionScroll);
  onSectionScroll();

  // Fade-in on scroll
  var fadeEls = document.querySelectorAll(".fade-in");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    fadeEls.forEach(function (el) { observer.observe(el); });
  } else {
    fadeEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Project category filter tabs
  var filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  var projectCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          var isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-pressed", isActive ? "true" : "false");
        });

        projectCards.forEach(function (card) {
          var category = card.getAttribute("data-category");
          var show = selected === "all" || category === selected;
          card.classList.toggle("is-hidden", !show);
          if (show) {
            card.classList.add("visible");
          }
        });
      });
    });
  }

  // Project details modal
  var PROJECT_DETAILS = {
    zynbox: {
      title: "ZynBox — Social Media Video Downloader & Speed Test",
      category: "Web & AI Application",
      status: "Live in Production",
      statusClass: "",
      image: "/static/core/images/projects/zynbox.svg",
      description:
        "Full-stack Django web platform featuring multi-platform social media video downloading, WhatsApp status saver APK support, real-time internet speed testing, TMDB API integration, and Google OAuth. Deployed on Oracle Cloud (Ubuntu + Nginx).",
      highlights: [
        "Multi-platform social media video & audio downloading",
        "WhatsApp Status Saver APK support",
        "Real-time browser internet speed testing",
        "TMDB API media discovery integration",
        "Google OAuth authentication flow",
        "Deployed on Oracle Cloud (Ubuntu + Nginx)"
      ],
      tech: ["Python", "Django", "Oracle Cloud", "Nginx", "TMDB API", "Google OAuth"],
      liveUrl: "https://zynbox.duckdns.org/",
      repoUrl: "",
      caseStudyUrl: ""
    },
    clarix: {
      title: "Clarix — AI Photo Enhancer",
      category: "Web & AI Application",
      status: "Client Delivered",
      statusClass: "status-client",
      image: "/static/core/images/projects/clarix.svg",
      description:
        "Client-delivered browser-based AI photo restoration and 4x upscaling web app running entirely client-side via WebGL and ONNX Runtime (GFPGAN face restoration & Real-ESRGAN general upscaling) with zero server upload latency.",
      highlights: [
        "100% client-side AI inference via WebGL & ONNX Runtime",
        "GFPGAN neural face restoration pipeline",
        "Real-ESRGAN 4x general image upscaling",
        "Zero server upload latency and full user privacy"
      ],
      tech: ["JavaScript", "WebGL", "ONNX Runtime", "GFPGAN", "Real-ESRGAN"],
      liveUrl: "",
      repoUrl: "",
      caseStudyUrl: ""
    },
    gsms: {
      title: "GSMS — General Store Management System",
      category: "Web & AI Application",
      status: "Live in Production",
      statusClass: "",
      image: "/static/core/images/projects/gsms.svg",
      description:
        "Enterprise-style Django retail and general store management system spanning 13 feature apps and 51 PostgreSQL database models across 127 URL routes—handling products, inventory with low-stock & expiry alerts, purchases, sales, customer/supplier ledgers, income/expense tracking, and automated profit calculation.",
      highlights: [
        "13 Django feature apps, 51 PostgreSQL models & 127 URL routes",
        "Product & inventory management with low-stock & expiry alerts",
        "Purchases, sales, customer khata & supplier ledger tracking",
        "Income/expense accounting, automated profit calculation & 42 Admin modules"
      ],
      tech: ["Python", "Django", "PostgreSQL", "Tailwind CSS", "JavaScript"],
      liveUrl: "https://faizansoft.site",
      repoUrl: "https://github.com/MFaizan108/GSMS-Django-Project",
      caseStudyUrl: "/projects/gsms/"
    },
    faizanmart: {
      title: "FaizanMart — Multi-Vendor E-Commerce Marketplace",
      category: "Web & AI Application",
      status: "Production Marketplace",
      statusClass: "",
      image: "https://res.cloudinary.com/whiujqq9/image/upload/v1/media/projects/thumbnails/faizanmart-logo_2_1_bnz9ak",
      fallbackImage: "/static/core/images/projects/faizanmart.svg",
      description:
        "Full-scale multi-vendor marketplace built with Django REST Framework (19 Django apps, 55 database models, 7 user roles), featuring Elasticsearch typo-tolerant search, real-time WebSocket chat (Django Channels), Celery + Redis background workers, Stripe/JazzCash/EasyPaisa/COD payments, and a local Qwen 2.5 (Ollama) AI shopping assistant.",
      highlights: [
        "19 Django apps, 55 models & 7 role-based access levels with per-vendor order splitting",
        "Elasticsearch typo-tolerant search & multi-warehouse inventory tracking",
        "Django Channels JWT WebSocket live chat & Celery + Redis background workers",
        "Stripe, JazzCash, EasyPaisa & COD payments + Qwen 2.5 (Ollama) AI shopping assistant"
      ],
      tech: ["Python", "DRF", "PostgreSQL", "Redis", "Elasticsearch", "Celery", "Docker"],
      liveUrl: "https://faizanmart.duckdns.org/",
      repoUrl: "",
      caseStudyUrl: "/projects/faizanmart-multi-vendor-e-commerce-marketplace/"
    },
    healthcare: {
      title: "AI-Powered Healthcare Triage & Appointment System",
      category: "Web & AI Application",
      status: "AI Workflow System",
      statusClass: "status-client",
      image: "/static/core/images/projects/healthcare-triage.svg",
      description:
        "Intelligent healthcare workflow system automating patient symptom triage, doctor appointment scheduling, and diagnostic lab report delivery via automated email notifications.",
      highlights: [
        "Automated AI symptom triage & priority routing",
        "Doctor availability & patient appointment scheduling",
        "Diagnostic lab report management & delivery",
        "Automated SMTP email alerts for patients & clinicians"
      ],
      tech: ["Python", "Django", "AI Triage Logic", "SMTP Automation"],
      liveUrl: "",
      repoUrl: "",
      caseStudyUrl: ""
    },
    escrow: {
      title: "Escrow Agent Verification Platform",
      category: "Web & AI Application",
      status: "Client Project",
      statusClass: "status-client",
      image: "/static/core/images/projects/escrow-verify.svg",
      description:
        "Secure real-time verification directory and anti-scraping lookup portal built with Firebase Firestore, Firebase Authentication, and automated reporting workflows.",
      highlights: [
        "Real-time verified escrow agent directory lookup",
        "Anti-scraping search & query protection controls",
        "Firebase Authentication & role-managed admin access",
        "Automated incident & fraud reporting workflows"
      ],
      tech: ["HTML", "CSS", "JavaScript", "Firebase Firestore", "Firebase Auth"],
      liveUrl: "",
      repoUrl: "",
      caseStudyUrl: ""
    },
    midasbuy: {
      title: "Midasbuy Automation System",
      category: "Web & AI Application",
      status: "Cloud Automation",
      statusClass: "status-cloud",
      image: "/static/core/images/projects/midasbuy-automation.svg",
      description:
        "Cloud-hosted automated top-up and transaction workflow engine deployed and verified on AWS EC2 (Ubuntu).",
      highlights: [
        "Automated Python top-up & transaction execution engine",
        "Cloud-hosted on AWS EC2 running Ubuntu Linux",
        "Reliable workflow verification & execution logging",
        "Resilient headless server-side automation"
      ],
      tech: ["Python", "Automation", "AWS EC2", "Linux"],
      liveUrl: "",
      repoUrl: "",
      caseStudyUrl: ""
    },
    flashcard: {
      title: "Flashcard Quiz App",
      category: "Web & AI Application",
      status: "Open Source",
      statusClass: "",
      image: "/static/core/images/projects/flashcard-quiz.svg",
      description:
        "Interactive study and revision web application built with Django allowing users to create, edit, organize, and test themselves with custom flashcard decks.",
      highlights: [
        "Create, edit, and organize custom flashcard study decks",
        "Interactive self-testing & active recall quiz mode",
        "Clean responsive study interface built with Django & JS",
        "Open-source repository available on GitHub"
      ],
      tech: ["Python", "Django", "JavaScript"],
      liveUrl: "",
      repoUrl: "https://github.com/MFaizan108/Flashcard_Quiz_App",
      caseStudyUrl: ""
    },
    tamelands: {
      title: "TameLands (3D Survival & Creature Taming)",
      category: "Game Development — Unity 6",
      status: "In Development",
      statusClass: "status-dev",
      image: "/static/core/images/projects/tamelands.svg",
      description:
        "3D open-world survival and creature-taming game built in Unity 6, featuring rigged first-person survivor mechanics, drag-and-drop inventory & hotbar systems, resource gathering, and custom creatures including an aquatic reptile, feathered raptor, and snowy horned owl (Whiol).",
      highlights: [
        "Rigged first-person survivor controller & animations",
        "Custom drag-and-drop inventory & hotbar system",
        "Open-world resource gathering & survival mechanics",
        "Custom creatures: Aquatic Reptile, Feathered Raptor & Snowy Horned Owl (Whiol)"
      ],
      tech: ["Unity 6", "C#", "3D Rigging & Animation", "Custom Inventory System"],
      liveUrl: "",
      repoUrl: "",
      caseStudyUrl: ""
    },
    trooprush: {
      title: "TroopRush (Mobile Tactical Tower-Capture Strategy)",
      category: "Game Development — Unity 6",
      status: "In Development",
      statusClass: "status-dev",
      image: "/static/core/images/projects/trooprush.svg",
      description:
        "Portrait mobile strategy game built in Unity 6 featuring 3-tier upgradeable towers (Outpost, Bastion, Citadel), multi-faction tactical maps, dynamic environmental obstacles, and a 3-star progression system.",
      highlights: [
        "3-tier upgradeable towers: Outpost, Bastion & Citadel",
        "Multi-faction tactical maps with AI pathfinding & state logic",
        "Dynamic environmental obstacles & portrait mobile controls",
        "3-star level progression & rating system"
      ],
      tech: ["Unity 6", "C#", "Mobile UI/UX", "AI Pathfinding & State Logic"],
      liveUrl: "",
      repoUrl: "",
      caseStudyUrl: ""
    },
    arrowout: {
      title: "Arrow Out 3D",
      category: "Game Development — Unity 6",
      status: "Android Game",
      statusClass: "status-dev",
      image: "/static/core/images/projects/arrow-out-3d.svg",
      description:
        "Casual 3D Android puzzle-action game developed in Unity 6 with progressive level mechanics and mobile-optimized controls.",
      highlights: [
        "3D casual puzzle-action core loop built in Unity 6",
        "Progressive level design with escalating challenges",
        "Mobile-optimized touch controls & performance",
        "Configured end-to-end Android build pipeline"
      ],
      tech: ["Unity 6", "C#", "Android Build Pipeline"],
      liveUrl: "",
      repoUrl: "",
      caseStudyUrl: ""
    }
  };

  var modal = document.getElementById("projectModal");
  var modalClose = document.getElementById("modalClose");
  var modalImage = document.getElementById("modalImage");
  var modalCategory = document.getElementById("modalCategory");
  var modalStatus = document.getElementById("modalStatus");
  var modalTitle = document.getElementById("modalTitle");
  var modalDesc = document.getElementById("modalDesc");
  var modalHighlights = document.getElementById("modalHighlights");
  var modalTech = document.getElementById("modalTech");
  var modalActions = document.getElementById("modalActions");
  var lastFocusedEl = null;

  function openProjectModal(projectId) {
    if (!modal || !PROJECT_DETAILS[projectId]) return;
    var project = PROJECT_DETAILS[projectId];
    lastFocusedEl = document.activeElement;

    modalImage.src = project.image;
    modalImage.alt = project.title;
    modalImage.onerror = function () {
      if (project.fallbackImage && modalImage.src.indexOf(project.fallbackImage) === -1) {
        modalImage.src = project.fallbackImage;
      }
    };

    modalCategory.textContent = project.category;
    modalCategory.className = "badge" + (project.category.indexOf("Unity") !== -1 ? " badge-game" : "");
    modalStatus.textContent = project.status;
    modalStatus.className = "status-badge" + (project.statusClass ? " " + project.statusClass : "");
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    modalHighlights.innerHTML = "";
    project.highlights.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = "";
    project.tech.forEach(function (pill) {
      var span = document.createElement("span");
      span.className = "tech-pill";
      span.textContent = pill;
      modalTech.appendChild(span);
    });

    modalActions.innerHTML = "";
    if (project.liveUrl) {
      var liveA = document.createElement("a");
      liveA.href = project.liveUrl;
      liveA.target = "_blank";
      liveA.rel = "noopener";
      liveA.className = "btn btn-primary btn-sm";
      liveA.textContent = "Live Demo";
      modalActions.appendChild(liveA);
    }
    if (project.repoUrl) {
      var repoA = document.createElement("a");
      repoA.href = project.repoUrl;
      repoA.target = "_blank";
      repoA.rel = "noopener";
      repoA.className = "btn btn-outline btn-sm";
      repoA.textContent = "GitHub Repository";
      modalActions.appendChild(repoA);
    }
    if (project.caseStudyUrl) {
      var caseA = document.createElement("a");
      caseA.href = project.caseStudyUrl;
      caseA.className = "btn btn-ghost btn-sm";
      caseA.textContent = "Read Case Study";
      modalActions.appendChild(caseA);
    }
    if (!project.liveUrl && !project.repoUrl) {
      var inquireA = document.createElement("a");
      inquireA.href = "#contact";
      inquireA.className = "btn btn-primary btn-sm";
      inquireA.textContent = "Inquire About This Project";
      inquireA.addEventListener("click", closeProjectModal);
      modalActions.appendChild(inquireA);
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-project-modal]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openProjectModal(trigger.getAttribute("data-project-modal"));
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });
});

// --- Web3Forms direct AJAX email delivery & toast notifications ------------
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contactForm");
  if (!form) return;

  var submitBtn = document.getElementById("contactSubmitBtn");
  var btnLabel = submitBtn ? submitBtn.querySelector(".btn-label") : null;
  var inlineStatus = document.getElementById("contactFormStatus");
  var toastContainer = document.getElementById("toastContainer");

  var WEB3FORMS_URL = "https://api.web3forms.com/submit";
  var ACCESS_KEY = "e9bcdf69-8ef7-4140-9de6-b641fb091489";
  var FALLBACK_EMAIL = "muhammadfaizanurrahman.08@gmail.com";
  var TOAST_DURATION_MS = 5000;

  function setLoading(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle("is-loading", isLoading);
    if (btnLabel) {
      btnLabel.textContent = isLoading ? "Sending..." : "Send Message";
    }
  }

  function showInlineStatus(type, text, includeFallback) {
    if (!inlineStatus) return;
    inlineStatus.className = "form-status form-status-" + type;
    inlineStatus.innerHTML = "";

    var iconWrap = document.createElement("span");
    iconWrap.className = "form-status-icon";
    iconWrap.setAttribute("aria-hidden", "true");
    if (type === "success") {
      iconWrap.innerHTML =
        '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5L8.2 14.2L15.5 6.5"/></svg>';
    } else {
      iconWrap.innerHTML =
        '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><line x1="10" y1="6.5" x2="10" y2="10.5"/><circle cx="10" cy="13.8" r="0.6" fill="currentColor"/></svg>';
    }

    var textSpan = document.createElement("span");
    textSpan.textContent = text;
    if (includeFallback) {
      textSpan.appendChild(document.createTextNode(" You can also email directly at "));
      var mailLink = document.createElement("a");
      mailLink.href = "mailto:" + FALLBACK_EMAIL;
      mailLink.textContent = FALLBACK_EMAIL;
      textSpan.appendChild(mailLink);
      textSpan.appendChild(document.createTextNode("."));
    }

    inlineStatus.appendChild(iconWrap);
    inlineStatus.appendChild(textSpan);
    inlineStatus.hidden = false;
  }

  function showToast(type, title, message, includeFallback) {
    if (!toastContainer) {
      toastContainer = document.createElement("div");
      toastContainer.className = "toast-container";
      toastContainer.id = "toastContainer";
      toastContainer.setAttribute("aria-live", "polite");
      document.body.appendChild(toastContainer);
    }

    var toast = document.createElement("div");
    toast.className = "toast toast-" + type;
    toast.setAttribute("role", type === "error" ? "alert" : "status");

    var iconBox = document.createElement("div");
    iconBox.className = "toast-icon";
    iconBox.setAttribute("aria-hidden", "true");
    if (type === "success") {
      iconBox.innerHTML =
        '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path class="toast-check-path" d="M5 13l4.5 4.5L19 7"/></svg>';
    } else {
      iconBox.innerHTML =
        '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12.5"/><circle cx="12" cy="16.2" r="0.8" fill="currentColor"/></svg>';
    }

    var body = document.createElement("div");
    body.className = "toast-body";

    var titleEl = document.createElement("div");
    titleEl.className = "toast-title";
    titleEl.textContent = title;

    var msgEl = document.createElement("div");
    msgEl.className = "toast-message";
    msgEl.textContent = message;

    if (includeFallback) {
      msgEl.appendChild(document.createTextNode(" Or email "));
      var link = document.createElement("a");
      link.href = "mailto:" + FALLBACK_EMAIL;
      link.textContent = FALLBACK_EMAIL;
      msgEl.appendChild(link);
      msgEl.appendChild(document.createTextNode("."));
    }

    body.appendChild(titleEl);
    body.appendChild(msgEl);

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "toast-close";
    closeBtn.setAttribute("aria-label", "Dismiss notification");
    closeBtn.innerHTML = "&times;";

    var progress = document.createElement("div");
    progress.className = "toast-progress";
    progress.style.animationDuration = TOAST_DURATION_MS + "ms";

    toast.appendChild(iconBox);
    toast.appendChild(body);
    toast.appendChild(closeBtn);
    toast.appendChild(progress);
    toastContainer.appendChild(toast);

    var dismissed = false;
    var timer = setTimeout(dismiss, TOAST_DURATION_MS);

    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      clearTimeout(timer);
      toast.classList.add("is-leaving");
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 240);
    }

    closeBtn.addEventListener("click", dismiss);
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    var botcheck = form.querySelector('[name="botcheck"]');
    if (botcheck && botcheck.checked) {
      return;
    }

    var name = form.querySelector('[name="name"]').value.trim();
    var email = form.querySelector('[name="email"]').value.trim();
    var userSubject = form.querySelector('[name="subject"]').value.trim();
    var message = form.querySelector('[name="message"]').value.trim();

    if (!name || !email || !message) {
      showInlineStatus("error", "Please fill in your name, email, and message.", false);
      return;
    }

    var payload = {
      access_key: ACCESS_KEY,
      name: name,
      email: email,
      subject: "[FaizanSoft Labs Portfolio] " + (userSubject || "New Inquiry"),
      message: message,
      from_name: "FaizanSoft Labs Portfolio",
      botcheck: false
    };

    if (inlineStatus) {
      inlineStatus.hidden = true;
    }
    setLoading(true);

    try {
      var response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      var data = null;
      try {
        data = await response.json();
      } catch (_) {
        data = null;
      }

      if (response.ok && data && data.success) {
        form.reset();
        showInlineStatus(
          "success",
          "Message delivered! Thanks for reaching out — Faizan will get back to you shortly.",
          false
        );
        showToast(
          "success",
          "Message Sent Successfully!",
          "Thanks for reaching out — Faizan will get back to you shortly.",
          false
        );
      } else {
        var apiError =
          (data && data.message) ||
          "Unable to send your message right now (HTTP " + response.status + ").";
        showInlineStatus("error", apiError, true);
        showToast("error", "Message Could Not Be Sent", apiError, true);
      }
    } catch (err) {
      var networkMsg = "Network error — please check your internet connection and try again.";
      showInlineStatus("error", networkMsg, true);
      showToast("error", "Connection Error", networkMsg, true);
    } finally {
      setLoading(false);
    }
  });
});
