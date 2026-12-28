import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ProjectAnimatedLogoProps {
  projectId: string;
  compact?: boolean;
}

export const ProjectAnimatedLogo: React.FC<ProjectAnimatedLogoProps> = ({
  projectId,
  compact = false,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const sizeClass = compact ? 'h-full w-full' : 'h-full w-full';

  switch (projectId) {
    case 'mnaaa':
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#F4F5F7] text-slate-900 select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="MNAAA animated logo"
          >
            {/* Outer Architectural Diamond */}
            <motion.polygon
              points="110,16 138,44 110,72 82,44"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1.4"
              animate={prefersReducedMotion ? {} : { scale: [0.95, 1.05, 0.95], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 44px' }}
            />

            {/* Layered Geometric Apex Monogram */}
            <motion.path
              d="M92 58 L110 26 L128 58"
              fill="none"
              stroke="#0F172A"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={prefersReducedMotion ? {} : { y: [1.5, -1.5, 1.5] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M100 58 L110 40 L120 58"
              fill="none"
              stroke="#1E3A8A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={prefersReducedMotion ? {} : { y: [-1, 1.5, -1], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Animated Base Horizon Line */}
            <motion.line
              x1="88"
              y1="62"
              x2="132"
              y2="62"
              stroke="#1E3A8A"
              strokeWidth="1.6"
              strokeLinecap="round"
              animate={prefersReducedMotion ? {} : { scaleX: [0.65, 1, 0.65] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 62px' }}
            />

            {/* Wordmark */}
            <text
              x="110"
              y="95"
              textAnchor="middle"
              className="font-display"
              fill="#0F172A"
              fontSize="14.5"
              fontWeight="700"
              letterSpacing="5"
            >
              MNAAA
            </text>
            <text
              x="110"
              y="109"
              textAnchor="middle"
              fill="#1E3A8A"
              fontSize="7.5"
              fontWeight="600"
              letterSpacing="3"
            >
              FRESH WEB BUILD
            </text>
          </svg>
        </div>
      );

    case 'mnastudio':
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#0E1015] text-slate-100 select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="MNA Studio animated logo"
          >
            {/* Studio Viewfinder Corner Brackets */}
            <motion.g
              animate={prefersReducedMotion ? {} : { scale: [0.96, 1.04, 0.96], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 45px' }}
            >
              <path d="M84 31 L84 22 L93 22" fill="none" stroke="#818CF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M127 22 L136 22 L136 31" fill="none" stroke="#818CF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M84 59 L84 68 L93 68" fill="none" stroke="#818CF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M127 68 L136 68 L136 59" fill="none" stroke="#818CF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>

            {/* Minimalist M Monogram */}
            <motion.path
              d="M94 56 L94 34 L110 49 L126 34 L126 56"
              fill="none"
              stroke="#F8FAFC"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="96"
              animate={prefersReducedMotion ? {} : { strokeDashoffset: [96, 0, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
            />

            {/* Subtle Center Studio Dot */}
            <motion.circle
              cx="110"
              cy="34"
              r="2.4"
              fill="#818CF8"
              animate={prefersReducedMotion ? {} : { scale: [0.7, 1.25, 0.7], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 34px' }}
            />

            {/* Wordmark */}
            <text
              x="110"
              y="95"
              textAnchor="middle"
              className="font-display"
              fill="#F8FAFC"
              fontSize="14"
              fontWeight="700"
              letterSpacing="3.8"
            >
              MNA STUDIO
            </text>
            <text
              x="110"
              y="109"
              textAnchor="middle"
              fill="#A5B4FC"
              fontSize="7.3"
              fontWeight="600"
              letterSpacing="2.8"
            >
              CREATIVE &amp; WEB STUDIO
            </text>
          </svg>
        </div>
      );

    case 'codexam':
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#0F172A] text-slate-100 select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="Codexam animated logo"
          >
            {/* Outer Workspace Frame */}
            <motion.rect
              x="74"
              y="22"
              width="72"
              height="48"
              rx="8"
              fill="#1E293B"
              stroke="#334155"
              strokeWidth="1.5"
              animate={prefersReducedMotion ? {} : { scale: [0.99, 1.015, 0.99] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 46px' }}
            />

            {/* Animated Code Brackets < /> */}
            <motion.path
              d="M95 39 L86 46 L95 53"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={prefersReducedMotion ? {} : { x: [0, -2.5, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M125 39 L134 46 L125 53"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={prefersReducedMotion ? {} : { x: [0, 2.5, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Slash & Blinking Cursor */}
            <line x1="113" y1="36" x2="105" y2="56" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
            <motion.rect
              x="116"
              y="38"
              width="2.4"
              height="16"
              rx="1"
              fill="#F8FAFC"
              animate={prefersReducedMotion ? {} : { opacity: [1, 0.15, 1] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Wordmark */}
            <text
              x="110"
              y="95"
              textAnchor="middle"
              className="font-display"
              fill="#F8FAFC"
              fontSize="14"
              fontWeight="700"
              letterSpacing="4"
            >
              CODEXAM
            </text>
            <text
              x="110"
              y="109"
              textAnchor="middle"
              fill="#38BDF8"
              fontSize="7.5"
              fontWeight="600"
              letterSpacing="3"
            >
              CODING &amp; EXAMS
            </text>
          </svg>
        </div>
      );

    case 'gearvault':
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#14181F] text-slate-100 select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="GearVault university project animated logo"
          >
            {/* Outer Precision Gear Ring */}
            <motion.circle
              cx="110"
              cy="45"
              r="25"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="3"
              strokeDasharray="6 5"
              animate={prefersReducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '110px 45px' }}
            />

            {/* Inner Vault Dial */}
            <circle cx="110" cy="45" r="18" fill="#1E2430" stroke="#475569" strokeWidth="1.5" />

            {/* Vault Lock Handle */}
            <motion.g
              animate={prefersReducedMotion ? {} : { rotate: [0, 45, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 45px' }}
            >
              <line x1="110" y1="34" x2="110" y2="56" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="99" y1="45" x2="121" y2="45" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="110" cy="45" r="4" fill="#F59E0B" />
            </motion.g>

            {/* Wordmark */}
            <text
              x="110"
              y="95"
              textAnchor="middle"
              className="font-display"
              fill="#F8FAFC"
              fontSize="14"
              fontWeight="700"
              letterSpacing="3.5"
            >
              GEARVAULT
            </text>
            <text
              x="110"
              y="109"
              textAnchor="middle"
              fill="#FBBF24"
              fontSize="7.2"
              fontWeight="600"
              letterSpacing="2.4"
            >
              FAST-NUCES · SE-B GROUP 08
            </text>
          </svg>
        </div>
      );

    case 'obees-saloon':
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#F7F5F0] text-zinc-900 select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="Obee's Saloon animated logo"
          >
            {/* Outer breathing mirror halo */}
            <motion.circle
              cx="110"
              cy="46"
              r="28"
              fill="none"
              stroke="#B48A5A"
              strokeWidth="1.5"
              strokeDasharray="176"
              initial={prefersReducedMotion ? false : { strokeDashoffset: 176, opacity: 0.4 }}
              animate={
                prefersReducedMotion
                  ? { strokeDashoffset: 0, opacity: 1 }
                  : {
                      strokeDashoffset: [176, 0, 0],
                      opacity: [0.4, 1, 0.75, 1],
                      scale: [0.98, 1.02, 0.98],
                    }
              }
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 46px' }}
            />

            {/* Minimalist Scissor Blades */}
            <motion.g
              animate={prefersReducedMotion ? {} : { rotate: [0, -7, 0, 5, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 46px' }}
            >
              <line x1="97" y1="34" x2="123" y2="58" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="123" y1="34" x2="97" y2="58" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="95" cy="60" r="3.5" fill="none" stroke="#18181B" strokeWidth="1.5" />
              <circle cx="125" cy="60" r="3.5" fill="none" stroke="#18181B" strokeWidth="1.5" />
              <circle cx="110" cy="46" r="1.6" fill="#B48A5A" />
            </motion.g>

            {/* Wordmark */}
            <text
              x="110"
              y="96"
              textAnchor="middle"
              className="font-display"
              fill="#18181B"
              fontSize="14"
              fontWeight="700"
              letterSpacing="4"
            >
              OBEE’S
            </text>
            <text
              x="110"
              y="110"
              textAnchor="middle"
              fill="#71717A"
              fontSize="7.5"
              fontWeight="500"
              letterSpacing="3.5"
            >
              SALOON
            </text>
          </svg>
        </div>
      );

    case 'ujs-saloon':
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#141417] text-zinc-100 select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="UJ's Saloon animated logo"
          >
            {/* Rotating Geometric Crest */}
            <motion.circle
              cx="110"
              cy="46"
              r="28"
              fill="none"
              stroke="#3F3F46"
              strokeWidth="1.2"
              strokeDasharray="6 4"
              animate={prefersReducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '110px 46px' }}
            />
            <motion.rect
              x="91"
              y="27"
              width="38"
              height="38"
              rx="6"
              fill="none"
              stroke="#D4D4D8"
              strokeWidth="1.4"
              animate={prefersReducedMotion ? {} : { scale: [1, 1.04, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 46px' }}
            />

            {/* Monogram UJ */}
            <text
              x="110"
              y="52"
              textAnchor="middle"
              className="font-display"
              fill="#FAFAFA"
              fontSize="17"
              fontWeight="700"
              letterSpacing="1.5"
            >
              UJ
            </text>

            {/* Wordmark */}
            <text
              x="110"
              y="96"
              textAnchor="middle"
              className="font-display"
              fill="#FAFAFA"
              fontSize="14"
              fontWeight="700"
              letterSpacing="4"
            >
              UJ’S SALOON
            </text>
            <text
              x="110"
              y="110"
              textAnchor="middle"
              fill="#A1A1AA"
              fontSize="7.5"
              fontWeight="500"
              letterSpacing="3"
            >
              HAIR &amp; STYLING STUDIO
            </text>
          </svg>
        </div>
      );

    case 'chees-o-clock':
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#FBF6EC] text-stone-900 select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="Chees O'Clock Restaurant animated logo"
          >
            {/* Outer Clock Dial */}
            <circle cx="110" cy="46" r="26" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
            {/* 12, 3, 6, 9 tick marks */}
            <line x1="110" y1="23" x2="110" y2="27" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="133" y1="46" x2="129" y2="46" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="110" y1="69" x2="110" y2="65" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="87" y1="46" x2="91" y2="46" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" />

            {/* Hour hand */}
            <line x1="110" y1="46" x2="119" y2="41" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" />

            {/* Animated Minute Hand */}
            <motion.line
              x1="110"
              y1="46"
              x2="110"
              y2="29"
              stroke="#B45309"
              strokeWidth="1.8"
              strokeLinecap="round"
              animate={prefersReducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '110px 46px' }}
            />
            <circle cx="110" cy="46" r="2.3" fill="#1C1917" />

            {/* Wordmark */}
            <text
              x="110"
              y="95"
              textAnchor="middle"
              className="font-display"
              fill="#1C1917"
              fontSize="13.5"
              fontWeight="700"
              letterSpacing="2.5"
            >
              CHEES O’CLOCK
            </text>
            <text
              x="110"
              y="109"
              textAnchor="middle"
              fill="#92400E"
              fontSize="7.5"
              fontWeight="500"
              letterSpacing="3"
            >
              DINING &amp; KITCHEN
            </text>
          </svg>
        </div>
      );

    case 'dentist-clinic':
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#F2F7FB] text-slate-900 select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="The Dentist Clinic animated logo"
          >
            {/* Subtle Breathing Halo */}
            <motion.circle
              cx="110"
              cy="45"
              r="28"
              fill="none"
              stroke="#BFDBFE"
              strokeWidth="1.4"
              animate={prefersReducedMotion ? {} : { scale: [0.95, 1.05, 0.95], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 45px' }}
            />

            {/* Minimalist Tooth Outline with Stroke Animation */}
            <motion.path
              d="M96 36 C96 28, 104 27, 110 31 C116 27, 124 28, 124 36 C124 44, 121 50, 119 59 C118 63, 115 63, 113.5 57 L111.5 50 C110.8 48, 109.2 48, 108.5 50 L106.5 57 C105 63, 102 63, 101 59 C99 50, 96 44, 96 36 Z"
              fill="#FFFFFF"
              stroke="#1E3A8A"
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeDasharray="130"
              animate={prefersReducedMotion ? {} : { strokeDashoffset: [130, 0, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
            />

            {/* Animated Clean Sparkle Cross */}
            <motion.g
              animate={prefersReducedMotion ? {} : { scale: [0.7, 1.15, 0.7], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '129px 28px' }}
            >
              <line x1="129" y1="23" x2="129" y2="33" stroke="#0D9488" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="124" y1="28" x2="134" y2="28" stroke="#0D9488" strokeWidth="1.6" strokeLinecap="round" />
            </motion.g>

            {/* Wordmark */}
            <text
              x="110"
              y="95"
              textAnchor="middle"
              className="font-display"
              fill="#0F172A"
              fontSize="13.5"
              fontWeight="700"
              letterSpacing="2.5"
            >
              THE DENTIST
            </text>
            <text
              x="110"
              y="109"
              textAnchor="middle"
              fill="#1E40AF"
              fontSize="7.5"
              fontWeight="600"
              letterSpacing="3.5"
            >
              CLINIC
            </text>
          </svg>
        </div>
      );

    case 'molvi-on-snacks':
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#FAF4EE] text-stone-900 select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="Molvi on Snacks animated logo"
          >
            {/* Animated Aromatic Steam Lines */}
            <motion.path
              d="M99 30 C97 25, 102 22, 100 17"
              fill="none"
              stroke="#B45309"
              strokeWidth="1.5"
              strokeLinecap="round"
              animate={prefersReducedMotion ? {} : { y: [2, -2, 2], opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M110 28 C108 23, 113 20, 111 15"
              fill="none"
              stroke="#991B1B"
              strokeWidth="1.5"
              strokeLinecap="round"
              animate={prefersReducedMotion ? {} : { y: [2, -3, 2], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.6, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M121 30 C119 25, 124 22, 122 17"
              fill="none"
              stroke="#B45309"
              strokeWidth="1.5"
              strokeLinecap="round"
              animate={prefersReducedMotion ? {} : { y: [2, -2, 2], opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2.6, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Minimalist Snack Bowl & Rim */}
            <motion.g
              animate={prefersReducedMotion ? {} : { scale: [0.98, 1.02, 0.98] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 50px' }}
            >
              <path
                d="M84 44 L136 44 C135 58, 124 66, 110 66 C96 66, 85 58, 84 44 Z"
                fill="#FEF3C7"
                stroke="#1C1917"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <line x1="81" y1="44" x2="139" y2="44" stroke="#991B1B" strokeWidth="2" strokeLinecap="round" />
              <line x1="97" y1="69" x2="123" y2="69" stroke="#1C1917" strokeWidth="1.8" strokeLinecap="round" />
            </motion.g>

            {/* Wordmark */}
            <text
              x="110"
              y="95"
              textAnchor="middle"
              className="font-display"
              fill="#1C1917"
              fontSize="13"
              fontWeight="700"
              letterSpacing="2.4"
            >
              MOLVI ON SNACKS
            </text>
            <text
              x="110"
              y="109"
              textAnchor="middle"
              fill="#991B1B"
              fontSize="7.5"
              fontWeight="600"
              letterSpacing="3"
            >
              SNACKS &amp; STREET FOOD
            </text>
          </svg>
        </div>
      );

    case 'sunset-drive':
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#0A0A0A] text-[#F2F2ED] select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="Sunset Drive MNA animated logo"
          >
            <defs>
              <linearGradient id="sunsetDisc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C6FF3E" />
                <stop offset="100%" stopColor="#F2F2ED" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            <motion.circle
              cx="110"
              cy="48"
              r="24"
              fill="url(#sunsetDisc)"
              animate={prefersReducedMotion ? {} : { scale: [0.96, 1.04, 0.96] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 48px' }}
            />
            <rect x="78" y="48" width="64" height="22" fill="#0A0A0A" />
            <line x1="68" y1="48" x2="152" y2="48" stroke="#C6FF3E" strokeWidth="1.4" />
            <line x1="110" y1="48" x2="78" y2="70" stroke="#F2F2ED" strokeOpacity="0.6" strokeWidth="1.4" />
            <line x1="110" y1="48" x2="142" y2="70" stroke="#F2F2ED" strokeOpacity="0.6" strokeWidth="1.4" />
            <motion.line
              x1="110"
              y1="52"
              x2="110"
              y2="68"
              stroke="#C6FF3E"
              strokeWidth="2"
              strokeDasharray="4 4"
              animate={prefersReducedMotion ? {} : { strokeDashoffset: [8, 0] }}
              transition={{ duration: 1.0, repeat: Infinity, ease: 'linear' }}
            />
            <text
              x="110"
              y="95"
              textAnchor="middle"
              className="font-display"
              fill="#F2F2ED"
              fontSize="12.5"
              fontWeight="700"
              letterSpacing="2.5"
            >
              SUNSET DRIVE
            </text>
            <text
              x="110"
              y="109"
              textAnchor="middle"
              fill="#C6FF3E"
              fontSize="7.5"
              fontWeight="600"
              letterSpacing="3"
            >
              3D RACING · VERCEL
            </text>
          </svg>
        </div>
      );

    case 'vision-fitness':
    default:
      return (
        <div
          className={`${sizeClass} relative flex flex-col items-center justify-center bg-[#18181B] text-white select-none overflow-hidden`}
        >
          <svg
            viewBox="0 0 220 120"
            className="w-48 sm:w-52 h-auto"
            aria-label="Vision Fitness Gym animated logo"
          >
            {/* Kinetic Barbell / Wing Geometry */}
            <motion.g
              animate={prefersReducedMotion ? {} : { y: [0, -2.5, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Barbell Bar */}
              <line x1="76" y1="45" x2="144" y2="45" stroke="#52525B" strokeWidth="2" strokeLinecap="round" />
              {/* Left Plates */}
              <rect x="82" y="34" width="5" height="22" rx="1.5" fill="#E4E4E7" />
              <rect x="89" y="38" width="4" height="14" rx="1.2" fill="#3B82F6" />
              {/* Right Plates */}
              <rect x="133" y="34" width="5" height="22" rx="1.5" fill="#E4E4E7" />
              <rect x="127" y="38" width="4" height="14" rx="1.2" fill="#3B82F6" />
            </motion.g>

            {/* Center Geometric V */}
            <motion.path
              d="M99 35 L110 56 L121 35"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={prefersReducedMotion ? {} : { opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Subtle Horizontal Energy Pulse */}
            <motion.line
              x1="92"
              y1="67"
              x2="128"
              y2="67"
              stroke="#3B82F6"
              strokeWidth="1.8"
              strokeLinecap="round"
              animate={prefersReducedMotion ? {} : { scaleX: [0.6, 1, 0.6], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 67px' }}
            />

            {/* Wordmark */}
            <text
              x="110"
              y="95"
              textAnchor="middle"
              className="font-display"
              fill="#FAFAFA"
              fontSize="14"
              fontWeight="700"
              letterSpacing="4"
            >
              VISION
            </text>
            <text
              x="110"
              y="109"
              textAnchor="middle"
              fill="#60A5FA"
              fontSize="7.5"
              fontWeight="600"
              letterSpacing="3.5"
            >
              FITNESS GYM
            </text>
          </svg>
        </div>
      );
  }
};
