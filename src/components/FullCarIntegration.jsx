import { useState } from 'react'
import img from '../img'

// One viewer for the 2025–26 car: pick the full car or a subsystem on the left, then a view under the image.
// Only one render is on screen at a time.
const VIEW_LABELS = { iso: 'Iso', isoback: 'Rear iso', side: 'Side', front: 'Front', rear: 'Rear', top: 'Top' }

const items = [
  { id: 'car',        file: 'car',                   title: 'Full Car',         note: 'With body panels',                 views: ['iso', 'side', 'front', 'rear', 'top'] },
  { id: 'frame',      file: 'car-nobody',            title: 'Frame Only',       note: 'Body panels removed',              views: ['iso', 'side', 'front', 'rear', 'top'] },
  { id: 'chassis',    file: 'sub-chassis',           title: 'Chassis',          note: 'Welded steel spaceframe',          views: ['iso', 'side', 'front', 'top'] },
  { id: 'front-susp', file: 'sub-front-suspension',  title: 'Front Suspension', note: 'Double wishbone, steered',         views: ['iso', 'front', 'side', 'top'] },
  { id: 'rear-susp',  file: 'sub-rear-suspension',   title: 'Rear Suspension',  note: 'Semi-trailing arm with toe link',  views: ['iso', 'rear', 'side', 'top'] },
  { id: 'steering',   file: 'sub-steering',          title: 'Steering',         note: 'Column, rack and tie rods',        views: ['iso', 'front', 'side', 'top'] },
  { id: 'powertrain', file: 'sub-powertrain',        title: 'Powertrain',       note: 'Kohler engine and CVT',            views: ['iso', 'rear', 'side', 'top'] },
]

export default function FullCarIntegration() {
  const [itemId, setItemId] = useState(items[0].id)
  const [view, setView] = useState('iso')
  const item = items.find(i => i.id === itemId)
  const shown = item.views.includes(view) ? view : 'iso'

  const pick = id => {
    setItemId(id)
    if (!items.find(i => i.id === id).views.includes(view)) setView('iso')
  }

  return (
    <div className="car-viewer">
      <div className="car-viewer-list" role="tablist" aria-label="Car and subsystems" aria-orientation="vertical">
        {items.map((it, n) => (
          <button
            key={it.id}
            type="button"
            role="tab"
            aria-selected={it.id === itemId}
            aria-controls="car-viewer-stage"
            className={n === 2 ? 'has-rule' : undefined}
            onClick={() => pick(it.id)}
          >
            <strong>{it.title}</strong>
            <span>{it.note}</span>
          </button>
        ))}
      </div>
      <figure id="car-viewer-stage" className="car-viewer-stage" role="tabpanel">
        <img
          key={`${item.file}-${shown}`}
          src={img(`/images/full-car/${item.file}-${shown}.webp`)}
          alt={`${item.title}, ${VIEW_LABELS[shown].toLowerCase()} view`}
          loading="lazy"
        />
        <figcaption className="car-viewer-views" role="group" aria-label="View">
          {item.views.map(v => (
            <button key={v} type="button" aria-pressed={v === shown} onClick={() => setView(v)}>{VIEW_LABELS[v]}</button>
          ))}
        </figcaption>
      </figure>
    </div>
  )
}
