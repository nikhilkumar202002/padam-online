"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const PANELS = 5;
const INK = "#171713";
const FONT_TIMEOUT = 1500;
const PEN_SPEED = 700; // viewBox units per second
const PEN_LIFT = 0.06; // pause between strokes, seconds
const NIB = 16; // width of the pen that uncovers the glyphs

// Centre-lines of "Padam" set in Great Vibes at 150px (x=300, y=150 in a 600×230 viewBox),
// in the order a hand would write them. Drawn as a mask, they reveal the real glyphs
// stroke by stroke. Retrace in the browser if the font, size or position changes.
const PEN_STROKES = [
  // P — entry curl and stem
  "M149.7 129.4 C146.5 129 135.8 125.4 130.6 127 C125.5 128.6 119.3 134.6 118.8 138.8 C118.3 143 122.2 149.6 127.6 152 C133 154.5 143.4 155.2 151.2 153.5 C159 151.8 167.4 149.1 174.7 141.8 C182 134.5 187.7 121.7 195 109.5 C202.3 97.3 210.6 80.8 218.5 68.5 C226.4 56.2 238.4 41.3 242.4 35.9",
  // P — bowl
  "M173.2 78.5 C172.5 80.5 172.5 86.9 168.8 90.3 C165.1 93.7 157.3 98.9 151.2 99.1 C145.1 99.4 135.7 96.4 132 91.8 C128.3 87.2 126.9 78.3 129.1 71.2 C131.3 64.1 136.7 54.9 145.3 49.1 C153.9 43.3 166.9 39 180.6 36.5 C194.3 34.1 213.9 33.5 227.6 34.4 C241.3 35.3 254.4 37.6 263 41.8 C271.6 46 277.1 52.5 279 59.4 C281 66.3 279.8 76.1 274.7 83 C269.6 89.9 257 96.2 248.2 100.6 C239.4 105 229.2 107.7 221.8 109.4 C214.4 111.1 207 110.7 204 110.9",
  // a
  "M296 116 C295.8 114 296.6 106.8 295 104 C293.4 101.3 290.4 100.1 286.5 99.5 C282.6 98.9 276.7 97.7 271.8 100.6 C266.9 103.5 260.5 110.4 257 116.8 C253.5 123.2 250.1 133.4 250.6 138.8 C251.1 144.2 255.5 149 260 149 C264.5 149 272.5 143.4 277.6 138.8 C282.8 134.2 287.5 126.3 290.9 121.2 C294.3 116.2 298.4 107 298 108.5 C297.6 110 290.5 123.7 288.5 130 C286.5 136.3 285 143.2 285.9 146.2 C286.8 149.2 290.3 152.1 293.8 148.2 C297.3 144.3 304.8 126.9 307 122.6",
  // d — bowl, ascender and exit
  "M348.2 102 C345.8 101.5 338.9 97.9 333.5 99.1 C328.1 100.3 320.5 103.8 315.9 109.4 C311.3 115 306.1 126.3 305.6 132.9 C305.1 139.5 308.8 147.3 313 149 C317.2 150.7 324.7 147.8 330.6 143.2 C336.5 138.6 340.8 135.6 348.2 121.2 C355.6 106.8 372.5 63.9 375 57 C377.5 50.1 369.4 65.4 363 80 C356.6 94.6 339.9 133.2 336.5 144.7 C333.1 156.2 339.7 148.5 342.4 149 C345.1 149.5 349.2 152 352.6 147.6 C356 143.2 361.3 126.8 363 122.6",
  // a
  "M406 116 C405.8 114 406.6 106.8 405 104 C403.4 101.3 400.4 100.1 396.5 99.5 C392.6 98.9 386.7 97.7 381.8 100.6 C376.9 103.5 370.5 110.4 367 116.8 C363.5 123.2 360.1 133.4 360.6 138.8 C361.1 144.2 365.5 149 370 149 C374.5 149 382.5 143.4 387.6 138.8 C392.8 134.2 397.5 126.3 400.9 121.2 C404.3 116.2 408.4 107 408 108.5 C407.6 110 400.5 123.7 398.5 130 C396.5 136.3 395 143.2 395.9 146.2 C396.8 149.2 400.3 152.1 403.8 148.2 C407.3 144.3 414.8 126.9 417 122.6",
  // m
  "M436 101 C434.8 102.5 434.3 102 429 110 C423.7 118 407.2 144.2 404 149 C400.8 153.8 403.6 145.6 410 138.8 C416.4 132 434.8 114.1 442.4 108 C450 101.9 454.7 99.3 455.6 102 C456.5 104.7 451.2 116.2 448 124 C444.8 131.8 437.4 147.3 436.5 149 C435.6 150.7 437 141.2 442.4 134.4 C447.8 127.6 461.7 113.4 468.8 108 C475.9 102.6 483.5 99.3 485 102 C486.5 104.7 481.3 117.1 477.6 124 C473.9 130.9 464.5 138.9 463 143.2 C461.5 147.5 465.9 149.8 468.8 150 C471.7 150.3 476.4 149.3 480.6 144.7 C484.8 140.1 491.6 126.3 493.8 122.6",
];

