"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";

const photos = [
  {
    src: "/assets/archive/taiwan-conference-2026/14.jpg",
    alt: "Taiwan Conference 2026 attendees in the lecture hall",
    width: 1800,
    height: 1012,
  },
  {
    src: "/assets/archive/stanford-hackathon-2026/gallery/01.webp",
    alt: "Stanford HAI Hackathon 2026 group photo beside the welcome sign",
    width: 1800,
    height: 1200,
  },
  {
    src: "/assets/archive/stanford-conference-2023/15.webp",
    alt: "Stanford Conference 2023 group photo on the palm-lined campus walkway",
    width: 1100,
    height: 671,
  },
  {
    src: "/assets/archive/doshisha-conference-2025/group-photo.jpg",
    alt: "Doshisha Conference 2025 attendees posing together in a classroom",
    width: 1290,
    height: 962,
  },
];

export default function EventPhotos() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="ALPHAG3N event photos">
      <div className="mask-fade-x group flex overflow-hidden py-2 motion-reduce:[mask-image:none] motion-reduce:overflow-x-auto">
        <div
          className={`flex w-max motion-safe:animate-marquee motion-safe:group-hover:[animation-play-state:paused] ${
            paused ? "[animation-play-state:paused]" : ""
          }`}
          style={{ "--marquee-duration": "46s" } as CSSProperties}
        >
          {[...photos, ...photos].map(({ alt, ...photo }, index) => {
            const duplicate = index >= photos.length;
            return (
              <div
                key={`${photo.src}-${index}`}
                aria-hidden={duplicate || undefined}
                className={`mx-2 flex-none overflow-hidden rounded-2xl border border-violet-brand/30 sm:mx-3 sm:rounded-3xl ${
                  duplicate ? "motion-reduce:hidden" : ""
                }`}
              >
                <Image
                  {...photo}
                  alt={duplicate ? "" : alt}
                  sizes="(min-width: 1024px) 572px, (min-width: 640px) 456px, 85vw"
                  className="h-[min(48vw,12rem)] w-auto sm:h-64 lg:h-80"
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className="shell mt-2 flex justify-end motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((current) => !current)}
          className="rounded-full border border-white/15 bg-ink-900 px-4 py-2 text-sm text-white/75 transition-colors hover:border-violet-brand hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
        >
          {paused ? "Resume photos" : "Pause photos"}
        </button>
      </div>
    </section>
  );
}
