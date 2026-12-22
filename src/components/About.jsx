import News from './News'
import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

// 暖光位置以画面百分比表示，避开人像和正文。
const lights = [
  [4, 35, 3],
  [8, 63, 2],
  [3, 68, 4],
  [11, 82, 2],
  [27, 4, 3],
  [38, 9, 2],
  [44, 28, 4],
  [48, 43, 2],
  [46, 69, 3],
  [42, 85, 2],
  [52, 96, 3],
  [68, 2, 2],
  [84, 7, 4],
  [94, 35, 2],
  [98, 66, 3],
  [91, 90, 2],
]

const photos = [
  ['/images/about-photo.webp', '电子科技大学', 'UESTC, Chengdu'],
  ['/images/avatar.webp', '冬日近照', 'Winter portrait'],
]

export default function About({ en, heading }) {
  const [index, setIndex] = useState(0)
  const [src, cn, title] = photos[index]
  function step(by) {
    setIndex((i) => (i + by + photos.length) % photos.length)
  }
  return (
    <>
      <div className="glimmers" aria-hidden="true">
        {lights.map(([x, y, size]) => (
          <span key={x} style={{ left: x + '%', top: y + '%', width: size, height: size }} />
        ))}
      </div>
      <figure className="portrait">
        <div className="relative">
          <button
            className="frame"
            onClick={() => step(1)}
            aria-label={en ? 'Next photo' : '下一张'}
          >
            <img
              key={src}
              className="reveal h-full w-full object-cover"
              src={src}
              alt={en ? title : cn}
              loading="lazy"
            />
          </button>
          <svg
            viewBox="0 0 400 480"
            className="orbit"
            preserveAspectRatio="none"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
          >
            <path d="M9 474V201A191 191 0 0 1 391 201V474" strokeOpacity=".44" />
            <circle cx="71" cy="60" r="4" fill="currentColor" />
            <path
              fill="currentColor"
              d="M337 45Q338 70 356 71Q338 72 337 97Q336 72 318 71Q336 70 337 45Z"
            />
          </svg>
        </div>
        <figcaption className="micro mt-6 flex items-center gap-2">
          <span className="mr-auto" aria-live="polite">
            0{index + 1} / 0{photos.length}　{title}
          </span>
          <button aria-label={en ? 'Previous photo' : '上一张'} onClick={() => step(-1)}>
            <ArrowLeft size={16} />
          </button>
          <button aria-label={en ? 'Next image' : '下一幅'} onClick={() => step(1)}>
            <ArrowRight size={16} />
          </button>
        </figcaption>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-sm">
          <span>{en ? 'UESTC · Undergraduate' : '电子科技大学 · 本科'}</span>
          <span className="micro">2024 — {en ? 'Present' : '至今'}</span>
        </div>
      </figure>
      <div className="bio">
        {heading}
        <h3>{en ? 'Hello, I’m Hanjie.' : '你好，我是王汉杰。'}</h3>
        <p>
          {en
            ? 'I moved to Chengdu in 2024 to study at the University of Electronic Science and Technology of China.'
            : '2024 年，我来到成都，在电子科技大学开始了本科生活。'}
        </p>
        <p>
          {en
            ? 'I’m interested in AI applications and software development. I’d love to meet people who enjoy reading papers and testing ideas in code.'
            : '我对人工智能应用和软件开发感兴趣，想认识喜欢一起读论文、用代码验证想法的朋友。'}
        </p>
      </div>
      <News en={en} />
    </>
  )
}
