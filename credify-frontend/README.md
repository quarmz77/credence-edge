# Credify Frontend

A private, project-based learning and verification platform where students gain real experience, earn rated badges, and pay for credible proof of their skills.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone / unzip the project
cd credify-frontend

# Install dependencies
npm install

# Copy environment variables
cp .env .env.local
# Edit .env.local with your real keys

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🏗️ Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Framework    | React 18 + Vite                     |
| Routing      | React Router v6                     |
| State        | Zustand + React Context             |
| Forms        | React Hook Form                     |
| HTTP Client  | Axios                               |
| Styling      | Custom CSS (variables + modules)    |
| Icons        | Lucide React                        |
| Payments     | Paystack / Flutterwave              |
| Toasts       | React Hot Toast                     |
| Fonts        | Clash Display + Plus Jakarta Sans   |

---

## 📁 Project Structure

```
src/
├── assets/               # Images, icons, logos, illustrations
├── components/
│   ├── common/           # Button, Input, Modal, Loader, etc.
│   ├── layout/           # Navbar, Sidebar, Footer, Layouts
│   ├── project/          # ProjectCard, ProjectList, SubmissionForm
│   ├── course/           # CourseCard, CoursePlayer, CourseList
│   ├── badge/            # BadgeCard, RatingBadge, BadgeDownload
│   ├── certificate/      # CertificateCard, Payment, Preview, Verify
│   ├── leaderboard/      # LeaderboardTable, RankDisplay
│   ├── profile/          # ProfileCard, ProfileForm, AvatarUpload
│   └── payment/          # PaystackButton, FlutterwaveButton
├── pages/
│   ├── public/           # Home, Projects, Courses, Leaderboard, About, Contact, Pricing
│   ├── auth/             # Login, Register, ForgotPassword, ResetPassword, CompleteProfile
│   ├── dashboard/        # Dashboard, MyProjects, MySubmissions, MyCourses, MyBadges, Certificates, Profile
│   ├── company/          # CompanyDashboard, AddProject, EditProject, CompanyProfile, CompanyProjects
│   └── admin/            # AdminDashboard, ManageProjects, ManageUsers, ReviewSubmissions, CertificatesApproval, ApproveCompanies, RatingsManager
├── routes/               # AppRoutes, ProtectedRoute, PublicRoute, RoleBasedRoute
├── services/             # API service modules (auth, project, course, badge, etc.)
├── store/                # Zustand stores (auth, user, project, course, leaderboard)
├── hooks/                # useAuth, useFetch, useProjects, useCourses, useLeaderboard
├── utils/                # constants, formatDate, calculateScore, validators
├── context/              # AuthContext
└── styles/               # Global CSS (variables, index, dashboard, auth, leaderboard)
```

---

## 🔐 Environment Variables

Create a `.env.local` file with:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_PAYSTACK_PUBLIC_KEY=pk_test_your_key_here
VITE_FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-your_key_here
VITE_APP_NAME=Credify
VITE_CERTIFICATE_PRICE=20
```

---

## 🎭 User Roles

| Role      | Access                                                       |
|-----------|--------------------------------------------------------------|
| Student   | Dashboard, Projects, Courses, Badges, Certificates, Leaderboard |
| Graduate  | Same as Student                                              |
| Company   | Post/Edit Projects, Company Profile                          |
| Admin     | Full control — approve companies, projects, rate submissions |

---

## 💰 Payment Integration

### Paystack
```js
// src/components/payment/PaystackButton.jsx
// Replace mock with real PaystackPop.setup() call
// Requires: VITE_PAYSTACK_PUBLIC_KEY
```

### Flutterwave
```js
// src/components/payment/FlutterwaveButton.jsx
// Replace mock with real FlutterwaveCheckout() call
// Requires: VITE_FLUTTERWAVE_PUBLIC_KEY
```

### Mobile Money (Ghana)
Supported via both Paystack and Flutterwave:
- MTN Mobile Money
- Vodafone Cash
- AirtelTigo Money

---

## 📊 Scoring Formula

```
Score = (Green × 3) + (Yellow × 2) + (Red × 1)

Leaderboard Tie-breakers:
  1. Total Score
  2. Number of Badges
  3. Green Count
```

---

## 🔒 Privacy Model

- Project selections are **never** shown publicly
- Submissions are **private** (student + reviewer only)
- Reviewer feedback is **private**
- Leaderboard shows only: Name, Badges, Score

---

## 🛠️ Connecting to Backend

All API calls are in `src/services/`. Replace mock data in `src/utils/constants.js` and `src/context/AuthContext.jsx` with real API responses from your backend.

Example:
```js
// src/services/projectService.js
getAll: (params) => api.get('/projects', { params })

// In your component/store:
const { data } = await projectService.getAll({ skill: 'IT' })
```

---

## 🏗️ Build for Production

```bash
npm run build
# Output goes to /dist
```

---

## 📜 Certificate Price

**GHS 20** per certificate (one-time fee). Set via `VITE_CERTIFICATE_PRICE` env variable.

---

## 🇬🇭 Made in Ghana

Built for African students. Designed to bridge the gap between education and employment through real, verified skills.
