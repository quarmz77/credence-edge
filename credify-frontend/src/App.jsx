import { AuthProvider } from '@/context/AuthContext'
import { NotificationProvider } from '@/components/notification/NotificationProvider'
import AppRoutes from '@/routes/AppRoutes'
import ScrollToTop from '@/components/ui/ScrollToTop'
import '@/styles/variables.css'
import '@/styles/index.css'
import '@/styles/dashboard.css'
import '@/styles/auth.css'
import '@/styles/leaderboard.css'
import './App.css'

const App = () => (
  <AuthProvider>
    <NotificationProvider>
      <ScrollToTop />
      <AppRoutes />
    </NotificationProvider>
  </AuthProvider>
)

export default App
