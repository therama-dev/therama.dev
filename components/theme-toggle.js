import { motion } from 'motion/react'
import { useTheme } from './theme-provider'

/**
 * Circular sun / moon switch. The rays fade and the mask slides so a single
 * shape morphs between the two states instead of swapping two icons.
 */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className="group relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-surface/80 text-ink shadow-sm backdrop-blur-xl transition-colors duration-300 hover:border-accent/50 hover:text-accent"
    >
      <motion.span
        className="absolute inset-0 rounded-full bg-accent-soft/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
      <motion.svg
        viewBox="0 0 24 24"
        className="relative h-[18px] w-[18px]"
        initial={false}
        animate={{ rotate: isDark ? 40 : 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        aria-hidden="true"
      >
        <mask id="theme-toggle-moon-mask">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <motion.circle
            cx="26"
            cy="8"
            r="8"
            fill="black"
            initial={false}
            animate={{ cx: isDark ? 18 : 26, cy: isDark ? 6 : 8 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          />
        </mask>

        <motion.circle
          cx="12"
          cy="12"
          r={isDark ? 9 : 6}
          fill="currentColor"
          mask="url(#theme-toggle-moon-mask)"
          initial={false}
          animate={{ r: isDark ? 9 : 6 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        />

        <motion.g
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, scale: isDark ? 0.5 : 1 }}
          style={{ transformOrigin: '12px 12px' }}
          transition={{ duration: 0.2 }}
        >
          <line x1="12" y1="1.5" x2="12" y2="2.8" />
          <line x1="12" y1="21.2" x2="12" y2="22.5" />
          <line x1="1.5" y1="12" x2="2.8" y2="12" />
          <line x1="21.2" y1="12" x2="22.5" y2="12" />
          <line x1="4.6" y1="4.6" x2="5.5" y2="5.5" />
          <line x1="18.5" y1="18.5" x2="19.4" y2="19.4" />
          <line x1="4.6" y1="19.4" x2="5.5" y2="18.5" />
          <line x1="18.5" y1="5.5" x2="19.4" y2="4.6" />
        </motion.g>
      </motion.svg>
    </button>
  )
}
