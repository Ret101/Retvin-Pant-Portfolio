import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import StickyTOC from '../../components/StickyTOC'
import img from '../../img'

// RoboBall: summer 2025 research internship at the TEES RAD Lab, Texas A&M. Text and images approved
// by the lab. Sources: the lab's public RoboBall III page, the internship slide, and the Ariadne paper's
// author list and abstract. The paper's publication status is deliberately not stated.

const toc = [
  { id: 'roboball', label: 'What RoboBall Is' },
  { id: 'my-work',  label: 'My Work'          },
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
            <h3>My Work</h3>
            <div className="lessons-grid">
              <div className="lesson-card lesson-card-key">
                <h4 className="lesson-card-title">Ball Mold &amp; Poka-Yoke Shell</h4>
                <span className="lesson-card-tag">Design</span>
                <p>
                  Designed and tested a custom 2 ft ball mold that improved assembly time in manufacturing, and
                  developed a poka-yoke (mistake-proof) shell so the pieces can only go together one way.
                </p>
              </div>
              <div className="lesson-card">
                <h4 className="lesson-card-title">Mounting Solutions</h4>
                <span className="lesson-card-tag">SolidWorks</span>
                <p>
                  Designed a range of mounts for the 6 ft and 2 ft balls in SolidWorks, including the wheeled
                  mounting frame below.
                </p>
              </div>
              <div className="lesson-card">
                <h4 className="lesson-card-title">Motor &amp; Ball Assembly</h4>
                <span className="lesson-card-tag">Build</span>
                <p>
                  Assembled the harmonic drive actuators and motors, and assembled the ball itself.
                </p>
              </div>
              <div className="lesson-card">
                <h4 className="lesson-card-title">Full-Ball Testing &amp; Crater Data</h4>
                <span className="lesson-card-tag">Testing</span>
                <p>
                  Tested the complete 6 ft and 2 ft balls, and took the ball out to craters for data collection.
                </p>
              </div>
            </div>
            <div className="arm-figs" style={{ marginTop: 24 }}>
              <figure className="is-photo">
                <img src={img('/images/roboball/ball-mold.webp')} alt="Printed ball mold section held in two hands" loading="lazy" />
                <figcaption>Ball mold work.</figcaption>
              </figure>
              <figure>
                <img src={img('/images/roboball/mount-cad.webp')} alt="SolidWorks CAD of a wheeled mounting frame" loading="lazy" />
                <figcaption>Mounting frame (SolidWorks).</figcaption>
              </figure>
              <figure>
                <img src={img('/images/roboball/ball-cad.webp')} alt="CAD of a spherical shell with an internal ring" loading="lazy" />
                <figcaption>Ball shell (CAD).</figcaption>
              </figure>
              <figure className="is-photo">
                <img src={img('/images/roboball/shell-coating.webp')} alt="A ball shell being spray coated in a booth" loading="lazy" />
                <figcaption>Shell coating.</figcaption>
              </figure>
              <figure className="is-photo">
                <img src={img('/images/roboball/electronics.webp')} alt="Electronics and battery packs inside a RoboBall frame" loading="lazy" />
                <figcaption>Internal electronics.</figcaption>
              </figure>
              <figure className="is-photo">
                <img src={img('/images/roboball/lab-robot.webp')} alt="Retvin Pant in the RAD Lab beside RoboBall hardware" loading="lazy" />
                <figcaption>At the RAD Lab.</figcaption>
              </figure>
            </div>
          </div>
        </ScrollReveal>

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
            <h4 className="fea-group-title">My Part</h4>
            <ul className="arm-list">
              <li>Worked on initial designs for the CubeSat sensor package prototypes in CAD</li>
              <li>Fabricated and machined prototype hardware</li>
              <li>Helped with testing</li>
              <li>Co-author on the paper</li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="skills" className="project-section">
            <h3>Skills Developed</h3>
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