const wordProps = {
  x: 300,
  y: 150,
  textAnchor: "middle",
  fontSize: 150,
  fill: INK,
  style: { fontFamily: "var(--font-script), cursive" },
} as const;

const announce = () => {
  document.documentElement.dataset.introDone = "1";
  window.dispatchEvent(new Event("padam:intro"));
};

const waitForFont = (el: Element) => {
  const family = getComputedStyle(el).fontFamily;
  const load =
    document.fonts?.load(`150px ${family}`, "Padam").catch(() => undefined) ??
    Promise.resolve();
  return Promise.race([load, new Promise((r) => setTimeout(r, FONT_TIMEOUT))]);
};

export function ArtisticPreloader() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      const el = ref.current!;
      if (
        root.classList.contains("intro-seen") ||
        root.classList.contains("reduced-motion")
      ) {
        el.style.display = "none";
        announce();
        return;
      }

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          el.style.display = "none";
          try {
            sessionStorage.setItem("padam-intro", "1");
          } catch {}
        },
      });

      const pen = gsap.utils.toArray<SVGPathElement>("[data-pen]");
      pen.forEach((p, i) => {
        const len = p.getTotalLength();
        // Hidden until its turn: a round cap would otherwise leave a dot where the stroke starts.
        gsap.set(p, {
          strokeDasharray: len,
          strokeDashoffset: len,
          visibility: "hidden",
        });
        tl.set(p, { visibility: "visible" }, i === 0 ? 0 : `>${PEN_LIFT}`).to(
          p,
          {
            strokeDashoffset: 0,
            duration: len / PEN_SPEED,
            ease: "sine.inOut",
          },
        );
      });

      const flourish = el.querySelector<SVGPathElement>("[data-flourish]")!;
      const flourishLen = flourish.getTotalLength();
      gsap.set(flourish, {
        strokeDasharray: flourishLen,
        strokeDashoffset: flourishLen,
        visibility: "hidden",
      });

      tl.to("[data-ink]", { opacity: 1, duration: 0.35, ease: "power1.out" }, "-=0.15")
        .set(flourish, { visibility: "visible" }, "<")
        .to(
          flourish,
          { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" },
          "<",
        )
        .add(announce, "+=0.35")
        .to(
          "[data-content]",
          { yPercent: -30, opacity: 0, duration: 0.6, ease: "power3.in" },
          "<",
        )
        .to(
          "[data-panel]",
          {
            yPercent: -100,
            duration: 0.75,
            ease: "power4.inOut",
            stagger: { each: 0.06, from: "center" },
          },
          "<0.1",
        );

      let cancelled = false;
      waitForFont(el.querySelector("[data-word]")!).then(() => {
        if (!cancelled) tl.play();
      });
      return () => {
        cancelled = true;
      };
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className="preloader fixed inset-0 z-[100] hidden text-charcoal"
      aria-hidden="true"
    >
      <div className="absolute inset-0 flex">
        {Array.from({ length: PANELS }, (_, i) => (
          <span
            key={i}
            data-panel
            className="-mr-px h-full flex-1 bg-canvas"
            style={{
              borderRight:
                i < PANELS - 1 ? "1px solid rgb(23 23 19 / 0.07)" : undefined,
            }}
          />
        ))}
      </div>
      <div
        data-content
        className="absolute inset-0 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 600 230"
          className="h-auto w-[min(80vw,560px)] overflow-visible"
        >
          <defs>
            <mask
              id="pl-pen"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="600"
              height="230"
            >
              <g
                fill="none"
                stroke="#fff"
                strokeWidth={NIB}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {PEN_STROKES.map((d, i) => (
                  <path key={i} data-pen d={d} />
                ))}
              </g>
            </mask>
          </defs>

          <text data-word {...wordProps} mask="url(#pl-pen)">
            Padam
          </text>
          {/* Settles the finished word, covering any hairline the pen paths miss. */}
          <text data-ink {...wordProps} opacity="0">
            Padam
          </text>

          <path
            data-flourish
            d="M135 190 C 215 204, 315 180, 405 182 S 485 194, 520 170 C 532 162, 524 154, 512 162"
            fill="none"
            stroke="var(--color-terracotta)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
