import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'

import LoadingScreen from './components/sections/LoadingScreen'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CustomCursor from './components/effects/CustomCursor'
import Aurora from './components/effects/Aurora'

import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Education from './components/sections/Education'
import Projects from './components/sections/Projects'
import CodeShowcase from './components/sections/CodeShowcase'
import TechStack from './components/sections/TechStack'
import Dashboard from './components/sections/Dashboard'
import TerminalSection from './components/sections/TerminalSection'
import Contact from './components/sections/Contact'

import ScrollProgress from './components/ui/ScrollProgress'

import useStore from './store/useStore'
import { profile } from './data/profile'

// Heavy / interactive surfaces — lazy loaded to keep initial bundle small.
const ParticleBackground = lazy(() => import('./components/effects/ParticleBackground'))
const AIAssistant = lazy(() => import('./components/ui/AIAssistant'))
const Terminal = lazy(() => import('./components/ui/Terminal'))
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'))
const AdminLogin = lazy(() => import('./pages/AdminLogin'))

function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section id="hero"><Hero /></section>
      <section id="about"><About /></section>
      <section id="skills"><Skills /></section>
      <section id="code"><CodeShowcase /></section>
      <section id="experience"><Experience /></section>
      <section id="education"><Education /></section>
      <section id="projects"><Projects /></section>
      <section id="tech"><TechStack /></section>
      <section id="dashboard"><Dashboard /></section>
      <section id="terminal-section"><TerminalSection /></section>
      <section id="contact"><Contact /></section>
      <Footer />
    </motion.main>
  )
}

function usePageTitle() {
  useEffect(() => {
    document.title = profile.seo.title
  }, [])
}

export default function App() {
  const { isLoading, setIsLoading } = useStore()
  usePageTitle()

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [setIsLoading])

  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-cyber-dark overflow-x-hidden">
        <Aurora />
        <CustomCursor />
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>

        {isLoading && <LoadingScreen />}

        {!isLoading && (
          <>
            <ScrollProgress />
            <Navbar />
            <Suspense fallback={null}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects/:id" element={<ProjectDetails />} />
                <Route path="/admin" element={<AdminLogin />} />
              </Routes>
            </Suspense>
            <Suspense fallback={null}>
              <AIAssistant />
              <Terminal />
            </Suspense>
          </>
        )}

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#0D0D20',
              color: '#E2E8F0',
              border: '1px solid rgba(0,217,255,0.18)',
              borderRadius: '6px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.8rem',
            },
          }}
        />
      </div>
    </BrowserRouter>
  )
}
