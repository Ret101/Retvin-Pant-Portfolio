import { useState } from 'react'
import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import DocSlider from '../../components/DocSlider'
import Gallery from '../../components/Gallery'
import StickyTOC from '../../components/StickyTOC'
import img from '../../img'
import { feaParts } from '../../data/controlArmFea'
import LoopVideo from '../../components/LoopVideo'

// Kinematics clips: Lotus Shark, then the CAD suspension through its travel
const motionClips = [
  { file: 'lotus', src: '/images/home/lotus-shark-roll.mp4', poster: '/images/posters/lotus-shark-animation.webp', caption: 'Lotus Shark model of the suspension, cycling through its travel', wide: true },
  { file: 'front', src: '/images/full-car/front-bump-droop.mp4', poster: '/images/full-car/front-bump-droop-poster.webp', caption: 'Front suspension through bump and droop' },
  { file: 'rear',  src: '/images/full-car/rear-bump-droop.mp4',  poster: '/images/full-car/rear-bump-droop-poster.webp',  caption: 'Rear suspension through bump and droop' },
  { file: 'roll',  src: '/images/full-car/rear-roll.mp4',        poster: '/images/full-car/rear-roll-poster.webp',        caption: 'Rear suspension in roll' },
  { file: 'side',  src: '/images/full-car/side-bump-droop.mp4',  poster: '/images/full-car/side-bump-droop-poster.webp',  caption: 'Side view, bump and droop' },
]

// FEA cards by corner of the car. A before/after pair shares one card with a toggle.
const feaPart = title => feaParts.find(p => p.title === title)
const feaGroups = [
  { title: 'Front Arms', cards: [
    { title: 'Front Lower Arm', variants: [['No gusset', feaPart('Front Lower Arm, no gusset')], ['With gusset', feaPart('Front Lower Arm, with gusset')]] },
    { title: 'Front Upper Arm', variants: [['', feaPart('Front Upper Arm')]] },
  ] },
  { title: 'Rear Arms', cards: [
    { title: 'Rear Trailing Arm', variants: [['Original design', feaPart('Rear Trailing Arm, original design')], ['v4 redesign', feaPart('Rear Trailing Arm, v4 redesign')]] },
    { title: 'Rear Toe Rod', variants: [['', feaPart('Rear Toe Rod')]] },
  ] },
]

function FeaCard({ title, variants }) {
  const [v, setV] = useState(variants.length - 1)
  const part = variants[v][1]
  return (
    <div className="fea-part">
      <div className="fea-part-head">
        <h5>{title}</h5>
        {variants.length > 1 && (
          <div className="car-views-toggle" role="group" aria-label={`${title} design`}>
            {variants.map(([label], i) => (
              <button key={label} type="button" aria-pressed={i === v} onClick={() => setV(i)}>{label}</button>
            ))}
          </div>
        )}
      </div>
      <p>{part.description}</p>
      <DocSlider
        key={part.title}
        interval={9000}
        images={part.cases.map(c => ({ src: img(c.src), alt: c.alt, caption: c.caption }))}
      />
    </div>
  )
}

// Tire forces per case, from the FEA README (Suspension FEA Images 2025-26)
const loadCases = [
  ['1 Static',                    'Fz 120',          'Fz 180'],
  ['2 Max bump (4 g)',            'Fz 580',          'Fz 840'],
  ['3 Jump landing (5 g)',        'Fz 725',          'Fz 1050'],
  ['4 Max cornering (1.5 g)',     'Fz 480, Fy 450',  'Fz 540, Fy 450'],
  ['5 Max braking (μ = 0.45 on dirt)', 'Fz 302, Fx 135', 'Rear unloads, not run'],
  ['6 Bump + cornering',          'Fz 940, Fy 450',  'Fz 1200, Fy 450'],
  ['7 Bump or landing + braking', 'Fz 762, Fx 135',  'Fz 868, Fx 90'],
]

