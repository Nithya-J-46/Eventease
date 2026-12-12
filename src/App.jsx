import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { EventStoreProvider } from './context/EventStoreContext.jsx'
import BookingForm from './pages/BookingForm.jsx'
import BookingConfirmation from './pages/BookingConfirmation.jsx'
import EventDetails from './pages/EventDetails.jsx'
import Home from './pages/Home.jsx'
import Wishlist from './pages/Wishlist.jsx'

function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView())
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <EventStoreProvider>
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/events/:id/book" element={<BookingForm />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/booking-confirmation/:bookingId" element={<BookingConfirmation />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </EventStoreProvider>
    </BrowserRouter>
  )
}