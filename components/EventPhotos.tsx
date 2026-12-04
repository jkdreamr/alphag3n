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
  {
    src: "/assets/archive/seoul-conference-2024/25.webp",
    alt: "Seoul Conference 2024 attendees posing together at LIKELION HQ",
    width: 1800,
    height: 1350,
  },
];

export default function EventPhotos() {
  return (
    <section aria-label="ALPHAG3N event photos">
      <div className="group flex overflow-hidden py-2 sm:mask-fade-x motion-reduce:[mask-image:none] motion-reduce:overflow-x-auto">
        <div className="flex w-max flex-none [--marquee-duration:12s] sm:[--marquee-duration:21.333s] motion-safe:animate-marquee motion-safe:[@media(hover:hover)]:group-hover:[animation-play-state:paused]">
          {[...photos, ...photos].map(({ alt, ...photo }, index) => {
            const duplicate = index >= photos.length;
            return (
              <div
                key={`${photo.src}-${index}`}
                aria-hidden={duplicate || undefined}
                className={`mx-1 flex-none overflow-hidden rounded-xl border border-violet-brand/30 sm:mx-3 sm:rounded-3xl ${
                  duplicate ? "motion-reduce:hidden" : ""
                }`}
              >
                <Image
                  {...photo}
                  alt={duplicate ? "" : alt}
                  loading="eager"
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 384px, 30vw"
                  className="aspect-[3/2] h-auto w-[30vw] bg-ink-900 object-contain sm:w-96 lg:w-[30rem]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
