import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import StickyTOC from '../../components/StickyTOC'
import img from '../../img'

// RoboBall: summer 2025 research internship at the TEES RAD Lab, Texas A&M. Text and images approved
// by the lab. Sources: the lab's public RoboBall III page, the internship slide, and the Ariadne paper's
// author list and abstract. The paper's publication status is deliberately not stated.

// One section per piece of work. Points use only what the owner has stated (slide + follow-ups).
const work = [
  {
    id: 'ball-mold', tag: 'Design', title: 'Ball Mold & Poka-Yoke Shell',
    points: [
      'Designed and tested a custom 2 ft ball mold that improved assembly time in manufacturing',
      'Developed a poka-yoke (mistake-proof) shell so the pieces can only go together one way',
    ],
    figs: [
      { src: '/images/roboball/ball-mold.webp', photo: true, alt: 'Printed ball mold section held in two hands', caption: 'Ball mold work.' },
      { src: '/images/roboball/ball-cad.webp', alt: 'CAD of a spherical shell with an internal ring', caption: 'Ball shell (CAD).' },
      { src: '/images/roboball/shell-coating.webp', photo: true, alt: 'A ball shell being spray coated in a booth', caption: 'Shell being coated.' },
    ],
  },
  {
    id: 'mounts', tag: 'SolidWorks', title: 'Mounting Solutions',
    points: [
      'Designed a range of mounts for the 6 ft and 2 ft balls in SolidWorks',
      'Designed the rotating cart that holds the shell while a UR5e arm sprays its coating autonomously',
      'Turning the shell under the arm keeps the coating an even thickness all the way around, with no thick spots that could hurt traction',
    ],
    figs: [
      { src: '/images/roboball/mount-cad.webp', alt: 'SolidWorks CAD of the wheeled rotating cart that turns the ball shell for coating', caption: 'Rotating cart for robotic shell coating (SolidWorks).' },
    ],
  },
  {
    id: 'assembly', tag: 'Build', title: 'Motor & Ball Assembly',
    points: [
      'Assembled the harmonic drive actuators and motors',
      'Assembled the ball itself',
    ],
    figs: [
      { src: '/images/roboball/electronics.webp', photo: true, alt: 'Electronics and battery packs inside a RoboBall frame', caption: 'Internal electronics.' },
      { src: '/images/roboball/lab-robot.webp', photo: true, alt: 'Retvin Pant in the RAD Lab beside RoboBall hardware', caption: 'At the RAD Lab.' },
    ],
  },
  {
    id: 'testing', tag: 'Testing', title: 'Full-Ball Testing & Crater Data',
    points: [
      'Tested the complete 6 ft and 2 ft balls',
      'Took the ball out to craters for data collection',
    ],
    figs: [
      { src: '/images/roboball/ball-field.webp', photo: true, alt: 'RoboBall shell sitting in a grassy field', caption: 'RoboBall out in the field.' },
    ],
  },
]

const toc = [
  { id: 'roboball', label: 'What RoboBall Is' },
  ...work.map(w => ({ id: w.id, label: w.title })),
  { id: 'ariadne',  label: 'Ariadne'          },
  { id: 'skills',   label: 'Skills'           },
]

const body = { color: 'var(--text-secondary)', fontSize: 'var(--step-body)', lineHeight: 1.7, maxWidth: 780 }

