import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '../data/company';

/**
 * Custom editorial brand-campaign poster slide for the Home Hero (Slide 1).
 * 100% original Vheejayvishw Infraa vector artwork:
 * - Left: rising structural tower crane, steel truss & foundation silhouette (warm gold/amber glow)
 * - Right: completed industrial PEB factory & modern RCC glass tower (electric sky-blue/cobalt glow)
 * - Center: VHEEJAYVISHW INFRAA crest wordmark + split opposing "BLUEPRINT DESIGN TO BUILT REALITY"
 */
export const HeroBrandPoster: React.FC = () => {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#0B3464_0%,#071F3F_55%,#041226_100%)] text-white flex flex-col justify-center">
      {/* Fine Blueprint Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(143,211,254,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(143,211,254,0.6) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)',
        }}
      />

      {/* Diagonal Radiating Light Beams (Left Gold / Right Sky Blue) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 820"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="vvBeamGold" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F3C46B" stopOpacity="0.24" />
            <stop offset="65%" stopColor="#D99A2B" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#F3C46B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="vvBeamBlue" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#45B8FC" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#0182DE" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#45B8FC" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="vvGlowGold" cx="22%" cy="68%" r="36%">
            <stop offset="0%" stopColor="#F3C46B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F3C46B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="vvGlowBlue" cx="78%" cy="64%" r="38%">
            <stop offset="0%" stopColor="#45B8FC" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#0182DE" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Floor Halos */}
        <rect width="1600" height="820" fill="url(#vvGlowGold)" />
        <rect width="1600" height="820" fill="url(#vvGlowBlue)" />

        {/* Left Warm Diagonal Rays */}
        <polygon points="0,820 0,650 560,210 640,260" fill="url(#vvBeamGold)" />
        <polygon points="0,560 0,430 500,80 565,120" fill="url(#vvBeamGold)" />
        <polygon points="0,330 0,210 380,0 445,0" fill="url(#vvBeamGold)" />

        {/* Right Cool Diagonal Rays */}
        <polygon points="1600,820 1600,650 1040,210 960,260" fill="url(#vvBeamBlue)" />
        <polygon points="1600,560 1600,430 1100,80 1035,120" fill="url(#vvBeamBlue)" />
        <polygon points="1600,330 1600,210 1220,0 1155,0" fill="url(#vvBeamBlue)" />

        {/* Center Sweeping Architectural Compass Arcs */}
        <g fill="none" strokeLinecap="round">
          <circle
            cx="800"
            cy="520"
            r="380"
            stroke="#45B8FC"
            strokeOpacity="0.14"
            strokeWidth="1.5"
            strokeDasharray="10 12"
          />
          <circle cx="800" cy="520" r="320" stroke="#F3C46B" strokeOpacity="0.12" strokeWidth="1" />
          <path
            d="M 430 700 A 410 410 0 0 1 1170 700"
            stroke="#8FD3FE"
            strokeOpacity="0.16"
            strokeWidth="2.5"
          />
          <path
            d="M 490 700 A 350 350 0 0 1 1110 700"
            stroke="#F3C46B"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
        </g>

        {/* Ground Horizon Plane */}
        <rect x="0" y="698" width="1600" height="122" fill="#030D1C" fillOpacity="0.58" />
        <line
          x1="0"
          y1="698"
          x2="1600"
          y2="698"
          stroke="#45B8FC"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
      </svg>

      {/* Left Architectural Illustration: Groundwork, Tower Crane & Structural Frame (Warm Gold Palette) */}
      <div
        data-poster-left
        aria-hidden="true"
        className="pointer-events-none absolute left-0 bottom-20 sm:bottom-[104px] w-[36%] sm:w-[32%] lg:w-[29%] max-w-[430px] opacity-90 lg:opacity-100 will-change-transform hidden sm:block"
      >
        <svg viewBox="0 0 440 430" className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="vvCraneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE1A0" />
              <stop offset="55%" stopColor="#E6A93B" />
              <stop offset="100%" stopColor="#9C6413" />
            </linearGradient>
            <linearGradient id="vvScaffoldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F3C46B" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#7A4C0C" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="vvGoldBase" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D99A2B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F3C46B" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Warm Ground Pad */}
          <rect x="0" y="388" width="400" height="8" rx="4" fill="url(#vvGoldBase)" />

          {/* Floating Engineering Symbols (Blueprint diamonds, arc, hexagon) */}
          <g className="opacity-80">
            <rect
              x="54"
              y="62"
              width="14"
              height="14"
              rx="2"
              fill="none"
              stroke="#F3C46B"
              strokeWidth="2"
              transform="rotate(45 61 69)"
            />
            <circle cx="290" cy="86" r="5" fill="#F3C46B" opacity="0.85" />
            <circle cx="236" cy="48" r="3" fill="#FFE1A0" opacity="0.7" />
            <polygon
              points="342,150 356,142 370,150 370,166 356,174 342,166"
              fill="none"
              stroke="#F3C46B"
              strokeOpacity="0.65"
              strokeWidth="1.6"
            />
            <path
              d="M 28 164 L 62 164 M 28 176 L 52 176"
              stroke="#F3C46B"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Lattice Tower Crane */}
          <g stroke="url(#vvCraneGrad)" strokeWidth="2.4" fill="none">
            {/* Mast */}
            <line x1="126" y1="90" x2="126" y2="388" strokeWidth="4" />
            <line x1="154" y1="90" x2="154" y2="388" strokeWidth="4" />
            {/* Lattice X-bracing */}
            {[95, 130, 165, 200, 235, 270, 305, 340].map((y) => (
              <React.Fragment key={y}>
                <line x1="126" y1={y} x2="154" y2={y + 35} strokeOpacity="0.85" />
                <line x1="154" y1={y} x2="126" y2={y + 35} strokeOpacity="0.85" />
                <line x1="126" y1={y + 35} x2="154" y2={y + 35} strokeOpacity="0.7" />
              </React.Fragment>
            ))}
            {/* Operator Cab */}
            <rect
              x="114"
              y="112"
              width="22"
              height="24"
              rx="2"
              fill="#0A2242"
              stroke="#F3C46B"
              strokeWidth="2"
            />
            {/* Jib Boom */}
            <polygon points="10,98 374,98 374,84 140,70 10,88" fill="none" strokeWidth="2.8" />
            {/* Apex & Suspension Cables */}
            <line x1="140" y1="36" x2="36" y2="88" strokeWidth="1.8" strokeOpacity="0.85" />
            <line x1="140" y1="36" x2="328" y2="86" strokeWidth="1.8" strokeOpacity="0.85" />
            <line x1="140" y1="36" x2="140" y2="84" strokeWidth="3" />
            {/* Counterweight */}
            <rect x="20" y="98" width="46" height="22" rx="2" fill="#E6A93B" stroke="none" />
            {/* Hook Cable & Steel Beam Payload */}
            <line x1="306" y1="98" x2="306" y2="188" stroke="#FFE1A0" strokeWidth="2" />
            <line x1="306" y1="188" x2="274" y2="210" stroke="#FFE1A0" strokeWidth="1.6" />
            <line x1="306" y1="188" x2="338" y2="210" stroke="#FFE1A0" strokeWidth="1.6" />
            <rect x="260" y="210" width="92" height="10" rx="2" fill="url(#vvCraneGrad)" stroke="none" />
          </g>

          {/* Rising RCC Column Grid Under Construction */}
          <g fill="url(#vvScaffoldGrad)">
            <rect x="204" y="254" width="16" height="134" rx="1" />
            <rect x="256" y="276" width="16" height="112" rx="1" />
            <rect x="308" y="294" width="16" height="94" rx="1" />
            <rect x="184" y="292" width="152" height="9" rx="1" />
            <rect x="184" y="336" width="152" height="9" rx="1" />
            {/* Rebar Starter Bars */}
            {[208, 214, 260, 266, 312, 318].map((rx) => (
              <line
                key={rx}
                x1={rx}
                y1={rx < 240 ? 236 : rx < 290 ? 258 : 276}
                x2={rx}
                y2={rx < 240 ? 254 : rx < 290 ? 276 : 294}
                stroke="#FFE1A0"
                strokeWidth="2"
              />
            ))}
          </g>

          {/* Foundation Stepped Footing */}
          <path d="M 38 388 L 62 356 L 176 356 L 194 388 Z" fill="#D99A2B" fillOpacity="0.82" />
          <path d="M 16 388 L 36 372 L 196 372 L 210 388 Z" fill="#A87018" fillOpacity="0.92" />
        </svg>
      </div>

      {/* Right Architectural Illustration: Completed Modern Tower & PEB Industrial Complex (Sky Blue Palette) */}
      <div
        data-poster-right
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-20 sm:bottom-[104px] w-[36%] sm:w-[32%] lg:w-[29%] max-w-[430px] opacity-90 lg:opacity-100 will-change-transform hidden sm:block"
      >
        <svg viewBox="0 0 440 430" className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="vvTowerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8FD3FE" />
              <stop offset="48%" stopColor="#0182DE" />
              <stop offset="100%" stopColor="#06346B" />
            </linearGradient>
            <linearGradient id="vvFactoryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#45B8FC" />
              <stop offset="100%" stopColor="#073468" />
            </linearGradient>
            <linearGradient id="vvBlueBase" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#45B8FC" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#45B8FC" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          {/* Glowing Blue Ground Pad */}
          <rect x="40" y="388" width="400" height="8" rx="4" fill="url(#vvBlueBase)" />

          {/* Floating Blueprint Spark Accents */}
          <g>
            <circle cx="102" cy="112" r="4.5" fill="#8FD3FE" opacity="0.85" />
            <rect
              x="166"
              y="64"
              width="14"
              height="14"
              rx="2"
              fill="none"
              stroke="#45B8FC"
              strokeWidth="2"
              transform="rotate(45 173 71)"
            />
            <polygon
              points="76,184 90,176 104,184 104,200 90,208 76,200"
              fill="none"
              stroke="#8FD3FE"
              strokeOpacity="0.65"
              strokeWidth="1.6"
            />
            <circle cx="232" cy="46" r="3" fill="#45B8FC" opacity="0.8" />
            <path
              d="M 380 86 L 414 86 M 392 98 L 414 98"
              stroke="#8FD3FE"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Tall Modern Multi-Storey RCC & Glass Tower */}
          <g>
            {/* Side Wing */}
            <rect x="268" y="138" width="70" height="250" rx="2" fill="#0B3B6E" />
            {/* Main Tower Facade */}
            <rect x="296" y="74" width="114" height="314" rx="3" fill="url(#vvTowerGrad)" />
            {/* Architectural Crown */}
            <path d="M 296 74 L 410 42 L 410 74 Z" fill="#8FD3FE" fillOpacity="0.85" />
            {/* Illuminated Window Grid */}
            {[96, 122, 148, 174, 200, 226, 252, 278, 304, 330].map((wy) => (
              <g key={wy}>
                {[310, 332, 354, 376].map((wx, cIdx) => (
                  <rect
                    key={wx}
                    x={wx}
                    y={wy}
                    width="15"
                    height="16"
                    rx="1"
                    fill={
                      (wy + cIdx * 3) % 5 === 0
                        ? '#FFE4A8'
                        : cIdx % 2 === 0
                        ? '#E0F4FF'
                        : '#08274B'
                    }
                    fillOpacity={(wy + cIdx * 3) % 5 === 0 ? 0.92 : 0.72}
                  />
                ))}
              </g>
            ))}
          </g>

          {/* Completed Wide-Span PEB Industrial Shed / Factory */}
          <g>
            <polygon points="86,282 192,240 298,282 298,388 86,388" fill="url(#vvFactoryGrad)" />
            {/* Crisp Steel Roof Ridge & Skylight */}
            <polyline
              points="76,286 192,238 308,286"
              fill="none"
              stroke="#E0F4FF"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Cladding Ribs */}
            {[114, 140, 166, 192, 218, 244, 270].map((fx) => (
              <line
                key={fx}
                x1={fx}
                y1={284}
                x2={fx}
                y2={388}
                stroke="#072B52"
                strokeOpacity="0.28"
                strokeWidth="2"
              />
            ))}
            {/* Rolling Loading Bay Doors */}
            <rect x="112" y="330" width="44" height="58" rx="1" fill="#062244" />
            <rect x="172" y="330" width="44" height="58" rx="1" fill="#062244" />
            <rect x="232" y="330" width="44" height="58" rx="1" fill="#062244" />
            {/* Dock Canopy */}
            <rect x="102" y="320" width="184" height="8" rx="2" fill="#8FD3FE" />
            {/* High-Bay Clerestory Lights */}
            <rect x="114" y="290" width="156" height="10" rx="2" fill="#FFE4A8" fillOpacity="0.88" />
          </g>
        </svg>
      </div>

      {/* Centerpiece Brand Crest + Split Opposing Headline */}
      <div className="relative z-40 mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12 pb-24 sm:pb-28 pt-4 text-center flex flex-col items-center">
        {/* Top Project / Company Emblem Lockup */}
        <div data-poster-crest className="mb-6 sm:mb-8 flex flex-col items-center will-change-transform">
          <span className="text-[11px] sm:text-[12.5px] font-semibold uppercase tracking-[0.42em] text-[#8FD3FE]/95">
            {COMPANY.legalName.split(' ')[0]}
          </span>
          <div className="mt-1 flex items-center justify-center gap-2.5 sm:gap-3.5">
            <span className="h-[1.5px] w-7 sm:w-10 bg-gradient-to-r from-transparent to-[#F3C46B]" />
            <span className="inline-flex items-center gap-2.5 font-extrabold text-[clamp(2.05rem,4.6vw,3.9rem)] leading-none tracking-[0.06em] text-white">
              <span>INF</span>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full border-2 border-[#F3C46B]/85 bg-[#0A274A]/80 shadow-[0_0_24px_rgba(243,196,107,0.32)]"
              >
                <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-7 sm:h-7" fill="none">
                  <path d="M16 4 L27 25 H5 L16 4 Z" stroke="#F3C46B" strokeWidth="2.2" />
                  <path d="M16 10 L22 25 M16 10 L10 25" stroke="#45B8FC" strokeWidth="1.6" />
                  <line x1="11" y1="19" x2="21" y2="19" stroke="#F3C46B" strokeWidth="1.6" />
                </svg>
              </span>
              <span>RAA</span>
            </span>
            <span className="h-[1.5px] w-7 sm:w-10 bg-gradient-to-l from-transparent to-[#45B8FC]" />
          </div>
          <span className="mt-2 text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.34em] text-[#D7E8F8]/90">
            Civil &amp; Industrial Builders · Pune
          </span>
        </div>

        {/* Split Opposing Poster Tagline: LEFT (Gold)  TO  RIGHT (Sky-Blue) */}
        <h1 className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5 md:gap-7 font-extrabold uppercase leading-[1.03] tracking-[0.02em]">
          <span
            data-poster-tag-left
            className="text-center sm:text-right text-[clamp(1.9rem,3.6vw,3.3rem)] text-[#F3C46B] drop-shadow-[0_6px_24px_rgba(243,196,107,0.22)] will-change-transform"
          >
            <span className="block">Blueprint</span>
            <span className="block">Design</span>
          </span>

          <span
            data-poster-to
            className="inline-flex items-center justify-center px-3 py-1 rounded-full border border-white/25 bg-white/8 text-[12px] sm:text-[14px] font-semibold tracking-[0.22em] text-white/95 will-change-transform"
          >
            TO
          </span>

          <span
            data-poster-tag-right
            className="text-center sm:text-left text-[clamp(1.9rem,3.6vw,3.3rem)] text-[#45B8FC] drop-shadow-[0_6px_24px_rgba(69,184,252,0.26)] will-change-transform"
          >
            <span className="block">Built</span>
            <span className="block">Reality</span>
          </span>
        </h1>

        {/* Concise Crisp Tagline Subtitle */}
        <p
          data-poster-sub
          className="mt-5 sm:mt-6 max-w-2xl text-[14.5px] sm:text-[17px] md:text-[18.5px] font-normal tracking-[0.02em] text-[#E6F1FC]/92 will-change-transform"
        >
          Industrial Construction &middot; RCC &amp; Civil Works &middot; Heavy Steel Fabrication
        </p>

        {/* Minimal Action Buttons */}
        <div
          data-poster-ctas
          className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto will-change-transform"
        >
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 bg-[#0182DE] hover:bg-[#45B8FC] hover:text-[#041226] text-white px-7 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] transition-all duration-300 rounded-full shadow-[0_14px_32px_-10px_rgba(69,184,252,0.55)] hover:-translate-y-0.5"
          >
            Explore Projects
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-[#F3C46B] border border-white/30 hover:border-[#F3C46B] text-white hover:text-[#041226] backdrop-blur-md px-7 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] transition-all duration-300 rounded-full hover:-translate-y-0.5"
          >
            Request a Quote
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};
