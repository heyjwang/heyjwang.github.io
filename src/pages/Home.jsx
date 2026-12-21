import { useEffect, useState } from 'react'
import About from '../components/About'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Navbar from '../components/Navbar'
import Projects from '../components/Projects'
import Research from '../components/Research'
import useInView from '../hooks/useInView'

// 导航、区块标题与渲染顺序共用同一份目录。
const sections = [
  ['home', '首页', 'Home', Hero],
  ['about', '关于我', 'About', About],
  ['research', '研究', 'Research', Research],
  ['projects', '项目', 'Projects', Projects],
]

// 联系入口保留在目录中，实际内容由页脚渲染。
const navigation = [...sections, ['contact', '联系', 'Contact']]

function Section({ data: [id, cn, title, Content], index, en }) {
  const { targetRef, isInView } = useInView()
  return (
    <section id={id} ref={targetRef} className="chapter">
      <div className={isInView ? 'shell reveal' : 'shell opacity-0'}>
        <Content
          en={en}
          heading={
            <h2>
              <span className="micro">
                0{index} <span className="rule" /> {en ? title : cn}
              </span>
              <i lang="en">
                {title}
                {id === 'about' && ' Me'}
              </i>
            </h2>
          }
        />
      </div>
    </section>
  )
}

export default function Home() {
  const [en, setEn] = useState(localStorage.lang === 'en')
  const [dark, setDark] = useState(localStorage.theme === 'dark')

  useEffect(() => {
    document.documentElement.lang = localStorage.lang = en ? 'en' : 'zh-CN'
    document.documentElement.dataset.theme = localStorage.theme = dark ? 'dark' : 'light'
    document.title = en ? 'Hanjie Wang | Academic Homepage' : '王汉杰 · Hanjie Wang'
  }, [en, dark])

  useEffect(() => {
    // 首次访问带锚点的网址时等待 React 挂载。
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Navbar sections={navigation} {...{ en, setEn, dark, setDark }} />
      <main>
        <Hero en={en} dark={dark} />
        {sections.slice(1).map((data, i) => (
          <Section key={data[0]} data={data} index={i + 1} en={en} />
        ))}
      </main>
      <Footer en={en} />
    </>
  )
}
