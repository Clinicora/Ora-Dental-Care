import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { AboutPage } from './pages/About'
import { AppointmentPage } from './pages/Appointment'
import { ContactPage } from './pages/Contact'
import { DentistPage, DentistSlugRedirect } from './pages/Dentist'
import { HomePage } from './pages/Home'
import { NotFoundPage } from './pages/NotFound'
import { ServiceDetailPage } from './pages/ServiceDetail'
import { ServicesPage } from './pages/Services'

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServiceDetailPage />} />
        <Route path="dentists" element={<DentistPage />} />
        <Route path="dentists/:slug" element={<DentistSlugRedirect />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="appointment" element={<AppointmentPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
