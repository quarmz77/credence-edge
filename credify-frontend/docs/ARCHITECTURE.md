# Credify Frontend — Architecture Guide

## Overview

Credify is a React 18 single-page application built with Vite. It follows a feature-driven folder structure with clear separation between UI, state, services, and utilities.

---

## Folder Structure Summary

```
src/
├── assets/          Static files (images, icons, logos, illustrations)
├── components/      Reusable UI — grouped by domain
│   ├── common/      Global primitives: Button, Input, Modal, Loader, Card
│   ├── layout/      Navbar, Sidebar, Footer, DashboardLayout, PublicLayout
│   ├── ui/          Generic UI: Tabs, Badge, Skeleton, Pagination, SearchBar
│   ├── project/     ProjectCard, ProjectList, ProjectSubmissionForm
│   ├── course/      CourseCard, CourseList, CoursePlayer
│   ├── badge/       BadgeCard, RatingBadge, BadgeDownload
│   ├── certificate/ CertificateCard, CertificatePayment, CertificatePreview
│   ├── leaderboard/ LeaderboardTable, LeaderboardCard, RankDisplay
│   ├── profile/     ProfileCard, ProfileForm, AvatarUpload
│   ├── payment/     PaystackButton, FlutterwaveButton, PaymentStatus
│   ├── notification/NotificationBell, NotificationProvider
│   └── search/      GlobalSearch
├── pages/
│   ├── public/      Home, Projects, Courses, Leaderboard, About, Contact, Pricing
│   ├── auth/        Login, Register, ForgotPassword, ResetPassword, CompleteProfile
│   ├── dashboard/   Dashboard, MyProjects, MySubmissions, MyCourses, MyBadges,
│   │                Certificates, LeaderboardPrivate, Profile
│   ├── company/     CompanyDashboard, CompanyProjects, AddProject, EditProject, CompanyProfile
│   └── admin/       AdminDashboard, ManageProjects, ManageUsers, ReviewSubmissions,
│                    CertificatesApproval, ApproveCompanies, RatingsManager
├── routes/          AppRoutes, ProtectedRoute, PublicRoute, RoleBasedRoute
├── services/        Axios-based API modules for each domain
├── store/           Zustand stores (auth, user, project, course, leaderboard)
├── hooks/           Custom React hooks (30+)
├── context/         AuthContext (React Context for auth state)
├── lib/             axios, storage, errorHandler, analytics, toast, dateHelpers
├── middleware/      authMiddleware, uploadMiddleware
├── utils/           Pure functions: constants, formatDate, calculateScore, validators,
│                    string, array, currency, clipboard
├── config/          Centralised env config
├── types/           JSDoc type definitions
├── i18n/            Locale strings (en.js)
└── tests/
    ├── unit/        Pure function & hook unit tests
    ├── integration/ Auth flow integration tests
    └── e2e/         Playwright journey stubs
```

---

## State Management

### Three-layer approach:
1. **React Context** (`AuthContext`) — authentication state, user object, login/logout
2. **Zustand stores** — domain data (projects, courses, leaderboard, badges)
3. **Local component state** — form fields, modal open/close, UI toggles

### Why this split:
- Auth is global and needs to persist across all components → Context
- Domain data is often needed by many components but not everywhere → Zustand
- UI state is local and ephemeral → useState

---

## Data Flow

```
User Action
    ↓
Component (page or component)
    ↓
Custom Hook (useProjects, useCourses, etc.)
    ↓
Store (Zustand) ← or → Service (API call)
    ↓
Component re-renders
```

### Mock data phase (current):
All data lives in `src/utils/constants.js` and Zustand stores. When your backend is live, replace store initial values with real API calls from the service layer.

### Production phase:
```js
// In your store or hook:
const { data } = await projectService.getAll()
setProjects(data)
```

---

## Routing Architecture

```
AppRoutes.jsx
├── PublicLayout (Navbar + Footer)
│   ├── /             → Home
│   ├── /projects     → Projects
│   ├── /courses      → Courses
│   ├── /leaderboard  → Leaderboard
│   ├── /about        → About
│   ├── /contact      → Contact
│   └── /pricing      → Pricing
│
├── AuthLayout (bare, no nav)
│   ├── /login         → Login (PublicRoute — redirects if logged in)
│   ├── /register      → Register (PublicRoute)
│   ├── /forgot-password → ForgotPassword
│   ├── /reset-password  → ResetPassword
│   └── /complete-profile → CompleteProfile (ProtectedRoute)
│
├── /dashboard (ProtectedRoute → DashboardLayout role=student)
│   ├── index         → Dashboard overview
│   ├── /projects     → MyProjects
│   ├── /submissions  → MySubmissions
│   ├── /courses      → MyCourses
│   ├── /badges       → MyBadges
│   ├── /certificates → Certificates
│   ├── /leaderboard  → LeaderboardPrivate
│   └── /profile      → Profile
│
├── /company (RoleBasedRoute allowedRoles=[company])
│   ├── index         → CompanyDashboard
│   ├── /projects     → CompanyProjects
│   ├── /projects/add → AddProject
│   ├── /projects/edit/:id → EditProject
│   └── /profile      → CompanyProfile
│
└── /admin (RoleBasedRoute allowedRoles=[admin])
    ├── index         → AdminDashboard
    ├── /projects     → ManageProjects
    ├── /users        → ManageUsers
    ├── /submissions  → ReviewSubmissions
    ├── /ratings      → RatingsManager
    ├── /certificates → CertificatesApproval
    └── /companies    → ApproveCompanies
```

---

## Authentication Flow

