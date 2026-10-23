"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "animejs";

gsap.registerPlugin(ScrollTrigger);

export function ScrollChoreography() {
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document
        .querySelectorAll<HTMLElement>("[data-reveal], [data-parallax], .mask-reveal")
        .forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
          el.classList.add("is-on");
        });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 48 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0.2);
        gsap.to(el, {
          yPercent: speed * 30,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((root) => {
        const kids = root.querySelectorAll<HTMLElement>(":scope > *");
        gsap.fromTo(
          kids,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
            },
          },
        );
      });
    });

    // Anime.js micro reveals for hover letter-spacing breath on titles
    const breathTitles = document.querySelectorAll<HTMLElement>("[data-breath]");
    const cleanups: Array<() => void> = [];

    breathTitles.forEach((el) => {
      const enter = () => {
        animate(el, {
          letterSpacing: "0.04em",
          duration: 500,
          ease: "out(3)",
        });
      };
      const leave = () => {
        animate(el, {
          letterSpacing: "0em",
          duration: 600,
          ease: "out(3)",
        });
      };
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    });

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
