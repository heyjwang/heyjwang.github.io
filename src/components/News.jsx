import { useState } from 'react'
import { Award, ChevronDown, Medal, GraduationCap, Sparkle, Trophy } from 'lucide-react'

// 按时间倒序维护，中英文共享日期与图标。日期可以只写年份。
const updates = [
  {
    date: '2026-10',
    icon: Medal,
    cn: '获中国青年科技创新“揭榜挂帅”擂台赛（挑战杯专项赛道）学生赛道全国二等奖。',
    en: 'I won national second prize in the student division of the “Jiebang Guashuai” Challenge Cup special track.',
  },
  {
    date: '2026-08',
    icon: Trophy,
    cn: '团队项目“智面官”获第十七届中国大学生服务外包创新创业大赛全国三等奖。',
    en: 'Our AI interview analysis tool won third prize at the national finals of the 17th China Service Outsourcing Competition.',
  },
  {
    date: '2025',
    icon: Award,
    cn: '获得 2024–2025 学年国家奖学金！',
    en: 'I received the National Scholarship for the 2024–2025 academic year!',
  },
  {
    date: '2024-09',
    icon: GraduationCap,
    cn: '来到成都，开始在电子科技大学的本科学习。',
    en: 'I began my undergraduate studies at UESTC in Chengdu.',
  },
]

const limit = 3

export default function News({ en }) {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? updates : updates.slice(0, limit)
  return (
    <aside id="news" aria-labelledby="news-title">
      <div className="flex items-center gap-3">
        <h3 id="news-title" lang="en">
          News!
        </h3>
        <Sparkle size={14} fill="currentColor" aria-hidden="true" />
        <span className="h-px flex-1 bg-current opacity-25" />
        {updates.length > limit && (
          <button
            className="flex min-h-8 items-center gap-1 text-xs"
            aria-controls="news-list"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (en ? 'Show less' : '收起') : en ? 'View all' : '全部动态'}
            <ChevronDown size={14} className={expanded ? 'rotate-180' : ''} />
          </button>
        )}
      </div>
      <ol id="news-list">
        {visible.map(({ date, icon: Icon, cn, en: english }) => (
          <li key={cn}>
            <time dateTime={date}>{date.replace('-', '.')}</time>
            <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
            <span>{en ? english : cn}</span>
          </li>
        ))}
      </ol>
    </aside>
  )
}
