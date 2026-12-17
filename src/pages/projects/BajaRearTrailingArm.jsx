import { Link } from 'react-router-dom'
import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import Gallery from '../../components/Gallery'
import StickyTOC from '../../components/StickyTOC'
import img from '../../img'
import { feaGroups, FeaGroup, ResultsTable, LoadsInflatedCallout, buildGroups, BuildGroup, trussNote } from './controlArms2526'

// 2025–26 rear semi-trailing arms (EJH-412). Split out of the Control Arms page; the shared engineering
// (kinematics, material choice, load cases, forces) stays on /baja/control-arms.

const toc = [
  { id: 'overview',        label: 'Overview'        },
  { id: 'cad',             label: 'CAD'             },
  { id: 'fea',             label: 'FEA Results'     },
  { id: 'manufacturing',   label: 'Manufacturing'   },
  { id: 'final-build',     label: 'Final Build'     },
  { id: 'lessons-learned', label: 'Lessons Learned' },
]

const gallery = [
  { src: img('/images/Rear Control Arm Render.png'), alt: 'Rear control arm render' },
  { src: img('/images/Rear Control Arms.png'), alt: 'Rear control arms CAD' },
  { src: img('/images/Trailing Arm Images/trailing-arms-installed.jpeg'), alt: 'Rear trailing arms installed' },
  { src: img('/images/Trailing Arm Images/trailing-arm-lbr-plate.jpeg'), alt: 'Rear trailing arm with LBR plate' },
]

