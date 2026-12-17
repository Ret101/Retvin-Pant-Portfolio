import { Link } from 'react-router-dom'
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import ScrollReveal from '../../components/ScrollReveal'
import StatRow from '../../components/StatRow'
import ProjectNav from '../../components/ProjectNav'
import BajaCarCard from '../../components/BajaCarCard'
import img from '../../img'

// The Baja landing page: who the team is, my role, and one card per car (newest first).
// Each car's write-ups live on its own page; the cards' "Projects" lists link straight to them.

const teamStats = [
  { value: 'Co-Founder', label: 'Team role' },
  { value: 'Co-Captain', label: 'Leadership' },
  { value: 'Vehicle Dynamics Lead', label: 'Technical lead' },
]

const cars = [
  {
    to: '/baja/2026-27',
    image: img('/images/baja-2627/turntable-card.webp'),
    imageAlt: 'Render of Theseus, the 2026–27 car, on a turntable',
    number: 144,
    name: 'Theseus',
    subtitle: 'The team’s second car',
    season: '2026–27',
    status: 'In progress',
    statusLive: true,
    facts: [
      'Same chassis as car 185, with a lower, adjustable engine mount',
      'New powertrain: transverse engine and Dana H12 gearbox, no chain',
      'Machined 7075-T6 rear trailing arms and spherical-bearing ball joints',
      'Target weight: 400 lb',
    ],
    cta: 'Open the 2026–27 car',
    projects: [
      { to: '/baja/2026-27#compare',          title: 'What changed',      line: 'Both cars side by side, subsystem by subsystem', image: img('/images/baja-2627/compare/fullcar-iso-2627.webp') },
      { to: '/baja/2026-27#rear-arm',         title: 'Rear trailing arm', line: 'From 7 of 14 load cases passed to a minimum SF of 1.71', image: img('/images/baja-2627/story/ta-variants-sf.webp') },
      { to: '/baja/2026-27#front-suspension', title: 'Front suspension',  line: 'Weld-cup spherical bearings in place of bolt-on ball joints', image: img('/images/baja-2627/compare/front-susp-iso-2627.webp') },
      { to: '/baja/2026-27#rear-hub',         title: 'Rear hub',          line: '7075-T6 hub with a wire-EDM spline insert', image: img('/images/baja-2627/compare/rear-corner-2627.webp') },
      { to: '/baja/2026-27#load-calculator',  title: 'Load calculator',   line: 'The in-house tool behind every FEA load case', image: img('/images/baja-2627/story/load-calculator.webp') },
    ],
  },
  {
    to: '/baja/2025-26',
    image: img('/images/home/hero-185.webp'),
    imageAlt: 'Car 185 airborne off a dirt jump at competition',
    imageStyle: { objectPosition: 'center 62%' },
    number: 185,
    name: 'EJH-412',
    subtitle: 'The team’s first ever car',
    season: '2025–26',
    status: 'Raced',
    facts: [
      'Finished 65th of 83',
      'Passed technical inspection and the dynamic brake check',
      'Designed from scratch, with no previous car to start from',
      'Completed 3 endurance laps',
    ],
    cta: 'Open the 2025–26 car',
    projects: [
      { to: '/baja/control-arms',  title: 'Control Arms',          line: '4130 arms sized against bump, cornering and braking loads', image: img('/images/Trailing Arm Images/trailing-arms-installed.jpeg') },
      { to: '/baja/front-hubs',    title: 'Front Hub',             line: 'Redesigned solid after a missed fillet; static and fatigue FEA', image: img('/images/front-hub/upright-hub-assembly.webp') },
      { to: '/baja/rear-hubs',     title: 'Rear Hub',              line: 'Modified OEM hubs that ran the full competition', image: img('/images/Hub stackup image.jpeg') },
      { to: '/baja/cv-axles',      title: 'Modified CV Axles',     line: 'Extended with press-fit sleeves to restore the rear track', image: img('/images/CV Axle Modification.jpeg') },
      { to: '/baja/master-sketch', title: 'Vehicle Master Sketch', line: 'The single source of truth for every hardpoint', image: img('/images/car mastersketch v2.png') },
      { to: '/baja/gallery',       title: 'Season Gallery',        line: 'Shop nights, testing and competition photos', image: img('/images/baja-gallery/DSC05988.webp') },
    ],
  },
]

const bulletList = { color: 'var(--text-secondary)', paddingLeft: 20, lineHeight: 2, fontSize: 'var(--step-body)', maxWidth: 860 }

export default function LonghornBaja() {
  return (
    <div className="page-wrapper baja-landing">
      {/* ── Hero ── */}
      <header className="detail-head container">
        <div className="detail-head-copy">
          <h1 className="detail-title is-long"><span className="plate plate-line">Longhorn Baja Racing</span></h1>
          <p className="detail-tag">
            The Baja SAE team I co-founded at UT Austin. We design, build and race a single-seat off-road
            car each season. I'm Co-Captain and lead vehicle dynamics: suspension, steering, uprights,
            hubs, brakes and power transfer.
          </p>
        </div>
        <figure className="detail-head-media">
          <img src={img('/images/home/hero-185.webp')} alt="Car 185 airborne off a dirt jump at competition" style={{ objectPosition: 'center 62%' }} fetchpriority="high" />
        </figure>
      </header>

      <section className="projects-section" style={{ paddingTop: 32, paddingBottom: 0 }}>
        <div className="container">
          <ScrollReveal>
            <StatRow stats={teamStats} />
          </ScrollReveal>

          {/* ── The cars, newest first ── */}
          <h2 className="baja-cars-title">The cars</h2>
          <div className="baja-cars">
            {cars.map(c => <BajaCarCard key={c.to} {...c} />)}
          </div>

          {/* ── Leadership ── */}
          <ScrollReveal>
            <div id="leadership" className="project-section" style={{ marginTop: 64 }}>
              <h3 style={{ fontSize: '1.6rem' }}>Leadership &amp; Team Development</h3>
              <ul style={bulletList}>
                <li>Co-founded the team and, as Co-Captain, led it through its first full design cycle to its first competition</li>
                <li>Worked with UT Austin administration to establish the new team and support its operations as a student organization</li>
                <li>Led CAD trainings to bring new members up to speed on the team's design tools and workflow</li>
                <li>Led the team's progress on the Design Review Briefing (DRB) submitted for competition</li>
              </ul>
              <p style={{ marginTop: 20 }}>
                <a href="https://longhornbajaracing.com/" target="_blank" rel="noopener noreferrer" className="text-link">
                  Visit the team website <FiArrowUpRight aria-hidden="true" />
                </a>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Season Photo Gallery link ── */}
      <section className="projects-section" style={{ paddingTop: 24 }}>
        <div className="container">
          <ScrollReveal>
            <Link to="/baja/gallery" className="gallery-banner">
              <img src={img('/images/baja-gallery/DSC05988.webp')} alt="Longhorn Baja Racing team with the 2025–26 car" className="gallery-banner-img" loading="lazy" />
              <div className="gallery-banner-content">
                <h3 className="gallery-banner-title">Photos from the season</h3>
                <span className="gallery-banner-link">Open the 2025–26 gallery <FiArrowRight aria-hidden="true" /></span>
              </div>
            </Link>
          </ScrollReveal>
          <ProjectNav />
        </div>
      </section>
    </div>
  )
}
