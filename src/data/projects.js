import img from '../img'

// Reading order for Previous / Next navigation at the bottom of project pages,
// and the rows of the work index on the home page (grouped by `group`).
export const projectSequence = [
  { to: '/industry/daikin',              title: 'Heat Exchanger Automated Manufacturing Cell', tag: 'Daikin · Internship',   group: 'Industry & Research', result: '+76% daily production · 1.98-year payback', blurb: 'Four material-handling systems and end-of-arm tooling for a robotic forming and bending cell.', image: img('/images/Daikin/full-cell-cropped.webp') },
  { to: '/baja',                         title: 'Longhorn Baja Racing',                        tag: 'SAE Baja',              group: 'Longhorn Baja Racing', blurb: 'The Baja SAE team I co-founded: car 185, our first car, and Theseus, car 144, in progress.', image: img('/images/baja sae hero image.jpeg') },
  { to: '/baja/2026-27',                 title: 'Theseus, the 2026–27 Car',                    tag: 'SAE Baja · In progress', group: 'Longhorn Baja Racing', blurb: 'Car 144: front control arms, a machined 7075-T6 rear trailing arm and weld-cup ball joints, with the full-car CAD integration.', image: img('/images/baja-2627/turntable-card.webp') },
  { to: '/baja/2025-26',                 title: 'EJH-412, the 2025–26 Car',                    tag: 'SAE Baja',              group: 'Longhorn Baja Racing', result: 'Passed tech inspection · finished 65th of 83', blurb: 'Car 185, the team’s first car: specs, design philosophy, full-car CAD and the season story.', image: img('/images/baja/car-185-airborne.webp') },
  { to: '/baja/front-control-arms',      title: 'Front Control Arms',                          tag: 'SAE Baja',              group: 'Longhorn Baja Racing', result: 'Built and installed on car 185', blurb: 'EJH-412 front A-arms: Lotus kinematics, load cases, FEA with the lower-arm gusset, printed weld-cup jigs and the build.', image: img('/images/Front Control Arms.jpeg') },
  { to: '/baja/rear-trailing-arm',       title: 'Rear Semi-Trailing Arm',                      tag: 'SAE Baja',              group: 'Longhorn Baja Racing', blurb: 'EJH-412 rear trailing arms: FEA and the v4 redesign, built from tube truss to coated arm.', image: img('/images/Trailing Arm Images/trailing-arms-installed.jpeg') },
  { to: '/baja/front-hubs',              title: 'Front Hub',                                   tag: 'SAE Baja',              group: 'Longhorn Baja Racing', blurb: 'Front hub redesigned solid after a missed fillet, then checked with static and fatigue FEA.', image: img('/images/front-hub/upright-hub-assembly.webp') },
  { to: '/baja/rear-hubs',               title: 'Rear Hub',                                    tag: 'SAE Baja',              group: 'Longhorn Baja Racing', blurb: 'Modified OEM hubs that ran the full competition, built as the fallback for a custom laminated-spline hub.', image: img('/images/Hub stackup image.jpeg') },
  { to: '/baja/cv-axles',                title: 'Modified CV Axles',                           tag: 'SAE Baja',              group: 'Longhorn Baja Racing', blurb: 'Extended stock axles with press-fit sleeves to restore the designed rear track.', image: img('/images/CV Axle Modification.jpeg') },
  { to: '/baja/master-sketch',           title: 'Vehicle Master Sketch',                       tag: 'SAE Baja',              group: 'Longhorn Baja Racing', blurb: 'The single source of truth for every suspension hardpoint on the car.', image: img('/images/car mastersketch v2.png') },
  { to: '/industry/spring-steel-wheel',  title: 'Spring Steel Wheel',                          tag: 'NASA JSC · Internship', group: 'Industry & Research', result: 'Built and drop-tested for lunar rover trials', blurb: 'Spring steel wheel prototype and universal hub for Microchariot lunar rover testing.', image: img('/images/spring steel wheel.jpg') },
  { to: '/industry/swarm-extruder',      title: 'Swarm Extruder End Effector',                 tag: 'UT SiDi Lab · Research', group: 'Industry & Research', blurb: 'A custom extruder that turns a UR5e robot arm into a 3D printer.', image: img('/images/UR5E.jpg') },
  { to: '/industry/swarm-heated-bed',    title: 'Hot-Swappable Heated Bed',                    tag: 'UT SiDi Lab · Research', group: 'Industry & Research', blurb: 'Resistive PCB heated bed on a scissor lift for swarm 3D manufacturing.', image: img('/images/heated bed crossbar bending failure.jpg') },
  { to: '/industry/candy-sorter',        title: 'Automated Candy Sorter',                      tag: 'SPARX · Internship',    group: 'Industry & Research', blurb: 'A multi-stage self-sorting machine at about 90% accuracy, shown at trade shows.', image: img('/images/sweetsifter.jpg') },
  { to: '/industry/roboball',            title: 'RoboBall',                                    tag: 'TEES RAD Lab · Research', group: 'Industry & Research', blurb: 'Ball mold, mounts and actuators for the RoboBall spherical robots, and the Ariadne sensor-package deployer.', image: img('/images/roboball/ball-field.webp') },
  { to: '/team/guadaloop',               title: 'Guadaloop Hyperloop Bogie',                   tag: 'Texas Guadaloop',       group: 'Team Projects', blurb: 'Bogie structure for a scaled hyperloop pod, checked by FEA under power-failure braking.', image: img('/images/guad pod.png') },
  { to: '/team/frc-robots',              title: 'FRC Robots (Team 5414)',                      tag: 'FRC',                   group: 'Team Projects', blurb: 'Technical captain and mechanical designer for three competition robots.', image: img('/images/brownout robot frc.jpg') },
  { to: '/team/frc-robots/rooty',        title: 'Rooty',                                       tag: 'FRC · 2023',            group: 'Team Projects', blurb: 'The 2023 season robot: six subsystems, able to score at every position.', image: img('/images/rooty frc robot.jpg') },
  { to: '/team/frc-robots/ringo',        title: 'Ringo',                                       tag: 'FRC · 2024',            group: 'Team Projects', blurb: 'First 2024 robot: a combined shooter-intake and a dedicated amp arm.', image: img('/images/ringo full assembly iso.png') },
  { to: '/team/frc-robots/brownout',     title: 'Brownout',                                    tag: 'FRC · 2024',            group: 'Team Projects', blurb: 'The 2024 upgrade from Ringo: climbing, an under-bumper intake, longer shots.', image: img('/images/brownout robot frc.jpg') },
  { to: '/team/robotics-roadcase',       title: 'Robotics Road Case',                          tag: 'FRC',                   group: 'Team Projects', blurb: 'A compact road case for faster competition setup and twice the usual capacity.', image: img('/images/roadcase.png') },
  { to: '/personal/electric-skateboard', title: 'Electric Skateboard',                         tag: 'Personal',              group: 'Personal', blurb: '12 mph and 15 miles a charge, built for about $250 around an ESP32.', image: img('/images/skateboard horizontal.jpg') },
  { to: '/personal/beetleweight',        title: 'Beetleweight Battlebot',                      tag: 'Personal',              group: 'Personal', blurb: 'A 3 lb vertical spinner with a TPU chassis; went 3-2-0 at Texas Roborumble.', image: img('/images/battlebot.jpg') },
]

// The three projects to read first, shown large on the home page
export const startHere = ['/industry/daikin', '/baja/front-control-arms', '/industry/spring-steel-wheel']

// Strongest design work, surfaced as "Other Projects" cards
export const featuredProjects = [
  '/baja/front-control-arms',
  '/baja/rear-trailing-arm',
  '/baja/rear-hubs',
  '/baja/cv-axles',
  '/industry/daikin',
  '/industry/swarm-extruder',
  '/industry/spring-steel-wheel',
  '/industry/candy-sorter',
]
