import { Routes, Route } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Home from '../pages/Home'
import Tours from '../pages/Tours'
import CategoryListing from '../pages/CategoryListing'
import TourDetail from '../pages/TourDetail'
import About from '../pages/About'
import Reviews from '../pages/Reviews'
import Contact from '../pages/Contact'
import ProtectedRoute from '../components/auth/ProtectedRoute'
import AdminLogin from '../pages/admin/AdminLogin'
import AdminLayout from '../pages/admin/AdminLayout'
import Dashboard from '../pages/admin/Dashboard'

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public site */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/tours/category/:slug" element={<CategoryListing />} />
        <Route path="/tours/:tourId" element={<TourDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Route>
    </Routes>
  )
}
