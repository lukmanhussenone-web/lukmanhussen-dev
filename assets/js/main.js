(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealPage = () =>
    requestAnimationFrame(() => document.body.classList.add("page-ready"));
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", revealPage, { once: true });
  else revealPage();

  const portrait = document.querySelector(".profile-photo");
  const photoFrame = portrait?.closest(".photo-frame");
  if (portrait && photoFrame) {
    const showPortrait = () => photoFrame.classList.add("photo-loaded");
    const keepPlaceholder = () => {
      portrait.hidden = true;
      portrait.removeAttribute("src");
      photoFrame.classList.remove("photo-loaded");
    };
    portrait.addEventListener("load", showPortrait, { once: true });
    portrait.addEventListener("error", keepPlaceholder, { once: true });
    if (portrait.complete)
      portrait.naturalWidth ? showPortrait() : keepPlaceholder();
  }

  const parallaxPhoto = document.querySelector("[data-parallax-layer]");
  if (parallaxPhoto && !reduced) {
    let parallaxFrame = 0;
    const updateParallax = () => {
      parallaxFrame = 0;
      const rect = parallaxPhoto
        .closest(".about-photo-stage")
        .getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const progress =
        (innerHeight * 0.5 - (rect.top + rect.height * 0.5)) / innerHeight;
      const offset = Math.max(-10, Math.min(10, progress * 18));
      parallaxPhoto.style.transform = `translate3d(0, ${offset}px, 0) scale(1.05)`;
    };
    const requestParallax = () => {
      if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateParallax);
    };
    addEventListener("scroll", requestParallax, { passive: true });
    addEventListener("resize", requestParallax, { passive: true });
    requestParallax();
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
    );
    reveals.forEach((node) => observer.observe(node));
  } else reveals.forEach((node) => node.classList.add("is-visible"));

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const closeMenu = () => {
    toggle?.setAttribute("aria-expanded", "false");
    nav?.classList.remove("open");
    document.body.classList.remove("menu-open");
  };
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav?.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  });
  nav
    ?.querySelectorAll('a[href^="#"]')
    .forEach((link) => link.addEventListener("click", closeMenu));

  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            nav
              ?.querySelectorAll('a[href^="#"]')
              .forEach((link) =>
                link.classList.toggle(
                  "active",
                  link.hash === `#${entry.target.id}`,
                ),
              );
        }),
      { rootMargin: "-35% 0px -58% 0px" },
    );
    sections.forEach((section) => activeObserver.observe(section));
  }

  if (!reduced && window.matchMedia("(pointer:fine)").matches) {
    const dot = document.querySelector(".cursor-dot");
    document.addEventListener(
      "pointermove",
      (event) => {
        if (dot) {
          dot.style.left = `${event.clientX}px`;
          dot.style.top = `${event.clientY}px`;
        }
      },
      { passive: true },
    );
    document.querySelectorAll(".magnetic").forEach((element) => {
      element.addEventListener("pointermove", (event) => {
        const rect = element.getBoundingClientRect();
        element.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.06}px, ${(event.clientY - rect.top - rect.height / 2) * 0.1}px)`;
      });
      element.addEventListener("pointerleave", () => {
        element.style.transform = "";
      });
    });
  }

  // Draw an original, layered wire sculpture without a graphics framework.
  const canvas = document.querySelector("#hero-canvas");
  const context = canvas?.getContext("2d");
  if (canvas && context) {
    let width = 0,
      height = 0,
      frame = 0;
    const pointer = { x: 0, y: 0 },
      target = { x: 0, y: 0 };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const art = canvas.closest(".hero-art");
    art?.addEventListener(
      "pointermove",
      (event) => {
        const rect = art.getBoundingClientRect();
        target.x = (event.clientX - rect.left) / rect.width - 0.5;
        target.y = (event.clientY - rect.top) / rect.height - 0.5;
      },
      { passive: true },
    );
    art?.addEventListener("pointerleave", () => {
      target.x = 0;
      target.y = 0;
    });
    const draw = (time) => {
      const t = reduced ? 0 : time * 0.00022;
      pointer.x += (target.x - pointer.x) * 0.04;
      pointer.y += (target.y - pointer.y) * 0.04;
      context.clearRect(0, 0, width, height);
      const cx = width * (0.53 + pointer.x * 0.035),
        cy = height * (0.49 + pointer.y * 0.035);
      const scale = Math.min(width, height) * 0.34;
      const colors = [
        "rgba(187,203,255,.73)",
        "rgba(146,170,255,.54)",
        "rgba(202,169,255,.6)",
        "rgba(214,226,255,.75)",
      ];
      context.save();
      context.translate(cx, cy);
      context.rotate(pointer.x * -0.08);
      // Concentric elliptical curves suggest a sculpted, metallic volume.
      for (let band = 0; band < 19; band++) {
        const u = (band / 18 - 0.5) * 2;
        const rx =
          scale * (0.45 + 0.43 * Math.sqrt(Math.max(0.03, 1 - u * u * 0.58)));
        const ry = scale * (0.87 - Math.abs(u) * 0.25);
        const phase = t * (band % 2 ? 1 : -1) + u * 0.24;
        context.beginPath();
        for (let i = 0; i <= 120; i++) {
          const a = (i / 120) * Math.PI * 2;
          const twist = Math.sin(a * 2 + phase) * scale * 0.105;
          const x =
            Math.cos(a + phase * 0.18) * rx +
            Math.cos(a * 3 + phase) * twist * 0.19;
          const y =
            Math.sin(a + phase * 0.18) * ry +
            u * scale * 0.3 +
            Math.sin(a * 2 + phase) * twist;
          if (i === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        const g = context.createLinearGradient(-scale, -scale, scale, scale);
        g.addColorStop(0, colors[band % colors.length]);
        g.addColorStop(0.52, "rgba(135,156,218,.16)");
        g.addColorStop(1, "rgba(216,197,255,.62)");
        context.strokeStyle = g;
        context.lineWidth = band % 4 === 0 ? 1.05 : 0.55;
        context.globalAlpha = 0.3 + 0.48 * (1 - Math.abs(u) * 0.55);
        context.stroke();
      }
      // A few offset orbital paths add depth and a distinct focal point.
      for (let n = 0; n < 4; n++) {
        context.beginPath();
        context.ellipse(
          0,
          0,
          scale * (0.54 + n * 0.045),
          scale * (0.24 + n * 0.06),
          -0.65 + n * 0.42 + t * 0.08,
          0,
          Math.PI * 2,
        );
        context.strokeStyle =
          n === 2 ? "rgba(184,243,107,.56)" : "rgba(201,211,255,.38)";
        context.lineWidth = 0.65;
        context.globalAlpha = 0.8;
        context.stroke();
      }
      const glow = context.createRadialGradient(
        0,
        0,
        scale * 0.02,
        0,
        0,
        scale * 0.55,
      );
      glow.addColorStop(0, "rgba(193,204,255,.31)");
      glow.addColorStop(0.18, "rgba(132,153,235,.12)");
      glow.addColorStop(1, "rgba(35,38,48,0)");
      context.globalAlpha = 1;
      context.fillStyle = glow;
      context.beginPath();
      context.arc(0, 0, scale * 0.55, 0, Math.PI * 2);
      context.fill();
      context.restore();
      if (!reduced) frame = requestAnimationFrame(draw);
    };
    resize();
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener("resize", resize, { passive: true });
    if (reduced) draw(0);
    else frame = requestAnimationFrame(draw);
    window.addEventListener("pagehide", () => cancelAnimationFrame(frame), {
      once: true,
    });
  }

  const filterButtons = document.querySelectorAll(".filter-button");
  const reels = [...document.querySelectorAll(".reel-card")];
  const emptyMessage = document.querySelector(".filter-empty");
  // Play only the most visible reel, and only when motion is allowed.
  const reelVideos = [...document.querySelectorAll(".reel-video")];
  const visibleReels = new Map();
  let activeReel = null;
  reelVideos.forEach((reelVideo) => {
    reelVideo.muted = true;
    reelVideo.loop = true;
    reelVideo.playsInline = true;
    reelVideo.addEventListener("contextmenu", (event) => event.preventDefault());
    reelVideo.parentElement?.addEventListener("contextmenu", (event) =>
      event.preventDefault(),
    );
  });

  const videoObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
              visibleReels.set(entry.target, entry.intersectionRatio);
            } else {
              visibleReels.delete(entry.target);
              entry.target.pause();
            }
          });

          const nextReel = reduced || document.body.classList.contains("modal-open")
            ? null
            : [...visibleReels.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
          reelVideos.forEach((reelVideo) => {
            if (reelVideo !== nextReel) reelVideo.pause();
          });
          activeReel = nextReel;
          // Autoplay can be blocked by browser settings; keep the page usable.
          activeReel?.play().catch(() => {});
        },
        { threshold: [0, 0.5, 1] },
      )
    : null;

  if (videoObserver) reelVideos.forEach((reelVideo) => videoObserver.observe(reelVideo));
  else reelVideos.forEach((reelVideo) => reelVideo.pause());
  filterButtons.forEach((button) =>
    button.addEventListener("click", () => {
      filterButtons.forEach((item) =>
        item.classList.toggle("active", item === button),
      );
      const selected = button.dataset.filter;
      let count = 0;
      reels.forEach((reel) => {
        const show = selected === "all" || reel.dataset.category === selected;
        reel.hidden = !show;
        if (!show) reel.querySelector(".reel-video")?.pause();
        if (show) count++;
      });
      if (emptyMessage) emptyMessage.hidden = count !== 0;
    }),
  );

  const modal = document.querySelector("#video-modal");
  const video = modal?.querySelector("video");
  const placeholder = modal?.querySelector(".modal-placeholder");
  let priorFocus = null;
  const closeModal = () => {
    if (!modal) return;
    video?.pause();
    if (video) {
      video.replaceChildren();
      video.removeAttribute("poster");
      video.load();
      video.hidden = true;
    }
    if (placeholder) {
      placeholder.hidden = true;
      placeholder.textContent = "";
    }
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    priorFocus?.focus();
    priorFocus = null;
  };
  modal?.querySelector(".modal-close")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  modal?.querySelector(".fullscreen-button")?.addEventListener("click", () => {
    const target = video && !video.hidden ? video : modal;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else target.requestFullscreen?.();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      closeModal();
    }
    if (event.key === "Tab" && modal?.classList.contains("open")) {
      const focusable = [...modal.querySelectorAll("button,video")].filter(
        (el) => !el.hidden,
      );
      if (
        focusable.length &&
        event.shiftKey &&
        document.activeElement === focusable[0]
      ) {
        event.preventDefault();
        focusable.at(-1).focus();
      } else if (
        focusable.length &&
        !event.shiftKey &&
        document.activeElement === focusable.at(-1)
      ) {
        event.preventDefault();
        focusable[0].focus();
      }
    }
  });
})();
