import { useState, useRef, useLayoutEffect } from 'react'
import deftechlinkCover from '../assets/deftechlink.png'
import dtlDashboardImage from '../assets/dtldashboard.png'
import dtlOpportunitiesImage from '../assets/dtlopportunities.png'
import deftechlearnImage from '../assets/deftechlearn.png'
import deftechpodImage from '../assets/deftechpod.png'
import dtlOrganizationsImage from '../assets/dtlorganizations.png'
import pokeSqlPractice from '../assets/pokesql-practice.webp'
import pokeSqlDailyChallenge from '../assets/pokesql-daily-challenge.webp'
import pokeSqlExercise from '../assets/pokesql-exercise.webp'
import pokeSqlSafari from '../assets/pokesql-safari.webp'
import pokeSqlSafariEncounter from '../assets/pokesql-safari-encounter.webp'
import pokeSqlPokedex from '../assets/pokesql-pokedex.webp'
import pokeSqlAchievements from '../assets/pokesql-achievements.webp'
import tasknookLoft from '../assets/tasknook-loft.webp'
import tasknookCommonRoom from '../assets/tasknook-common-room.webp'
import tasknookLibrary from '../assets/tasknook-library.webp'
import tasknookTasks from '../assets/tasknook-tasks.webp'
import tasknookFocusTimer from '../assets/tasknook-focus-timer.webp'
import tasknookHolidayHearth from '../assets/tasknook-holiday-hearth.webp'
import tasknookCharacterCustomization from '../assets/tasknook-character-customization.webp'
import tasknookCharacterOutfits from '../assets/tasknook-character-outfits.webp'
import tasknookCharacterModels from '../assets/tasknook-character-models.webp'
import tasknookCharacterSeated from '../assets/tasknook-character-seated.webp'
import coffeeBranch from '../assets/coffee-branch.svg'
import coffeeSprig from '../assets/coffee-sprig.svg'
import leafLine from '../assets/leaf-line.svg'
import sparkle from '../assets/sparkle.svg'
import DepthCarousel from './DepthCarousel'
import './Projects.css'

