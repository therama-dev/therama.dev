import Link from 'next/link'
import { motion } from 'motion/react'
import { useRouter } from 'next/router'
import { navItems } from '../lib/site'
import ThemeToggle from './theme-toggle'

const baseLink =
  'relative z-10 inline-flex min-h-9 items-center justify-center rounded-full px-2.5 py-2 text-[10px] font-medium uppercase leading-4 tracking-[0.16em] transition-colors duration-300 sm:min-h-8 sm:px-4 sm:tracking-[0.18em] sm:text-[11px]'

export default function SiteHeader() {
  const { pathname } = useRouter()

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:py-4">
        <nav
          aria-label="Primary"
          className="flex items-center gap-0.5 rounded-full border border-line bg-surface/70 p-1 shadow-sm backdrop-blur-xl"
        >
          {navItems.map((item) => {
            const isActive = !item.external && pathname === item.href
            const className = `${baseLink} ${isActive ? 'text-white' : 'text-muted hover:text-ink'}`

            return item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={className}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={className}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            )
          })}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
