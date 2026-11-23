import { Link } from 'react-router-dom'
import { FiDownload, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import ScrollReveal from '../../components/ScrollReveal'
import StatRow from '../../components/StatRow'
import ProjectCard from '../../components/ProjectCard'
import StickyTOC from '../../components/StickyTOC'
import ProjectNav from '../../components/ProjectNav'
import FullCarIntegration from '../../components/FullCarIntegration'
import img from '../../img'

const toc = [
  { id: 'overview',           label: 'Overview'             },
  { id: 'at-a-glance',        label: '2025–26 Car'          },
  { id: 'parts',              label: 'Parts I Worked On'    },
  { id: 'design-philosophy',  label: 'Design Philosophy'    },
  { id: 'system-integration', label: 'Full Car Integration' },
  { id: 'leadership',         label: 'Leadership'           },
  { id: 'season-results',     label: 'Season Story'         },
  { id: 'vehicle-26-27',      label: '2026–27 Vehicle'      },
]

const teamStats = [
  { value: 'Co-Founder', label: 'Team Role' },
  { value: 'Co-Captain', label: 'Leadership' },
  { value: 'Vehicle Dynamics Lead', label: 'Technical Lead' },
]

// 2025–26 car at a glance
const carSpecs = [
  ['72.5 in', 'Wheelbase'],
  ['56.77 in', 'Track width (F/R)'],
  ['12 in', 'Wheel travel'],
  ['Kohler + CVT', 'Engine and drive'],
  ['Wishbone / trailing arm', 'Suspension (F/R)'],
]

const seasonResults = [
  { value: '65th / 83', label: 'Overall finish' },
  { value: 'Passed', label: 'Technical inspection' },
  { value: 'Passed', label: 'Dynamic brake check' },
  { value: '3 laps', label: 'Endurance completed' },
]

const philosophy = [
  { title: 'Rule Compliance', text: 'Design to margin, leaving more than 1 in and 3° of tolerance on Baja SAE rules, with at least two mock tech reviews built into design and fabrication.' },
  { title: 'Manufacturability', text: 'Use OEM components and subsystems where possible, minimize custom CNC parts, and keep manufacturing modular to suit a non-permanent workspace.' },
  { title: 'Durability', text: 'Minimum factor of safety above 2 on all critical components under 5–7 g of load, prioritizing durability over weight.' },
  { title: 'Serviceability', text: 'Critical outboard components easy to reach and replace, fewer fastener sizes, and quick fasteners wherever possible.' },
]

// The constraints the priorities were set against, one line each
const constraints = [
  { title: 'Spec engine', text: 'Same engine for every team, so performance comes from chassis and dynamics.' },
  { title: 'No legacy car', text: 'Every hardpoint derived from first principles, with no previous car to reference.' },
  { title: 'Competition durability', text: 'Suspension must survive endurance, impact and service loads.' },
  { title: 'Shared hardpoints', text: 'Steering, drivetrain and chassis share common hardpoints with no margin for error.' },
]

const goals2627 = [
  { tag: 'Packaging', title: 'Same Chassis, Tighter Packaging', text: 'With a limited budget, the chassis carries over. The focus shifts to packaging: how close and compact every system can sit in the car, as groundwork for future 4WD development.' },
  { tag: 'Suspension & Dynamics', title: 'Ride Height, Steering, and Weight', text: 'Revise the suspension for ride height and steering interferences, and fix the weight issues found on the first car.' },
  { tag: 'Manufacturing', title: 'Better DFM and DFA', text: 'Design suspension and dynamics parts to be easier to make and assemble, using off-the-shelf parts where applicable.' },
  { tag: 'Durability', title: 'Two Competitions, Five Months of Testing', text: 'Parts sized to survive both Williamsport and Michigan 2027 plus roughly five months of testing.' },
]

const subprojects25 = [
  {
    image: img('/images/Trailing Arm Images/trailing-arms-installed.jpeg'),
    title: 'Control Arms',
    description: 'Load-path optimized suspension links sized against max cornering, bump, and combined load cases. Geometry fixed by master sketch; structural cross-section driven by FEA.',
    to: '/baja/control-arms',
  },
  {
    image: img('/images/Hub stackup image.jpeg'),
    title: 'Rear Hub',
    description: 'Modified OEM hubs that ran the full competition with no deflection under braking, built as the fallback when a custom laminated-spline hub ran past the schedule.',
    to: '/baja/rear-hubs',
  },
  {
    image: img('/images/front-hub/upright-hub-assembly.webp'),
    title: 'Front Hub',
    description: 'Packages the wheel bearing, brake rotor and ball joint mounts within the master sketch hardpoints. Redesigned to a solid hub after a missed fillet left 0.02 in of material, then checked with static and fatigue FEA.',
    to: '/baja/front-hubs',
  },
  {
    image: img('/images/CV Axle Modification.jpeg'),
    title: 'Modified CV Axles',
    description: 'Stock CV axles were too short and narrowed the rear track. Extended them with machined press-fit sleeves and welded joints, keeping the shaft coaxial and restoring the designed track width.',
    to: '/baja/cv-axles',
  },
  {
    image: img('/images/car mastersketch v2.png'),
    title: 'Vehicle Master Sketch',
    description: 'Single source of truth for all suspension hardpoints. Defines roll and pitch instantaneous centers, camber curves, and packaging constraints that every downstream component is built from.',
    to: '/baja/master-sketch',
    inProgress: false,
  },
]

const bodyText = { color: 'var(--text-secondary)', fontSize: 'var(--step-body)', lineHeight: 1.75, maxWidth: 760 }
const bulletList = { color: 'var(--text-secondary)', paddingLeft: 20, lineHeight: 2, fontSize: 'var(--step-body)', maxWidth: 860 }

export default function LonghornBaja() {
  return (
    <div className="page-wrapper">
      <StickyTOC sections={toc} />

      {/* ── Hero ── */}
      <header className="detail-head container">
        <div className="detail-head-copy">
          <h1 className="detail-title is-long"><span className="plate plate-line">Longhorn Baja Racing</span></h1>
          <p className="detail-tag">The Baja SAE team I co-founded at UT Austin.</p>
        </div>
        <figure className="detail-head-media">
          <img src={img('/images/home/hero-185.webp')} alt="Car 185 airborne off a dirt jump at competition" style={{ objectPosition: 'center 62%' }} fetchpriority="high" />
        </figure>
      </header>

      {/* ── Intro and roles ── */}
      <section id="overview" className="projects-section" style={{ paddingTop: 40, paddingBottom: 0 }}>
        <div className="container">
          <ScrollReveal>
            <p style={{ ...bodyText, maxWidth: 700, marginBottom: 16 }}>
              I co-founded Longhorn Baja Racing and serve as Co-Captain and Vehicle Dynamics &amp; Vehicle
              Systems Lead. For the team's first competition vehicle I was responsible for end-to-end vehicle
              architecture: suspension geometry, kinematic targets, and cross-team packaging and integration
              across all subsystems.
            </p>
            <p style={{ marginBottom: 40 }}>
              <a href="https://longhornbajaracing.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-light)', fontSize: 'var(--step-body)' }}>
                Visit the team website <FiArrowUpRight aria-hidden="true" />
              </a>
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <StatRow stats={teamStats} />
          </ScrollReveal>
        </div>
      </section>

      {/* ── 25–26 Vehicle ── */}
      <section id="vehicle-25-26" className="projects-section" style={{ paddingTop: 48 }}>
        <div className="container">
          <ScrollReveal>
            <div id="at-a-glance" className="bento-panel glance-card">
              <div className="split-section">
                <div className="split-copy">
                  <h3 style={{ fontSize: '1.6rem', marginBottom: 12 }}>2025–26 car at a glance</h3>
                  <p style={{ ...bodyText, marginBottom: 28 }}>
                    Longhorn Baja's first competition car, designed from scratch with no previous car to
                    build from.
                  </p>
                  <div className="spec-grid">
                    {carSpecs.map(([value, label]) => (
                      <div key={label} className="spec-tile">
                        <div className="spec-tile-value">{value}</div>
                        <div className="spec-tile-label">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="split-copy" style={{ display: 'flex', justifyContent: 'center' }}>
                  <img
                    src={img('/images/Car render 25-26 clear background.png')}
                    alt="Longhorn Baja 2025–26 car render"
                    style={{ width: '100%', maxWidth: 500 }}
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="glance-results">
                <StatRow stats={seasonResults} />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div id="parts" className="project-section" style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: '1.6rem' }}>Parts I Worked On</h3>
              <p style={bodyText}>
                Subsystem components I designed, analyzed, or developed for the 2025–26 car.
              </p>
            </div>
          </ScrollReveal>

          <div className="project-grid">
            {subprojects25.map((p, i) => (
              <ProjectCard key={p.title} {...p} delay={(i % 3) + 1} />
            ))}
          </div>

          <ScrollReveal>
            <div id="design-philosophy" className="project-section" style={{ marginTop: 64 }}>
              <h3 style={{ fontSize: '1.6rem' }}>Design Philosophy</h3>
              <p style={bodyText}>
                As a first-year team, the 2025–26 car was designed around four priorities, in order.
              </p>
              <div className="lessons-grid">
                {philosophy.map((c, i) => (
                  <div key={c.title} className="lesson-card">
                    <h4 className="lesson-card-title">{c.title}</h4>
                    <span className="lesson-card-tag">{`Priority ${i + 1}`}</span>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
              <h4 className="fea-group-title" style={{ marginTop: 32 }}>Constraints</h4>
              <ul className="constraint-grid" style={{ listStyle: 'none', padding: 0 }}>
                {constraints.map(c => (
                  <li key={c.title}><strong>{c.title}</strong>{c.text}</li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div id="system-integration" className="project-section">
              <h3 style={{ fontSize: '1.6rem' }}>Full Car Integration</h3>
              <p style={bodyText}>
                Every subsystem on the car is packaged around one set of shared hardpoints, kept in
                the{' '}<Link to="/baja/master-sketch" style={{ color: 'var(--accent-light)' }}>master sketch</Link>.
                The suspension geometry, kinematics and Lotus Shark work are on the{' '}
                <Link to="/baja/control-arms" style={{ color: 'var(--accent-light)' }}>Control Arms</Link> page.
              </p>
              <ul style={bulletList}>
                <li>Integrated every subsystem's CAD into the full-car assembly, checked team files, led design reviews and made sure parts were designed for manufacturing</li>
                <li>Defined shared hardpoints and interface boundaries across chassis, drivetrain, steering, and hubs</li>
                <li>Resolved conflicts between suspension travel, drivetrain routing, and chassis packaging as the design iterated</li>
              </ul>
              <FullCarIntegration />
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div id="leadership" className="project-section">
              <h3 style={{ fontSize: '1.6rem' }}>Leadership &amp; Team Development</h3>
              <ul style={bulletList}>
                <li>Co-founded the team and, as Co-Captain, led it through its first full design cycle to its first competition</li>
                <li>Worked with UT Austin administration to establish the new team and support its operations as a student organization</li>
                <li>Led CAD trainings to bring new members up to speed on the team's design tools and workflow</li>
                <li>Led the team's progress on the Design Review Briefing (DRB) submitted for competition</li>
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div id="season-results" className="project-section">
              <h3 style={{ fontSize: '1.6rem' }}>Season Story</h3>
              <p style={bodyText}>
                As a first-year team, the main goal at competition was to pass technical inspection, which
                we did. The car also passed the dynamic brake check and finished 65th overall out of 83 teams.
              </p>
              <p style={{ ...bodyText, marginTop: 16 }}>
                We then competed in the endurance race, where the driveshaft (a separate part from the
                extended CV axles) fell out of the rear differential multiple times. We still completed 3
                full laps.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div id="drb" className="doc-card">
              <a href={img('/documents/Longhorn-Baja-185-DRB.pdf')} target="_blank" rel="noopener noreferrer" className="doc-card-preview">
                <img src={img('/images/drb-cover.webp')} alt="2026 Baja SAE Design Review Briefing title slide, car 185" loading="lazy" />
              </a>
              <div className="doc-card-body">
                <h3 className="doc-card-title">Design Review Briefing (DRB)</h3>
                <span className="doc-card-tag">Competition document, PDF, 74 slides</span>
                <p className="doc-card-desc">
                  The team's 2026 Baja SAE design review for car #185, presenting the full vehicle design
                  across every subsystem to the competition judges. I led the team's progress on the DRB.
                </p>
                <div className="doc-card-actions">
                  <a href={img('/documents/Longhorn-Baja-185-DRB.pdf')} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    View DRB
                  </a>
                  <a href={img('/documents/Longhorn-Baja-185-DRB.pdf')} download="Longhorn-Baja-185-DRB.pdf" className="btn btn-outline">
                    <FiDownload size={14} />
                    Download
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 26–27 Vehicle ── */}
      <section id="vehicle-26-27" className="projects-section" style={{ paddingTop: 48 }}>
        <div className="container">
          <ScrollReveal>
            <div className="section-marker" style={{ marginBottom: 32 }}>
              <div className="section-marker-inner">2026–27 Vehicle, Next Season</div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="project-section">
              <h3>An Evolution of the First Car</h3>
              <p style={bodyText}>
                The 2026–27 car is an improvement on the 2025–26 car rather than a clean-sheet design. With
                money limited, the chassis stays the same and the effort goes into packaging, refinement, and
                durability.
              </p>
              <div className="lessons-grid">
                <div className="lesson-card lesson-card-key">
                  <h4 className="lesson-card-title">Test, and Learn as Much as Possible</h4>
                  <span className="lesson-card-tag">Main Goal</span>
                  <p>
                    Testing is the priority this season: run the car hard and learn as much as possible to feed
                    future iterations.
                  </p>
                </div>
                {goals2627.map(g => (
                  <div key={g.title} className="lesson-card">
                    <h4 className="lesson-card-title">{g.title}</h4>
                    <span className="lesson-card-tag">{g.tag}</span>
                    <p>{g.text}</p>
                  </div>
                ))}
              </div>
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
