import { Github, Mail } from 'lucide-react'

// 首屏和页脚共用链接，地址可直接选中复制。
const schoolEmail = '2024091603010@std.uestc.edu.cn'
const githubUser = import.meta.env.VITE_GITHUB_USER || 'heyjwang'
export const contacts = [
  { label: 'GitHub', icon: Github, value: githubUser, href: 'https://github.com/' + githubUser },
  { label: 'Email', icon: Mail, value: schoolEmail, href: 'mailto:' + schoolEmail },
]

export default function Contact({ en }) {
  return (
    <address className="contact-links not-italic">
      {contacts.map(({ label, icon: Icon, value, href }) => (
        <a key={label} href={href} title={value} target="_blank" rel="noreferrer">
          <span className="stationery">
            <Icon size={26} strokeWidth={1.6} />
          </span>
          <span className="contact-text">
            <span>{label === 'Email' && !en ? '学校邮箱' : label}</span>
            <span className="address-value">{value}</span>
          </span>
        </a>
      ))}
    </address>
  )
}
