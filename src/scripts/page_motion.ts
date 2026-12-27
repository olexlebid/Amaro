// Motion of the sub-pages, on the same GSAP + ScrollTrigger + Lenis stack as the
// Startseite. Everything is progressive enhancement: without JS or with
// prefers-reduced-motion the content sits in its final, visible state.
//
//   [data-page-heading]    H1 words rise in once the preloader is gone
//   [data-page-hero-media] hero photo drifts slower than the page
//   [data-count]           number counts up once
//   [data-draw]            line draws with the scroll (scaleX, or scaleY on mobile)
//   [data-band="-1|1"]     oversized word band moves sideways with the scroll
//   [data-trail]           footprints appear one by one with the scroll
//   [data-curtain]         two curtain halves open with the scroll
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Same trigger as the Startseite hero: wait for Preloader.astro to clear its class.
function afterPreloader(run: () => void) {
  const html = document.documentElement;
  if (!html.classList.contains("has-preloader")) {
    run();
    return;
  }
  const observer = new MutationObserver(() => {
    if (html.classList.contains("has-preloader")) return;
    observer.disconnect();
    run();
  });
  observer.observe(html, { attributes: true, attributeFilter: ["class"] });
}

const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  const heading = document.querySelector<HTMLElement>("[data-page-heading]");
  if (heading) {
    const split = SplitText.create(heading, { type: "words" });
    gsap.set(split.words, { opacity: 0, y: 24 });
    afterPreloader(() => {
      gsap.to(split.words, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power2.out",
        // Back to plain text, so the heading can re-wrap on resize.
        onComplete: () => split.revert(),
      });
    });
  }

  const heroMedia = document.querySelector<HTMLElement>("[data-page-hero-media]");
  if (heroMedia) {
    gsap.to(heroMedia, {
      yPercent: 12,
      ease: "none",
      scrollTrigger: { trigger: heroMedia.parentElement, start: "top top", end: "bottom top", scrub: true },
    });
  }

  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    // "18×" → 0×…18×. Skips ranges, years and one-digit values, which gain nothing.
    const match = el.textContent?.trim().match(/^(\d{2,3})(\D*)$/);
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2];
    const state = { value: 0 };
    gsap.to(state, {
      value: target,
      duration: 1.1,
      ease: "power3.out",
      onUpdate: () => {
        el.textContent = `${Math.round(state.value)}${suffix}`;
      },
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });

  document.querySelectorAll<HTMLElement>("[data-band]").forEach((band) => {
    const direction = Number(band.dataset.band);
    gsap.fromTo(
      band,
      { xPercent: direction > 0 ? -22 : 0 },
      {
        xPercent: direction > 0 ? 0 : -22,
        ease: "none",
        scrollTrigger: { trigger: band.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  document.querySelectorAll<SVGElement>("[data-trail]").forEach((trail) => {
    gsap.from(trail.querySelectorAll("[data-trail-print]"), {
      opacity: 0,
      duration: 1,
      stagger: 0.6,
      ease: "none",
      scrollTrigger: { trigger: trail, start: "top 85%", end: "bottom 70%", scrub: true },
    });
  });

  document.querySelectorAll<HTMLElement>("[data-curtain]").forEach((curtain) => {
    const [left, right] = curtain.querySelectorAll<HTMLElement>("[data-curtain-side]");
    gsap
      .timeline({ scrollTrigger: { trigger: curtain, start: "top 75%", end: "top 15%", scrub: true } })
      .fromTo(left, { scaleX: 1 }, { scaleX: 0.07, ease: "none" }, 0)
      .fromTo(right, { scaleX: 1 }, { scaleX: 0.07, ease: "none" }, 0);
  });
});

mm.add("(prefers-reduced-motion: no-preference) and (min-width: 901px)", () => {
  document.querySelectorAll<HTMLElement>("[data-draw]").forEach((line) => {
    gsap.fromTo(
      line,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { trigger: line, start: "top 80%", end: "top 35%", scrub: true } },
    );
  });
});

mm.add("(prefers-reduced-motion: no-preference) and (max-width: 900px)", () => {
  document.querySelectorAll<HTMLElement>("[data-draw]").forEach((line) => {
    gsap.fromTo(
      line,
      { scaleY: 0 },
      { scaleY: 1, ease: "none", scrollTrigger: { trigger: line, start: "top 75%", end: "bottom 60%", scrub: true } },
    );
  });
});
