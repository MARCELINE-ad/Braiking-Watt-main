
import { Routes, Route } from 'react-router-dom'
import DashboardPage from '../pages/DashboardPage'
import AppealsPage from '../pages/AppealsPage'
import PlaceholderPage from '../pages/PlaceholderPage'
import AddressProgramPage from '../pages/AddressProgramPage'
import UsersPage from '../pages/UsersPage'
import ActivitiesPage from '../pages/ActivitiesPage'
import TemplatesPage from '../pages/TemplatesPage'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/incidents" element={<AppealsPage />} />
      <Route path="/map" element={<PlaceholderPage title="Карта обращений" />} />
      <Route path="/activities" element={<ActivitiesPage />} />
      <Route path="/users" element={<UsersPage />} />
      <Route path="/address-program" element={<AddressProgramPage />} />
      <Route path="/templates" element={<TemplatesPage />} />
      <Route path="/settings" element={<PlaceholderPage title="Настройки" />} />
    </Routes>
  )
}

export default AppRouter