// Worst case per part (case 8 left out, as on the rest of the page), from the same README.
// MPa converted to ksi; deflection mm converted to in.
const feaResults = [
  { part: 'Front lower arm (with gusset)', worst: '7 Bump + braking',       weld: '78.5 ksi', base: '45.5 ksi',  sf: '0.56', defl: '0.043 in' },
  { part: 'Front upper arm',               worst: '7 Bump + braking',       weld: '14.4 ksi', base: '13.1 ksi',  sf: '3.06', defl: '0.035 in' },
  { part: 'Rear trailing arm (v4)',        worst: '6 Bump + cornering',     weld: 'Not used*', base: '133.6 ksi', sf: '0.47', defl: '0.52 in' },
  { part: 'Rear toe rod',                  worst: '4 Max cornering (1.5 g)', weld: '10.6 ksi', base: '8.8 ksi',   sf: '4.13', defl: '0.004 in' },
]

const toc = [
  { id: 'engineering-challenge', label: 'Engineering Challenge'       },
  { id: 'my-contribution',       label: 'My Contribution'             },
  { id: 'design-basis',          label: 'Design Basis'                },
  { id: 'lotus-verification',    label: 'Lotus Shark Verification'    },
  { id: 'motion',                label: 'Suspension in Motion'        },
  { id: 'material-selection',   label: 'Material Selection'          },
  { id: 'cad',                   label: 'Control Arm CAD'             },
  { id: 'load-cases',            label: 'Load Cases'                  },
  { id: 'forces-analysis',       label: 'Forces Analysis'             },
  { id: 'fea',                   label: 'FEA Results'                 },
  { id: 'manufacturing',         label: 'Manufacturing'               },
  { id: 'final-build',           label: 'Final Build'                 },
  { id: 'lessons-learned',       label: 'Lessons Learned'             },
  { id: 'steering',              label: 'Steering Check'              },
]

const specGroups = [
  {
    title: 'Kinematics (Lotus Shark)',
    specs: [
      ['Camber Range', '−3° to +1°'],
      ['Front Camber Gain', '−0.339°/in'],
      ['Rear Camber Gain', '−0.724°/in'],
      ['Front Caster Change', '≈ −1.35°/in'],
      ['Static Caster', '8.15°'],
      ['Motion Ratio (F / R)', '2.42 / 2.23'],
    ],
  },
  {
    title: 'Suspension Springs',
    specs: [
      ['Front Spring Rate', '125 lb/in'],
      ['Rear Spring Rate', '210 lb/in'],
      ['Helper Springs', '7 lb/in'],
    ],
  },
]

const buildDir = '/images/2025-2026 Control Arm Manufacturing Pics/'
const buildGroups = [
  {
    title: 'Rear Trailing Arms',
    note: 'From tube trusses on the welding table to the finished, coated arms.',
    photos: [
      { file: 'trailing-truss-1-640.webp',    caption: 'Trusses laid out on the welding table' },
      { file: 'trailing-truss-2-640.webp',    caption: 'Tube truss taking shape' },
      { file: 'trailing-connection-640.webp', caption: 'Welded arm end with its spherical bearing' },
      { file: 'trailing-final-1-640.webp',    caption: 'Finished arms with their LBR plates', wide: true },
      { file: 'trailing-final-2-640.webp',    caption: 'The arms after coating', wide: true },
    ],
  },
  {
    title: 'Front Control Arms',
    note: '3D-printed weld cup jigs, modeled straight off the suspension hardpoints, held the weld cup and tubes at their designed positions while they were tacked. Then the welded upper and lower arms, and both fitted to the chassis.',
    photos: [
      { file: 'weldcup-jig-block-1200.webp',    caption: 'The printed weld cup jig, with channels for both tubes and a pocket for the weld cup', wide: true, cad: true },
      { file: 'weldcup-jig-assembly-1200.webp', caption: 'Tubes and weld cup seated in the jig, the cup located on the outer ball-joint hardpoint', wide: true, cad: true },
      { file: 'lower-control-arm-640.webp',  caption: 'Lower arm, welded' },
      { file: 'upper-control-arms-640.webp', caption: 'The pair of upper arms' },
      { file: 'arms-installed-640.webp',     caption: 'Upper and lower arms on the chassis' },
    ],
  },
]

