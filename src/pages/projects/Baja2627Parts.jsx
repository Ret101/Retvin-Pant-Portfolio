import { Link } from 'react-router-dom'
import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import StickyTOC from '../../components/StickyTOC'
import LoopVideo from '../../components/LoopVideo'
import CornerCutaway from '../../components/CornerCutaway'
import img from '../../img'

// The three 2026–27 (Theseus) part write-ups. The car is still being built, so each page is marked
// in progress. Sources: the 2026–27 design review deck and the owner's fact list.
// Front control arm FEA results are held back until confirmed.

const body = { color: 'var(--text-secondary)', fontSize: 'var(--step-body)', lineHeight: 1.7, maxWidth: 780 }
const clip = (file, caption) => (
  <figure key={file}>
    <LoopVideo src={`/images/baja-2627/motion/${file}.mp4`} poster={`/images/baja-2627/motion/${file}-poster.webp`} label={caption} />
    <figcaption>{caption}</figcaption>
  </figure>
)
const shared = {
  backTo: '/baja/2026-27',
  backLabel: 'Theseus, 2026–27',
  software: ['SolidWorks CAD', 'Ansys Mechanical', 'Lotus Shark'],
  roles: ['Mechanical Designer', 'Vehicle Dynamics Lead'],
  inProgress: true,
}

export function FrontControlArms2627() {
  return (
    <>
      <StickyTOC sections={[{ id: 'design', label: 'Design' }, { id: 'analysis', label: 'Analysis' }, { id: 'motion', label: 'In Motion' }]} />
      <DetailPage {...shared} tag="SAE Baja · Theseus · Suspension Design" title="Front Control Arms"
        heroImage={img('/images/baja-2627/compare/front-susp-iso-2627.webp')} heroStyle={{ backgroundColor: '#fff', backgroundSize: 'contain' }}>
        <ScrollReveal>
          <div id="design" className="project-section">
            <h3>Design</h3>
            <ul className="arm-list">
              <li><strong>Layout</strong> double unequal-length A-arms, for camber gain in bump</li>
              <li><strong>Upper arm</strong> 6061-T6 with a mid brace</li>
              <li><strong>Lower arm</strong> 4130 with gussets at the ball-joint cup and an integrated shock mount</li>
              <li><strong>Shocks</strong> Fox dual-rate coilovers, with a modular mount for different motion ratios</li>
              <li><strong>Pivots</strong> Delrin bushings with stainless spacers, double-shear mounts throughout</li>
              <li><strong>Ball joints</strong> spherical bearings in <Link to="/baja/2026-27/weld-cups" className="text-link">weld cups</Link></li>
              <li><strong>Travel and steering</strong> 13 in of wheel travel, 45° of upright rotation each way, 7° static caster</li>
            </ul>
            <figure className="split-media" style={{ marginTop: 24 }}>
              <img src={img('/images/baja-2627/story/front-arm-card.webp')} alt="CAD of the 2026–27 front lower control arm with its weld cups" loading="lazy" style={{ background: '#fff' }} />
              <figcaption>Front lower arm with its weld cups (CAD).</figcaption>
            </figure>
            <CornerCutaway car="2026-27" end="front" />
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="analysis" className="project-section">
            <h3>Analysis</h3>
            <p style={body}>
              Ansys static structural with both pivots fixed and the ball-joint and shock loads applied as
              remote forces, using loads from the team's in-house calculator. Pass criteria: static SF ≥ 2.0
              using the reduced weld-zone yield (4130: 414 MPa, 6061: 205 MPa), and fatigue n<sub>f</sub> ≥ 1.5
              (Goodman and Basquin).
            </p>
            <p className="fine-print">Results will be added once the analysis is final.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="motion" className="project-section">
            <h3>In Motion</h3>
            <div className="motion-grid is-three">
              {clip('front-bump', 'Front suspension in bump, front view')}
              {clip('front-droop', 'Front suspension in droop, front view')}
              {clip('front-roll', 'Front suspension in roll, front view')}
              {clip('steering', 'Steering lock to lock, iso view')}
              {clip('steering-top', 'Steering lock to lock, top view')}
            </div>
          </div>
        </ScrollReveal>
      </DetailPage>
    </>
  )
}