export default function RoboBall() {
  return (
    <>
      <StickyTOC sections={toc} />
      <DetailPage
        backTo="/industry"
        backLabel="Industry & Research"
        tag="TEES RAD Lab, Texas A&M · Research Intern · Summer 2025"
        title="RoboBall"
        heroImage={img('/images/roboball/ball-field.webp')}
        heroStyle={{ backgroundSize: 'cover', backgroundPosition: 'center 60%' }}
        software={['SolidWorks', 'Mastercam', 'HAAS 3- and 5-axis CNC', 'Lathe']}
        roles={['Research Intern', 'Mechanical Design']}
      >
        <ScrollReveal>
          <div id="roboball" className="project-section intro-tile">
            <h3>What RoboBall Is</h3>
            <p style={body}>
              RoboBall is the Robotics and Automation Design (RAD) Lab's family of pendulum-driven
              spherical robots at Texas A&amp;M. RoboBall II has a 6 ft outer shell and serves as a testbed
              for controls research. RoboBall III, the next generation, is built for practical use, with a
              payload bay inside its drive axle that can carry and deploy 16U of payload. RoboBall has been
              tested climbing and descending slopes, on grass and gravel, and driving on water, with
              applications that include exploring and returning samples from lunar craters.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="my-work" className="project-section">
            <h3>My Work at a Glance</h3>
            <div className="rb-index">
              {work.map(w => (
                <a key={w.id} href={`#${w.id}`} className="rb-index-item">
                  <span className="lesson-card-tag">{w.tag}</span>
                  <strong>{w.title}</strong>
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {work.map(w => (
          <div key={w.id} id={w.id}>
            <div className="section-marker">
              <div className="section-marker-inner">{w.title}</div>
            </div>
            <ScrollReveal>
              <div className="project-section rb-project">
                <div className="split-copy">
                  <span className="lesson-card-tag">{w.tag}</span>
                  <ul className="arm-list">
                    {w.points.map(pt => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
                <div className={`rb-figs is-${w.figs.length}`}>
                  {w.figs.map(f => (
                    <figure key={f.src} className={f.photo ? 'is-photo' : undefined}>
                      <img src={img(f.src)} alt={f.alt} loading="lazy" />
                      <figcaption>{f.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        ))}

        <div className="section-marker">
          <div className="section-marker-inner">Ariadne</div>
        </div>
        <ScrollReveal>
          <div id="ariadne" className="project-section">
            <h3>Ariadne: A Sensor Package Deployer for RoboBall III</h3>
            <p style={body}>
              Ariadne is a terrestrial prototype of a modular deployer that releases CubeSat-form-factor
              sensor packages from RoboBall III's payload bay. The packages are meant to act as expendable
              nodes for communication relay, local imaging and sensing. The deployer has to fit the narrow
              annular payload bay, stay secured while the robot rolls, keep the robot's center-of-gravity-driven
              mobility, and deploy from non-ideal attitudes; the packages stabilize upright on their own after
              release. In field tests, deployment and upright stabilization worked down to a RoboBall roll
              angle of 20°, and Wi-Fi relay tests extended usable range from about 87 m to 106 m.
            </p>
            <p className="fine-print">
              “Ariadne”: An Auxiliary Sensor Package Deployer for Extending the Mission Capabilities of
              RoboBall III. Rishi V. Jangale, Mauricio A. Treviño IV, Jared C. Byars, Christian J. Flewelling,
              Aaron Villanueva, Retvin Pant, Derek J. Pravecek, and Robert O. Ambrose. Robotics and
              Automation Design (RAD) Lab, Texas A&amp;M University.
            </p>
            <div className="rb-mypart">
            <h4>My Part</h4>
            <ul className="arm-list">
              <li>Worked on initial designs for the CubeSat sensor package prototypes in CAD</li>
              <li>Fabricated and machined prototype hardware</li>
              <li>Helped with testing</li>
              <li>Co-author on the paper</li>
            </ul>
            </div>
          </div>
        </ScrollReveal>

        <div className="section-marker">
          <div className="section-marker-inner">Skills Developed</div>
        </div>
        <ScrollReveal>
          <div id="skills" className="project-section">
            <ul className="arm-list">
              <li>Using Mastercam</li>
              <li>Operating HAAS 3- and 5-axis CNC mills and a lathe</li>
              <li>Designing with poka-yoke (mistake-proofing) techniques</li>
            </ul>
          </div>
        </ScrollReveal>
      </DetailPage>
    </>
  )
}