const gallery = [
  { src: img('/images/Front Control Arms.png'), alt: 'Front control arms CAD' },
  { src: img('/images/Front Control Arm Render.png'), alt: 'Front control arm render' },
  { src: img('/images/Rear Control Arm Render.png'), alt: 'Rear control arm render' },
  { src: img('/images/Rear Control Arms.png'), alt: 'Rear control arms CAD' },
  { src: img('/images/Front Control Arms.jpeg'), alt: 'Fabricated front lower control arm' },
  { src: img('/images/Trailing Arm Images/trailing-arms-installed.jpeg'), alt: 'Rear trailing arms installed' },
  { src: img('/images/Trailing Arm Images/trailing-arm-lbr-plate.jpeg'), alt: 'Rear trailing arm with LBR plate' },
  { src: img('/images/Lotus Full Car Suspension Hardpoint Verification.png'), alt: 'Lotus Shark full car suspension verification' },
  { src: img('/images/Camber Graph.png'), alt: 'Camber curve output from Lotus Shark' },
  { src: img('/images/kinematic-graphs.webp'), alt: 'Lotus Shark camber, toe, caster, and KPI curves' },
  { src: img('/images/Bending stiffness vs area.png'), alt: 'Bending stiffness vs area comparison' },
  { src: img('/images/bending strength vs area graph.png'), alt: 'Bending strength vs area comparison' },
]