const steps = [
  { n: '01', title: 'Issue', text: 'The first 7075-T6 arm passed only 7 of 14 realistic load cases. Its worst safety factor was 0.79, in a 3 ft landing, with the stress where the welded steel shock-tab saddle ends.' },
  { n: '02', title: 'Analysis', text: 'Loads from the team’s in-house calculator fed Ansys static structural runs. I tested five lightweight variants (pockets and lightening holes), each through all 14 realistic cases.' },
  { n: '03', title: 'Change', text: 'The welded steel tabs became a bolted 7075-T6 clevis (224 g), removing the hot spot on the arm’s top rail.' },
  { n: '04', title: 'Result', text: 'The final arm with its bolted clevis has a minimum static safety factor of 1.71 across all 14 cases, above the 1.5 target, and passes the fatigue check. These are analysis results; strain gauges are planned to check them against measured loads.' },
]

export function RearTrailingArm2627() {
  return (
    <>
      <StickyTOC sections={[{ id: 'design', label: 'Design' }, { id: 'redesign', label: 'From 7 of 14 to SF 1.71' }, { id: 'motion', label: 'In Motion' }]} />
      <DetailPage {...shared} tag="SAE Baja · Theseus · Suspension Design" title="Rear Semi-Trailing Arm"
        heroImage={img('/images/baja-2627/story/trailing-arm-card.webp')} heroStyle={{ backgroundColor: '#fff', backgroundSize: 'contain' }}>
        <ScrollReveal>
          <div id="design" className="project-section">
            <h3>Design</h3>
            <p style={body}>
              The rear is a semi-trailing arm with two lateral toe links. The arm takes braking, bump and
              landing loads; the links set camber and toe. This year the arm is a 7075-T6 plate, machined
              in-house with pockets and lightening holes, and the upright bolts straight to it. It pivots
              on a spherical bearing in a weld cup at the chassis tab, and threaded rod ends on the links
              adjust camber and toe on the car. A Fox coilover mounts through a bolted clevis.
            </p>
            <div className="fea-table-wrap">
              <table className="fea-table cmp-table">
                <thead><tr><th>Part</th><th>2025–26</th><th>2026–27</th></tr></thead>
                <tbody>
                  <tr><td>Trailing arm</td><td>Welded tube arm</td><td>Machined 7075-T6 plate arm</td></tr>
                  <tr><td>Shock mount</td><td>Welded steel tabs</td><td>Bolted 7075-T6 clevis, 224 g</td></tr>
                </tbody>
              </table>
            </div>
            <p className="fine-print" style={{ marginTop: 12 }}>Why: less unsprung mass and no welds on the arm, made in-house; the clevis removes a stress hot spot.</p>
            <CornerCutaway car="2026-27" end="rear" />
          </div>
        </ScrollReveal>

        <section id="redesign" className="project-section">
          <ScrollReveal>
            <h3>From 7 of 14 to SF 1.71</h3>
            <ol className="arm-steps">
              {steps.map(s => (
                <li key={s.n}>
                  <span className="plate">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </ScrollReveal>
          <ScrollReveal>
            <div className="arm-figs">
              <figure>
                <img src={img('/images/baja-2627/story/ta-old-tabs.webp')} alt="CAD of the first 7075-T6 arm with welded steel shock tabs" loading="lazy" />
                <figcaption>First design: welded steel shock tabs on the top rail.</figcaption>
              </figure>
              <figure>
                <img src={img('/images/baja-2627/story/ta-original-fea.webp')} alt="Ansys von Mises stress on the original arm, frontal strike case" loading="lazy" />
                <figcaption>Original arm, frontal strike case (R12).</figcaption>
              </figure>
              <figure className="is-wide">
                <img src={img('/images/baja-2627/story/ta-variants-sf.webp')} alt="Bar chart of worst-case static safety factor across the 14 realistic cases for each trailing arm variant" loading="lazy" />
                <figcaption>Worst-case static safety factor per variant over the 14 realistic cases, against the 1.5 target.</figcaption>
              </figure>
              <figure>
                <img src={img('/images/baja-2627/story/ta-clevis.webp')} alt="CAD of the bolted 7075-T6 shock clevis on the trailing arm" loading="lazy" />
                <figcaption>The fix: a bolted 7075-T6 clevis, 224 g.</figcaption>
              </figure>
              <figure>
                <img src={img('/images/baja-2627/story/ta-redesign-fea.webp')} alt="Ansys von Mises stress on the redesigned arm, braking plus 1 ft bump case" loading="lazy" />
                <figcaption>Redesign, braking plus a 1 ft bump (R08).</figcaption>
              </figure>
            </div>
          </ScrollReveal>
        </section>

        <ScrollReveal>
          <div id="motion" className="project-section">
            <h3>In Motion</h3>
            <div className="motion-grid">
              {clip('rear-bump-droop', 'Rear suspension through bump and droop, iso view')}
              {clip('rear-bump', 'Rear suspension in bump, rear view')}
              {clip('rear-droop', 'Rear suspension in droop, rear view')}
              {clip('rear-roll', 'Rear suspension in roll, rear view')}
            </div>
          </div>
        </ScrollReveal>
      </DetailPage>
    </>
  )
}

export function WeldCups2627() {
  return (
    <>
      <StickyTOC sections={[{ id: 'design', label: 'Design' }, { id: 'hand-calcs', label: 'Hand Calculations' }]} />
      <DetailPage {...shared} tag="SAE Baja · Theseus · Ball Joints" title="Weld Cups"
        heroImage={img('/images/baja-2627/story/weld-cup-iso.webp')} heroStyle={{ backgroundColor: '#fff', backgroundSize: 'contain' }}>
        <ScrollReveal>
          <div id="design" className="project-section">
            <h3>Design</h3>
            <p style={body}>
              A machined cup welded into each control arm end holds an oversized spherical bearing (2.0 in
              race OD) in place of a bolt-on ball joint and its housing: more misalignment angle and load
              capacity than a rod end. The race is press-fit into the cup and locked by an internal snap
              ring against a machined ridge. Steel cups go on the 4130 lower arms and aluminium cups on the
              6061 upper arms, so each cup welds to its own arm. The bearing allows about 45° of rotation
              each way.
            </p>
            <div className="arm-figs">
              <figure>
                <img src={img('/images/baja-2627/story/weld-cup-exploded.webp')} alt="Exploded CAD of the weld cup: cup, spherical bearing, spacers and snap ring" loading="lazy" />
                <figcaption>Cup, spherical bearing, misalignment spacers and snap ring.</figcaption>
              </figure>
              <figure>
                <img src={img('/images/baja-2627/story/weld-cup-section.webp')} alt="Cross-section of the weld cup at zero steer, showing the race, ball, spacers and snap ring" loading="lazy" />
                <figcaption>Section at zero steer: only the ring and race touch the cup.</figcaption>
              </figure>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="hand-calcs" className="project-section">
            <h3>Hand Calculations</h3>
            <dl className="seq-stats is-inline">
              <div><dt>7.9 / 2.9</dt><dd>Press-fit SF, steel / aluminium</dd></div>
              <div><dt>19.1 / 9.9</dt><dd>Snap-ring SF, steel / aluminium</dd></div>
              <div><dt>&gt; 38</dt><dd>Ring shear SF, both cups</dd></div>
            </dl>
            <p className="fine-print">Shigley thick-wall cylinder with ISO M7/N7 bore tolerances, designed to SF ≥ 2.</p>
          </div>
        </ScrollReveal>
      </DetailPage>
    </>
  )
}
