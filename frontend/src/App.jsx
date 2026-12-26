import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageTranslator from './components/PageTranslator'
import { useAuth } from './context/AuthContext'
import Home from './pages/Home'
import AuthPage from './pages/AuthPage'
import Landing from './pages/Landing'
import YogaPlanner from './pages/YogaPlanner'
import Results from './pages/Results'
import Conditions from './pages/Conditions'
import BodyType from './pages/BodyType'
import Dashboard from './pages/Dashboard'
import Admin from './pages/Admin'

/** Soft fade/slide between pages: re-keying on the path replays the `page-in` animation. */
function PageShell({ children }) {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [pathname])
  return <div key={pathname} className="animate-page-in">{children}</div>
}

function Guard({ children, admin = false }) {
  const { user, isAdmin, ready } = useAuth()
  const loc = useLocation()
  if (!ready) return <div className="grid h-[60vh] place-items-center text-forest-500">…</div>
  if (admin ? !isAdmin : !user) return <Navigate to={admin ? '/admin/login' : '/login'} state={{ from: loc.pathname }} replace />
  return children
}

export default function App() {
  const { pathname } = useLocation()
  const bare = ['/login', '/signup', '/admin/login'].includes(pathname)   // full-screen leaf pages have no footer
  return (
    <div className="flex min-h-screen flex-col">
      <PageTranslator />
      {!bare && <Navbar />}
      <main className="flex-1">
        <PageShell>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<AuthPage mode="login" />} />
            <Route path="/signup" element={<AuthPage mode="signup" />} />
            <Route path="/admin/login" element={<AuthPage mode="admin" />} />
            <Route path="/landing" element={<Guard><Landing /></Guard>} />
            <Route path="/yoga-planner" element={<YogaPlanner />} />
            <Route path="/results" element={<Results />} />
            <Route path="/remedy/:id" element={<Results />} />
            <Route path="/conditions" element={<Conditions />} />
            <Route path="/body-type" element={<BodyType />} />
            <Route path="/dashboard" element={<Guard><Dashboard /></Guard>} />
            <Route path="/admin" element={<Guard admin><Admin /></Guard>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageShell>
      </main>
      {!bare && <Footer />}
    </div>
  )
}
