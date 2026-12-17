import { Link } from 'react-router-dom'
import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import DocSlider from '../../components/DocSlider'
import Gallery from '../../components/Gallery'
import StickyTOC from '../../components/StickyTOC'
import ProjectCard from '../../components/ProjectCard'
import img from '../../img'
import LoopVideo from '../../components/LoopVideo'
import { ResultsTable, LoadsInflatedCallout } from './controlArms2526'

// Kinematics clips: Lotus Shark, then the CAD suspension through its travel
const motionClips = [
  { file: 'lotus', src: '/images/home/lotus-shark-roll.mp4', poster: '/images/posters/lotus-shark-animation.webp', caption: 'Lotus Shark model of the suspension, cycling through its travel', wide: true },
  { file: 'front', src: '/images/full-car/front-bump-droop.mp4', poster: '/images/full-car/front-bump-droop-poster.webp', caption: 'Front suspension through bump and droop' },
  { file: 'rear',  src: '/images/full-car/rear-bump-droop.mp4',  poster: '/images/full-car/rear-bump-droop-poster.webp',  caption: 'Rear suspension through bump and droop' },
  { file: 'roll',  src: '/images/full-car/rear-roll.mp4',        poster: '/images/full-car/rear-roll-poster.webp',        caption: 'Rear suspension in roll' },
  { file: 'side',  src: '/images/full-car/side-bump-droop.mp4',  poster: '/images/full-car/side-bump-droop-poster.webp',  caption: 'Side view, bump and droop' },
]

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

const toc = [
  { id: 'engineering-challenge', label: 'Engineering Challenge'       },
  { id: 'my-contribution',       label: 'My Contribution'             },
  { id: 'design-basis',          label: 'Design Basis'                },
  { id: 'lotus-verification',    label: 'Lotus Shark Verification'    },
  { id: 'motion',                label: 'Suspension in Motion'        },
  { id: 'material-selection',   label: 'Material Selection'          },
  { id: 'load-cases',            label: 'Load Cases'                  },
  { id: 'forces-analysis',       label: 'Forces Analysis'             },
  { id: 'fea',                   label: 'FEA Summary'                 },
  { id: 'arms',                  label: 'Front and Rear Arms'         },
  { id: 'lessons-learned',       label: 'Lessons Learned'             },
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

// The two arm write-ups split out of this page
const arms = [
  { title: 'Front Control Arms', description: 'Double A-arms: CAD, FEA with the lower-arm gusset, printed weld-cup jigs, the final build and lessons.', to: '/baja/front-control-arms', image: img('/images/Front Control Arms.jpeg') },
  { title: 'Rear Semi-Trailing Arm', description: 'Trailing arms and toe rods: CAD, FEA and the v4 redesign, the build from tube truss to coated arm, and lessons.', to: '/baja/rear-trailing-arm', image: img('/images/Trailing Arm Images/trailing-arms-installed.jpeg') },
]

const gallery = [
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
          <h3>FEA Summary</h3>
          <p>
            Every arm was run through each load case in Ansys Mechanical (static structural, 4130
            steel), checking stress in the weld heat-affected zone and in the base metal away from the
            welds. Each image pairs weld-zone stress on the left with base-metal stress or deformation
            on the right; use the arrows to step through the cases.
          </p>
          <LoadsInflatedCallout />
          <h4 className="fea-group-title">Worst-case results</h4>
          <ResultsTable />
          <p className="fea-plots-intro">
            The full stress plots, boundary conditions and what each result changed are on the{' '}
            <Link to="/baja/front-control-arms#fea">front arm</Link> and{' '}
            <Link to="/baja/rear-trailing-arm#fea">rear arm</Link> pages.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="arms" className="project-section">
          <h3>Front and Rear Arms</h3>
          <p>Each arm has its own write-up: CAD, FEA, manufacturing, the final build and lessons.</p>
          <div className="project-grid is-two">
            {arms.map((a, i) => <ProjectCard key={a.to} {...a} delay={i + 1} />)}
          </div>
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
              <h4 className="lesson-card-title">Arm-Specific Lessons</h4>
              <span className="lesson-card-tag">Front · Rear</span>
              <p>
                Weld cup orientation, upper arm material and a gull-wing lower arm are on the{' '}
                <Link to="/baja/front-control-arms#lessons-learned">front arm page</Link>; double-shear toe
                rods are on the <Link to="/baja/rear-trailing-arm#lessons-learned">rear arm page</Link>.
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
