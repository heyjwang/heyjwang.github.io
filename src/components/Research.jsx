import { BookOpen } from 'lucide-react'

// 条目按标题中英文、可选链接维护。尚未发布时只展示寄语。
const archive = [
  { title: ['研究课题', 'Research topics'], items: [] },
  { title: ['论文', 'Publications'], items: [] },
  { title: ['阅读笔记', 'Reading notes'], items: [] },
]

export default function Research({ en, heading }) {
  const published = archive.filter(({ items }) => items.length)
  if (!published.length) {
    return (
      <>
        {heading}
        <article className="paper-slot">
          <h3>
            <BookOpen size={18} strokeWidth={1.5} />
            {en ? 'Publications' : '论文发表'}
          </h3>
          <p lang="en" className="fresh-start">
            Ready for a <i>fresh start!</i>
          </p>
        </article>
      </>
    )
  }
  return (
    <>
      {heading}
      <div className="archive">
        {published.map(({ title, items }, i) => (
          <article key={title[0]}>
            <h3 className="flex items-baseline gap-4 md:gap-6">
              <span className="micro">0{i + 1}</span>
              {title[Number(en)]}
              {!en && <i lang="en">{title[1]}</i>}
            </h3>
            {items.map((item) => (
              <p key={item.title[0]} className="ml-10 mt-4">
                {item.url ? (
                  <a className="underline" href={item.url} target="_blank" rel="noreferrer">
                    {item.title[Number(en)]}
                  </a>
                ) : (
                  item.title[Number(en)]
                )}
              </p>
            ))}
          </article>
        ))}
      </div>
    </>
  )
}
