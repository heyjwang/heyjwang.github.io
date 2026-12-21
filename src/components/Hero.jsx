import { useEffect, useState } from 'react'
import { ArrowDown, ArrowDownRight, MapPin } from 'lucide-react'
import { contacts } from './Contact'

// 与访客所在时区无关，始终显示成都时间。
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai',
  hour: '2-digit',
  minute: '2-digit',
})
function LocalTime() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(timer)
  }, [])
  return <time>{clock.format(now)} CST</time>
}

const birds = [
  [12, 87, 0.55, -6],
  [57, 49, 0.92, 9],
  [105, 65, 0.45, -12],
  [125, 17, 0.64, -20],
  [168, 32, 0.33, 12],
  [18, 26, 0.4, -10],
]
export default function Hero({ en, dark }) {
  const image = dark ? 'moon' : 'dawn'
  return (
    <section id="home" className="landscape">
      <picture key={image}>
        <source
          media="(max-aspect-ratio: 4/5), (max-width: 767px)"
          srcSet={'/images/' + image + '-small.webp'}
        />
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src={'/images/' + image + '.webp'}
          alt=""
          fetchpriority="high"
        />
      </picture>
      <svg className="flight" viewBox="0 0 210 110" aria-hidden="true">
        {birds.map(([x, y, s, r]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}
            fill="currentColor"
            d="M0 0Q13 -2 20 6Q24 -3 40 -5Q27 0 21 10L18 10Q12 3 0 0"
          />
        ))}
      </svg>
      <div className="shell relative">
        <p className="micro flex items-center gap-4">
          <span className="h-px w-10 bg-current" />
          Aspiring researcher
        </p>
        <h1>
          Hi, I’m{' '}
          <i className="relative">
            Hanjie
            <svg
              viewBox="0 0 260 18"
              className="absolute -bottom-[.1em] left-0 w-full"
              aria-hidden="true"
            >
              <path d="M3 15Q100 -3 256 8Q109 4 3 17" fill="currentColor" stroke="currentColor" />
            </svg>
          </i>
          .
        </h1>
        <div className="flex items-center gap-4">
          <b className="name">王汉杰</b>
          <span className="h-5 border-l border-current opacity-40" />
          <p className="text-sm tracking-widest md:text-base">
            {en ? 'Undergraduate at UESTC' : '电子科技大学 · 本科生'}
          </p>
        </div>
        <p className="mt-5 max-w-md text-[15px] leading-7 md:text-[17px]">
          {en ? (
            'I’m exploring the questions I want to pursue as a researcher.'
          ) : (
            <>
              我想成为一名研究者，
              <br className="lg:hidden" />
              寻找值得长期探索的问题。
            </>
          )}
        </p>
        <div className="mt-8 flex items-center gap-3">
          <a className="primary mr-1" href="#research">
            {en ? 'Research' : '研究档案'} <ArrowDownRight size={17} />
          </a>
          {contacts.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              className="circle"
              aria-label={label}
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              <Icon size={19} />
            </a>
          ))}
        </div>
      </div>
      <div className="horizon shell micro">
        <a href="#about" className="flex items-center gap-3">
          <ArrowDown size={17} /> Scroll<span className="hidden md:inline">to explore</span>
        </a>
        <span className="flex items-center gap-3">
          <MapPin size={15} /> Chengdu <span className="opacity-50">/</span> <LocalTime />
        </span>
      </div>
    </section>
  )
}
