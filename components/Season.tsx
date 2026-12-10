"use client";

import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { ABOUT, BASE } from "@/lib/data";
import { isStageOn, stage } from "@/lib/stage";
import s from "./Season.module.css";

/**
 * About the course, and the lap. While this section rises into place the camera drops from overhead to the side
 * and catches the car; the section then pins and the scroll takes the camera once round it. Behind the car is a
 * wall of every class photo (the .aboutWall element in app/page.tsx, which sits under the 3D canvas): it is
 * clipped to this section's box, so it rides up with the section and leaves with it.
 * With no stage the section is an ordinary block with the same photos as its own backdrop.
 */
export default function Season() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const root = ref.current;
        if (!root) return;
        const q = gsap.utils.selector(root);

        gsap.fromTo(stage, { chase: 0 }, { chase: 1, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: 0.9 } });

        const lap = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => "+=" + (isStageOn() ? Math.round(window.innerHeight * 1.7) : 0), // no car to lap, no hold
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        lap.fromTo(stage, { orbit: 0 }, { orbit: 1, duration: 0.84 }, 0);
        lap.fromTo(stage, { away: 0 }, { away: 1, duration: 0.16 }, 0.84);

        // the words step in as the section arrives, and step back out on the way up
        const rise = q("[data-rise]");
        gsap.set(rise, { y: 24, opacity: 0 });
        gsap.to(rise, {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.07,
          ease: "expo.out",
          scrollTrigger: { trigger: root, start: "top 70%", toggleActions: "play none none reverse" },
        });

        // the photo wall shows only inside this section's box
        const wall = document.querySelector<HTMLElement>("[data-about-wall]");
        const pic = wall?.querySelector<HTMLElement>("picture") ?? null;
        let shown = false;
        let at = "";
        const follow = () => {
          if (!wall) return;
          const r = root.getBoundingClientRect();
          const h = wall.offsetHeight || window.innerHeight;
          if (!isStageOn() || r.bottom <= 0 || r.top >= h) {
            if (shown) wall.style.visibility = "hidden";
            shown = false;
            return;
          }
          shown = true;
          wall.style.visibility = "visible";
          wall.style.clipPath = `inset(${Math.max(0, r.top).toFixed(1)}px 0 ${Math.max(0, h - r.bottom).toFixed(1)}px 0)`;
          // depth: the wall is far behind the road, so it slides the same way but much slower as the car runs
          const run = stage.chase * 0.3 + stage.orbit * 0.55 + stage.away * 0.15;
          const to = `translate3d(${((0.5 - run) * 26).toFixed(2)}vw, ${((0.5 - run) * 5).toFixed(2)}vh, 0)`;
          if (pic && to !== at) pic.style.transform = at = to;
        };
        gsap.ticker.add(follow);

        return () => {
          gsap.ticker.remove(follow);
          wall?.removeAttribute("style");
          pic?.removeAttribute("style");
          stage.chase = stage.orbit = stage.away = 0;
        };
      });
    },
    { scope: ref },
  );

  return (
    <section className={s.season} id="season" aria-labelledby="season-title" ref={ref}>
      <picture className={s.backdrop} aria-hidden="true">
        <source media="(max-width: 760px)" srcSet={`${BASE}/photos/about-tall.webp`} />
        <img src={`${BASE}/photos/about-wide.webp`} alt="" loading="lazy" />
      </picture>
      <div className={`wrap ${s.layout}`}>
        <div className={s.copy}>
          <h2 className={s.title} id="season-title" data-rise>
            <span className={s.course}>About CPE102</span>
            <span className="sr"> - </span>
            <span>Engineering</span> <span className={s.plate}>Exploration</span>
          </h2>
          <div className={s.notes}>
            {ABOUT.map((paragraph) => (
              <p key={paragraph} data-rise>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
