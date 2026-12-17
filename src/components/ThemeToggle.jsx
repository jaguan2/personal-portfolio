import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import './ThemeToggle.css'

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const transitionRef = useRef(null)
  const targetRef = useRef(null)
  const sequenceRef = useRef(0)
  const frameRef = useRef(null)

  const applyTheme = useCallback(theme => {
    // Commit React's switch state before the browser captures the new page.
    flushSync(() => {
      document.documentElement.dataset.theme = theme
      setDark(theme === 'dark')
    })
    try {
      localStorage.setItem('theme', theme)
    } catch { /* The theme still applies when storage is unavailable. */ }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.content = theme === 'dark' ? '#211B17' : '#2E271F'
  }, [])

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduceMotion = () => {
      if (motion.matches) transitionRef.current?.skipTransition()
    }
    motion.addEventListener('change', reduceMotion)
    return () => {
      sequenceRef.current += 1
      transitionRef.current?.skipTransition()
      cancelAnimationFrame(frameRef.current)
      document.documentElement.classList.remove('theme-switching')
      motion.removeEventListener('change', reduceMotion)
    }
  }, [])

  const toggle = () => {
    const root = document.documentElement
    const current = transitionRef.current ? targetRef.current : root.dataset.theme
    const theme = current === 'dark' ? 'light' : 'dark'
    const sequence = ++sequenceRef.current
    targetRef.current = theme
    transitionRef.current?.skipTransition()
    transitionRef.current = null
    cancelAnimationFrame(frameRef.current)
    root.classList.add('theme-switching')

    const update = () => {
      if (sequence === sequenceRef.current) applyTheme(theme)
    }
    const finish = () => {
      if (sequence !== sequenceRef.current) return
      if (root.dataset.theme !== theme) update()
      transitionRef.current = null
      // Keep component color transitions suppressed through the updated paint.
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = requestAnimationFrame(() => {
          if (sequence === sequenceRef.current) root.classList.remove('theme-switching')
          frameRef.current = null
        })
      })
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !document.startViewTransition) {
      update()
      finish()
      return
    }
    try {
      const transition = document.startViewTransition(update)
      transitionRef.current = transition
      // Rapid toggles can skip a snapshot while still applying the latest theme.
      transition.ready.catch(() => {})
      transition.finished.then(finish, finish)
    } catch {
      update()
      finish()
    }
  }

  return (
    <button
      type="button"
      role="switch"
      className={`theme-toggle ${dark ? 'is-dark' : ''}`}
      onClick={toggle}
      aria-label="Dark mode"
      aria-checked={dark}
    >
        <span className="theme-toggle-label theme-toggle-light" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </span>
        <span className="theme-toggle-label theme-toggle-dark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.5 14.2A8.8 8.8 0 0 1 9.8 3.5a8.8 8.8 0 1 0 10.7 10.7Z" />
          </svg>
        </span>
    </button>
  )
}

export default ThemeToggle
