(() => {
  const systemMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionButton = document.querySelector(".motion-preference");
  let userReduced = false;
  try { userReduced = localStorage.getItem("zenverse-reduce-motion") === "true"; } catch {}
  let reduced = systemMotion.matches || userReduced;
  const applyMotionPreference = () => {
    reduced = systemMotion.matches || userReduced;
    document.documentElement.classList.toggle("motion-paused", userReduced);
    motionButton?.setAttribute("aria-pressed", String(reduced));
    if (motionButton) {
      motionButton.disabled = systemMotion.matches;
      motionButton.textContent = systemMotion.matches ? "Motion reduced by device" : "Reduce motion";
    }
    document.dispatchEvent(new Event("motionpreferencechange"));
  };
  motionButton?.addEventListener("click", () => {
    userReduced = !userReduced;
    try { localStorage.setItem("zenverse-reduce-motion", String(userReduced)); } catch {}
    applyMotionPreference();
  });
  systemMotion.addEventListener?.("change", applyMotionPreference);
  applyMotionPreference();
  document.documentElement.classList.add("js");
  document.body.classList.add("page-loading");
  const revealPage = () => requestAnimationFrame(() => {
    document.body.classList.remove("page-loading");
    document.body.classList.add("page-ready");
  });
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
  if (parallaxPhoto) {
    let parallaxFrame = 0;
    const updateParallax = () => {
      parallaxFrame = 0;
      if (reduced) {
        parallaxPhoto.style.transform = "";
        return;
      }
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
    document.addEventListener("motionpreferencechange", requestParallax);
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
  const backdrop = document.querySelector(".menu-backdrop");
  let menuScrollY = 0;
  const closeMenu = (returnFocus = false) => {
    const wasOpen = document.body.classList.contains("menu-open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open navigation");
    nav?.classList.remove("open");
    document.body.classList.remove("menu-open");
    if (wasOpen) {
      document.body.style.removeProperty("--menu-scroll-y");
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, menuScrollY);
      root.style.scrollBehavior = previousBehavior;
      if (returnFocus) toggle?.focus({ preventScroll: true });
    }
  };
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    if (!open) {
      closeMenu();
      return;
    }
    menuScrollY = window.scrollY;
    document.body.style.setProperty("--menu-scroll-y", `${menuScrollY}px`);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", "Close navigation");
    nav?.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  });
  nav
    ?.querySelectorAll('a[href^="#"]')
    .forEach((link) => link.addEventListener("click", () => closeMenu()));
  backdrop?.addEventListener("click", () => closeMenu(true));
  document.querySelector(".site-header .brand")?.addEventListener("click", () => closeMenu());
  document.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains("menu-open")) return;
    if (event.key === "Escape") closeMenu(true);
    if (event.key === "Tab" && nav && toggle) {
      const items = [toggle, ...nav.querySelectorAll("a")];
      if (event.shiftKey && document.activeElement === items[0]) {
        event.preventDefault();
        items.at(-1).focus();
      } else if (!event.shiftKey && document.activeElement === items.at(-1)) {
        event.preventDefault();
        items[0].focus();
      }
    }
  });
  window.matchMedia("(max-width: 780px), (max-width: 1024px) and (max-height: 500px) and (orientation: landscape)").addEventListener?.("change", (event) => {
    if (!event.matches) closeMenu();
  });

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
        if (dot && !reduced) {
          dot.style.left = `${event.clientX}px`;
          dot.style.top = `${event.clientY}px`;
        }
      },
      { passive: true },
    );
    document.querySelectorAll(".magnetic").forEach((element) => {
      element.addEventListener("pointermove", (event) => {
        if (reduced) return;
        const rect = element.getBoundingClientRect();
        element.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.06}px, ${(event.clientY - rect.top - rect.height / 2) * 0.1}px)`;
      });
      document.addEventListener("motionpreferencechange", () => {
        if (reduced) element.style.transform = "";
      });
      element.addEventListener("pointerleave", () => {
        element.style.transform = "";
      });
    });
  }

  const filterButtons = document.querySelectorAll(".filter-button");
  const reels = [...document.querySelectorAll(".reel-card")];
  const videos = [...document.querySelectorAll(".reel-video")];
  const emptyMessage = document.querySelector(".filter-empty");
  const compactVideo = window.matchMedia("(max-width: 780px), (max-width: 1024px) and (max-height: 500px) and (orientation: landscape)");
  const inView = new Set();

  const updatePlayback = (video) => {
    const shouldPlay = !reduced && !document.hidden &&
      inView.has(video) && !video.closest(".reel-card").hidden;
    if (!shouldPlay) {
      video.pause();
      video.classList.remove("is-playing");
      return;
    }
    if (!video.hasAttribute("src")) {
      video.src = compactVideo.matches ? video.dataset.mobileSrc : video.dataset.src;
    }
    video.play().catch(() => video.classList.remove("is-playing"));
  };

  videos.forEach((video) => {
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.addEventListener("playing", () => {
      if (reduced || document.hidden || !inView.has(video)) {
        video.pause();
        return;
      }
      video.classList.add("is-playing");
    });
    video.addEventListener("error", () => video.classList.remove("is-playing"));
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          inView.add(entry.target);
        } else {
          inView.delete(entry.target);
        }
        updatePlayback(entry.target);
      });
    }, { threshold: [0, 0.15] });
    videos.forEach((video) => observer.observe(video));
  }

  const refreshPlayback = () => videos.forEach(updatePlayback);
  document.addEventListener("visibilitychange", refreshPlayback);
  document.addEventListener("motionpreferencechange", refreshPlayback);

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      let count = 0;
      reels.forEach((reel) => {
        const show = button.dataset.filter === "all" ||
          reel.dataset.category === button.dataset.filter;
        reel.hidden = !show;
        if (show) count++;
        else {
          const video = reel.querySelector(".reel-video");
          inView.delete(video);
          updatePlayback(video);
        }
      });
      if (emptyMessage) emptyMessage.hidden = count !== 0;
    });
  });
})();