const projects = [
  {
    id: 0,
    eyebrow: 'Professional Work',
    title: 'DefTechLink',
    technologies: 'React • TanStack Query • Flask • SQLAlchemy • PostgreSQL • AWS • Auth0',
    description: 'DefTechLink helps technology companies discover government contracting opportunities. I led development of two production B2B SaaS platforms, working on React interfaces, Flask APIs, PostgreSQL databases, and AWS infrastructure. This included dashboard metrics, filtering and search, role-based views, and a pipeline processing 1,000+ contract notices daily.',
    link: 'https://deftechlink.com',
    linkType: 'external',
    media: [
      { type: 'image', src: deftechlinkCover, alt: 'DefTechLink landing page with the headline "Find and Win Defense Contracts Worldwide"', title: 'Landing page', caption: 'Explore what DefTechLink is.' },
      { type: 'image', src: dtlDashboardImage, alt: 'DefTechLink dashboard with due opportunities, upcoming events and recommendations', title: "A dashboard for the day ahead", caption: "An overview of due opportunities, upcoming events and recommendations." },
      { type: 'image', src: dtlOpportunitiesImage, alt: 'DefTechLink opportunities board listing global defense solicitations and tenders', title: "Explore the opportunity board", caption: "Browse defense solicitations and tenders in a central opportunity directory." },
      { type: 'image', src: deftechlearnImage, alt: 'DefTechLearn course and resource library', title: "Learn with DefTechLearn", caption: "Curated library of courses and resources for defence industry. Regardless if you're new or wanting to learn more, there is something for you" },
      { type: 'image', src: deftechpodImage, alt: 'DefTechPod podcast episode library', title: "Conversations on DefTechPod", caption: "Listen to DefTechLink CEO, Erica discuss defence related topics with guests. Weekly episodes!" },
      { type: 'image', src: dtlOrganizationsImage, alt: 'DefTechLink organizations directory of defense networks and programmes', title: 'Organizations', caption: 'Large bank of defense organizations that users can explore and network with.' }
    ]
  },
  {
    id: 1,
    eyebrow: 'Cozy Full-Stack Task Tracker',
    title: 'TaskNook',
    technologies: 'React • Three.js • Flask • SQLite',
    description: 'TaskNook is a customizable productivity app with tasks, recurring routines, and Pomodoro timers. Create an isometric workspace with 3D furniture you can move, resize, and recolor, then save your layout for your next focus session.',
    link: 'https://github.com/jaguan2/TaskNook',
    linkType: 'github',
    media: [
      { type: 'image', src: tasknookLoft, alt: "TaskNook loft at night with a desk, sofa, reading chair and bed" },
      { type: 'image', src: tasknookTasks, alt: "TaskNook task panel open beside the nighttime loft" },
      { type: 'image', src: tasknookFocusTimer, alt: "TaskNook focus timer panel open beside the loft" },
      { type: 'image', src: tasknookCommonRoom, alt: "TaskNook Common Cottage with seated characters and the shared-room chat panel open" },
      { type: 'image', src: tasknookLibrary, alt: "TaskNook Grand Library with tall shelves, arched windows and shared tables" },
      { type: 'image', src: tasknookCharacterOutfits, alt: "TaskNook profile panel showing saved outfits beside a cottage lounge" },
      { type: 'image', src: tasknookCharacterCustomization, alt: "TaskNook character closeup with ponytails, an orange top, green trousers and a backpack" },
      { type: 'image', src: tasknookCharacterModels, alt: "Twelve TaskNook standing character presets with varied hairstyles and outfits" },
      { type: 'image', src: tasknookCharacterSeated, alt: "Twelve TaskNook character presets in different seated poses" },
      { type: 'image', src: tasknookHolidayHearth, alt: "TaskNook winter lounge with a fireplace, decorated tree and conversation seating" }
    ]
  },
  {
    id: 2,
    eyebrow: 'SQL Learning & Exploration',
    title: 'PokéSQL',
    technologies: 'React • TypeScript • SQLite • WebAssembly • Python • Electron',
    description: 'PokéSQL is an interactive app that lets you practice SQL using Pokémon data. Explore over 1,000 Pokémon, work through guided challenges, and solve daily mysteries. You can also wander through Safari zones, where completing SQL tasks lets you catch Pokémon, fill up your Pokédex, and earn achievements. Available on the web and as an offline Windows app.',
    link: 'https://github.com/jaguan2/poke-sql',
    linkType: 'github',
    media: [
      { type: 'image', src: pokeSqlPractice, alt: 'PokéSQL query workspace in the red Poké Ball theme, with a six-species Kanto team query, sprite and stat results, and Poké Radio', title: 'A SQL playground for the Pokédex', caption: 'Explore 1,025 species with a schema-aware SQL editor, saved queries, and illustrated results. SQLite runs in a Web Worker, while database changes and drafts persist locally.' },
      { type: 'image', src: pokeSqlSafari, alt: 'PokéSQL Safari Zone in the dark green Dusk Ball theme, with a walking trainer, forest map, sparkling grass, and encounter field guide', title: 'Explore the Safari Zone', caption: 'Walk through themed habitats and encounter wild Pokémon. A daily featured area, weather-weighted encounters, and a field guide turn SQL practice into an exploration game.' },
      { type: 'image', src: pokeSqlSafariEncounter, alt: 'PokéSQL Safari encounter with Tangela in the purple Master Ball theme, showing a battle scene and a SELECT and WHERE catch assignment', title: 'Make the catch with SQL', caption: 'Complete a SQL assignment to catch an encountered Pokémon, from filtering a species to joining its types and abilities. Only a correct result registers a discovery; grading uses an isolated original database.' },
      { type: 'image', src: pokeSqlPokedex, alt: 'PokéSQL personal Pokédex in the pink Heal Ball theme, with searchable Charizard, Pikachu, and Lucario collection cards', title: 'Build a personal Pokédex', caption: 'Daily mysteries, random practice, and Safari catches contribute to one collection. Search and filter discoveries, inspect species details, and keep progress even when the practice database is reset.' },
      { type: 'image', src: pokeSqlAchievements, alt: 'PokéSQL achievements in the dark Ultra Ball theme, with overall collection milestones and generation progress including 12 of 151 Kanto species', title: 'Track collection achievements', caption: 'Earn milestones for overall, generation, and type collections. Progress counts unique species, with goals drawn from the original dataset so practice edits and repeat catches cannot inflate achievements.' },
      { type: 'image', src: pokeSqlDailyChallenge, alt: 'PokéSQL daily mystery in the blue Dive Ball theme, with three SQL guesses and colored type, generation, height, and weight clues', title: 'Solve the daily mystery', caption: 'Use SQL and trait comparisons to identify a hidden Pokémon. Daily and random rounds save their drafts and guesses locally, with solved species joining the personal Pokédex.' },
      { type: 'image', src: pokeSqlExercise, alt: 'PokéSQL completed Mega Charizard types challenge in the Great Ball theme, with a four-table JOIN and Fire, Dragon, and Flying results', title: 'Practice with guided challenges', caption: 'Work through 15 graded SQL exercises with hints and worked answers. The expanded dataset links species to Mega and regional forms; this challenge joins four tables to compare Mega Charizard types.' }
    ]
  }
]

const CoffeeCupIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {/* steam */}
    <path d="M8.5 2.6c-.5.7-.5 1.4 0 2.1M12 2.2c-.5.7-.5 1.4 0 2.1M15.5 2.6c-.5.7-.5 1.4 0 2.1" />
    {/* cup body */}
    <path d="M3.5 8h13v4.5a5 5 0 0 1-5 5H8.5a5 5 0 0 1-5-5z" />
    {/* handle */}
    <path d="M16.5 9.2h2.3a2.4 2.4 0 0 1 0 4.8h-2.3" />
    {/* saucer */}
    <path d="M3 20.5h14" />
  </svg>
)

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

const ExpandIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="15 3 21 3 21 9" />
    <polyline points="9 21 3 21 3 15" />
    <line x1="21" y1="3" x2="14" y2="10" />
    <line x1="3" y1="21" x2="10" y2="14" />
  </svg>
)

// A project's `media` may be a single object or an array (carousel).
const galleryOf = (project) =>
  Array.isArray(project.media) ? project.media : [project.media]

function Projects() {
  const [lightbox, setLightbox] = useState(null)
  const lightboxRef = useRef(null)
  const closeRef = useRef(null)
  const lightboxOpen = lightbox !== null
  const activeMedia = lightbox?.gallery[lightbox.index]
  const hasCaption = Boolean(activeMedia?.title && activeMedia?.caption)
  const stepLightbox = (dir) =>
    setLightbox((lb) =>
      lb ? { ...lb, index: (lb.index + dir + lb.gallery.length) % lb.gallery.length } : lb
    )

  // A native modal keeps the rest of the page inert and contains keyboard focus.
  useLayoutEffect(() => {
    if (!lightboxOpen) return
    const dialog = lightboxRef.current
    const opener = document.activeElement
    const prevOverflow = document.body.style.overflow
    dialog.showModal()
    closeRef.current?.focus({ preventScroll: true })
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = prevOverflow
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [lightboxOpen])

  return (
    <section id="projects">
      <div className="floating-elements">
        <img className="float-icon branch-br" src={coffeeBranch} alt="" aria-hidden="true" />
        <img className="float-icon sprig-tl" src={coffeeSprig} alt="" aria-hidden="true" />
        <img className="float-icon leaf-1" src={leafLine} alt="" aria-hidden="true" />
        <img className="float-icon night-decor star-1" src={sparkle} alt="" aria-hidden="true" />
        <img className="float-icon night-decor star-2" src={sparkle} alt="" aria-hidden="true" />
      </div>
      <div className="container">
        <h1>Featured Work</h1>
        <div className="projects-list">
          {projects.map((project) => {
            const gallery = galleryOf(project)
            return (
            <article className="project-row reveal" key={project.id}>
              <div className="project-media">
                {gallery.length > 1 ? (
                  <DepthCarousel
                    items={gallery}
                    label={project.title}
                    onExpand={(index) => setLightbox({ gallery, index })}
                  />
                ) : (
                  <button
                    type="button"
                    className="media-frame"
                    onClick={() => setLightbox({ gallery, index: 0 })}
                    aria-label={`Expand ${project.title} image`}
                  >
                    <img src={gallery[0].src} alt={gallery[0].alt} loading="lazy" decoding="async" />
                    <span className="media-expand-hint" aria-hidden="true"><ExpandIcon /></span>
                  </button>
                )}
              </div>

              <div className="project-info">
                {project.eyebrow && (
                  <p className="project-eyebrow">{project.eyebrow}</p>
                )}
                <div className="project-title-row">
                  <h2 className="project-title">{project.title}</h2>
                  {project.link && (
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={project.linkType === 'github' ? 'View on GitHub' : 'View project'}
                      aria-label={`View ${project.title}${project.linkType === 'github' ? ' on GitHub' : ''}`}
                    >
                      {project.linkType === 'github' ? <CoffeeCupIcon /> : <ExternalIcon />}
                    </a>
                  )}
                </div>
                <p className="project-tech">{project.technologies}</p>
                {project.description && (
                  <p className="project-description">{project.description}</p>
                )}
                {project.highlights && (
                  <ul className="project-highlights">
                    {project.highlights.map((item, i) => (
                      <li key={i}><strong>{item.bold}</strong>{item.rest}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
            )
          })}
        </div>
      </div>

      {lightbox && (
        <dialog
          ref={lightboxRef}
          className="lightbox"
          aria-modal="true"
          aria-label={hasCaption ? undefined : "Expanded project image"}
          aria-labelledby={hasCaption ? "lightbox-title" : undefined}
          aria-describedby={hasCaption ? "lightbox-caption" : undefined}
          onCancel={(event) => {
            event.preventDefault()
            setLightbox(null)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Tab') {
              const controls = event.currentTarget.querySelectorAll('button:not([disabled]), video[controls]')
              const first = controls[0]
              const last = controls[controls.length - 1]
              if (event.shiftKey && (document.activeElement === first || document.activeElement === event.currentTarget)) {
                event.preventDefault()
                last?.focus()
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault()
                first?.focus()
              }
              return
            }
            if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
              event.preventDefault()
              event.stopPropagation()
              stepLightbox(event.key === 'ArrowRight' ? 1 : -1)
            }
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightbox(null)
          }}
        >
          <button
            ref={closeRef}
            type="button"
            className="lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close expanded view"
          >
            &times;
          </button>
          <figure className={`lightbox-content${hasCaption ? '' : ' is-image-only'}`} onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-media">
              {(() => {
                const shot = lightbox.gallery[lightbox.index]
                return shot.type === 'video' ? (
                  <video key={shot.src} autoPlay loop muted playsInline controls aria-label={shot.alt}>
                    <source src={shot.src} type="video/mp4" />
                  </video>
                ) : (
                  <img src={shot.src} alt={shot.alt} decoding="async" />
                )
              })()}
              {lightbox.gallery.length > 1 && (
                <>
                  <button type="button" className="lightbox-nav lightbox-nav-prev" onClick={() => stepLightbox(-1)} aria-label="Previous image">&#10094;</button>
                  <button type="button" className="lightbox-nav lightbox-nav-next" onClick={() => stepLightbox(1)} aria-label="Next image">&#10095;</button>
                </>
              )}
            </div>
            {hasCaption && <figcaption className="lightbox-caption" aria-live="polite" aria-atomic="true">
              <div>
                <h2 id="lightbox-title">{lightbox.gallery[lightbox.index].title}</h2>
                <p id="lightbox-caption">{lightbox.gallery[lightbox.index].caption}</p>
              </div>
              {lightbox.gallery.length > 1 && (
                <span className="lightbox-count">{lightbox.index + 1} / {lightbox.gallery.length}</span>
              )}
            </figcaption>}
            {!hasCaption && lightbox.gallery.length > 1 && (
              <p className="lightbox-image-count" aria-live="polite">{lightbox.index + 1} / {lightbox.gallery.length}</p>
            )}
          </figure>
        </dialog>
      )}
    </section>
  )
}

export default Projects
