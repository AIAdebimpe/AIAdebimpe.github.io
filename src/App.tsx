import { HashRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import Home from './pages/Home'
// import About from './pages/About'
import Research from './pages/Research'
// import Publications from './pages/Publications'
// import Projects from './pages/Projects'
// import Teaching from './pages/Teaching'
// import CV from './pages/CV'
// import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          {/* <Route path="about" element={<About />} /> */}
          <Route path="research" element={<Research />} />
          {/* <Route path="publications" element={<Publications />} /> */}
          {/* <Route path="projects" element={<Projects />} />
          <Route path="teaching" element={<Teaching />} /> */}
          {/* <Route path="cv" element={<CV />} />
          <Route path="contact" element={<Contact />} /> */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}