```
1. User submits login form
2. AuthContext.login() called
3. Mock: sets MOCK_USER + token in localStorage
   Real: POST /api/auth/login → receives { token, user }
4. AuthContext state updates (user, token, isAuthenticated)
5. Router redirects to /dashboard
6. All subsequent API calls include Authorization: Bearer {token}
7. On 401 response: axios interceptor clears storage → redirect to /login
8. Logout: clears storage, resets state → redirect to /
```

---

## Role-Based Access

| Role     | Access                                              |
|----------|-----------------------------------------------------|
| student  | /dashboard, /projects, /courses, all public pages  |
| graduate | Same as student                                     |
| company  | /company/* only                                     |
| admin    | /admin/* only                                       |

Route guards:
- `ProtectedRoute` — blocks unauthenticated users
- `PublicRoute` — redirects authenticated users away from /login, /register
- `RoleBasedRoute` — restricts by `user.role`, redirects to /dashboard if wrong role

---

## Component Patterns

### Compound components
```jsx
import Card, { CardHeader } from '@/components/common/Card'
<Card hover>
  <CardHeader title="My Badges" action={<Button size="sm">View all</Button>} />
  {/* content */}
</Card>
```

### Hook + component pairing
```jsx
// Hook owns state/logic
const { filtered, filter, setFilter, startProject } = useProjects()

// Component is pure UI
<ProjectList projects={filtered} onStart={startProject} />
```

### Modal pattern
```jsx
const certModal = useModal()
<Button onClick={() => certModal.open(badge)}>Pay for Cert</Button>
<Modal isOpen={certModal.isOpen} onClose={certModal.close}>
  <CertificatePayment badge={certModal.data} />
</Modal>
```

---

## Styling Approach

- Pure CSS with CSS custom properties in `src/styles/variables.css`
- Global utility classes in `src/styles/index.css` (btn, card, pill, form-input, etc.)
- Inline styles for component-specific layout (avoids class name collision)
- No CSS-in-JS library required (keeps bundle small)
- Responsive via `useWindowSize` hook or CSS media queries

### Design tokens (CSS variables):
```css
--blue-700: #0f3460;   /* Primary blue */
--green-600: #0d7a52;  /* Primary green */
--grad-main: linear-gradient(135deg, #0f3460, #0d7a52);
--grad-btn:  linear-gradient(135deg, #1565c0, #10a070);
--font-display: 'Clash Display', sans-serif;
--font-body:    'Plus Jakarta Sans', sans-serif;
```

---

## Payment Integration

### Current (mock):
Both `PaystackButton` and `FlutterwaveButton` simulate payment with a 1.2s delay.

### To go live with Paystack:
1. Add `<script src="https://js.paystack.co/v1/inline.js">` to `index.html`
2. Uncomment the `PaystackPop.setup()` block in `PaystackButton.jsx`
3. Set `VITE_PAYSTACK_PUBLIC_KEY` in `.env.local`
4. Backend: verify the reference at `POST /api/payments/paystack/verify/{ref}`

### To go live with Flutterwave:
1. Add `<script src="https://checkout.flutterwave.com/v3.js">` to `index.html`
2. Uncomment the `FlutterwaveCheckout()` block in `FlutterwaveButton.jsx`
3. Set `VITE_FLUTTERWAVE_PUBLIC_KEY` in `.env.local`

---

## Connecting to Backend

All API endpoints are mapped in `src/services/`. To connect:

1. Set `VITE_API_BASE_URL=https://api.credify.com.gh/api` in `.env.local`
2. Replace mock initial state in Zustand stores with real service calls
3. Update `AuthContext.login()` / `register()` to use `authService`
4. Error handling is pre-wired in `src/lib/axios.js` (401 → logout, 500 → toast)

### Example store migration:
```js
// Before (mock):
const useProjectStore = create(() => ({ projects: MOCK_PROJECTS }))

// After (real API):
const useProjectStore = create((set) => ({
  projects: [],
  loading: false,
  fetchProjects: async (params) => {
    set({ loading: true })
    const { data } = await projectService.getAll(params)
    set({ projects: data.data, loading: false })
  },
}))
```

---

## Testing

| Layer       | Tool       | Location                        |
|-------------|------------|---------------------------------|
| Unit        | Vitest     | src/tests/unit/                 |
| Integration | Vitest     | src/tests/integration/          |
| E2E         | Playwright | src/tests/e2e/                  |

```bash
# Install test runner
npm install -D vitest @testing-library/react @testing-library/jest-dom

# Add to vite.config.js
test: { globals: true, environment: 'jsdom' }

# Run
npm test
```

---

## Performance Considerations

- Route-based code splitting via React Router's lazy loading (add when needed)
- Images optimised before adding to `src/assets/images/`
- Debounced search inputs (400ms default via `useDebounce`)
- Zustand stores are minimal — no large objects in state
- Skeleton loading components prevent layout shift during data fetch
- `useWindowSize` used sparingly (causes re-render on resize)

---

## Adding a New Feature (Checklist)

1. **Type**: Add JSDoc type in `src/types/index.js`
2. **Constants/Mock**: Add to `src/utils/constants.js`
3. **Service**: Add API method in `src/services/featureService.js`
4. **Store**: Add Zustand store in `src/store/featureStore.js`
5. **Hook**: Add `src/hooks/useFeature.js`
6. **Components**: Add to relevant `src/components/feature/` folder
7. **Page**: Add page(s) in `src/pages/[section]/`
8. **Route**: Register in `src/routes/AppRoutes.jsx`
9. **Nav**: Update sidebar links in `src/components/layout/Sidebar.jsx`
10. **Tests**: Add unit tests in `src/tests/unit/feature.test.js`
11. **Strings**: Add any new copy to `src/i18n/en.js`
