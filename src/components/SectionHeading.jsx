import Reveal from './Reveal'

export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <Reveal className="section-heading__eyebrow font-mono"><span>{index}</span>{eyebrow}</Reveal>
      <Reveal delay={0.08}><h2>{title}</h2></Reveal>
      {description && <Reveal delay={0.14}><p>{description}</p></Reveal>}
    </div>
  )
}
