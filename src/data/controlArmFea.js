// Generated from public/images/Suspension FEA Images 2025-26/README - load cases and safety factors.txt
// Ansys Mechanical 2025 R2 static structural; captions are the README text for each load case.
// Case 8 (landing + turning) is left out; the summary is the worst of the cases shown.
export const feaSummary = [
  {
    "part": "Front Upper Arm",
    "worst": "7 Bump + braking",
    "sf": "3.06",
    "verdict": "Survives with margin"
  },
  {
    "part": "Front Lower Arm, no gusset",
    "worst": "6 Bump + cornering",
    "sf": "0.19",
    "verdict": "Would not survive undamaged"
  },
  {
    "part": "Front Lower Arm, with gusset",
    "worst": "6 Bump + cornering",
    "sf": "0.56",
    "verdict": "Would not survive undamaged"
  },
  {
    "part": "Rear Trailing Arm, original design",
    "worst": "3 Jump landing (5 g)",
    "sf": "0.44",
    "verdict": "Would not survive undamaged"
  },
  {
    "part": "Rear Trailing Arm, v4 redesign",
    "worst": "6 Bump + cornering",
    "sf": "0.47",
    "verdict": "Would not survive undamaged"
  },
  {
    "part": "Rear Toe Rod",
    "worst": "4 Max cornering, outer wheel (1.5 g)",
    "sf": "4.13",
    "verdict": "Survives with margin"
  }
]

