import { Link } from 'react-router-dom'
import { FiArrowLeft, FiArrowDown } from 'react-icons/fi'
import ScrollReveal from '../../components/ScrollReveal'
import StickyTOC from '../../components/StickyTOC'
import ProjectNav from '../../components/ProjectNav'
import ScrollSequence from '../../components/ScrollSequence'
import CarCompare from '../../components/CarCompare'
import LoopVideo from '../../components/LoopVideo'
import InProgressBadge from '../../components/InProgressBadge'
import img from '../../img'

// Theseus, car 144. Sources: the 2026–27 design review deck (overview and dynamics slides) and the
// owner's fact list. Targets are labelled as targets; numbers from analysis are labelled as analysis.
// Held back until confirmed: wheel travel and ride height, front control arm safety factors,
// the 2025–26 front arm material, and any trailing-arm mass saving over last year's car.

const toc = [
  { id: 'compare',          label: 'What Changed'      },
  { id: 'rear-arm',         label: 'Rear Trailing Arm' },
  { id: 'front-suspension', label: 'Front Suspension'  },
  { id: 'rear-hub',         label: 'Rear Hub'          },
  { id: 'load-calculator',  label: 'Load Calculator'   },
  { id: 'motion',           label: 'In Motion'         },
  { id: 'goals',            label: 'Season Goals'      },
]

// Scroll story over the exploded render. Each panel owns a range of the 318 frames.
const panels = [
  {
    frames: [1, 30], weight: 1,
    content: (
      <>
        <Link to="/baja" className="project-detail-back"><FiArrowLeft aria-hidden="true" /> Longhorn Baja</Link>
        <h1 className="detail-title seq-title"><span className="plate plate-line">Theseus</span></h1>
        <p className="seq-kicker">2026–27 · Car 144 <InProgressBadge /></p>
        <p>
          Longhorn Baja Racing's second car. The chassis carries over from car 185 with small changes,
          the biggest a simpler, lower, adjustable engine mount.
        </p>
        <span className="seq-hint"><FiArrowDown aria-hidden="true" /> Scroll to build the car</span>
      </>
    ),
  },
  {
    frames: [31, 100], weight: 1.4,
    content: (
      <>
        <h2>What goes on the frame</h2>
        <p>
          I lead dynamics: suspension, steering, uprights, hubs, brakes and power transfer. The chassis,
          powertrain and ergonomics are designed by their own subteams.
        </p>
        <ul className="seq-list">
          <li><strong>Dynamics</strong> new rear trailing arms, weld-cup ball joints, new rear hubs</li>
          <li><strong>Powertrain</strong> transverse engine and Dana H12 gearbox, no chain</li>
          <li><strong>Chassis</strong> lower, adjustable engine mount</li>
        </ul>
      </>
    ),
  },
  {
    frames: [101, 150], weight: 1,
    content: (
      <>
        <h2>Key numbers</h2>
        <dl className="seq-stats">
          <div><dt>400 lb</dt><dd>Target vehicle weight</dd></div>
          <div><dt>13 in</dt><dd>Wheel travel</dd></div>
          <div><dt>SF 1.71</dt><dd>Rear trailing arm, minimum static, 14 realistic load cases (FEA)</dd></div>
          <div><dt>1.6 lb</dt><dd>Rear hub, down from 2.2 lb (CAD)</dd></div>
        </dl>
      </>
    ),
  },
  {
    frames: [151, 318], weight: 2,
    content: (
      <>
        <h2>The biggest changes</h2>
        <ul className="seq-list">
          <li><strong>Powertrain</strong> no more chain, after chain drive and alignment failures, and a lower centre of gravity</li>
          <li><strong>Rear trailing arm</strong> a machined 7075-T6 plate arm in place of a welded tube arm: less unsprung mass, no welds, made in-house</li>
          <li><strong>Ball joints</strong> spherical bearings in welded cups, for more articulation and load capacity</li>
          <li><strong>Rear hub</strong> 7075-T6 with a wire-EDM spline insert, after the old hub let the rotor run out of parallel with the pads</li>
        </ul>
        <a href="#compare" className="text-link">Compare both cars <FiArrowDown aria-hidden="true" /></a>
      </>
    ),
  },
]

const steps = [
  { n: '01', title: 'Issue', text: 'The first 7075-T6 arm passed only 7 of 14 realistic load cases. Its worst safety factor was 0.79, in a 3 ft landing, with the stress where the welded steel shock-tab saddle ends.' },
  { n: '02', title: 'Analysis', text: 'Loads from our in-house calculator fed Ansys static structural runs. I tested five lightweight variants (pockets and lightening holes), each through all 14 realistic cases.' },
  { n: '03', title: 'Change', text: 'The welded steel tabs became a bolted 7075-T6 clevis (224 g), removing the hot spot on the arm’s top rail.' },
  { n: '04', title: 'Result', text: 'The final arm with its bolted clevis has a minimum static safety factor of 1.71 across all 14 cases, above the 1.5 target, and passes the fatigue check. These are analysis results; strain gauges are planned to check them against measured loads.' },
]

