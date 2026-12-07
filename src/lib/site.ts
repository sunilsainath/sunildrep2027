// ============================================================
// DREP.in — site interactions
// Mounted once after React renders the page shell.
// ============================================================

export function initSite() {
  const cleanups: (() => void)[] = [];
  const on = (
    target: EventTarget,
    type: string,
    handler: EventListenerOrEventListenerObject,
  ) => {
    target.addEventListener(type, handler);
    cleanups.push(() => target.removeEventListener(type, handler));
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const showAll = reduceMotion || new URLSearchParams(location.search).has("static");

  // ---------- header state ----------
  const header = document.getElementById("header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
    onScroll();
    on(window, "scroll", onScroll);
  }

  // ---------- mobile menu ----------
  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");

  if (menuBtn && mainNav) {
    const setMenu = (open: boolean) => {
      mainNav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    const toggle = () => setMenu(!mainNav.classList.contains("open"));
    const onNavClick = () => setMenu(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMenu(false);
    };
    const onDocClick = (e: MouseEvent) => {
      if (!mainNav.classList.contains("open")) return;
      const target = e.target as Node;
      if (mainNav.contains(target) || menuBtn.contains(target)) return;
      setMenu(false);
    };

    menuBtn.addEventListener("click", toggle);
    mainNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", onNavClick));
    on(document, "keydown", onKey as EventListener);
    on(window, "resize", onResize);
    on(document, "click", onDocClick as EventListener);

    cleanups.push(() => {
      menuBtn.removeEventListener("click", toggle);
      mainNav.querySelectorAll("a").forEach((a) => a.removeEventListener("click", onNavClick));
    });
  }

  // ---------- reveal on scroll ----------
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  let io: IntersectionObserver | null = null;
  if (showAll) {
    revealEls.forEach((el) => el.classList.add("in"));
  } else {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io?.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    revealEls.forEach((el) => io?.observe(el));
  }

  // ---------- counters ----------
  const counters = Array.from(document.querySelectorAll<HTMLElement>(".count"));
  let cio: IntersectionObserver | null = null;
  const timers = new Set<number>();
  if (counters.length) {
    cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const target = Number(el.dataset.count ?? 0);
          if (reduceMotion) {
            el.textContent = String(target);
            cio?.unobserve(el);
            return;
          }
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 46));
          const timer = window.setInterval(() => {
            cur = Math.min(target, cur + step);
            el.textContent = String(cur);
            if (cur >= target) {
              clearInterval(timer);
              timers.delete(timer);
            }
          }, 28);
          timers.add(timer);
          cio?.unobserve(el);
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach((el) => cio?.observe(el));
  }

  // ---------- FAQ accordion ----------
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));
  faqItems.forEach((item) => {
    const btn = item.querySelector("button");
    if (!btn) return;
    const onClick = () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((i) => {
        i.classList.remove("open");
        i.querySelector("button")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    };
    btn.addEventListener("click", onClick);
    cleanups.push(() => btn.removeEventListener("click", onClick));
  });

  // ---------- lead form -> FormSubmit.co (sunil@drep.in) ----------
  const form = document.getElementById("leadForm") as HTMLFormElement | null;
  if (form) {
    const success = document.getElementById("formSuccess");
    const btn = form.querySelector<HTMLButtonElement>("button[type=submit]");
    const defaultLabel = btn?.innerHTML ?? "";
    let sending = false;

    const showMessage = (message: string, error = false) => {
      if (!success) return;
      success.textContent = message;
      success.style.display = "block";
      success.classList.toggle("error", error);
    };

    const onSubmit = async (e: Event) => {
      e.preventDefault();
      if (sending) return;
      sending = true;
      if (success) success.style.display = "none";
      if (btn) {
        btn.disabled = true;
        btn.textContent = "Sending…";
      }

      try {
        const response = await fetch("https://formsubmit.co/ajax/sunil@drep.in", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        });
        if (!response.ok) throw new Error(`FormSubmit responded ${response.status}`);
        form.reset();
        showMessage("✓ Done! We'll get back to you within 4 working hours.");
      } catch {
        const name = form.querySelector<HTMLInputElement>('input[name="name"]')?.value.trim() || "";
        const phone = form.querySelector<HTMLInputElement>('input[type="tel"]')?.value.trim() || "";
        const type = form.querySelector<HTMLSelectElement>('select[name="type"]')?.value || "";
        const subject = encodeURIComponent(`Roadmap request — ${name || "DREP website"}`);
        const body = encodeURIComponent(
          `Name: ${name}\nPhone: ${phone}\nBusiness type: ${type}\n\nSent from the DREP website contact form.`,
        );
        if (success) {
          const waText = `Hi DREP, I want to digitalize my business. My name: ${name}. My number: ${phone}. Business type: ${type}.`;
          success.replaceChildren();
          success.append("Form email service is temporarily unavailable. Send this request directly: ");
          const mail = document.createElement("a");
          mail.href = `mailto:sunil@drep.in?subject=${subject}&body=${body}`;
          mail.textContent = "email sunil@drep.in";
          success.append(mail);
          success.append(" or ");
          const wa = document.createElement("a");
          wa.href = `https://wa.me/917075785537?text=${encodeURIComponent(waText)}`;
          wa.target = "_blank";
          wa.rel = "noreferrer noopener";
          wa.textContent = "WhatsApp us";
          success.append(wa);
          success.append(".");
          success.style.display = "block";
          success.classList.remove("error");
        }
      } finally {
        sending = false;
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = defaultLabel;
        }
      }
    };

    form.addEventListener("submit", onSubmit);
    cleanups.push(() => form.removeEventListener("submit", onSubmit));
  }

  // ---------- smooth anchors ----------
  const anchors = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  anchors.forEach((a) => {
    const onClick = (e: MouseEvent) => {
      const id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    };
    a.addEventListener("click", onClick);
    cleanups.push(() => a.removeEventListener("click", onClick));
  });

  // ---------- service card spotlight ----------
  const cards = Array.from(document.querySelectorAll<HTMLElement>(".s-card"));
  cards.forEach((card) => {
    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    };
    card.addEventListener("pointermove", onMove);
    cleanups.push(() => card.removeEventListener("pointermove", onMove));
  });

  return () => {
    io?.disconnect();
    cio?.disconnect();
    timers.forEach((t) => clearInterval(t));
    timers.clear();
    cleanups.forEach((fn) => fn());
  };
}
