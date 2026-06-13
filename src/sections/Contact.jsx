import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Send } from 'lucide-react'
import MagneticLink from '../components/MagneticLink'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/portfolio'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Project enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`)
    setSent(true)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact__glow" />
      <div className="container">
        <SectionHeading index="07" eyebrow="Contact" title={<>Have an ambitious idea?<br /><em>Let’s make it real.</em></>} description="I’m open to meaningful product work, technical collaborations, and teams that care about craft." />
        <div className="contact__grid">
          <div className="contact__intro">
            <span className="font-mono">START A CONVERSATION</span>
            <a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight /></a>
            <div className="contact__methods">
              <a href={`tel:${profile.phone.href}`}><span className="font-mono">CALL</span>{profile.phone.display}<ArrowUpRight /></a>
              <a href={`https://wa.me/${profile.whatsapp.href}`} target="_blank" rel="noreferrer"><span className="font-mono">WHATSAPP</span>{profile.whatsapp.display}<ArrowUpRight /></a>
            </div>
            <p>Based in {profile.location}<br />Available across time zones</p>
            <div className="contact__socials"><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label><span className="font-mono">01 / YOUR NAME</span><input required name="name" placeholder="Jane Smith" /></label>
            <label><span className="font-mono">02 / YOUR EMAIL</span><input required type="email" name="email" placeholder="jane@company.com" /></label>
            <label><span className="font-mono">03 / TELL ME ABOUT IT</span><textarea required name="message" rows="4" placeholder="A little about the product, team, and what success looks like..." /></label>
            <MagneticLink type="submit" className="button button--primary contact-form__submit">{sent ? <>Ready in your mail app <CheckCircle2 /></> : <>Send enquiry <Send /></>}</MagneticLink>
          </form>
        </div>
      </div>
    </section>
  )
}
