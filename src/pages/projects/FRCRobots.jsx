import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import Gallery from '../../components/Gallery'
import StickyTOC from '../../components/StickyTOC'
import img from '../../img'

const toc = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'my-contribution', label: 'My Contribution' },
  { id: 'robots',       label: 'Robots'       },
  { id: 'road-case',    label: 'Road Case'    },
]

const robots = [
  {
    title: 'Rooty',
    year: '2023',
    image: img('/images/rooty frc robot.jpg'),
    description: '6-subsystem robot capable of scoring at all positions. Features a 1-DOF arm, cone intake, cube shooter, and carbon fiber big stick.',
    to: '/team/frc-robots/rooty',
  },
  {
    title: 'Ringo',
    year: '2024',
    image: img('/images/ringo full assembly iso.png'),
    description: 'Combined shooter-intake with crankshaft angle control and a fast amp-scoring arm. Designed for the 2024 Crescendo game.',
    to: '/team/frc-robots/ringo',
  },
  {
    title: 'Brownout',
    year: '2024',
    image: img('/images/brownout robot frc.jpg'),
    description: 'Full redesign with under-bumper intake, variable-angle shooter, climbing mechanism, and far-side field scoring capability.',
    to: '/team/frc-robots/brownout',
  },
  {
    title: 'Additional Designs',
    year: '2023–2024',
    image: img('/images/additional robot design.png'),
    description: 'Additional robot concepts and designs developed during the 2023–2024 seasons for specific game scenarios and offseason events.',
    to: '/team/frc-robots/additional',
  },
]

const gallery = [
  { src: img('/images/rooty frc robot.jpg'), alt: 'Rooty 2023' },
  { src: img('/images/rooty full assembly.png'), alt: 'Rooty CAD' },
  { src: img('/images/ringo full assembly iso.png'), alt: 'Ringo 2024' },
  { src: img('/images/ringo iso back.png'), alt: 'Ringo CAD back' },
  { src: img('/images/brownout robot frc.jpg'), alt: 'Brownout 2024' },
  { src: img('/images/brownout robot in action frc.jpg'), alt: 'Brownout in action' },
  { src: img('/images/brownout iso front.png'), alt: 'Brownout CAD front' },
  { src: img('/images/brownout frc robot iso back.png'), alt: 'Brownout CAD back' },
  { src: img('/images/additional robot design.png'), alt: 'Additional robot designs' },
]

export default function FRCRobots() {
  return (
    <>
      <StickyTOC sections={toc} />
      <DetailPage
      backTo="/team"
      backLabel="Team Projects"
      tag="FRC Team 5414 · 2023–2024"
      title="FRC Robots (Team 5414)"
      heroImage={img('/images/brownout robot frc.jpg')}
      software={['Onshape CAD', 'Prototyping', '3D Printing', 'CNC Router', 'Shop Tools']}
      roles={['Technical Team Captain', 'Mechanical Designer', 'Fabrication Lead', 'Pit Boss']}
    >
      <ScrollReveal>
        <div id="introduction" className="project-section intro-tile">
          <h3>Introduction</h3>
          <p>
            Three competition robots designed and built across the 2023–2024 FRC seasons as Technical
            Team Captain for Team 5414. Each robot targeted a specific game's objectives with full
            mechanical ownership from concept through competition.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="my-contribution" className="project-section">
          <h3>My Contribution</h3>
          <ul className="contrib-grid">
            <li>Served as Technical Team Captain across the 2023 and 2024 seasons, leading the team's mechanical design</li>
            <li>Designed robot mechanisms in Onshape for Rooty, Ringo, and Brownout</li>
            <li>Led fabrication as Fabrication Lead, taking designs from CAD to competition robots</li>
            <li>Ran the pit at competitions as Pit Boss, managing repairs and readiness between matches</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="project-section">
          <h3>Robots</h3>
        </div>
      </ScrollReveal>

      <div id="robots" className="frc-robots-grid">
        {robots.map((robot, i) => (
          <ScrollReveal key={robot.title} delay={(i % 3) + 1}>
            <Link to={robot.to} className="frc-robot-card">
              <div className="frc-robot-card-img-wrap">
                <img src={robot.image} alt={robot.title} loading="lazy" />
              </div>
              <div className="frc-robot-card-body">
                <div className="frc-robot-card-header">
                  <span className="frc-robot-card-year">{robot.year}</span>
                  <span className="frc-robot-card-title">"{robot.title}"</span>
                </div>
                <p className="frc-robot-card-desc">{robot.description}</p>
                <span className="frc-robot-card-cta">View robot <FiArrowRight aria-hidden="true" /></span>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div id="road-case" className="project-section">
          <h3>Robotics Road Case</h3>
          <p>
            The team's pit case for competitions: a more secure, compact way to carry tools and parts to and
            from events. It sets up faster, keeps the pit organized and carries about twice the usual
            materials, enough to help other teams at events too.
          </p>
          <ul className="arm-list" style={{ marginTop: 14 }}>
            <li>Designed the case in Onshape: an upper assembly for COTS (off-the-shelf) parts, for the team or to share, and a lower assembly with tote bins, a battery charger and shelves for each subsystem's toolbox</li>
            <li>Led assembly of the finished case for competition use</li>
          </ul>
          <p className="fine-print" style={{ marginTop: 10 }}>Onshape CAD · 3D printing · CNC mill · shop tools. Roles: designer, assembly lead.</p>
          <div className="rb-figs is-3">
            <figure className="is-photo">
              <img src={img('/images/roadcase at competition.webp')} alt="The road case set up in the team pit at competition" loading="lazy" />
              <figcaption>In the pit at competition.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/roadcase front view.png')} alt="Road case CAD, front view" loading="lazy" />
              <figcaption>CAD, front view.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/roadcase iso view.png')} alt="Road case CAD, iso view showing the upper and lower assemblies" loading="lazy" />
              <figcaption>CAD, iso view: upper COTS storage and lower tote bin assembly.</figcaption>
            </figure>
          </div>
          <details className="road-case-cad">
            <summary>Open the 3D CAD viewer</summary>
            <iframe
              src="https://gmail2144250.autodesk360.com/shares/public/SH30dd5QT870c25f12fc2d0e9604df049a03?mode=embed"
              width="100%"
              height="460"
              loading="lazy"
              allowFullScreen
              title="Robotics Road Case CAD"
            />
          </details>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <Gallery images={gallery} />
      </ScrollReveal>
    </DetailPage>
    </>
  )
}
