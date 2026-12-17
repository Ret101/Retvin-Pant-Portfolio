import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiChevronDown } from 'react-icons/fi'
import { thumb } from '../img'

// One car on the Baja landing page: a link to the car's page, plus a "Projects" list that opens in place.
// The toggle is its own button outside the link, so it works by keyboard and never follows the link.
export default function BajaCarCard({ to, image, imageAlt, imageStyle, number, name, subtitle, season, status, statusLive, facts, cta, projects }) {
  const [open, setOpen] = useState(false)
  const listId = useId()

  return (
    <article className={`car-card${open ? ' is-open' : ''}`}>
      <Link to={to} className="car-card-link">
        <div className="car-card-media">
          <img src={image} alt={imageAlt} loading="lazy" style={imageStyle} />
          <span className="plate car-card-number">#{number}</span>
        </div>
        <div className="car-card-body">
          <div className="car-card-head">
            <span className="car-card-season">{season}</span>
            <span className={`car-card-status${statusLive ? ' is-live' : ''}`}>{status}</span>
          </div>
          <h3 className="car-card-title">{name}</h3>
          {subtitle && <p className="car-card-subtitle">{subtitle}</p>}
          <ul className="car-card-facts">
            {facts.map(f => <li key={f}>{f}</li>)}
          </ul>
          <span className="car-card-cta">{cta} <FiArrowRight aria-hidden="true" /></span>
        </div>
      </Link>

      <div className="car-card-projects">
        <button
          type="button"
          className="car-card-toggle"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen(o => !o)}
        >
          <span>Projects <span className="car-card-count">{projects.length}</span></span>
          <FiChevronDown aria-hidden="true" className="car-card-chevron" />
        </button>
        <ul id={listId} className="car-card-list" hidden={!open}>
          {projects.map(p => (
            <li key={p.to}>
              <Link to={p.to} className="car-card-item">
                <img src={thumb(p.image)} alt="" loading="lazy" />
                <span>
                  <strong>{p.title}</strong>
                  <span>{p.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