const goals = [
  { tag: 'Main goal', title: 'Test, and Learn as Much as Possible', text: 'Testing is the priority this season: run the car hard and learn as much as possible to feed future iterations.', key: true },
  { tag: 'Testing', title: 'Data Before Design', text: 'Plan: 25+ hours of testing on last year’s car after competition, and 30+ hours of endurance-style testing before competition, so FEA can use measured load cases.' },
  { tag: 'Performance', title: '400 lb Target Weight', text: 'A target, not a result: about 200 lb lighter than last year.' },
  { tag: 'Packaging', title: 'Same Chassis, Tighter Packaging', text: 'With a limited budget, the chassis carries over. The focus shifts to packaging: how close and compact every system can sit in the car, as groundwork for future 4WD development.' },
  { tag: 'Suspension & Dynamics', title: 'Ride Height, Steering, and Weight', text: 'Revise the suspension for ride height and steering interferences, and fix the weight issues found on the first car.' },
  { tag: 'Manufacturing', title: 'Better DFM and DFA', text: 'Design suspension and dynamics parts to be easier to make and assemble, using off-the-shelf parts where applicable: in-house on the manual mill, manual lathe and 3-axis CNC, with custom 3D-printed jigs.' },
  { tag: 'Serviceability', title: 'Fast Repairs', text: 'Targets: outboard parts swapped in under 2 minutes, belts in under 5, and only 4 fastener sizes on the car.' },
  { tag: 'Durability', title: 'Two Competitions, Five Months of Testing', text: 'Parts sized to survive both Williamsport and Michigan 2027 plus roughly five months of testing.' },
]

const body = { color: 'var(--text-secondary)', fontSize: 'var(--step-body)', lineHeight: 1.7, maxWidth: 780 }

