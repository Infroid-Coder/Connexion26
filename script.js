/* ============================================================================
   CONNEXION X1 Ultra — Physics Motion Engine & Interactive Controls
   Zero external dependencies. Smooth, reduced-motion-aware, scroll-respecting.
   ============================================================================ */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isTouchLike = window.matchMedia("(hover: none), (pointer: coarse)");

  // Canonical fictional specification sheet — single source of truth
  const SPECS_DATA = {
    performance: {
      title: "Performance",
      summary: "Flagship 3 nm compute platform engineered for sustained frame pacing across demanding titles.",
      rows: [
        ["Processor", "Aetherion X10 Gaming SoC (3 nm process)"],
        ["CPU Architecture", "Octa-core: 1× Prime @ 4.15 GHz, 3× Perf @ 3.60 GHz, 4× Eff @ 2.40 GHz"],
        ["GPU", "Vortex G92 with Hardware Ray Tracing"],
        ["Neural Engine", "48 TOPS dedicated AI acceleration"],
        ["Memory", "16 GB or 24 GB LPDDR5X RAM"],
        ["Input Hardware", "Dual ultrasonic pressure-sensitive shoulder triggers"],
        ["Haptics", "Dual-axis X-linear resonant actuator"],
        ["Operating System", "Connexion OS (clean gaming-tuned Android-based concept)"]
      ]
    },
    display: {
      title: "Display",
      summary: "CrystalEdge Pro 6.82-inch LTPO AMOLED calibrated for deep blacks and crisp motion clarity.",
      rows: [
        ["Panel Size & Type", "6.82-inch flat LTPO AMOLED (CrystalEdge Pro)"],
        ["Resolution", "3200 × 1440 (QHD+), 515 ppi"],
        ["Refresh Rate", "Adaptive 1–165 Hz"],
        ["Touch Sampling", "240 Hz continuous / 1,200 Hz instant burst"],
        ["Brightness", "3,200 nits peak HDR / 1,400 nits high-brightness mode"],
        ["Color & HDR", "10-bit (1.07 billion colors), HDR10+ & Dolby Vision"],
        ["Dimming", "2,160 Hz high-frequency PWM dimming"],
        ["Protection", "Flat Gorilla Armor-grade anti-reflective glass"]
      ]
    },
    camera: {
      title: "Camera",
      summary: "Triple-sensor imaging array with matched color science and sapphire optical protection.",
      rows: [
        ["Main (Wide)", "50 MP 1-inch type sensor, 24 mm eq., f/1.6, OIS, Laser AF"],
        ["Ultrawide", "48 MP, 14 mm eq., f/2.2, 120° FOV, 2 cm macro focus"],
        ["Telephoto (Periscope)", "50 MP, 75 mm eq. (3.1× optical), f/2.0, OIS"],
        ["Front Camera", "32 MP, f/2.2, autofocus, 4K 60 fps video"],
        ["Video Recording", "8K 30 fps · 4K 120 fps 10-bit Log capture"],
        ["Lens Coating", "Multi-layer anti-reflective sapphire optical elements"],
        ["Flash & Focus", "Dual-LED natural tone flash & dToF laser autofocus"],
        ["Housing", "Precision-machined raised Grade 5 titanium island"]
      ]
    },
    battery: {
      title: "Battery",
      summary: "High-density silicon-carbon dual-cell architecture built for long sessions and cool charging.",
      rows: [
        ["Capacity", "5,800 mAh Silicon-Carbon dual-cell"],
        ["Wired Charging", "100 W HyperCharge (0–80% in 22 min design target)"],
        ["Wireless Charging", "50 W magnetic-aligned wireless charging"],
        ["Reverse Wireless", "10 W accessory charging"],
        ["Bypass Charging", "Direct system power pass-through during plugged-in play"],
        ["Battery Health", "Adaptive charge-limit & overnight thermal curve"]
      ]
    },
    cooling: {
      title: "Cooling",
      summary: "CryoStream 3D passive-structural cooling keeps heat distributed across the titanium chassis.",
      rows: [
        ["Architecture", "CryoStream 3D Dual-Stage Vapor Chamber"],
        ["Surface Area", "6,800 mm² continuous vapor-diffusion plate"],
        ["Thermal Stack", "Multilayer graphene-copper heat spreading sheet"],
        ["Chassis Path", "Direct thermal bond to Grade 5 titanium perimeter"],
        ["Design Target", "Up to −9.5 °C surface temp reduction vs. single-layer baseline*"],
        ["Sensors", "12-zone real-time NTC thermal telemetry array"]
      ]
    },
    storage: {
      title: "Storage",
      summary: "High-throughput flash memory tuned for fast asset streaming and 8K video writes.",
      rows: [
        ["Capacities", "512 GB / 1 TB options"],
        ["Storage Standard", "UFS 4.1 dual-lane flash"],
        ["Paired Memory", "16 GB (512 GB) / 24 GB (1 TB) LPDDR5X"],
        ["Expansion", "No microSD slot (dual nano-SIM + eSIM)"],
        ["External Output", "Direct high-speed SSD offload via USB-C 3.2 Gen 2"]
      ]
    },
    connectivity: {
      title: "Connectivity",
      summary: "Low-latency wireless and wired I/O engineered for competitive play and external displays.",
      rows: [
        ["Cellular", "5G Sub-6 GHz & mmWave, dual SIM + eSIM"],
        ["Wi-Fi", "Wi-Fi 7 (802.11be) tri-band with MLO"],
        ["Bluetooth", "Bluetooth 5.4 (aptX Lossless / LE Audio)"],
        ["USB Port", "USB-C 3.2 Gen 2 (10 Gbps, DisplayPort 1.4 4K 120 Hz out)"],
        ["Positioning", "Dual-frequency GPS, GLONASS, Galileo, BeiDou"],
        ["Other", "NFC, Ultra-Wideband (UWB), IP68 sealed port"],
        ["Dimensions & Weight", "163.4 × 76.2 × 8.3 mm · 214 g · Grade 5 Titanium"],
        ["Finishes", "Obsidian Black, Arctic Silver, Electric Blue"]
      ]
    }
  };

  const GALLERY_ITEMS = [
    {
      title: "After the Rain, District 09",
      desc: "Clean shadow separation and crisp specular wet-asphalt reflections from the 1-inch main sensor.",
      exif: "24 mm · f/1.6 · ISO 400 · 1/60 s"
    },
    {
      title: "Basalt Fjord at Blue Hour",
      desc: "Sweeping 120° ultrawide geometry preserving fine ridge contrast and mirror-still twilight water.",
      exif: "14 mm · f/2.2 · ISO 125 · 1/15 s"
    },
    {
      title: "Tidal Monoliths",
      desc: "Compressed 3.1× periscope telephoto depth with balanced moonlit highlights and smooth ocean motion.",
      exif: "75 mm · f/2.0 · ISO 200 · 1/4 s"
    },
    {
      title: "Zenith Glass Atrium",
      desc: "Zero-distortion architectural symmetry balancing bright cyan skylight against deep titanium shadows.",
      exif: "24 mm · f/1.6 · ISO 160 · 1/120 s"
    }
  ];

  const VARIANT_META = {
    obsidian: {
      name: "Obsidian Black",
      desc: "Obsidian Black — Deep matte micro-blasted dark glass paired with brushed charcoal Grade 5 titanium rails and an electric-blue primary lens ring."
    },
    silver: {
      name: "Arctic Silver",
      desc: "Arctic Silver — Fine bead-blasted cool titanium back glass with bright machined metallic rails and precision sapphire-blue optical accenting."
    },
    blue: {
      name: "Electric Blue",
      desc: "Electric Blue — Anodized deep-cobalt titanium finish transitioning smoothly into a luminous cyan-rimmed primary lens bezel."
    }
  };

  /* --------------------------------------------------------------------------
     1. Immediate Asset-Readiness Loader (No artificial delay)
     -------------------------------------------------------------------------- */
  function initLoader() {
    const loader = document.getElementById("loader");
    const bar = document.getElementById("loader-bar");
    const status = document.getElementById("loader-status");
    const body = document.body;

    if (!loader || !bar) return;

    const finish = () => {
      if (loader.classList.contains("is-done")) return;
      bar.style.width = "100%";
      if (status) status.textContent = "Ready";
      // Let browser paint the 100% bar cleanly on the next frame, then dissolve
      requestAnimationFrame(() => {
        loader.classList.add("is-done");
        body.classList.remove("is-loading");
        body.classList.add("is-ready");
      });
    };

    // Wait only for above-the-fold essential image(s) + DOM ready
    const criticalImgs = Array.from(document.querySelectorAll("img[fetchpriority='high'], #hero img"));
    const fontPromise = document.fonts ? document.fonts.ready : Promise.resolve();

    let loaded = 0;
    const total = Math.max(1, criticalImgs.length);

    const tick = () => {
      loaded += 1;
      const pct = Math.min(92, Math.round((loaded / total) * 88));
      bar.style.width = pct + "%";
    };

    const imgPromises = criticalImgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) {
        tick();
        return Promise.resolve();
      }
      return new Promise((resolve) => {
        const done = () => { tick(); resolve(); };
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      });
    });

    // Hard safety cap (1.8 s) so slow fonts/networks never block the experience
    const safetyTimer = setTimeout(finish, 1800);

    Promise.all([Promise.all(imgPromises), fontPromise]).then(() => {
      clearTimeout(safetyTimer);
      finish();
    });
  }

  /* --------------------------------------------------------------------------
     2. Header Scroll State, Active Section Link & Mobile Drawer
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("mobile-menu");
    const desktopLinks = Array.from(document.querySelectorAll(".nav-desktop a"));
    const sections = desktopLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Highlight active section while scrolling
    if ("IntersectionObserver" in window && sections.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = "#" + entry.target.id;
            desktopLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
      );
      sections.forEach((s) => obs.observe(s));
    }

    // Accessible mobile menu
    if (toggle && menu) {
      const setOpen = (open) => {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        menu.hidden = !open;
        document.body.style.overflow = open ? "hidden" : "";
      };

      toggle.addEventListener("click", () => {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
      });

      menu.querySelectorAll(".mobile-link").forEach((link) => {
        link.addEventListener("click", () => setOpen(false));
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !menu.hidden) {
          setOpen(false);
          toggle.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 820 && !menu.hidden) setOpen(false);
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. Physics-Driven Pointer Tilt & Inertia Engine (Desktop only)
     -------------------------------------------------------------------------- */
  function initHeroPhysics() {
    const heroStage = document.getElementById("hero-stage");
    const heroPhone = document.querySelector(".device-3d--hero");
    const glowPrimary = document.querySelector(".hero__glow--primary");
    const glowCyan = document.querySelector(".hero__glow--cyan");
    if (!heroStage || !heroPhone) return;

    const BASE_RX = 4;
    const BASE_RY = -19;
    const BASE_RZ = -2;

    let targetX = 0, targetY = 0;
    let curX = 0, curY = 0;
    let velX = 0, velY = 0;
    let rafId = null;

    // Spring-damped inertia values for physically believable settle
    const STIFFNESS = 0.055;
    const DAMPING = 0.78;

    const animate = () => {
      if (prefersReducedMotion.matches) {
        rafId = null;
        return;
      }

      const fx = (targetX - curX) * STIFFNESS;
      const fy = (targetY - curY) * STIFFNESS;
      velX = (velX + fx) * DAMPING;
      velY = (velY + fy) * DAMPING;
      curX += velX;
      curY += velY;

      const rx = BASE_RX - curY * 9.5;
      const ry = BASE_RY + curX * 13.5;
      const rz = BASE_RZ + curX * 1.4;
      heroPhone.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;

      // Subtle decoupled background parallax
      if (glowPrimary) {
        glowPrimary.style.transform = `translate3d(${(curX * -18).toFixed(1)}px, ${(curY * -14).toFixed(1)}px, 0)`;
      }
      if (glowCyan) {
        glowCyan.style.transform = `translate3d(${(curX * 22).toFixed(1)}px, ${(curY * 16).toFixed(1)}px, 0)`;
      }

      // Dynamic OLED specular sheen position
      const lx = 50 + curX * 36;
      const ly = 36 + curY * 32;
      heroPhone.style.setProperty("--lx", `${lx.toFixed(1)}%`);
      heroPhone.style.setProperty("--ly", `${ly.toFixed(1)}%`);

      const stillMoving =
        Math.abs(targetX - curX) > 0.001 ||
        Math.abs(targetY - curY) > 0.001 ||
        Math.abs(velX) > 0.001 ||
        Math.abs(velY) > 0.001;

      if (stillMoving) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const kick = () => {
      if (!rafId && !prefersReducedMotion.matches && !isTouchLike.matches) {
        rafId = requestAnimationFrame(animate);
      }
    };

    window.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion.matches || isTouchLike.matches) return;
      const rect = heroStage.getBoundingClientRect();
      if (rect.bottom < -120) return;
      const nx = ((e.clientX / window.innerWidth) - 0.5) * 2;
      const ny = ((e.clientY / window.innerHeight) - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      kick();
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      kick();
    });
  }

  /* --------------------------------------------------------------------------
     4. Scroll-Linked Intro Transition & Subtle Display Parallax
     -------------------------------------------------------------------------- */
  function initScrollMotion() {
    const introStage = document.getElementById("intro-stage");
    const introPhone = document.querySelector(".device-3d--intro");
    const introNotes = Array.from(document.querySelectorAll(".intro__note"));
    const displayDevice = document.getElementById("display-device");
    const displayStage = document.getElementById("display-stage");

    let ticking = false;

    const update = () => {
      ticking = false;
      if (prefersReducedMotion.matches) return;

      const vh = window.innerHeight;

      // Desktop scroll-linked transition: full rear view -> close-up titanium edge & shoulder triggers
      if (introStage && introPhone && window.innerWidth > 820) {
        const rect = introStage.getBoundingClientRect();
        const total = Math.max(1, rect.height - vh * 0.7);
        const progress = Math.max(0, Math.min(1, (-rect.top + vh * 0.14) / total));
        // Smoothstep easing for tactile acceleration/deceleration
        const e = progress * progress * (3 - 2 * progress);

        const ry = -152 + e * 68;     // sweeps from rear angle toward sculpted titanium edge
        const rx = 9 - e * 5;
        const rz = -3 + e * 2.5;
        const scale = 0.94 + e * 0.42; // controlled push-in toward edge detail
        const tx = e * -14;
        const ty = e * 26;

        introPhone.style.transform =
          `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;

        const activePhase = progress < 0.52 ? "0" : "1";
        introNotes.forEach((n) => n.classList.toggle("is-active", n.dataset.phase === activePhase));
      }

      // Subtle vertical parallax separation on the landscape Display section
      if (displayDevice && displayStage) {
        const rect = displayStage.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
          const y = offset * -34;
          const sc = 1 - Math.min(0.04, Math.abs(offset) * 0.045);
          displayDevice.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
  }

  /* --------------------------------------------------------------------------
     5. Staggered Scroll Reveals & Restrained Performance Counters
     -------------------------------------------------------------------------- */
  function initRevealsAndCounters() {
    const revealTargets = document.querySelectorAll("[data-reveal], [data-reveal-group]");
    const counterEls = document.querySelectorAll("[data-count]");

    const formatNum = (val, decimals, useComma) => {
      const fixed = Number(val).toFixed(decimals);
      if (!useComma) return fixed;
      const parts = fixed.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return parts.join(".");
    };

    const runCounter = (el) => {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const useComma = el.dataset.comma === "true";

      if (prefersReducedMotion.matches) {
        el.textContent = formatNum(target, decimals, useComma);
        return;
      }

      const dur = 1150;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        // Smooth ease-out quint
        const eased = 1 - Math.pow(1 - t, 5);
        el.textContent = formatNum(target * eased, decimals, useComma);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
      counterEls.forEach(runCounter);
      return;
    }

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -60px 0px" }
    );
    revealTargets.forEach((el) => revealObs.observe(el));

    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );
    counterEls.forEach((el) => counterObs.observe(el));
  }

  /* --------------------------------------------------------------------------
     6. Interactive Camera Photography Gallery
     -------------------------------------------------------------------------- */
  function initGallery() {
    const gallery = document.getElementById("camera-gallery");
    if (!gallery) return;

    const slides = Array.from(gallery.querySelectorAll(".gallery__slide"));
    const dots = Array.from(gallery.querySelectorAll(".gallery__dot"));
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");
    const viewport = gallery.querySelector(".gallery__viewport");
    const counter = document.getElementById("gallery-counter");
    const titleEl = document.getElementById("gallery-title");
    const descEl = document.getElementById("gallery-desc");
    const exifEl = document.getElementById("gallery-exif");

    let current = 0;

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
      dots.forEach((d, i) => {
        const active = i === current;
        d.classList.toggle("is-active", active);
        d.setAttribute("aria-selected", String(active));
      });
      const item = GALLERY_ITEMS[current];
      if (counter) counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      if (exifEl) exifEl.textContent = item.exif;
    };

    prevBtn?.addEventListener("click", () => show(current - 1));
    nextBtn?.addEventListener("click", () => show(current + 1));
    dots.forEach((d) => {
      d.addEventListener("click", () => show(parseInt(d.dataset.slide, 10)));
    });

    // Keyboard navigation on gallery viewport
    viewport?.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        show(current - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        show(current + 1);
      }
    });

    // Gentle touch swipe support
    let touchStartX = null;
    viewport?.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    viewport?.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 44) show(dx < 0 ? current + 1 : current - 1);
      touchStartX = null;
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     7. Design Finish / Colour Variant Switcher
     -------------------------------------------------------------------------- */
  function initVariants() {
    const lineup = document.getElementById("design-lineup");
    const swatches = Array.from(document.querySelectorAll(".swatch"));
    const nameEl = document.getElementById("variant-name");
    const descEl = document.getElementById("variant-desc");
    const frontEl = lineup?.querySelector(".elev-phone--front");
    const rearEl = lineup?.querySelector(".elev-phone--rear");
    if (!lineup || !swatches.length) return;

    const selectVariant = (key) => {
      const meta = VARIANT_META[key];
      if (!meta) return;

      lineup.dataset.finish = key;
      swatches.forEach((btn) => {
        const active = btn.dataset.variant === key;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (nameEl) nameEl.textContent = meta.name;
      if (descEl) descEl.textContent = meta.desc;
      if (frontEl) frontEl.setAttribute("aria-label", `Front view of CONNEXION X1 Ultra in ${meta.name}`);
      if (rearEl) rearEl.setAttribute("aria-label", `Rear view of CONNEXION X1 Ultra in ${meta.name} showing vertical triple-camera titanium island`);

      if (!prefersReducedMotion.matches) {
        lineup.classList.remove("is-switching");
        void lineup.offsetWidth;
        lineup.classList.add("is-switching");
      }
    };

    swatches.forEach((btn) => {
      btn.addEventListener("click", () => selectVariant(btn.dataset.variant));
    });
  }

  /* --------------------------------------------------------------------------
     8. Accessible Specification Explorer Tabs
     -------------------------------------------------------------------------- */
  function initSpecsTabs() {
    const tabs = Array.from(document.querySelectorAll(".spec-tab"));
    const panel = document.getElementById("panel-specs");
    const titleEl = document.getElementById("specs-cat-title");
    const summaryEl = document.getElementById("specs-cat-summary");
    const rowsEl = document.getElementById("specs-rows");
    if (!tabs.length || !panel || !rowsEl) return;

    const renderCategory = (cat) => {
      const data = SPECS_DATA[cat];
      if (!data) return;

      if (titleEl) titleEl.textContent = data.title;
      if (summaryEl) summaryEl.textContent = data.summary;

      rowsEl.innerHTML = "";
      data.rows.forEach(([label, value], i) => {
        const row = document.createElement("div");
        row.className = "spec-row";
        row.style.animationDelay = prefersReducedMotion.matches ? "0ms" : `${i * 32}ms`;

        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = value;

        row.appendChild(dt);
        row.appendChild(dd);
        rowsEl.appendChild(row);
      });
    };

    const activateTab = (tab, moveFocus = false) => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
        t.setAttribute("tabindex", active ? "0" : "-1");
      });
      panel.setAttribute("aria-labelledby", tab.id);
      renderCategory(tab.dataset.cat);
      if (moveFocus) {
        tab.focus();
        tab.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", inline: "nearest", block: "nearest" });
      }
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab, false));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          activateTab(tabs[(idx + 1) % tabs.length], true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          activateTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
        } else if (e.key === "Home") {
          e.preventDefault();
          activateTab(tabs[0], true);
        } else if (e.key === "End") {
          e.preventDefault();
          activateTab(tabs[tabs.length - 1], true);
        }
      });
    });

    renderCategory("performance");
  }

  /* --------------------------------------------------------------------------
     Initialize Everything Cleanly
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initNavigation();
    initSpecsTabs();
    initGallery();
    initVariants();
    initRevealsAndCounters();
    initHeroPhysics();
    initScrollMotion();
    initLoader();
  });
})();
