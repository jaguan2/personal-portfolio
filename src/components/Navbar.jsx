import { useState, useEffect, useRef } from 'react'
import ThemeToggle from './ThemeToggle'
import './Navbar.css'

function Navbar() {
  const [activeSection, setActiveSection] = useState('header')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuBtnRef = useRef(null)

  useEffect(() => {
    const sections = ['header', 'about', 'experience', 'projects', 'other-works', 'skills']
    const elements = sections.map((id) => document.getElementById(id)).filter(Boolean)
    const visible = new Map()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visible.set(entry.target.id, entry))
      const current = [...visible.values()]
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => Math.abs(a.boundingClientRect.top - 110) - Math.abs(b.boundingClientRect.top - 110))[0]
      if (current) setActiveSection(current.target.id)
    }, { rootMargin: '-90px 0px -62% 0px', threshold: 0 })

    elements.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  const handleNavClick = () => setMenuOpen(false)

  return (
    <div className="navbar">
      <nav>
        <a
          href="#header"
          className="logo"
          onClick={handleNavClick}
          data-tooltip="A space where I archive and share my journey, wherever it takes me."
        >rkive<span className="logo-dot">.</span></a>

        <div className="nav-right">
          <ul id="nav-menu" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><a href="#header" className={activeSection === 'header' ? 'active' : ''} onClick={handleNavClick}>Home</a></li>
            <li><a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={handleNavClick}>About</a></li>
            <li><a href="#experience" className={activeSection === 'experience' ? 'active' : ''} onClick={handleNavClick}>Experience</a></li>
            <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''} onClick={handleNavClick}>Featured Work</a></li>
            <li><a href="#other-works" className={activeSection === 'other-works' ? 'active' : ''} onClick={handleNavClick}>More Projects</a></li>
            <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''} onClick={handleNavClick}>Skills</a></li>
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
