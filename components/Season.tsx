"use client";

import { useState } from "react";
import { ABOUT, BASE } from "@/lib/data";
import s from "./Season.module.css";

const highlights = [
  { week: "08", photo: "week-08-6", title: "สนามแข่งขันหุ่นยนต์", alt: "สนามแข่งขันที่ทีมใช้หุ่นยนต์เก็บและแยกลูกบอลสี" },
  { week: "13", photo: "week-13", title: "นำเสนอ Ctrl+Alt+Defeat", alt: "สมาชิกทีม A10 ถือไมค์นำเสนอโปรเจกต์เกมหน้าห้อง" },
  { week: "14", photo: "week-14", title: "รวมทีมในวัน Game Day", alt: "สมาชิกทีม RoV นั่งล้อมโต๊ะในวันแข่งขัน" },
];

export default function Season() {
  const [selected, setSelected] = useState(0);
  const highlight = highlights[selected];

  return (
    <section className={s.season} id="season" aria-labelledby="season-title">
      <picture className={s.backdrop} aria-hidden="true">
        <source media="(max-width: 760px)" srcSet={`${BASE}/photos/about-tall.webp`} />
        <img src={`${BASE}/photos/about-wide.webp`} alt="" loading="lazy" />
      </picture>
      <div className={`wrap ${s.layout}`}>
        <div className={s.copy}>
          <h2 className={s.title} id="season-title">
            <span className={s.course}>About CPE102</span>
            <span className="sr"> - </span>
            <span>Engineering</span> <span className={s.plate}>Exploration</span>
          </h2>
          <div className={s.notes}>
            {ABOUT.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div className={s.gallery}>
          <div className={s.selector} role="group" aria-label="เลือกภาพกิจกรรมตามสัปดาห์">
            {highlights.map(({ week, title }, index) => (
              <button type="button" key={week} aria-label={`สัปดาห์ ${week} ${title}`}
                aria-pressed={selected === index} onClick={() => setSelected(index)}>
                WK {week}
              </button>
            ))}
          </div>
          <figure className={s.figure}>
            <div className={s.frame}>
              <img key={highlight.photo} src={`${BASE}/photos/${highlight.photo}.jpg`} alt={highlight.alt} loading="lazy" />
            </div>
            <figcaption className={s.caption} aria-live="polite">
              <strong>{highlight.title}</strong>
              <a href={`#round-${highlight.week}`} aria-label={`ดูบันทึกสัปดาห์ ${highlight.week}`}>ดูบันทึก <span aria-hidden="true">↗</span></a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
