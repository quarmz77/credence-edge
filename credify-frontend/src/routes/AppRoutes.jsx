import { Routes, Route, Navigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'

import PublicLayout    from '@/components/layout/PublicLayout'
import DashboardLayout from '@/components/layout/DashboardLayout'
import AuthLayout      from '@/components/layout/AuthLayout'
import ProtectedRoute  from './ProtectedRoute'
import PublicRoute     from './PublicRoute'
import RoleBasedRoute  from './RoleBasedRoute'

// Public pages
import Home        from '@/pages/public/Home'
import Projects    from '@/pages/public/Projects'
import Courses     from '@/pages/public/Courses'
import Leaderboard from '@/pages/public/Leaderboard'
import About       from '@/pages/public/About'
import Contact     from '@/pages/public/Contact'
import Pricing     from '@/pages/public/Pricing'

// Auth pages
import Login           from '@/pages/auth/Login'
import Register        from '@/pages/auth/Register'
import ForgotPassword  from '@/pages/auth/ForgotPassword'
import ResetPassword   from '@/pages/auth/ResetPassword'
import CompleteProfile from '@/pages/auth/CompleteProfile'

// Dashboard pages
import Dashboard         from '@/pages/dashboard/Dashboard'
import MyProjects        from '@/pages/dashboard/MyProjects'
import MySubmissions     from '@/pages/dashboard/MySubmissions'
import MyCourses         from '@/pages/dashboard/MyCourses'
import MyBadges          from '@/pages/dashboard/MyBadges'
import Certificates      from '@/pages/dashboard/Certificates'
import Profile           from '@/pages/dashboard/Profile'
import LeaderboardPrivate from '@/pages/dashboard/LeaderboardPrivate'

// Company pages
import CompanyDashboard from '@/pages/company/CompanyDashboard'
import CompanyProjects  from '@/pages/company/CompanyProjects'
import AddProject       from '@/pages/company/AddProject'
import EditProject      from '@/pages/company/EditProject'
import CompanyProfile   from '@/pages/company/CompanyProfile'

// Admin pages
import AdminDashboard      from '@/pages/admin/AdminDashboard'
import ManageProjects      from '@/pages/admin/ManageProjects'
import ManageUsers         from '@/pages/admin/ManageUsers'
import ReviewSubmissions   from '@/pages/admin/ReviewSubmissions'
import CertificatesApproval from '@/pages/admin/CertificatesApproval'
import ApproveCompanies    from '@/pages/admin/ApproveCompanies'
import RatingsManager      from '@/pages/admin/RatingsManager'

// Role-based redirect after login
const RoleRedirect = () => {
  const { user } = useAuth()
  if (user?.role === 'admin')   return <Navigate to="/admin"   replace />
  if (user?.role === 'company') return <Navigate to="/company" replace />
  return <Navigate to="/dashboard" replace />
}

const AppRoutes = () => (
  <Routes>

    {/* ── Public pages ── */}
    <Route element={<PublicLayout />}>
      <Route path="/"            element={<Home />} />
      <Route path="/projects"    element={<Projects />} />
      <Route path="/courses"     element={<Courses />} />
      <Route path="/leaderboard" element={<Leaderboard />} />
      <Route path="/about"       element={<About />} />
      <Route path="/contact"     element={<Contact />} />
      <Route path="/pricing"     element={<Pricing />} />
    </Route>

    {/* ── Auth pages ── */}
    <Route element={<AuthLayout />}>
      <Route path="/login"            element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register"         element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/forgot-password"  element={<ForgotPassword />} />
      <Route path="/reset-password"   element={<ResetPassword />} />
      <Route path="/complete-profile" element={<ProtectedRoute><CompleteProfile /></ProtectedRoute>} />
    </Route>

    {/* ── Role redirect after login ── */}
    <Route path="/redirect" element={<ProtectedRoute><RoleRedirect /></ProtectedRoute>} />

    {/* ── Student Dashboard ── */}
    <Route
      path="/dashboard"
      element={
        <ProtectedRoute>
          <DashboardLayout role="student" />
        </ProtectedRoute>
      }
    >
      <Route index                  element={<Dashboard />} />
      <Route path="projects"        element={<MyProjects />} />
      <Route path="submissions"     element={<MySubmissions />} />
      <Route path="courses"         element={<MyCourses />} />
      <Route path="badges"          element={<MyBadges />} />
      <Route path="certificates"    element={<Certificates />} />
      <Route path="leaderboard"     element={<LeaderboardPrivate />} />
      <Route path="profile"         element={<Profile />} />
    </Route>

    {/* ── Company Portal ── */}
    <Route
      path="/company"
      element={
        <RoleBasedRoute allowedRoles={['company']}>
          <DashboardLayout role="company" />
        </RoleBasedRoute>
      }
    >
      <Route index                      element={<CompanyDashboard />} />
      <Route path="projects"            element={<CompanyProjects />} />
      <Route path="projects/add"        element={<AddProject />} />
      <Route path="projects/edit/:id"   element={<EditProject />} />
      <Route path="profile"             element={<CompanyProfile />} />
    </Route>

    {/* ── Admin Portal ── */}
    <Route
      path="/admin"
      element={
        <RoleBasedRoute allowedRoles={['admin']}>
          <DashboardLayout role="admin" />
        </RoleBasedRoute>
      }
    >
      <Route index                  element={<AdminDashboard />} />
      <Route path="projects"        element={<ManageProjects />} />
      <Route path="users"           element={<ManageUsers />} />
      <Route path="submissions"     element={<ReviewSubmissions />} />
      <Route path="certificates"    element={<CertificatesApproval />} />
      <Route path="companies"       element={<ApproveCompanies />} />
      <Route path="ratings"         element={<RatingsManager />} />
    </Route>

    {/* ── Catch all ── */}
    <Route path="*" element={<Navigate to="/" replace />} />

  </Routes>
)

export default AppRoutes