import { ArrowUp } from 'lucide-react'
import Contact from './Contact'

export default function Footer({ en }) {
  return (
    <footer id="contact" aria-label={en ? 'Contact' : '联系'}>
      <div className="shell">
        <div className="contact-row">
          <h2>
            <span className="micro">
              04 <span className="rule" /> {en ? 'Get in touch' : '联系'}
            </span>
            <i lang="en">Contact</i>
          </h2>
          <Contact en={en} />
        </div>
        <div className="colophon flex items-center justify-between py-6 text-sm">
          <span>© {new Date().getFullYear()} Hanjie Wang</span>
          <a href="#home" className="flex items-center gap-2">
            {en ? 'Back to top' : '回到顶部'} <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
