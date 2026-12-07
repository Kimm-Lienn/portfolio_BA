import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Documents from '../pages/Documents'
import Home from '../pages/Home'
import LearningJourney from '../pages/LearningJourney'
import NotFound from '../pages/NotFound'
import ProjectDetail from '../pages/ProjectDetail'
import Projects from '../pages/Projects'
import Skills from '../pages/Skills'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="skills" element={<Skills />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:projectId" element={<ProjectDetail />} />
          <Route path="ba-documents" element={<Documents />} />
          <Route path="learning-journey" element={<LearningJourney />} />
          <Route path="documents" element={<Navigate to="/ba-documents" replace />} />
          <Route path="learning" element={<Navigate to="/learning-journey" replace />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
