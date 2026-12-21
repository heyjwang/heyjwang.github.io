import { useState } from 'react'
import { ArrowUpRight, ChevronsLeftRight } from 'lucide-react'

// 有旧版截图的项目支持拖动比较，其余项目直接显示封面。
const projects = [
  {
    title: ['个人学术主页', 'Academic homepage'],
    desc: [
      '我把自己的第一版作品集改成了这个双语主页。山景由代码绘制，切换主题时，晨雾和日光会变成星空和月色。',
      'I rebuilt my first portfolio as a bilingual academic homepage. I drew the mountains in code, with dawn and moonlight for the two themes.',
    ],
    img: '/images/homepage.webp',
    before: '/images/project1.webp',
    preview: '#home',
  },
]

function Comparison({ project, en }) {
  const [position, setPosition] = useState(54)
  return (
    <figure>
      <div className="comparison" style={{ '--split': position + '%' }}>
        <img loading="lazy" src={project.img} alt={project.title[Number(en)]} />
        {project.before && (
          <>
            <img
              loading="lazy"
              className="original"
              src={project.before}
              alt={en ? 'First version' : '第一版主页'}
            />
            <span>
              <ChevronsLeftRight size={21} />
            </span>
            <input
              type="range"
              min="0"
              max="100"
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label={en ? 'Compare original and current design' : '拖动对比新旧主页'}
            />
          </>
        )}
      </div>
      {project.before && (
        <figcaption className="micro mt-5 flex justify-between">
          <span>01 / {en ? 'Original' : '初版'}</span>
          <span>{en ? 'Drag to compare' : '拖动对比'}</span>
          <span>02 / {en ? 'Current' : '新版'}</span>
        </figcaption>
      )}
    </figure>
  )
}
export default function Projects({ en, heading }) {
  return (
    <>
      {heading}
      <div className="works grid gap-10 md:grid-cols-2 min-[1025px]:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.img}
            className="grid items-center gap-9 only:col-span-full md:only:grid-cols-[1.4fr_1fr] lg:only:gap-20"
          >
            <Comparison project={project} en={en} />
            <div>
              <h3>{project.title[Number(en)]}</h3>
              <p>{project.desc[Number(en)]}</p>
              <a
                href={project.preview}
                className="mt-6 inline-flex items-center gap-3 border-b border-current pb-1"
              >
                {en ? 'View homepage' : '查看首页'} <ArrowUpRight size={17} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
