import { Navigate, useLocation } from 'react-router-dom'

// The 2025–26 control arms now have one page per arm, each with the shared engineering included.
// This URL is on the resume and LinkedIn, so it forwards to the front arm page, keeping any #section.
export default function BajaControlArms() {
  const { hash } = useLocation()
  return <Navigate to={`/baja/front-control-arms${hash}`} replace />
}
