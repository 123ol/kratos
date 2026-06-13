import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top"><strong>{profile.name}</strong><p>Building thoughtful digital products<br />from Lagos to the world.</p><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <ArrowUp /></button></div>
      <div className="container footer__bottom font-mono"><span>© {new Date().getFullYear()} ALL RIGHTS RESERVED</span><span>DESIGNED &amp; ENGINEERED WITH INTENT</span><span><i /> AVAILABLE FOR SELECT WORK</span></div>
    </footer>
  )
}