export default function Baja2627() {
  return (
    <div className="page-wrapper baja-2627">
      <StickyTOC sections={toc} />

      <ScrollSequence
        panels={panels}
        still={img('/images/baja-2627/still-final.webp')}
        stillAlt="Render of Theseus, the 2026–27 car, assembled on a turntable"
      />

      <div className="container">
        {/* ── Compare ── */}
        <ScrollReveal>
          <section id="compare" className="project-section">
            <h2 className="section-title">What Changed, Car to Car</h2>
            <p style={body}>
              Pick a subsystem to see both cars in the same view. Where the two renders line up, drag the
              slider; elsewhere they sit side by side, with a note when the angles differ.
            </p>
            <CarCompare />
          </section>
        </ScrollReveal>

        {/* ── Rear trailing arm ── */}
        <section id="rear-arm" className="project-section">
          <ScrollReveal>
            <h2 className="section-title">Rear Trailing Arm: From 7 of 14 to SF 1.71</h2>
            <p style={body}>
              The rear is a semi-trailing arm with two lateral toe links. The arm takes braking, bump and
              landing loads; the links set camber and toe. This year the arm is a 7075-T6 plate, machined
              in-house with pockets and lightening holes, and the upright bolts straight to it. It pivots
              on a spherical bearing in a weld cup at the chassis tab, and threaded rod ends on the links
              adjust camber and toe on the car.
            </p>
          </ScrollReveal>

          <ScrollReveal>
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

        {/* ── Front suspension ── */}
        <ScrollReveal>
          <section id="front-suspension" className="project-section">
            <h2 className="section-title">Front Suspension and Weld Cups</h2>
            <div className="split-section" style={{ alignItems: 'start' }}>
              <div className="split-copy">
                <ul className="arm-list">
                  <li><strong>Layout</strong> double unequal-length A-arms, for camber gain in bump</li>
                  <li><strong>Arms</strong> 6061-T6 upper with a mid brace; 4130 lower with gussets at the ball-joint cup and an integrated shock mount</li>
                  <li><strong>Shocks</strong> Fox dual-rate coilovers, with a modular mount for different motion ratios</li>
                  <li><strong>Pivots</strong> Delrin bushings with stainless spacers, double-shear mounts throughout</li>
                  <li><strong>Travel</strong> 13 in of wheel travel</li>
                  <li><strong>Steering</strong> 45° of upright rotation each way, 7° static caster</li>
                </ul>
                <h3 className="sub-title">Weld cups</h3>
                <p style={body}>
                  A machined cup welded into each arm end holds an oversized spherical bearing (2.0 in race
                  OD) in place of a bolt-on ball joint: more misalignment angle and load capacity. The race is
                  press-fit and held by an internal snap ring. Steel cups go on the 4130 lower arms and
                  aluminium cups on the 6061 upper arms, so each cup welds to its own arm.
                </p>
                <dl className="seq-stats is-inline">
                  <div><dt>7.9 / 2.9</dt><dd>Press-fit SF, steel / aluminium</dd></div>
                  <div><dt>19.1 / 9.9</dt><dd>Snap-ring SF, steel / aluminium</dd></div>
                </dl>
                <p className="fine-print">Hand calculations (Shigley thick-wall cylinder, ISO M7/N7 bores), designed to SF ≥ 2.</p>
              </div>
              <div className="split-copy">
                <LoopVideo src={img('/images/baja-2627/motion/front-bump.mp4')} poster={img('/images/baja-2627/motion/front-bump-poster.webp')} label="Front suspension moving through bump, front view" className="motion-clip" />
                <p className="fine-print">Front suspension in bump (CAD).</p>
                <LoopVideo src={img('/images/baja-2627/motion/steering.mp4')} poster={img('/images/baja-2627/motion/steering-poster.webp')} label="Steering system turning lock to lock" className="motion-clip" />
                <p className="fine-print">Steering, lock to lock (CAD).</p>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* ── Rear hub ── */}
        <ScrollReveal>
          <section id="rear-hub" className="project-section">
            <h2 className="section-title">Rear Hub</h2>
            <div className="split-section" style={{ alignItems: 'start' }}>
              <div className="split-copy">
                <p style={body}>
                  Last year's steel hub (2.2 lb) carried the rotor on welded standoffs, and the rotor ran out
                  of parallel with the pads and rubbed. The new hub is 7075-T6 (1.1 lb) with a 0.5 lb spline
                  insert cut by wire EDM from the previous hubs, 1.6 lb in all. The insert sits at 1–3 thou of
                  diametral interference against fretting, and the hub carries an Au0908 double-row bearing.
                </p>
                <dl className="seq-stats is-inline">
                  <div><dt>2.2 → 1.6 lb</dt><dd>Per hub</dd></div>
                  <div><dt>1.8</dt><dd>FEA safety factor, 3 ft drop (bending)</dd></div>
                  <div><dt>2.3</dt><dd>FEA safety factor: acceleration, braking, cornering</dd></div>
                </dl>
                <p className="fine-print">Static FEA results. The fatigue analysis is still in progress.</p>
              </div>
              <figure className="split-media">
                <img src={img('/images/baja-2627/compare/rear-corner-2627.webp')} alt="CAD of the 2026–27 rear corner: hub, upright and trailing arm" loading="lazy" />
              </figure>
            </div>
          </section>
        </ScrollReveal>

        {/* ── Load calculator ── */}
        <ScrollReveal>
          <section id="load-calculator" className="project-section">
            <h2 className="section-title">In-House Load Calculator</h2>
            <div className="split-section" style={{ alignItems: 'start' }}>
              <div className="split-copy">
                <p style={body}>
                  For any load case, how much force does each suspension part carry? The calculator runs
                  corner loads to contact-patch forces, then member forces by statics, then spring and shock
                  values, and keeps the worst case for each part. It started in Excel so it could be checked,
                  then became an HTML tool the team uses. Its 16 cases narrow to 13–14 realistic design cases,
                  and those feed every FEA on this page.
                </p>
                <dl className="seq-stats is-inline">
                  <div><dt>280 kg</dt><dd>Mass input</dd></div>
                  <div><dt>45%</dt><dd>Front weight</dd></div>
                  <div><dt>0.45 m</dt><dd>CG height input</dd></div>
                  <div><dt>0.9</dt><dd>Tire friction coefficient</dd></div>
                </dl>
              </div>
              <figure className="split-media">
                <img src={img('/images/baja-2627/story/load-calculator.webp')} alt="Screenshot of the in-house load calculator showing worst-case loads per suspension part" loading="lazy" />
              </figure>
            </div>
          </section>
        </ScrollReveal>

        {/* ── Motion ── */}
        <ScrollReveal>
          <section id="motion" className="project-section">
            <h2 className="section-title">In Motion</h2>
            <div className="motion-grid">
              <figure>
                <LoopVideo src={img('/images/baja-2627/motion/car-roll.mp4')} poster={img('/images/baja-2627/motion/car-roll-poster.webp')} label="Full car rolling, front view" />
                <figcaption>Full car in roll, front view (CAD).</figcaption>
              </figure>
              <figure>
                <LoopVideo src={img('/images/baja-2627/motion/rear-bump-droop.mp4')} poster={img('/images/baja-2627/motion/rear-bump-droop-poster.webp')} label="Rear suspension moving through bump and droop" />
                <figcaption>Rear suspension through bump and droop (CAD).</figcaption>
              </figure>
            </div>
          </section>
        </ScrollReveal>

        {/* ── Goals ── */}
        <ScrollReveal>
          <section id="goals" className="project-section">
            <h2 className="section-title">Season Goals</h2>
            <p style={body}>
              The 2026–27 car is an improvement on the 2025–26 car rather than a clean-sheet design. With
              money limited, the chassis stays the same and the effort goes into packaging, refinement, and
              durability. Everything below is a goal or a target.
            </p>
            <div className="lessons-grid is-three">
              {goals.map(g => (
                <div key={g.title} className={`lesson-card${g.key ? ' lesson-card-key' : ''}`}>
                  <h3 className="lesson-card-title">{g.title}</h3>
                  <span className="lesson-card-tag">{g.tag}</span>
                  <p>{g.text}</p>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        <ProjectNav />
      </div>
    </div>
  )
}
