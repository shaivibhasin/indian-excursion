import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import MobileBackButton from './MobileBackButton'
import ScrollToTop from './ScrollToTop'
import ScrollReveal from './ScrollReveal'

export default function Layout() {
  const location = useLocation()
  return (
    <>
      <ScrollToTop />
      <ScrollReveal />
      <Navbar />
      {/* keyed wrapper replays the pgIn entrance animation on every navigation */}
      <div className="page-enter" key={location.pathname}>
        <Outlet />
      </div>
      <Footer />
      <WhatsAppButton />
      <MobileBackButton />
    </>
  )
}