export default function BajaRearTrailingArm() {
  return (
    <>
      <StickyTOC sections={toc} />
      <DetailPage
        backTo="/baja/2025-26"
        backLabel="2025–26 car"
        tag="SAE Baja · EJH-412 · Suspension Design"
        title="Rear Semi-Trailing Arm"
        heroImage={img('/images/Trailing Arm Images/trailing-arms-installed.jpeg')}
        heroStyle={{ backgroundSize: 'cover', backgroundPosition: 'center 65%' }}
        software={['SolidWorks CAD', 'Ansys Mechanical', 'Lotus Shark']}
        roles={['Mechanical Designer', 'Vehicle Dynamics Lead']}
      >
        <ScrollReveal>
          <div id="overview" className="project-section intro-tile">
            <h3>Overview</h3>
            <p>
              Welded semi-trailing arms in 1.25 in OD × 0.065 in wall 4130 chromoly, with toe links setting
              the rear geometry from the master sketch hardpoints I set. The kinematics, material choice,
              load cases and forces behind both the front and rear arms are on the{' '}
              <Link to="/baja/control-arms">Control Arms overview</Link>; the front arms have their{' '}
              <Link to="/baja/front-control-arms">own page</Link>.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="cad" className="project-section">
            <h3>CAD</h3>
            <div className="project-image-grid">
              <img src={img('/images/Rear Control Arm Render.png')} alt="Rear control arm render" loading="lazy" />
              <img src={img('/images/Rear Control Arms.png')} alt="Rear control arms CAD" loading="lazy" />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="fea" className="project-section">
            <h3>FEA Results</h3>
            <p>
              The trailing arm and toe rod were run through each{' '}
              <Link to="/baja/control-arms#load-cases">load case</Link> in Ansys Mechanical (static
              structural, 4130 steel), checking stress in the weld heat-affected zone and in the base metal
              away from the welds. Each image pairs weld-zone stress on the left with base-metal stress or
              deformation on the right; use the arrows to step through the cases.
            </p>
            <LoadsInflatedCallout />
            <h4 className="fea-group-title">Worst-case results</h4>
            <ResultsTable side="rear" />
            <ul className="fea-notes">
              <li>
                Safety factor = yield ÷ peak stress. Yield taken as 63.1 ksi for 4130 base metal and 44 ksi
                in the weld zone (as-welded, not heat-treated). The trailing arm was fixed at its front pivot
                rod end and loaded at the tire contact patch, shock and both links; the toe rod was fixed at
                its chassis-end bung and loaded axially at the outboard end. All forces come from the force
                balance on the upright.
              </li>
              <li>
                The toe rod clears every case. The v4 trailing arm shows a safety factor below 1 at these
                loads. The analysis is linear, so stresses past yield are over-predicted, and the loads are
                already 2–3× expected, so 0.5 here is roughly 1–1.5 at real loads. The limit is the shock tab
                sitting mid-span on the upper tube, so the tube bends; it is the first place to revisit once
                real loads are measured.
              </li>
              <li>
                *On the trailing arm the weld-zone peak sits on the bonded shock tab, a modelling
                artifact, so the base metal sets its safety factor.
              </li>
            </ul>
            <p className="fea-plots-intro">The plots below are the full set behind this table.</p>
            <FeaGroup group={feaGroups.rear} />
            <h4 className="fea-group-title">What the FEA Changed</h4>
            <div className="lessons-grid">
              <div className="lesson-card">
                <h4 className="lesson-card-title">A Redesigned Trailing Arm</h4>
                <span className="lesson-card-tag">Rear</span>
                <p>
                  In the original design the whole upper tube bent under load, so we remade the
                  trailing arm from the FEA. The original deflected 0.68 in under case 3 (jump landing);
                  the v4 redesign deflects 0.44 in (about 35% less) and peaks at 132.1 ksi instead of
                  144.6 ksi.
                </p>
              </div>
              <div className="lesson-card">
                <h4 className="lesson-card-title">Adjustability Built In</h4>
                <span className="lesson-card-tag">Rear</span>
                <p>
                  The chassis came out slightly off from CAD, so we added adjustability to the v4
                  trailing arm design to take up the difference on the car.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="manufacturing" className="project-section">
            <h3>Manufacturing</h3>
            <BuildGroup group={buildGroups.rear} />
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="final-build" className="project-section">
            <h3>Final Build</h3>
            <p>{trussNote}</p>
            <p>
              On the rear semi-trailing arms, a laser-cut LBR plate ties the upright mount into the
              arm's tube members, closing out the open truss section near the hub so the drive and
              braking loads are spread across the arm instead of concentrating at single tube joints.
            </p>
            <div className="project-image-grid">
              <img
                src={img('/images/Trailing Arm Images/trailing-arms-installed.jpeg')}
                alt="Rear view of both semi-trailing arms installed with hubs, axles, and toe links"
                style={{ height: 360 }}
                loading="lazy"
              />
              <img
                src={img('/images/Trailing Arm Images/trailing-arm-lbr-plate.jpeg')}
                alt="Rear semi-trailing arm with welded LBR plate, hub, and Fox shock"
                style={{ height: 360 }}
                loading="lazy"
              />
            </div>
            <div className="project-image-grid">
              <img
                src={img('/images/Trailing Arm Images/trailing-arm-top-view.jpeg')}
                alt="Top-down view of trailing arm, axle, and toe link running to the gearbox"
                style={{ height: 420 }}
                loading="lazy"
              />
              <img
                src={img('/images/Trailing Arm Images/trailing-arm-axle-toe-links.jpeg')}
                alt="Close-up of axle and toe links between the gearbox and the trailing arm"
                style={{ height: 420 }}
                loading="lazy"
              />
            </div>

            <p style={{ marginTop: 20 }}>Cycling the rear suspension through its travel on the bench:</p>
            <video
              src={img('/images/Trailing Arm Images/trailing-arm-travel.mp4')}
              poster={img('/images/posters/trailing-arm-travel.webp')}
              preload="none"
              controls
              muted
              loop
              playsInline
              style={{ width: '100%', borderRadius: 'var(--radius-sm)', border: '1px solid var(--card-border)', display: 'block', marginTop: 16 }}
            />
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="lessons-learned" className="project-section">
            <h3>Lessons Learned</h3>
            <div className="lessons-grid">
              <div className="lesson-card">
                <h4 className="lesson-card-title">Double Shear Toe Rods</h4>
                <span className="lesson-card-tag">Rear</span>
                <p>
                  The rear toe rod mounts are currently single shear and should be moved to double shear for
                  added support.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <Gallery images={gallery} />
        </ScrollReveal>
      </DetailPage>
    </>
  )
}
