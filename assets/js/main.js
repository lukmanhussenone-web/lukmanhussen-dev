
(() => {
  document.documentElement.classList.add("js");
  const systemMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const preference = document.querySelector(".motion-preference");
  let userReduced = false;
  try { userReduced = localStorage.getItem("lukman-reduce-motion") === "true"; } catch {}
  let reduced = systemMotion.matches || userReduced;
  const running = new Map();
  const seen = new WeakSet();
  let observer;
  const animate = window.Motion?.animate;

  const clearAnimation = (element) => {
    const animation = running.get(element);
    if (!animation) return;
    running.delete(element);
    animation.stop();
    element.style.removeProperty("opacity");
    element.style.removeProperty("transform");
  };
  const enter = (element, delay = 0) => {
    if (reduced || !animate || seen.has(element)) return;
    seen.add(element);
    const animation = animate(element, {
      opacity: [0, 1],
      transform: ["translateY(12px)", "translateY(0px)"]
    }, { duration: 0.48, delay, ease: [0.2, 0.7, 0.2, 1] });
    running.set(element, animation);
    animation.then(() => {
      if (running.get(element) === animation) clearAnimation(element);
    });
  };

  const hero = document.querySelector(".hero-type");
  const heroItems = hero ? [...hero.querySelectorAll("h1 > span, .hero-statement, .hero-links")] : [];
  const reveals = [...document.querySelectorAll(".reveal:not(.hero-type)")];
  const reveal = (element) => {
    const siblings = [...(element.parentElement?.children || [])].filter(item => item.classList.contains("reveal"));
    enter(element, Math.min(Math.max(siblings.indexOf(element), 0), 3) * 0.06);
  };
  const startReveals = () => {
    if (reduced || !animate) return;
    heroItems.forEach((element, index) => enter(element, index * 0.065));
    if (!("IntersectionObserver" in window)) return;
    if (!observer) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          reveal(entry.target);
        });
      }, { threshold: 0.08 });
    }
    reveals.forEach(element => {
      if (!seen.has(element)) observer.observe(element);
    });
  };
  const applyPreference = () => {
    reduced = systemMotion.matches || userReduced;
    document.documentElement.classList.toggle("motion-paused", reduced);
    if (preference) {
      preference.setAttribute("aria-pressed", String(reduced));
      preference.disabled = systemMotion.matches;
      preference.textContent = systemMotion.matches ? "Motion reduced by device" : "Reduce motion";
    }
    if (reduced) {
      observer?.disconnect();
      [...running.keys()].forEach(clearAnimation);
    } else startReveals();
  };
  preference?.addEventListener("click", () => {
    userReduced = !userReduced;
    try { localStorage.setItem("lukman-reduce-motion", String(userReduced)); } catch {}
    applyPreference();
  });
  if (systemMotion.addEventListener) systemMotion.addEventListener("change", applyPreference);
  else systemMotion.addListener(applyPreference);
  document.addEventListener("focusin", event => {
    for (const element of [...running.keys()]) {
      if (element === event.target || element.contains(event.target)) clearAnimation(element);
    }
  });
  applyPreference();

  const portrait = document.querySelector(".profile-photo");
  const frame = portrait?.closest(".photo-frame");
  if (portrait && frame) {
    const show = () => frame.classList.add("photo-loaded");
    const fallback = () => {
      portrait.hidden = true;
      frame.classList.remove("photo-loaded");
    };
    portrait.addEventListener("load", show, { once: true });
    portrait.addEventListener("error", fallback, { once: true });
    if (portrait.complete) portrait.naturalWidth ? show() : fallback();
  }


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

})();
