import { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

const HERO_IMAGE =
  '/src/assets/images/hcmc_digital_health_editorial_1795681615122.jpg';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function MotionInfographic() {
  const [globalReplay, setGlobalReplay] = useState(0);
  const [cardReplay, setCardReplay] = useState<[number, number, number, number]>([
    0, 0, 0, 0,
  ]);
  const [imgFailed, setImgFailed] = useState(false);

  const handleReplayAll = () => {
    setGlobalReplay((k) => k + 1);
  };

  const handleReplayCard = (index: 0 | 1 | 2 | 3) => {
    setCardReplay((prev) => {
      const next = [...prev] as [number, number, number, number];
      next[index] += 1;
      return next;
    });
  };

  const key0 = globalReplay * 100 + cardReplay[0];
  const key1 = globalReplay * 100 + cardReplay[1];
  const key2 = globalReplay * 100 + cardReplay[2];
  const key3 = globalReplay * 100 + cardReplay[3];

  return (
    <div className="min-h-screen w-full bg-slate-100 px-4 py-5 sm:px-8 sm:py-8 flex items-center justify-center">
      <motion.article
        key={`frame-${globalReplay}`}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className="w-full max-w-[1320px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        {/* TOP MASTHEAD — EXACT TITLE ONLY + SUBTLE ARCHITECTURAL VISUAL BACKDROP */}
        <header className="relative overflow-hidden bg-[#0284C7] px-7 py-9 sm:px-12 sm:py-11">
          {!imgFailed && (
            <img
              src={HERO_IMAGE}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-22 mix-blend-luminosity"
            />
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0369A1] via-[#0284C7]/90 to-[#0EA5E9]/72"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-start justify-between gap-6">
            <div className="max-w-4xl">
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="font-display text-2xl font-extrabold leading-[1.18] tracking-[0.075em] text-white text-balance sm:text-4xl lg:text-[2.75rem]"
              >
                Tiến độ khám sức khỏe định kỳ và lập Sổ sức khỏe điện tử
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: EASE_OUT_EXPO }}
                className="mt-5 h-1 w-32 origin-left rounded-full bg-sky-200"
                aria-hidden="true"
              />
            </div>

            {/* Icon-only Replay Control (Zero extra text) */}
            <button
              type="button"
              onClick={handleReplayAll}
              aria-label="Phát lại hiệu ứng đồ họa động"
              title="Phát lại hiệu ứng"
              className="no-print flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 transition-colors duration-150 hover:bg-white/20 hover:text-white active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* 2x2 KINETIC DATA GRID — EXACT VERBATIM TEXT, NUMBERS EMPHASIZED & ANIMATED */}
        <section
          aria-label="Tiến độ khám sức khỏe định kỳ và lập Sổ sức khỏe điện tử"
          className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-2 lg:divide-y-0"
        >
          {/* ITEM 1: 9.985.358 người (đạt 78,1% dân số) đã được khám sức khỏe, khám sàng lọc định kỳ miễn phí. */}
          <motion.div
            key={`card-0-${key0}`}
            role="button"
            tabIndex={0}
            onClick={() => handleReplayCard(0)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleReplayCard(0);
              }
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="group relative flex flex-col justify-between p-7 sm:p-10 lg:border-r lg:border-b lg:border-slate-200 transition-colors duration-150 hover:bg-slate-50/70 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700"
          >
            <div>
              {/* Giant Rolling Number + Unit */}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <AnimatedCounter
                  target={9985358}
                  decimals={0}
                  duration={1850}
                  delay={180}
                  replayKey={key0}
                  className="font-display text-5xl font-extrabold tracking-tight text-[#0B2545] sm:text-6xl xl:text-[4rem]"
                />
                <span className="font-display text-xl font-bold text-slate-700 sm:text-2xl">
                  người
                </span>
              </div>

              {/* Emphasized 78,1% Counter + Animated Coverage Bar */}
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-display text-lg font-semibold text-slate-700 sm:text-xl">
                  (đạt{' '}
                  <AnimatedCounter
                    target={78.1}
                    decimals={1}
                    duration={1750}
                    delay={260}
                    suffix="%"
                    replayKey={key0}
                    className="font-extrabold text-[#0D9488] text-2xl sm:text-3xl"
                  />{' '}
                  dân số)
                </span>
              </div>

              {/* Animated 100-unit Coverage Matrix (25 x 4) */}
              <div
                className="mt-6 grid grid-cols-[repeat(25,minmax(0,1fr))] gap-1"
                aria-hidden="true"
              >
                {Array.from({ length: 100 }, (_, i) => {
                  const isFilled = i < 78;
                  const isPartial = i === 78;
                  return (
                    <motion.div
                      key={i}
                      initial={{ scale: 0.4, opacity: 0.25 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.22,
                        delay: 0.22 + i * 0.012,
                        ease: EASE_OUT_EXPO,
                      }}
                      className={`h-2.5 w-full rounded-[2px] ${
                        isFilled
                          ? 'bg-[#0D9488]'
                          : isPartial
                            ? 'bg-gradient-to-r from-[#0D9488] from-25% to-slate-200 to-25%'
                            : 'bg-slate-200'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <p className="mt-6 text-base font-medium leading-relaxed text-slate-700 sm:text-lg">
              đã được khám sức khỏe, khám sàng lọc định kỳ miễn phí
            </p>
          </motion.div>

          {/* ITEM 2: 100% bệnh viện đã triển khai bệnh án điện tử. */}
          <motion.div
            key={`card-1-${key1}`}
            role="button"
            tabIndex={0}
            onClick={() => handleReplayCard(1)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleReplayCard(1);
              }
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: EASE_OUT_EXPO }}
            className="group relative flex flex-col justify-between p-7 sm:p-10 lg:border-b lg:border-slate-200 transition-colors duration-150 hover:bg-slate-50/70 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <AnimatedCounter
                  target={100}
                  decimals={0}
                  duration={1550}
                  delay={320}
                  suffix="%"
                  replayKey={key1}
                  className="font-display text-6xl font-extrabold tracking-tight text-[#0F766E] sm:text-7xl xl:text-[4.75rem]"
                />
              </div>

              {/* Precision Animated 360° SVG Ring + Custom Animated EMR Icon */}
              <div className="relative h-36 w-36 shrink-0 sm:h-40 sm:w-40" aria-hidden="true">
                {/* Subtle completion pulse ripple */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: [0.94, 1.12], opacity: [0.38, 0] }}
                  transition={{ duration: 0.85, delay: 1.85, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full border-2 border-[#0F766E]"
                />

                <svg viewBox="0 0 140 140" className="h-full w-full">
                  {/* Outer 100% Progress Track & Animated Ring */}
                  <g transform="rotate(-90 70 70)">
                    <circle
                      cx="70"
                      cy="70"
                      r="63"
                      fill="#F8FAFC"
                      stroke="#E2E8F0"
                      strokeWidth="6"
                    />
                    <motion.circle
                      cx="70"
                      cy="70"
                      r="63"
                      fill="none"
                      stroke="#0F766E"
                      strokeWidth="6"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 1.55,
                        delay: 0.32,
                        ease: EASE_OUT_EXPO,
                      }}
                    />
                  </g>

                  {/* Custom Flat-Vector Electronic Medical Record (EMR) Icon */}
                  <motion.g
                    initial={{ opacity: 0, scale: 0.86 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.45,
                      ease: EASE_OUT_EXPO,
                    }}
                    style={{ transformOrigin: '70px 70px' }}
                  >
                    {/* Monitor Stand Neck & Base */}
                    <path d="M60 95 L80 95 L83 105 L57 105 Z" fill="#CBD5E1" />
                    <rect x="49" y="104" width="42" height="5" rx="2.5" fill="#E2E8F0" />

                    {/* Monitor Outer Bezel */}
                    <rect x="27" y="42" width="86" height="55" rx="5" fill="#E2E8F0" />
                    {/* Bright Sky-Blue Monitor Screen */}
                    <rect x="32" y="47" width="76" height="42" rx="2" fill="#38A3F1" />
                    {/* Diagonal Screen Gloss Reflection */}
                    <polygon
                      points="32,47 72,47 44,89 32,89"
                      fill="#60B8F7"
                      opacity="0.65"
                    />

                    {/* Elevated Electronic Medical Record Window */}
                    <motion.g
                      initial={{ y: 7, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.68,
                        ease: EASE_OUT_EXPO,
                      }}
                    >
                      {/* Subtle window drop shadow */}
                      <rect
                        x="45"
                        y="32"
                        width="50"
                        height="56"
                        rx="4.5"
                        fill="#0369A1"
                        opacity="0.16"
                        transform="translate(0 2)"
                      />
                      {/* White EMR Document Card */}
                      <rect
                        x="45"
                        y="31"
                        width="50"
                        height="56"
                        rx="4.5"
                        fill="#FFFFFF"
                        stroke="#CBD5E1"
                        strokeWidth="1.2"
                      />
                      {/* Top Blue Window Header */}
                      <path
                        d="M45 35.5 C45 33 47 31 49.5 31 L90.5 31 C93 31 95 33 95 35.5 L95 38 L45 38 Z"
                        fill="#38A3F1"
                      />
                      {/* 3 Window Control Dots */}
                      <circle cx="50" cy="34.5" r="1.3" fill="#FFFFFF" />
                      <circle cx="54.5" cy="34.5" r="1.3" fill="#FFFFFF" />
                      <circle cx="59" cy="34.5" r="1.3" fill="#FFFFFF" />

                      {/* Patient Avatar Silhouette (Top Left) */}
                      <circle cx="58.5" cy="46.5" r="4.8" fill="#CBD5E1" />
                      <path
                        d="M50.5 58 C50.5 53.8 54 52 58.5 52 C63 52 66.5 53.8 66.5 58 Z"
                        fill="#CBD5E1"
                      />

                      {/* Green Medical Cross Emblem (Top Right) */}
                      <motion.g
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: 1.05,
                          ease: EASE_OUT_EXPO,
                        }}
                        style={{ transformOrigin: '80px 49.5px' }}
                      >
                        <circle
                          cx="80"
                          cy="49.5"
                          r="8"
                          fill="#FFFFFF"
                          stroke="#84CC16"
                          strokeWidth="2.2"
                        />
                        <rect x="78.3" y="44.8" width="3.4" height="9.4" rx="0.8" fill="#84CC16" />
                        <rect x="75.3" y="47.8" width="9.4" height="3.4" rx="0.8" fill="#84CC16" />
                      </motion.g>

                      {/* Animated Record Data Lines */}
                      <motion.rect
                        x="50.5"
                        y="62"
                        width="38"
                        height="3.2"
                        rx="1"
                        fill="#CBD5E1"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.35, delay: 1.15, ease: EASE_OUT_EXPO }}
                        style={{ transformOrigin: '50.5px 63.6px' }}
                      />
                      <motion.rect
                        x="50.5"
                        y="68"
                        width="38"
                        height="3.2"
                        rx="1"
                        fill="#CBD5E1"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.35, delay: 1.28, ease: EASE_OUT_EXPO }}
                        style={{ transformOrigin: '50.5px 69.6px' }}
                      />
                      <motion.rect
                        x="50.5"
                        y="74"
                        width="38"
                        height="3.2"
                        rx="1"
                        fill="#CBD5E1"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.35, delay: 1.4, ease: EASE_OUT_EXPO }}
                        style={{ transformOrigin: '50.5px 75.6px' }}
                      />
                      <motion.rect
                        x="50.5"
                        y="80"
                        width="21"
                        height="3.2"
                        rx="1"
                        fill="#CBD5E1"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3, delay: 1.5, ease: EASE_OUT_EXPO }}
                        style={{ transformOrigin: '50.5px 81.6px' }}
                      />
                      {/* Bottom-Right Green Confirm Pill */}
                      <motion.rect
                        x="76.5"
                        y="78.8"
                        width="12"
                        height="5.4"
                        rx="2.2"
                        fill="#A3CC39"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.35, delay: 1.6, ease: EASE_OUT_EXPO }}
                        style={{ transformOrigin: '82.5px 81.5px' }}
                      />
                    </motion.g>
                  </motion.g>
                </svg>
              </div>
            </div>

            <p className="mt-6 text-lg font-medium leading-relaxed text-slate-700 sm:text-xl">
              bệnh viện đã triển khai bệnh án điện tử
            </p>
          </motion.div>

          {/* ITEM 3: Khoảng 7,6 triệu người được đồng bộ dữ liệu sức khỏe trên nền tảng quản lý sức khỏe cộng đồng */}
          <motion.div
            key={`card-2-${key2}`}
            role="button"
            tabIndex={0}
            onClick={() => handleReplayCard(2)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleReplayCard(2);
              }
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: EASE_OUT_EXPO }}
            className="group relative flex flex-col justify-between p-7 sm:p-10 lg:border-r lg:border-slate-200 transition-colors duration-150 hover:bg-slate-50/70 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700"
          >
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-display text-xl font-bold text-slate-500 sm:text-2xl">
                  Khoảng
                </span>
                <AnimatedCounter
                  target={7.6}
                  decimals={1}
                  duration={1650}
                  delay={480}
                  replayKey={key2}
                  className="font-display text-5xl font-extrabold tracking-tight text-[#0D9488] sm:text-6xl xl:text-[4.25rem]"
                />
                <span className="font-display text-2xl font-bold text-[#0D9488] sm:text-3xl">
                  triệu
                </span>
                <span className="font-display text-xl font-bold text-slate-700 sm:text-2xl">
                  người
                </span>
              </div>

              {/* Animated Synchronized Proportional Data-Stream Graphic */}
              <div className="mt-7 space-y-2.5" aria-hidden="true">
                <div className="relative h-4 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 0.761 }}
                    transition={{
                      duration: 1.65,
                      delay: 0.48,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="relative h-full w-full origin-left overflow-hidden rounded-full bg-gradient-to-r from-[#0B2545] via-[#0F766E] to-[#0D9488]"
                  >
                    {/* Subtle continuous light shimmer across synced stream */}
                    <motion.div
                      initial={{ x: '-100%' }}
                      animate={{ x: '220%' }}
                      transition={{
                        duration: 2.2,
                        delay: 2.1,
                        repeat: Infinity,
                        repeatDelay: 2.6,
                        ease: 'easeInOut',
                      }}
                      className="h-full w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />
                  </motion.div>
                </div>

                {/* Synchronized geometric equalizer bars */}
                <svg
                  viewBox="0 0 320 24"
                  className="h-6 w-full"
                  preserveAspectRatio="none"
                >
                  {[9, 14, 11, 18, 22, 16, 20, 24, 18, 21, 15, 19, 23, 17, 13, 10].map(
                    (h, idx) => (
                      <motion.rect
                        key={idx}
                        x={idx * 20}
                        y={24 - h}
                        width={14}
                        height={h}
                        rx={2}
                        fill={idx < 12 ? '#0D9488' : '#E2E8F0'}
                        fillOpacity={idx < 12 ? 0.78 : 1}
                        initial={{ scaleY: 0.15, opacity: 0.2 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.55 + idx * 0.06,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="origin-bottom"
                      />
                    ),
                  )}
                </svg>
              </div>
            </div>

            <p className="mt-6 text-base font-medium leading-relaxed text-slate-700 sm:text-lg">
              được đồng bộ dữ liệu sức khỏe trên nền tảng quản lý sức khỏe cộng đồng
            </p>
          </motion.div>

          {/* ITEM 4: Hơn 3,5 triệu Sổ sức khỏe điện tử liên thông trên VneID. */}
          <motion.div
            key={`card-3-${key3}`}
            role="button"
            tabIndex={0}
            onClick={() => handleReplayCard(3)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleReplayCard(3);
              }
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.54, ease: EASE_OUT_EXPO }}
            className="group relative flex flex-col justify-between p-7 sm:p-10 transition-colors duration-150 hover:bg-slate-50/70 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700"
          >
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-display text-xl font-bold text-slate-500 sm:text-2xl">
                  Hơn
                </span>
                <AnimatedCounter
                  target={3.5}
                  decimals={1}
                  duration={1550}
                  delay={640}
                  replayKey={key3}
                  className="font-display text-5xl font-extrabold tracking-tight text-[#1D4ED8] sm:text-6xl xl:text-[4.25rem]"
                />
                <span className="font-display text-2xl font-bold text-[#1D4ED8] sm:text-3xl">
                  triệu
                </span>
              </div>

              {/* Animated Linked-Nodes & Proportional Bar Graphic */}
              <div className="mt-7" aria-hidden="true">
                <svg
                  viewBox="0 0 420 52"
                  className="h-12 w-full overflow-visible"
                  fill="none"
                >
                  {/* Base track */}
                  <line
                    x1="12"
                    y1="26"
                    x2="408"
                    y2="26"
                    stroke="#E2E8F0"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  {/* Animated cobalt connection line */}
                  <motion.path
                    d="M 12 26 L 144 26 L 276 26 L 408 26"
                    stroke="#1D4ED8"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 1.5,
                      delay: 0.68,
                      ease: EASE_OUT_EXPO,
                    }}
                  />
                  {/* 4 Connected Nodes lighting up along the path */}
                  {[12, 144, 276, 408].map((cx, idx) => (
                    <g key={cx}>
                      <motion.circle
                        cx={cx}
                        cy={26}
                        r={12}
                        fill="#DBEAFE"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.72 + idx * 0.32,
                          ease: EASE_OUT_EXPO,
                        }}
                      />
                      <motion.circle
                        cx={cx}
                        cy={26}
                        r={6}
                        fill="#1D4ED8"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.76 + idx * 0.32,
                          ease: EASE_OUT_EXPO,
                        }}
                      />
                    </g>
                  ))}
                  {/* Moving light packet */}
                  <motion.circle
                    cy={26}
                    r={4}
                    fill="#93C5FD"
                    initial={{ cx: 12, opacity: 0 }}
                    animate={{ cx: [12, 408], opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 2.0,
                      delay: 2.2,
                      repeat: Infinity,
                      repeatDelay: 2.4,
                      ease: 'easeInOut',
                    }}
                  />
                </svg>
              </div>
            </div>

            <p className="mt-6 text-base font-medium leading-relaxed text-slate-700 sm:text-lg">
              Sổ sức khỏe điện tử liên thông trên VneID
            </p>
          </motion.div>
        </section>

        {/* FOOTER — EXACT VERBATIM SOURCE ATTRIBUTION ONLY */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="border-t border-slate-200 bg-slate-50 px-7 py-5 sm:px-12"
        >
          <p className="font-sans text-sm font-normal italic text-slate-500">
            (Nguồn: Sở Y tế TPHCM. Số liệu tính đến ngày 23-11-2026)
          </p>
        </motion.footer>
      </motion.article>
    </div>
  );
}