export default function BajaControlArms() {
  return (
    <>
      <StickyTOC sections={toc} />
      <DetailPage
      backTo="/baja/2025-26"
      backLabel="2025–26 car"
      tag="SAE Baja · Suspension Design"
      title="Control Arms"
      heroImage={img('/images/Trailing Arm Images/trailing-arms-installed.jpeg')}
      heroStyle={{ backgroundSize: 'cover', backgroundPosition: 'center 65%' }}
      software={['SolidWorks CAD', 'Ansys Mechanical', 'Lotus Shark']}
      roles={['Mechanical Designer', 'Vehicle Dynamics Lead']}
    >
      <ScrollReveal>
        <div id="engineering-challenge" className="project-section intro-tile">
          <h3>Engineering Challenge</h3>
          <p>
            Control arms need to be stiff enough to transmit cornering and bump loads without deflecting
            the hardpoints set by the master sketch, light enough to keep unsprung mass low (which directly
            affects ride and handling), and manufacturable within the team's shop. All three pull in different
            directions, so the design is a three-way optimization with FEA as the check.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="my-contribution" className="project-section">
          <h3>My Contribution</h3>
          <ul className="contrib-grid">
            <li>Designed the front and rear control arm geometry from the master sketch hardpoints I defined as Vehicle Dynamics Lead</li>
            <li>Verified the suspension kinematics in Lotus Shark before releasing geometry to the chassis, steering, and unsprung mass teams</li>
            <li>Selected the tube section, 1.25 in OD × 0.065 in wall 4130 chromoly, coordinating a shared tube spec with the chassis team</li>
            <li>Defined the cornering, bump, combined, and braking load cases and worked through the control arm force analysis</li>
            <li>Followed the arms through fabrication and installation, then documented what to change for next year</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="design-basis" className="project-section">
          <h3>Design Basis</h3>
          <p>
            Geometry comes directly from the master sketch hardpoints I set. The inboard and outboard
            pickup points, arm lengths, and sweep angles are fixed by that kinematics work, so my design
            effort here focused on structural cross-section, tube diameter, wall thickness, and gusset
            placement to meet the load requirements within those fixed geometry constraints.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="lotus-verification" className="project-section">
          <h3>Lotus Shark Verification</h3>
          <p>
            I verified the suspension hardpoints in Lotus Shark before releasing geometry to any
            downstream team. The software provides detailed kinematic output across the full travel
            range, including camber gain, caster change, roll center migration, and motion ratio,
            giving the dynamics team precise insight into how the geometry behaves before committing
            to any physical parts.
          </p>
          <p>
            The camber curve output directly informed the target camber range and confirmed the
            hardpoint positions achieved the intended kinematic behavior. These validated values
            then became the interface constraints handed to chassis (for mount placement), steering
            (for Ackermann geometry and rack positioning), and the unsprung mass team (for bearing
            and upright sizing), ensuring all downstream teams worked from a common, verified
            geometric foundation.
          </p>
          {specGroups.map(g => (
            <div key={g.title} className="spec-group">
              <div className="spec-group-title">{g.title}</div>
              <div className="spec-grid">
                {g.specs.map(([label, value]) => (
                  <div key={label} className="spec-tile">
                    <div className="spec-tile-value">{value}</div>
                    <div className="spec-tile-label">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="project-image-grid">
            <img
              src={img('/images/Lotus Full Car Suspension Hardpoint Verification.png')}
              alt="Lotus Shark full car suspension hardpoint verification"
              loading="lazy"
            />
            <img
              src={img('/images/Camber Graph.png')}
              alt="Camber curve output from Lotus Shark"
              loading="lazy"
            />
          </div>
          <p style={{ marginTop: 20 }}>
            Final 2025–26 kinematic curves across the full travel range, from rebound to bump: camber and
            toe for the front and rear, plus front caster and kingpin inclination.
          </p>
          <img
            src={img('/images/kinematic-graphs.webp')}
            alt="Lotus Shark kinematic curves, rebound to bump: camber and toe (front and rear), front caster, and front kingpin inclination"
            className="project-image-single"
            style={{ maxHeight: 'none', background: '#fff' }}
            loading="lazy"
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="motion" className="project-section">
          <h3>Suspension in Motion</h3>
          <p>
            The Lotus Shark model rolling through its travel, then the CAD suspension cycled through bump
            and droop to check the arms, shocks and links clear each other across the full range.
          </p>
          <div className="motion-grid">
            {motionClips.map(c => (
              <figure key={c.file} className={c.wide ? 'is-wide' : undefined}>
                <LoopVideo src={c.src} poster={c.poster} label={c.caption} />
                <figcaption>{c.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="material-selection" className="project-section">
          <h3>Material Selection</h3>
          <p>
            I chose tube section over solid bar and other profiles based on bending stiffness
            and strength per unit area. Tubes provide high resistance to bending in any direction
            and high torsional stiffness relative to their cross-sectional area, making them the
            most efficient profile for a control arm under combined lateral, vertical, and
            longitudinal loading.
          </p>
          <p>
            The final spec was <strong style={{ color: 'var(--text-primary)' }}>1.25 in OD × 0.065 in wall 4130 chromoly steel tube</strong>.
          </p>
          <p>
            I made the selection in coordination with the chassis team to simplify raw stock
            orders, as chassis tubing and arm tubing could share common stock sizes. Both teams
            also projected similar expected load magnitudes across their respective members,
            making a shared tube spec practical without compromising either design.
          </p>
          <div className="project-image-grid">
            <img
              src={img('/images/Bending stiffness vs area.png')}
              alt="Bending stiffness vs cross-sectional area comparison"
              loading="lazy"
            />
            <img
              src={img('/images/bending strength vs area graph.png')}
              alt="Bending strength vs cross-sectional area comparison"
              loading="lazy"
            />
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="cad" className="project-section">
          <h3>Control Arm CAD</h3>
          <div className="project-image-grid">
            <img
              src={img('/images/Front Control Arm Render.png')}
              alt="Front control arm render"
              loading="lazy"
            />
            <img
              src={img('/images/Rear Control Arm Render.png')}
              alt="Rear control arm render"
              loading="lazy"
            />
          </div>
          <div className="project-image-grid" style={{ marginTop: 16 }}>
            <img
              src={img('/images/Front Control Arms.png')}
              alt="Front control arms CAD"
              loading="lazy"
            />
            <img
              src={img('/images/Rear Control Arms.png')}
              alt="Rear control arms CAD"
              loading="lazy"
            />
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="load-cases" className="project-section">
          <h3>Load Cases</h3>
          <p>
            Seven cases, from the car parked at ride height to a 5 g jump landing and combined bump,
            cornering and braking loads. With no measured
            load data to work from, we estimated these tire loads high on purpose: the priority was
            making sure no critical suspension component broke at competition. A 3D force balance on
            the upright, using the CAD hardpoints, turns each one into the ball-joint, shock and link
            forces each arm carries.
          </p>
          <div className="fea-table-wrap">
            <table className="fea-table is-compact">
              <thead>
                <tr><th>Case</th><th>Front tire (lb)</th><th>Rear tire (lb)</th></tr>
              </thead>
              <tbody>
                {loadCases.map(([name, front, rear]) => (
                  <tr key={name}><td>{name}</td><td>{front}</td><td>{rear}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="fea-callout is-note">
            <p>
              <strong>How these were built.</strong> Car + driver = 600 lb (120 lb per front tire,
              180 lb per rear) for the static, cornering and braking cases. The bump and landing cases
              use rounded-up corner weights of 145 lb front and 210 lb rear as extra margin, multiplied
              by the g level. In cornering, all 1.5 g of lateral force goes to the outside tires, split
              equally front and rear, with 360 lb of weight transfer added to each outside tire.
              Braking uses a tire-to-dirt friction coefficient of 0.45 (Fx = 0.45 × Fz). Combined
              cases add the cornering or braking weight transfer onto the bump load. Every assumption
              was rounded up, which is why these loads are roughly 2–3× what we expect on the car.
            </p>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="forces-analysis" className="project-section">
          <DocSlider
            title="Control Arm Forces Analysis"
            images={[
              { src: img('/images/pdf-control-arm-forces/page-01.jpg'), alt: 'Control arm forces analysis, page 1' },
              { src: img('/images/pdf-control-arm-forces/page-02.jpg'), alt: 'Control arm forces analysis, page 2' },
            ]}
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="fea" className="project-section">
          <h3>FEA Results</h3>
          <p>
            Every arm was run through each load case in Ansys Mechanical (static structural, 4130
            steel), checking stress in the weld heat-affected zone and in the base metal away from the
            welds. Each image pairs weld-zone stress on the left with base-metal stress or deformation
            on the right; use the arrows to step through the cases.
          </p>
          <div className="fea-callout">
            <span className="fea-callout-figure">2–3×</span>
            <p>
              <strong>Loads inflated on purpose.</strong> The load cases behind these plots were
              deliberately set at roughly two to three times what we expect the car to see, so the
              stresses shown are a worst case well beyond normal running. Measuring the real loads is
              the next step, and the arms will be resized against those numbers to save weight.
            </p>
          </div>
          <h4 className="fea-group-title">Worst-case results</h4>
          <div className="fea-table-wrap">
            <table className="fea-table is-results">
              <thead>
                <tr><th>Part</th><th>Worst case</th><th>Peak stress, weld zone</th><th>Peak stress, base metal</th><th>Safety factor</th><th>Max deflection</th></tr>
              </thead>
              <tbody>
                {feaResults.map(r => (
                  <tr key={r.part}><td>{r.part}</td><td>{r.worst}</td><td>{r.weld}</td><td>{r.base}</td><td className="fea-sf">{r.sf}</td><td>{r.defl}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="fea-notes">
            <li>
              Safety factor = yield ÷ peak stress. Yield taken as 63.1 ksi for 4130 base metal and 44 ksi
              in the weld zone (as-welded, not heat-treated). Boundary conditions: the front arms were
              fixed at both chassis pivots and loaded at the ball joint (and the shock tab on the lower
              arm); the trailing arm was fixed at its front pivot rod end and loaded at the tire contact
              patch, shock and both links; the toe rod was fixed at its chassis-end bung and loaded
              axially at the outboard end. All forces come from the force balance on the upright.
            </li>
            <li>
              The upper arm and toe rod clear every case. The lower arm and v4 trailing arm show safety
              factors below 1 at these loads. The analysis is linear, so stresses past yield are
              over-predicted, and the loads are already 2–3× expected, so 0.5 here is roughly 1–1.5 at
              real loads. On the lower arm the limit is the short open tube bay next to the ball joint;
              on the trailing arm it is the shock tab sitting mid-span on the upper tube, so the tube
              bends. Both are the first parts to revisit once real loads are measured.
            </li>
            <li>
              *On the trailing arm the weld-zone peak sits on the bonded shock tab, a modelling
              artifact, so the base metal sets its safety factor.
            </li>
          </ul>
          <p className="fea-plots-intro">The plots below are the full set behind this table.</p>
          {feaGroups.map(group => (
            <div key={group.title} className="fea-group">
              <h4 className="fea-group-title">{group.title}</h4>
              <div className="fea-grid">
                {group.cards.map(card => <FeaCard key={card.title} {...card} />)}
              </div>
            </div>
          ))}
          <h4 className="fea-group-title">What the FEA Changed</h4>
          <div className="lessons-grid is-three">
            <div className="lesson-card">
              <h4 className="lesson-card-title">A Gusset on the Lower Arm</h4>
              <span className="lesson-card-tag">Front</span>
              <p>
                Without the gusset, the worst case (6 Bump + cornering) peaked at 230.6 ksi with a
                safety factor of 0.19, deflecting 0.50 in. A 0.125 in 4130 gusset brought that to
                78.2 ksi, a safety factor of 0.56 and 0.047 in of deflection: about 10 times stiffer.
              </p>
            </div>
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
          <p>
            The arms were fabricated in-house for the 2025&ndash;2026 car. These photos follow them
            from tube trusses and printed weld jigs to finished arms on the chassis.
          </p>
          {buildGroups.map(g => (
            <div key={g.title} className="build-group">
              <h4>{g.title}</h4>
              <p>{g.note}</p>
              <div className="build-grid">
                {g.photos.map(p => (
                  <figure key={p.file} className={[p.wide && 'is-wide', p.cad && 'is-cad'].filter(Boolean).join(' ') || undefined}>
                    <img src={img(buildDir + p.file)} alt={`${g.title}: ${p.caption}`} width="640" height="853" loading="lazy" />
                    <figcaption>{p.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="final-build" className="project-section">
          <h3>Final Build</h3>
          <p>
            Both the front A-arms and the rear semi-trailing arms were fabricated in-house from the
            shared chassis tube stock and fitted to the frame. During manufacturing, the internal
            trussing on both designs was altered from the CAD. Changing the truss layout moved where load entered the tube members, so extra plates were welded
            on at the affected nodes to spread the load across a wider section of tube and prevent
            local tube buckling under the bump and cornering cases above.
          </p>

          <h4 style={{ marginTop: 28, marginBottom: 4 }}>Front Control Arms</h4>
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

          <h4 style={{ marginTop: 28, marginBottom: 4 }}>Rear Trailing Arms</h4>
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
          <p>
            The goal for this first set of arms was durability. Without measured load data, our load
            case estimates heavily overestimated the loads, deliberately, so that no critical
            component would break at competition. The plan now is to measure the real loads on the
            car and design the next arms around those, which is where the weight savings will come
            from.
          </p>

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
              <h4 className="lesson-card-title">Design Intent Has to Reach the Shop</h4>
              <span className="lesson-card-tag">Overall</span>
              <p>
                Shock mounting location and internal truss placement both matter structurally. When those
                details aren't relayed clearly to the manufacturing team, the build drifts from the design,
                as it did with the trussing changes this year.
              </p>
            </div>
            <div className="lesson-card">
              <h4 className="lesson-card-title">Measure the Real Loads</h4>
              <span className="lesson-card-tag">Overall · Next Step</span>
              <p>
                Measure the suspension loads on the car, then re-run the FEA and size the arms against
                those numbers instead of conservative estimates to save weight.
              </p>
            </div>
            <div className="lesson-card">
              <h4 className="lesson-card-title">Double Shear Toe Rods</h4>
              <span className="lesson-card-tag">Rear</span>
              <p>
                The rear toe rod mounts are currently single shear and should be moved to double shear for
                added support.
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