export const feaParts = [
  {
    "title": "Front Upper Arm",
    "description": "Front upper control arm (1.0 x 0.065 4130 tube), as in CAD",
    "cases": [
      {
        "src": "/images/control-arm-fea/1-case1.webp",
        "alt": "Front Upper Arm, case 1 Static: weld-zone and base-metal stress",
        "caption": "Case 1 Static. Car parked at ride height with the driver in (1 g). The everyday load. Tire load: Fz 120 lb."
      },
      {
        "src": "/images/control-arm-fea/1-case2.webp",
        "alt": "Front Upper Arm, case 2 Max bump (4 g): weld-zone and base-metal stress",
        "caption": "Case 2 Max bump (4 g). One wheel hits a bump or rock at speed; tire pushes up with 4x its static load (4 g). Tire load: Fz 580 lb."
      },
      {
        "src": "/images/control-arm-fea/1-case3.webp",
        "alt": "Front Upper Arm, case 3 Jump landing (5 g): weld-zone and base-metal stress",
        "caption": "Case 3 Jump landing (5 g). Car lands a jump flat; each tire takes 5x its static load (5 g). Tire load: Fz 725 lb."
      },
      {
        "src": "/images/control-arm-fea/1-case4.webp",
        "alt": "Front Upper Arm, case 4 Max cornering, outer wheel (1.5 g): weld-zone and base-metal stress",
        "caption": "Case 4 Max cornering, outer wheel (1.5 g). Hard cornering at 1.5 g; outside wheel carries most of the weight and the tire pushes sideways with 450 lb. Tire load: Fz 480 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/1-case5.webp",
        "alt": "Front Upper Arm, case 5 Max braking (1 g): weld-zone and base-metal stress",
        "caption": "Case 5 Max braking (1 g). Hard 1 g stop; weight shifts forward and the tire pulls back with 135 lb of braking force (front only). Tire load: Fz 302 lb, Fx 135 lb braking."
      },
      {
        "src": "/images/control-arm-fea/1-case6.webp",
        "alt": "Front Upper Arm, case 6 Bump + cornering: weld-zone and base-metal stress",
        "caption": "Case 6 Bump + cornering. Wheel hits a big bump in the middle of a hard turn (vertical + sideways together). Tire load: Fz 940 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/1-case7.webp",
        "alt": "Front Upper Arm, case 7 Bump + braking: weld-zone and base-metal stress",
        "caption": "Case 7 Bump + braking. Braking hard over rough ground: big bump while the brakes pull the wheel back. Tire load: Fz 762 lb, Fx 135 lb braking."
      }
    ]
  },
  {
    "title": "Front Lower Arm, no gusset",
    "description": "Front lower control arm as in CAD, without the gusset",
    "cases": [
      {
        "src": "/images/control-arm-fea/2-case1.webp",
        "alt": "Front Lower Arm, no gusset, case 1 Static: weld-zone and base-metal stress",
        "caption": "Case 1 Static. Car parked at ride height with the driver in (1 g). The everyday load. Tire load: Fz 120 lb."
      },
      {
        "src": "/images/control-arm-fea/2-case2.webp",
        "alt": "Front Lower Arm, no gusset, case 2 Max bump (4 g): weld-zone and base-metal stress",
        "caption": "Case 2 Max bump (4 g). One wheel hits a bump or rock at speed; tire pushes up with 4x its static load (4 g). Tire load: Fz 580 lb."
      },
      {
        "src": "/images/control-arm-fea/2-case3.webp",
        "alt": "Front Lower Arm, no gusset, case 3 Jump landing (5 g): weld-zone and base-metal stress",
        "caption": "Case 3 Jump landing (5 g). Car lands a jump flat; each tire takes 5x its static load (5 g). Tire load: Fz 725 lb."
      },
      {
        "src": "/images/control-arm-fea/2-case4.webp",
        "alt": "Front Lower Arm, no gusset, case 4 Max cornering, outer wheel (1.5 g): weld-zone and base-metal stress",
        "caption": "Case 4 Max cornering, outer wheel (1.5 g). Hard cornering at 1.5 g; outside wheel carries most of the weight and the tire pushes sideways with 450 lb. Tire load: Fz 480 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/2-case5.webp",
        "alt": "Front Lower Arm, no gusset, case 5 Max braking (1 g): weld-zone and base-metal stress",
        "caption": "Case 5 Max braking (1 g). Hard 1 g stop; weight shifts forward and the tire pulls back with 135 lb of braking force (front only). Tire load: Fz 302 lb, Fx 135 lb braking."
      },
      {
        "src": "/images/control-arm-fea/2-case6.webp",
        "alt": "Front Lower Arm, no gusset, case 6 Bump + cornering: weld-zone and base-metal stress",
        "caption": "Case 6 Bump + cornering. Wheel hits a big bump in the middle of a hard turn (vertical + sideways together). Tire load: Fz 940 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/2-case7.webp",
        "alt": "Front Lower Arm, no gusset, case 7 Bump + braking: weld-zone and base-metal stress",
        "caption": "Case 7 Bump + braking. Braking hard over rough ground: big bump while the brakes pull the wheel back. Tire load: Fz 762 lb, Fx 135 lb braking."
      }
    ]
  },
  {
    "title": "Front Lower Arm, with gusset",
    "description": "Front lower control arm with the as-built 0.125 in 4130 top gusset and trimmed shock tab",
    "cases": [
      {
        "src": "/images/control-arm-fea/3-case1.webp",
        "alt": "Front Lower Arm, with gusset, case 1 Static: weld-zone and base-metal stress",
        "caption": "Case 1 Static. Car parked at ride height with the driver in (1 g). The everyday load. Tire load: Fz 120 lb."
      },
      {
        "src": "/images/control-arm-fea/3-case2.webp",
        "alt": "Front Lower Arm, with gusset, case 2 Max bump (4 g): weld-zone and base-metal stress",
        "caption": "Case 2 Max bump (4 g). One wheel hits a bump or rock at speed; tire pushes up with 4x its static load (4 g). Tire load: Fz 580 lb."
      },
      {
        "src": "/images/control-arm-fea/3-case3.webp",
        "alt": "Front Lower Arm, with gusset, case 3 Jump landing (5 g): weld-zone and base-metal stress",
        "caption": "Case 3 Jump landing (5 g). Car lands a jump flat; each tire takes 5x its static load (5 g). Tire load: Fz 725 lb."
      },
      {
        "src": "/images/control-arm-fea/3-case4.webp",
        "alt": "Front Lower Arm, with gusset, case 4 Max cornering, outer wheel (1.5 g): weld-zone and base-metal stress",
        "caption": "Case 4 Max cornering, outer wheel (1.5 g). Hard cornering at 1.5 g; outside wheel carries most of the weight and the tire pushes sideways with 450 lb. Tire load: Fz 480 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/3-case5.webp",
        "alt": "Front Lower Arm, with gusset, case 5 Max braking (1 g): weld-zone and base-metal stress",
        "caption": "Case 5 Max braking (1 g). Hard 1 g stop; weight shifts forward and the tire pulls back with 135 lb of braking force (front only). Tire load: Fz 302 lb, Fx 135 lb braking."
      },
      {
        "src": "/images/control-arm-fea/3-case6.webp",
        "alt": "Front Lower Arm, with gusset, case 6 Bump + cornering: weld-zone and base-metal stress",
        "caption": "Case 6 Bump + cornering. Wheel hits a big bump in the middle of a hard turn (vertical + sideways together). Tire load: Fz 940 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/3-case7.webp",
        "alt": "Front Lower Arm, with gusset, case 7 Bump + braking: weld-zone and base-metal stress",
        "caption": "Case 7 Bump + braking. Braking hard over rough ground: big bump while the brakes pull the wheel back. Tire load: Fz 762 lb, Fx 135 lb braking."
      }
    ]
  },
  {
    "title": "Rear Trailing Arm, original design",
    "description": "Rear trailing arm, original design, bolted to the rear upright",
    "cases": [
      {
        "src": "/images/control-arm-fea/5-case1.webp",
        "alt": "Rear Trailing Arm, original design, case 1 Static: weld-zone and base-metal stress",
        "caption": "Case 1 Static. Car parked at ride height with the driver in (1 g). The everyday load. Tire load: Fz 180 lb."
      },
      {
        "src": "/images/control-arm-fea/5-case2.webp",
        "alt": "Rear Trailing Arm, original design, case 2 Max bump (4 g): weld-zone and base-metal stress",
        "caption": "Case 2 Max bump (4 g). One wheel hits a bump or rock at speed; tire pushes up with 4x its static load (4 g). Tire load: Fz 840 lb."
      },
      {
        "src": "/images/control-arm-fea/5-case3.webp",
        "alt": "Rear Trailing Arm, original design, case 3 Jump landing (5 g): weld-zone and base-metal stress",
        "caption": "Case 3 Jump landing (5 g). Car lands a jump flat; each tire takes 5x its static load (5 g). Tire load: Fz 1050 lb."
      },
      {
        "src": "/images/control-arm-fea/5-case4.webp",
        "alt": "Rear Trailing Arm, original design, case 4 Max cornering, outer wheel (1.5 g): weld-zone and base-metal stress",
        "caption": "Case 4 Max cornering, outer wheel (1.5 g). Hard cornering at 1.5 g; outside wheel carries most of the weight and the tire pushes sideways with 450 lb. Tire load: Fz 540 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/5-case6.webp",
        "alt": "Rear Trailing Arm, original design, case 6 Bump + cornering: weld-zone and base-metal stress",
        "caption": "Case 6 Bump + cornering. Wheel hits a big bump in the middle of a hard turn (vertical + sideways together). Tire load: Fz 1200 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/5-case7.webp",
        "alt": "Rear Trailing Arm, original design, case 7 Landing + braking: weld-zone and base-metal stress",
        "caption": "Case 7 Landing + braking. Landing a jump while braking: big vertical load plus a rearward braking pull. Tire load: Fz 868 lb, Fx 90 lb braking."
      }
    ]
  },
  {
    "title": "Rear Trailing Arm, v4 redesign",
    "description": "Rear trailing arm, v4 redesign (current CAD), bolted to the rear upright",
    "cases": [
      {
        "src": "/images/control-arm-fea/4-case1.webp",
        "alt": "Rear Trailing Arm, v4 redesign, case 1 Static: weld-zone and base-metal stress",
        "caption": "Case 1 Static. Car parked at ride height with the driver in (1 g). The everyday load. Tire load: Fz 180 lb."
      },
      {
        "src": "/images/control-arm-fea/4-case2.webp",
        "alt": "Rear Trailing Arm, v4 redesign, case 2 Max bump (4 g): weld-zone and base-metal stress",
        "caption": "Case 2 Max bump (4 g). One wheel hits a bump or rock at speed; tire pushes up with 4x its static load (4 g). Tire load: Fz 840 lb."
      },
      {
        "src": "/images/control-arm-fea/4-case3.webp",
        "alt": "Rear Trailing Arm, v4 redesign, case 3 Jump landing (5 g): weld-zone and base-metal stress",
        "caption": "Case 3 Jump landing (5 g). Car lands a jump flat; each tire takes 5x its static load (5 g). Tire load: Fz 1050 lb."
      },
      {
        "src": "/images/control-arm-fea/4-case4.webp",
        "alt": "Rear Trailing Arm, v4 redesign, case 4 Max cornering, outer wheel (1.5 g): weld-zone and base-metal stress",
        "caption": "Case 4 Max cornering, outer wheel (1.5 g). Hard cornering at 1.5 g; outside wheel carries most of the weight and the tire pushes sideways with 450 lb. Tire load: Fz 540 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/4-case6.webp",
        "alt": "Rear Trailing Arm, v4 redesign, case 6 Bump + cornering: weld-zone and base-metal stress",
        "caption": "Case 6 Bump + cornering. Wheel hits a big bump in the middle of a hard turn (vertical + sideways together). Tire load: Fz 1200 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/4-case7.webp",
        "alt": "Rear Trailing Arm, v4 redesign, case 7 Landing + braking: weld-zone and base-metal stress",
        "caption": "Case 7 Landing + braking. Landing a jump while braking: big vertical load plus a rearward braking pull. Tire load: Fz 868 lb, Fx 90 lb braking."
      }
    ]
  },
  {
    "title": "Rear Toe Rod",
    "description": "Rear toe rod (lower link), 0.75 x 0.065 4130 tube + threaded bungs",
    "cases": [
      {
        "src": "/images/control-arm-fea/6-case1.webp",
        "alt": "Rear Toe Rod, case 1 Static: weld-zone and base-metal stress",
        "caption": "Case 1 Static. Car parked at ride height with the driver in (1 g). The everyday load. Tire load: Fz 180 lb."
      },
      {
        "src": "/images/control-arm-fea/6-case2.webp",
        "alt": "Rear Toe Rod, case 2 Max bump (4 g): weld-zone and base-metal stress",
        "caption": "Case 2 Max bump (4 g). One wheel hits a bump or rock at speed; tire pushes up with 4x its static load (4 g). Tire load: Fz 840 lb."
      },
      {
        "src": "/images/control-arm-fea/6-case3.webp",
        "alt": "Rear Toe Rod, case 3 Jump landing (5 g): weld-zone and base-metal stress",
        "caption": "Case 3 Jump landing (5 g). Car lands a jump flat; each tire takes 5x its static load (5 g). Tire load: Fz 1050 lb."
      },
      {
        "src": "/images/control-arm-fea/6-case4.webp",
        "alt": "Rear Toe Rod, case 4 Max cornering, outer wheel (1.5 g): weld-zone and base-metal stress",
        "caption": "Case 4 Max cornering, outer wheel (1.5 g). Hard cornering at 1.5 g; outside wheel carries most of the weight and the tire pushes sideways with 450 lb. Tire load: Fz 540 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/6-case6.webp",
        "alt": "Rear Toe Rod, case 6 Bump + cornering: weld-zone and base-metal stress",
        "caption": "Case 6 Bump + cornering. Wheel hits a big bump in the middle of a hard turn (vertical + sideways together). Tire load: Fz 1200 lb, Fy 450 lb sideways."
      },
      {
        "src": "/images/control-arm-fea/6-case7.webp",
        "alt": "Rear Toe Rod, case 7 Landing + braking: weld-zone and base-metal stress",
        "caption": "Case 7 Landing + braking. Landing a jump while braking: big vertical load plus a rearward braking pull. Tire load: Fz 868 lb, Fx 90 lb braking."
      }
    ]
  }
]
