import { Component, lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { EventStoreProvider } from './context/EventStoreContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { PersonalizationProvider } from './context/PersonalizationContext.jsx'
import PageMetadata from './components/PageMetadata.jsx'
import AmbientBackground from './components/AmbientBackground.jsx'
import ScrollReveal from './components/ScrollReveal.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'

const BookingForm = lazy(() => import('./pages/BookingForm.jsx'))
const BookingConfirmation = lazy(() => import('./pages/BookingConfirmation.jsx'))
const EventDetails = lazy(() => import('./pages/EventDetails.jsx'))
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const DigitalTicket = lazy(() => import('./pages/DigitalTicket.jsx'))
const Wishlist = lazy(() => import('./pages/Wishlist.jsx'))

function ScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView())
  }, [pathname, hash])
  return null
}

function RouteLoading() {
  return <main className="route-loading" aria-busy="true"><span className="route-loading__spinner" aria-hidden="true"/><p role="status">Loading page…</p></main>
}

class RouteErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return <main className="route-error page-container" role="alert"><p className="eyebrow eyebrow--dark">A small detour</p><h1>This page could not load.</h1><p>Please reload and try again.</p><button className="button button--primary" type="button" onClick={() => window.location.reload()}>Reload page</button></main>
    }
    return this.props.children
  }
}

export default function App() {
  const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '')

  return (
    <ThemeProvider>
      <BrowserRouter basename={routerBasename}>
        <AmbientBackground />
        <ScrollReveal />
        <EventStoreProvider>
          <PersonalizationProvider>
            <PageMetadata />
            <ScrollToHash />
            <RouteErrorBoundary>
              <Suspense fallback={<RouteLoading />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/tickets/:bookingId" element={<DigitalTicket />} />
                  <Route path="/events/:id" element={<EventDetails />} />
                  <Route path="/events/:id/book" element={<BookingForm />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/booking-confirmation/:bookingId" element={<BookingConfirmation />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </RouteErrorBoundary>
          </PersonalizationProvider>
        </EventStoreProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}
