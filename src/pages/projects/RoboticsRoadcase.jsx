import { Navigate } from 'react-router-dom'

// The road case now lives as a section on the FRC Robots page. This keeps the old URL
// (on the resume and LinkedIn) working by sending visitors straight to that section.
export default function RoboticsRoadcase() {
  return <Navigate to="/team/frc-robots#road-case" replace />
}
