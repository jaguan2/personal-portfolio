import { useState, useEffect, useRef } from 'react'
import ThemeToggle from './ThemeToggle'
import './Navbar.css'

function Navbar() {
  const [activeSection, setActiveSection] = useState('header')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuBtnRef = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    const ids = ['header', 'about', 'experience', 'projects', 'other-works', 'skills', 'footer']
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean)
    let frame = null
    const update = () => {
      frame = null
      const line = (navRef.current?.getBoundingClientRect().bottom || 72) + 100
      let current = 'header'
      sections.forEach(section => { if (section.getBoundingClientRect().top <= line) current = section.id })
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = 'footer'
      setActiveSection(current)
    }
    const schedule = () => { if (frame === null) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()
    return () => {
      if (frame !== null) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuBtnRef.current?.focus()
      }
    }
    const handleOutside = event => { if (!navRef.current?.contains(event.target)) setMenuOpen(false) }
    const handleResize = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener('keydown', handleKey)
    document.addEventListener('pointerdown', handleOutside)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.removeEventListener('pointerdown', handleOutside)
      window.removeEventListener('resize', handleResize)
    }
  }, [menuOpen])

  const handleNavClick = () => setMenuOpen(false)

  return (
    <div className="navbar">
      <nav ref={navRef} aria-label="Main navigation" onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
      }}>
        <a
          href="#header"
          className="logo"
          onClick={handleNavClick}
          data-tooltip="A space where I archive and share my journey, wherever it takes me."
        >rkive<span className="logo-dot">.</span></a>

        <div className="nav-right">
          <ul id="nav-menu" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><a href="#header" className={activeSection === 'header' ? 'active' : ''} aria-current={activeSection === 'header' ? 'location' : undefined} onClick={handleNavClick}>Home</a></li>
            <li><a href="#about" className={activeSection === 'about' ? 'active' : ''} aria-current={activeSection === 'about' ? 'location' : undefined} onClick={handleNavClick}>About</a></li>
            <li><a href="#experience" className={activeSection === 'experience' ? 'active' : ''} aria-current={activeSection === 'experience' ? 'location' : undefined} onClick={handleNavClick}>Experience</a></li>
            <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''} aria-current={activeSection === 'projects' ? 'location' : undefined} onClick={handleNavClick}>Featured Work</a></li>
            <li><a href="#other-works" className={activeSection === 'other-works' ? 'active' : ''} aria-current={activeSection === 'other-works' ? 'location' : undefined} onClick={handleNavClick}>More Projects</a></li>
            <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''} aria-current={activeSection === 'skills' ? 'location' : undefined} onClick={handleNavClick}>Skills</a></li>
            <li className="nav-contact"><a href="#footer" className={activeSection === 'footer' ? 'active' : ''} aria-current={activeSection === 'footer' ? 'location' : undefined} onClick={handleNavClick}>Contact & resume</a></li>
          </ul>

          <ThemeToggle />

          <button
            ref={menuBtnRef}
            className="menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            onClick={() => setMenuOpen(v => !v)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
