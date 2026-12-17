import { Link } from 'react-router-dom'
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import ScrollReveal from '../../components/ScrollReveal'
import ProjectNav from '../../components/ProjectNav'
import BajaCarCard from '../../components/BajaCarCard'
import CarCompare from '../../components/CarCompare'
import img from '../../img'

// The Baja landing page: who the team is, my role, one card per car (newest first),
// and the car-to-car CAD comparison. Each car's write-ups live on its own page.

const roles = [
  ['Co-Founder', 'Started the team at UT Austin in 2025'],
  ['Co-Captain', 'Led the team through its first design cycle and competition'],
  ['Vehicle Dynamics Lead', 'Suspension, steering, uprights, hubs, brakes and power transfer'],
  ['CAD Integration', 'Integrated and managed the full-car CAD across every subsystem, on both cars'],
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
      'My parts: front control arms, a machined 7075-T6 rear trailing arm and weld-cup ball joints',
      'Integrated and managed the full-car CAD across every subsystem',
    ],
    cta: 'Open the 2026–27 car',
    projects: [
      { to: '/baja/2026-27/front-control-arms', title: 'Front Control Arms',       line: '6061-T6 upper and 4130 lower arms, double unequal-length A-arms', image: img('/images/baja-2627/story/front-arm-card.webp') },
      { to: '/baja/2026-27/rear-trailing-arm',  title: 'Rear Semi-Trailing Arm',   line: 'From 7 of 14 load cases passed to a minimum SF of 1.71', image: img('/images/baja-2627/story/trailing-arm-card.webp') },
      { to: '/baja/2026-27/weld-cups',         title: 'Weld Cups',                line: 'Spherical bearings in welded cups, in place of bolt-on ball joints', image: img('/images/baja-2627/story/weld-cup-iso.webp') },
    ],
  },
  {
    to: '/baja/2025-26',
    image: img('/images/baja/car-185-airborne.webp'),
    imageAlt: 'Car 185 airborne off a dirt jump at competition',
    imageStyle: { objectPosition: 'center 42%' },
    number: 185,
    name: 'EJH-412',
    subtitle: 'The team’s first ever car',
    season: '2025–26',
    status: 'Raced',
    facts: [
      'Finished 65th of 83, with 3 endurance laps completed',
      'Passed technical inspection and the dynamic brake check',
      'Designed from scratch, with no previous car to start from',
      'Integrated and managed the full-car CAD across every subsystem',
    ],
    cta: 'Open the 2025–26 car',
    projects: [
      { to: '/baja/front-control-arms', title: 'Front Control Arms',  line: 'Double A-arms; a gusset from the FEA and printed weld-cup jigs', image: img('/images/Front Control Arms.jpeg') },
      { to: '/baja/rear-trailing-arm',  title: 'Rear Semi-Trailing Arm', line: 'Remade from the FEA, with adjustability built in', image: img('/images/Trailing Arm Images/trailing-arms-installed.jpeg') },
      { to: '/baja/control-arms',  title: 'Control Arms Overview', line: 'Kinematics, tube selection, load cases and the FEA summary', image: img('/images/Lotus Full Car Suspension Hardpoint Verification.png') },
      { to: '/baja/front-hubs',    title: 'Front Hub',             line: 'Redesigned solid after a missed fillet; static and fatigue FEA', image: img('/images/front-hub/upright-hub-assembly.webp') },
      { to: '/baja/rear-hubs',     title: 'Rear Hub',              line: 'Modified OEM hubs that ran the full competition', image: img('/images/Hub stackup image.jpeg') },
      { to: '/baja/cv-axles',      title: 'Modified CV Axles',     line: 'Extended with press-fit sleeves to restore the rear track', image: img('/images/CV Axle Modification.jpeg') },
      { to: '/baja/master-sketch', title: 'Vehicle Master Sketch', line: 'The single source of truth for every hardpoint', image: img('/images/car mastersketch v2.png') },
    ],
  },
]

const bulletList = { color: 'var(--text-secondary)', paddingLeft: 20, lineHeight: 2, fontSize: 'var(--step-body)', maxWidth: 860 }

export default function LonghornBaja() {
  return (
    <div className="page-wrapper baja-landing">
      {/* ── Hero: text and roles beside the photo ── */}
      <header className="detail-head container baja-hero">
        <div className="detail-head-copy">
          <h1 className="detail-title"><span className="plate plate-line">Longhorn Baja Racing</span></h1>
          <p className="detail-tag">
            The Baja SAE team I co-founded at UT Austin. We design, build and race a single-seat off-road
            car each season.
          </p>
          <dl className="baja-roles">
            {roles.map(([role, text]) => (
              <div key={role}>
                <dt>{role}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <a href="https://longhornbajaracing.com/" target="_blank" rel="noopener noreferrer" className="text-link">
            Visit the team website <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <figure className="detail-head-media">
          <img src={img('/images/baja/car-185-airborne.webp')} alt="Car 185 airborne off a dirt jump at competition" fetchpriority="high" />
        </figure>
      </header>

      <section className="projects-section" style={{ paddingTop: 16, paddingBottom: 0 }}>
        <div className="container">
          {/* ── The cars, newest first ── */}
          <h2 className="baja-cars-title">The cars</h2>
          <div className="baja-cars">
            {cars.map(c => <BajaCarCard key={c.to} {...c} />)}
          </div>

          {/* ── Car-to-car comparison ── */}
          <ScrollReveal>
            <section id="compare" className="project-section baja-compare">
              <h2 className="baja-cars-title">What changed, car to car</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--step-body)', lineHeight: 1.7, maxWidth: 780 }}>
                Pick a subsystem to see both cars in the same view. Where the two renders line up, drag the
                slider; elsewhere they sit side by side, with a note when the angles differ.
              </p>
              <CarCompare />
            </section>
          </ScrollReveal>

          {/* ── Leadership ── */}
          <ScrollReveal>
            <div id="leadership" className="project-section">
              <h3 style={{ fontSize: '1.6rem' }}>Leadership &amp; Team Development</h3>
              <ul style={bulletList}>
                <li>Co-founded the team and, as Co-Captain, led it through its first full design cycle to its first competition</li>
                <li>Worked with UT Austin administration to establish the new team and support its operations as a student organization</li>
                <li>Integrated and managed the full-car CAD across every subsystem on both cars</li>
                <li>Led CAD trainings to bring new members up to speed on the team's design tools and workflow</li>
                <li>Led the team's progress on the Design Review Briefing (DRB) submitted for competition</li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Season Photo Gallery link ── */}
      <section className="projects-section" style={{ paddingTop: 0 }}>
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
