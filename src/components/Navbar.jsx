import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import useScroll from '../hooks/useScroll'

export default function Navbar({ sections, en, setEn, dark, setDark }) {
  const [open, setOpen] = useState(false)
  const y = useScroll()
  const { hash } = useLocation()
  // 当项目和页脚共用最后一屏时，保留选中的项目锚点。
  const bottom = y + innerHeight >= document.documentElement.scrollHeight - 2
  const current =
    bottom && y > 0
      ? hash === '#projects'
        ? 'projects'
        : 'contact'
      : sections.filter(([id]) => document.getElementById(id)?.offsetTop <= y + 135).at(-1)?.[0] ||
        'home'
  const Theme = dark ? Sun : Moon
  const Toggle = open ? X : Menu

  return (
    <header
      className={y > 16 || open ? 'solid' : ''}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div className="shell flex h-20 items-center justify-between">
        <a href="#home" onClick={() => setOpen(false)} className="flex items-center gap-2">
          <b className="wordmark">Hanjie Wang</b>
          <span className="seal" lang="zh-CN" aria-hidden="true">
            汉杰
          </span>
        </a>
        <nav
          aria-label={en ? 'Main navigation' : '主导航'}
          className={open ? 'flex' : 'hidden md:flex'}
        >
          {sections.map(([id, cn, title]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={current === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {en ? title : cn}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setEn(!en)}
            className="text-sm font-medium"
            aria-label={en ? '切换中文' : 'Switch to English'}
          >
            <span className={en ? 'muted' : 'accent'}>中</span>
            <span className="mx-2 opacity-40">/</span>
            <span className={en ? 'accent' : 'muted'}>EN</span>
          </button>
          <button
            className="border-l pl-4"
            onClick={() => setDark(!dark)}
            aria-label={en ? 'Switch theme' : '切换主题'}
          >
            <Theme size={19} />
          </button>
          <button
            className="md:hidden"
            aria-expanded={open}
            aria-label={en ? 'Menu' : '菜单'}
            onClick={() => setOpen(!open)}
          >
            <Toggle />
          </button>
        </div>
      </div>
    </header>
  )
}
