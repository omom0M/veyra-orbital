import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { easeOutExpo } from '../lib/motion'

const links = [
  { href: '/#journey', label: 'Journey' },
  { href: '/#station', label: 'Station' },
  { href: '/#missions', label: 'Missions' },
  { href: '/#faq', label: 'FAQ' },
]

export function Nav() {
  const reduce = useReducedMotion()

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 bg-linear-to-b from-space via-space/70 to-transparent"
      initial={reduce ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 2.2, ease: easeOutExpo }}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 md:px-12"
      >
        <Link to="/" className="text-xs tracking-[0.32em] text-ink uppercase">
          Veyra <span className="text-muted">Orbital</span>
        </Link>

        <ul className="hidden items-center gap-10 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link to={link.href}
                className="text-xs tracking-[0.18em] text-muted uppercase transition-colors duration-500 hover:text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link to="/reserve"
          className="rounded-full border border-ink/25 px-5 py-2 text-xs tracking-[0.14em] uppercase transition-colors duration-500 hover:border-sunrise hover:text-sunrise"
        >
          Reserve
        </Link>
      </nav>
    </motion.header>
  )
}

