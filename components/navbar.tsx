'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Bride & Groom', href: '#couple' },
  { label: 'Muhurtham', href: '#muhurtham' },
  { label: 'Venue', href: '#venue' },
  { label: 'Programme', href: '#programme' },
  { label: 'Blessings', href: '#blessings' },
]

export function Navbar({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(true)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (y < 80) setShow(true)
      else if (y > lastY.current + 6) setShow(false)
      else if (y < lastY.current - 6) setShow(true)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && show && (
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed inset-x-0 top-4 z-40 mx-auto w-[92%] max-w-3xl"
          aria-label="Primary"
        >
          <ul className="flex items-center justify-center gap-1 overflow-x-auto rounded-full border border-gold/40 bg-background/70 px-2 py-2 shadow-lg backdrop-blur-md sm:gap-2 sm:px-4">
            {LINKS.map((l) => (
              <li key={l.href} className="shrink-0">
                <a
                  href={l.href}
                  onClick={(e) => handleClick(e, l.href)}
                  className="rounded-full px-3 py-1.5 font-serif text-xs text-foreground/80 transition-colors hover:bg-gold/15 hover:text-temple-red sm:text-sm"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
