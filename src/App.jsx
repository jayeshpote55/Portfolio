import { Route, Routes, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Home />} />
        <Route path="/skills" element={<Home />} />
        <Route path="/projects" element={<Home />} />
        <Route path="/certificates" element={<Home />} />
        <Route path="/education" element={<Home />} />
        <Route path="/experience" element={<Home />} />
        <Route path="/publication" element={<Home />} />
        <Route path="/contact" element={<Home />} />
        <Route path="/portfolio" element={<Navigate to="/projects" replace />} />
        <Route path="/awards" element={<Navigate to="/certificates" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
