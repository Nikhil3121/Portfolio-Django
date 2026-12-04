import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Toaster } from 'react-hot-toast'

import Nav from './components/site/Nav'
import Footer from './components/site/Footer'
import Hero from './components/site/Hero'
import { Solve, Process } from './components/site/Solve'
import Work from './components/site/Work'
import AiForPeople from './components/site/AiForPeople'
import Journey from './components/site/Journey'
import Contact from './components/site/Contact'
import { useDocumentTitle } from './hooks/useDocumentTitle'

const ProjectDetails = lazy(() => import('./pages/ProjectDetails'))

// Links like /#work land here. Scroll to the section once it has rendered.
function useScrollToHash() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.slice(1))
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash])
}

function HomePage() {
  useDocumentTitle(null)
  useScrollToHash()

  return (
    <main className="page pt-3">
      <Hero />
      <section id="solve" aria-labelledby="solve-title" className="mt-24 md:mt-32">
        <Solve />
      </section>
      <section id="process" className="mt-24 md:mt-32">
        <Process />
      </section>
      <section id="work" aria-labelledby="work-title" className="mt-24 md:mt-32">
        <Work />
      </section>
      <section id="ai" aria-labelledby="ai-title" className="mt-24 md:mt-32">
        <AiForPeople />
      </section>
      <section id="journey" aria-labelledby="journey-title" className="mt-24 md:mt-32">
        <Journey />
      </section>
      <section id="contact" aria-labelledby="contact-title" className="mt-24 md:mt-32">
        <Contact />
      </section>
    </main>
  )
}

function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <main className="page min-h-[60vh] flex flex-col justify-center py-24">
      <p className="label">404</p>
      <h1 className="font-display text-5xl md:text-7xl tracking-[-0.02em] mt-4">This page got overcooked.</h1>
      <p className="text-ink-soft text-lg mt-4">It doesn't exist, or it moved.</p>
      <Link to="/" className="btn btn-primary mt-8 self-start">Back to the home page</Link>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-paper text-ink">
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 btn btn-primary">
            Skip to content
          </a>
          <Nav />
          <div id="main">
            <Suspense fallback={<div className="min-h-[60vh]" />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects/:id" element={<ProjectDetails />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#1C1A16',
              color: '#F3EEE4',
              borderRadius: '999px',
              fontSize: '15px',
              padding: '10px 18px',
            },
          }}
        />
      </MotionConfig>
    </BrowserRouter>
  )
}
