import { useState } from 'react';

const HERO_IMAGE_SRC = '/src/assets/images/shanmukeswar_hero_bw_1798025828013.jpg';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      aria-label="Gulipalli Shanmukeswar portfolio hero"
      className="relative w-full bg-[#121212] pt-0 pb-10 sm:pb-14 md:pb-16 overflow-x-clip"
    >
      {/* Full-bleed dark studio wrapper with centered aspect-locked portrait + SVG doodle layer */}
      <div className="relative w-full overflow-hidden bg-[#0e0e0e]">
        <div className="relative mx-auto w-[162%] -ml-[31%] sm:w-full sm:ml-0 max-w-[1360px] aspect-[16/9]">
          {!imageFailed ? (
            <img
              src={HERO_IMAGE_SRC}
              alt="High-contrast black and white studio portrait of Gulipalli Shanmukeswar"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="block w-full h-full object-fill grayscale contrast-[1.06] brightness-[0.98] select-none"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_20%,#2a2a2a_0%,#121212_68%)]">
              <span className="font-condensed text-lg uppercase tracking-[0.2em] text-[#9A9A9A]">
                Gulipalli Shanmukeswar
              </span>
            </div>
          )}

          {/* Hand-drawn coral-red (#FF6B6B) marker doodles aligned to 1600x900 portrait */}
          <svg
            viewBox="0 0 1600 900"
            className="pointer-events-none absolute inset-0 w-full h-full"
            aria-hidden="true"
            role="presentation"
          >
            <defs>
              <filter
                id="marker-rough"
                x="-15%"
                y="-15%"
                width="130%"
                height="130%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.04"
                  numOctaves="2"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="2.1"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>

            <g
              filter="url(#marker-rough)"
              fill="none"
              stroke="#FF6B6B"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* === DEVIL HORNS (framing wavy hair cleanly without obscuring face) === */}
              {/* Left horn (viewer's left) */}
              <path
                d="M 702 252 C 672 228, 654 192, 650 148 C 678 176, 700 200, 730 222"
                fill="rgba(255, 107, 107, 0.14)"
                strokeWidth="7.5"
              />
              <path
                d="M 696 242 C 680 224, 668 202, 662 174"
                strokeWidth="3.5"
              />
              <path d="M 684 226 L 705 214" strokeWidth="3.5" />
              <path d="M 672 208 L 691 197" strokeWidth="3.5" />
              <path d="M 662 189 L 679 181" strokeWidth="3.2" />

              {/* Right horn (viewer's right) */}
              <path
                d="M 880 242 C 910 218, 932 182, 938 136 C 908 164, 884 190, 850 212"
                fill="rgba(255, 107, 107, 0.14)"
                strokeWidth="7.5"
              />
              <path
                d="M 886 232 C 902 214, 916 192, 924 162"
                strokeWidth="3.5"
              />
              <path d="M 898 216 L 877 204" strokeWidth="3.5" />
              <path d="M 911 198 L 891 187" strokeWidth="3.5" />
              <path d="M 922 178 L 905 170" strokeWidth="3.2" />

              {/* === DEVIL TAIL (looping into right dark studio negative space) === */}
              <path
                d="M 1074 648 C 1134 650, 1184 628, 1196 582 C 1206 544, 1176 508, 1142 520 C 1108 532, 1114 574, 1154 572 C 1206 570, 1236 526, 1244 468"
                strokeWidth="8"
              />
              {/* Devil tail spade / arrowhead tip */}
              <path
                d="M 1248 432 C 1237 454, 1220 470, 1202 478 L 1236 483 L 1252 510 C 1256 486, 1256 458, 1248 432 Z"
                fill="#FF6B6B"
                strokeWidth="5.5"
              />

              {/* === HAND-DRAWN ZINE BURSTS & SPARKLES AROUND SILHOUETTE === */}
              {/* Left shoulder starburst rays */}
              <path d="M 556 484 L 492 448" strokeWidth="7" />
              <path d="M 544 542 L 468 536" strokeWidth="7.5" />
              <path d="M 552 602 L 486 632" strokeWidth="6.5" />
              <path d="M 578 440 L 538 386" strokeWidth="5.5" />

              {/* Right shoulder subtle burst ticks */}
              <path d="M 1018 424 L 1068 384" strokeWidth="6.5" />
              <path d="M 1044 472 L 1102 456" strokeWidth="6" />

              {/* Small hand-drawn energy lightning off left side */}
              <path d="M 484 368 L 456 360 L 468 378 L 436 378" strokeWidth="4.5" />

              {/* Playful 4-point hand-drawn sparkles */}
              <path
                d="M 580 286 L 584 304 L 602 308 L 584 312 L 580 330 L 576 312 L 558 308 L 576 304 Z"
                fill="#FF6B6B"
                strokeWidth="2.5"
              />
              <path
                d="M 1006 270 L 1010 286 L 1026 290 L 1010 294 L 1006 310 L 1002 294 L 986 290 L 1002 286 Z"
                fill="#FF6B6B"
                strokeWidth="2.2"
              />
              <path
                d="M 508 690 L 511 701 L 522 704 L 511 707 L 508 718 L 505 707 L 494 704 L 505 701 Z"
                fill="#FF6B6B"
                strokeWidth="2"
              />
              <path
                d="M 1138 374 L 1141 384 L 1151 387 L 1141 390 L 1138 400 L 1135 390 L 1125 387 L 1135 384 Z"
                fill="#FF6B6B"
                strokeWidth="2"
              />
            </g>
          </svg>

          {/* Soft vignette edges to blend studio portrait cleanly into #121212 canvas */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(to right, #121212 0%, transparent 18%, transparent 82%, #121212 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(to bottom, rgba(18,18,18,0.28) 0%, transparent 18%, transparent 62%, rgba(18,18,18,0.68) 84%, #121212 100%)',
            }}
          />
        </div>
      </div>

      {/* Giant Overlapping Centered Display Lockup */}
      <div className="relative z-10 -mt-14 sm:-mt-24 md:-mt-32 lg:-mt-40 px-4 text-center">
        <div className="mx-auto max-w-[1320px] flex flex-col items-center">
          <h1 className="outlined-display font-display uppercase tracking-[0.02em] leading-[0.88] text-[clamp(3.6rem,13vw,11rem)] select-none zine-tilt">
            Gulipalli
          </h1>
          <p className="marker-wobble font-marker text-[#FF6B6B] uppercase leading-[0.92] text-[clamp(2rem,6.4vw,5.6rem)] -mt-3 sm:-mt-6 md:-mt-8 lg:-mt-10 -rotate-[4deg] drop-shadow-[0_6px_22px_rgba(18,18,18,0.85)]">
            Shanmukeswar
          </p>
        </div>
      </div>
    </section>
  );
}
