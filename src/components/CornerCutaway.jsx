import img from '../img'

// A suspension corner cut away in CAD: an iso view and a section through the hub, side by side.
// car: '2025-26' or '2026-27'; end: 'front' or 'rear'. Images live in public/images/cutaways/<car>/.
export default function CornerCutaway({ car, end, title = 'Corner Cutaway' }) {
  const corner = end === 'front' ? 'Front corner' : 'Rear corner'
  return (
    <div className="corner-cutaway">
      <h4 className="fea-group-title">{title}</h4>
      <div className="arm-figs">
        <figure>
          <img src={img(`/images/cutaways/${car}/${end}_iso.webp`)} alt={`${corner} of the ${car} car cut away in CAD, iso view`} loading="lazy" />
          <figcaption>{corner}, cut away: iso view.</figcaption>
        </figure>
        <figure>
          <img src={img(`/images/cutaways/${car}/${end}_section.webp`)} alt={`${corner} of the ${car} car, section through the hub and upright`} loading="lazy" />
          <figcaption>{corner}, section through the hub and upright.</figcaption>
        </figure>
      </div>
    </div>
  )
}
