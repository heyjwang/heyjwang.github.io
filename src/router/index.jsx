import { Navigate, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home.jsx'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* 预留项目详情与博客路由，后续逐步接入真实页面 */}
      <Route path="/project/:id" element={<Navigate to="/" replace />} />
      <Route path="/blog" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRouter
