import { useCallback, useEffect, useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import OtherWorks from './components/OtherWorks'
import Quote from './components/Quote'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import SocialLinks from './components/SocialLinks'
import CafeRadio from './components/CafeRadio'
import SectionDivider from './components/SectionDivider'
import './App.css'

function App() {
  const [brewing, setBrewing] = useState(true)
  const handleBrewed = useCallback(() => setBrewing(false), [])

  useEffect(() => {
    const elements = [...document.querySelectorAll('.reveal')]
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    // Content stays visible unless this browser can run the entrance.
    if (motion.matches || !CSS.supports('mask-image', 'linear-gradient(#000, #000)')) return

    const finish = (element) => {
      element.classList.remove('reveal', 'is-pending', 'visible')
      observer.unobserve(element)
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.classList.add('visible')
        observer.unobserve(target)
      })
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' })

    const onEnd = (event) => {
      // Descendant hover transitions must not end a parent's reveal early.
      if (event.propertyName === 'mask-size' && event.target.matches('.reveal.visible')) {
        finish(event.target)
      }
    }
    const onFocus = (event) => {
      // Keyboard users should never land inside a partially clipped block.
      elements.filter(element => element.contains(event.target)).forEach(finish)
    }
    const onMotionChange = () => {
      if (motion.matches) elements.forEach(finish)
    }

    elements.forEach((element) => {
      element.classList.add('is-pending')
      observer.observe(element)
    })
    document.addEventListener('transitionend', onEnd)
    document.addEventListener('focusin', onFocus)
    motion.addEventListener('change', onMotionChange)
    return () => {
      observer.disconnect()
      document.removeEventListener('transitionend', onEnd)
      document.removeEventListener('focusin', onFocus)
      motion.removeEventListener('change', onMotionChange)
      elements.forEach(element => element.classList.remove('is-pending', 'visible'))
    }
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('main > section, #header')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('motion-active', entry.isIntersecting)
        if (entry.isIntersecting) entry.target.classList.add('motion-seen')
      })
    }, { rootMargin: '18% 0px 18% 0px' })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const branches = Array.from(document.querySelectorAll('.float-icon[class*="branch-"]'))
    if (branches.length === 0) return

    let rafId = null
    const handleScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        const scrollY = window.scrollY
        branches.forEach((el, i) => {
          const section = el.closest('section, header')
          if (section && !section.classList.contains('motion-active')) return
          const sway = Math.sin((scrollY + i * 90) / 240) * 4
          el.style.setProperty('--sway', `${sway.toFixed(2)}deg`)
        })
        rafId = null
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      {brewing && <Loader onFinish={handleBrewed} />}
      <a href="#main" className="skip-link">Skip to main content</a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Header />
        <SectionDivider />
        <About />
        <Experience />
        <Projects />
        <OtherWorks />
        <Skills />
        <SectionDivider />
        <Quote />
      </main>
      <Footer />
      <SocialLinks />
      <CafeRadio />
    </>
  )
}

export default App
