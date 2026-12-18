import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import Gallery from '../../components/Gallery'
import StickyTOC from '../../components/StickyTOC'
import CornerCutaway from '../../components/CornerCutaway'
import img from '../../img'
import { SharedIntro, SharedLoads, LessonsIntro, OverallLessonCards, sharedGallery, sharedToc, feaGroups, FeaGroup, ResultsTable, LoadsInflatedCallout, buildGroups, BuildGroup, trussNote } from './controlArms2526'

// 2025–26 front control arms (EJH-412). Split out of the Control Arms page; the shared engineering
// (kinematics, material choice, load cases, forces) is shared with the other arm's page.

const toc = [
  ...sharedToc,
  { id: 'cad',             label: 'CAD'             },
  { id: 'load-cases',      label: 'Load Cases'      },
  { id: 'forces-analysis', label: 'Forces Analysis' },
  { id: 'fea',             label: 'FEA Results'     },
  { id: 'manufacturing',   label: 'Manufacturing'   },
  { id: 'final-build',     label: 'Final Build'     },
  { id: 'lessons-learned', label: 'Lessons Learned' },
  { id: 'steering',        label: 'Steering Check'  },
]

const gallery = [
  ...sharedGallery,
  { src: img('/images/Front Control Arms.png'), alt: 'Front control arms CAD' },
  { src: img('/images/Front Control Arm Render.png'), alt: 'Front control arm render' },
  { src: img('/images/Front Control Arms.jpeg'), alt: 'Fabricated front lower control arm' },
]

export default function BajaFrontControlArms() {
  return (
    <>
      <StickyTOC sections={toc} />
      <DetailPage
        backTo="/baja/2025-26"
        backLabel="2025–26 car"
        tag="SAE Baja · EJH-412 · Suspension Design"
        title="Front Control Arms"
        heroImage={img('/images/Front Control Arms.jpeg')}
        heroStyle={{ backgroundSize: 'cover', backgroundPosition: 'center 55%' }}
        software={['SolidWorks CAD', 'Ansys Mechanical', 'Lotus Shark']}
        roles={['Mechanical Designer', 'Vehicle Dynamics Lead']}
      >
        <SharedIntro side="front" />

        <ScrollReveal>
          <div id="cad" className="project-section">
            <h3>CAD</h3>
            <div className="project-image-grid">
              <img src={img('/images/Front Control Arm Render.png')} alt="Front control arm render" loading="lazy" />
              <img src={img('/images/Front Control Arms.png')} alt="Front control arms CAD" loading="lazy" />
            </div>
            <CornerCutaway car="2025-26" end="front" />
          </div>
        </ScrollReveal>

        <SharedLoads />

        <ScrollReveal>
          <div id="fea" className="project-section">
            <h3>FEA Results</h3>
            <p>
              Both arms were run through each <a href="#load-cases">load case</a> in
              Ansys Mechanical (static structural, 4130 steel), checking stress in the weld heat-affected
              zone and in the base metal away from the welds. Each image pairs weld-zone stress on the left
              with base-metal stress or deformation on the right; use the arrows to step through the cases.
            </p>
            <LoadsInflatedCallout />
            <h4 className="fea-group-title">Worst-case results</h4>
            <ResultsTable side="front" />
            <ul className="fea-notes">
              <li>
                Safety factor = yield ÷ peak stress. Yield taken as 63.1 ksi for 4130 base metal and 44 ksi
                in the weld zone (as-welded, not heat-treated). The front arms were fixed at both chassis
                pivots and loaded at the ball joint (and the shock tab on the lower arm), with forces from
                the force balance on the upright.
              </li>
              <li>
                The upper arm clears every case. The lower arm shows a safety factor below 1 at these loads.
                The analysis is linear, so stresses past yield are over-predicted, and the loads are already
                2–3× expected, so 0.5 here is roughly 1–1.5 at real loads. The limit is the short open tube
                bay next to the ball joint, the first place to revisit once real loads are measured.
              </li>
            </ul>
            <p className="fea-plots-intro">The plots below are the full set behind this table.</p>
            <FeaGroup group={feaGroups.front} />
            <h4 className="fea-group-title">What the FEA Changed</h4>
            <div className="lessons-grid">
              <div className="lesson-card">
                <h4 className="lesson-card-title">A Gusset on the Lower Arm</h4>
                <span className="lesson-card-tag">Front</span>
                <p>
                  Without the gusset, the worst case (6 Bump + cornering) peaked at 230.6 ksi with a
                  safety factor of 0.19, deflecting 0.50 in. A 0.125 in 4130 gusset brought that to
                  78.2 ksi, a safety factor of 0.56 and 0.047 in of deflection: about 10 times stiffer.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="manufacturing" className="project-section">
            <h3>Manufacturing</h3>
            <BuildGroup group={buildGroups.front} />
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="final-build" className="project-section">
            <h3>Final Build</h3>
            <p>{trussNote}</p>
            <p>
              On the front lower arm, a formed gusset plate fills the inside of the arm between the
              lower shock mount and the outboard ball joint. That region takes the highest combined
              load from the shock reaction, braking, and cornering.
            </p>
            <div className="project-image-grid">
              <img
                src={img('/images/Front Control Arms.jpeg')}
                alt="Fabricated front lower control arm with welded gusset plate, mounted to the chassis with Fox shock"
                style={{ height: 480 }}
                loading="lazy"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="lessons-learned" className="project-section">
            <h3>Lessons Learned</h3>
            <LessonsIntro />
            <div className="lessons-grid">
              <div className="lesson-card lesson-card-key">
                <h4 className="lesson-card-title">Vertical Weld Cups &amp; Custom Misalignment Spacers</h4>
                <span className="lesson-card-tag">Front · Biggest Lesson</span>
                <p>
                  This year's horizontal weld cup orientation caused multiple tolerance stack-up issues and
                  quickly maxed out the spherical bearings' angular limits along the control arm's arc of
                  travel, heavily limiting both steering and suspension travel. Mounting the weld cups
                  vertically and taking the extra time to make custom misalignment spacers for the front
                  upright would give the steering much more room to work.
                </p>
              </div>
              <div className="lesson-card">
                <h4 className="lesson-card-title">Upper Arm Material</h4>
                <span className="lesson-card-tag">Front</span>
                <p>
                  The front upper control arm sees minimal load, so a lighter material could be considered.
                </p>
              </div>
              <div className="lesson-card">
                <h4 className="lesson-card-title">Gull-Wing Lower Arm</h4>
                <span className="lesson-card-tag">Front</span>
                <p>
                  Reshaping the front lower control arm into a gull-wing profile would give it extra clearance.
                </p>
              </div>
              <OverallLessonCards />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="steering" className="project-section">
            <h3>Steering Check</h3>
            <p>Steering swept through its range of travel.</p>
            <video
              src={img('/images/steering-video.mp4')}
              poster={img('/images/posters/steering-video.webp')}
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
          <Gallery images={gallery} />
        </ScrollReveal>
      </DetailPage>
    </>
  )
}
