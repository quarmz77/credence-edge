/**
 * English locale strings.
 * Centralising all user-facing text here makes it easy to:
 * 1. Add new languages later (tw.js for Twi, fr.js for French, etc.)
 * 2. Keep copy consistent across the app
 * 3. Run a spell-check or content audit in one file
 */

const en = {
  app: {
    name: 'Credify',
    tagline: 'Turn Real Projects Into Verified Credentials',
    description: 'A private, project-based learning and verification platform where students gain experience, earn rated badges, and pay for credible proof of their skills.',
    country: 'Ghana 🇬🇭',
  },

  nav: {
    projects:    'Projects',
    courses:     'Courses',
    leaderboard: 'Leaderboard',
    about:       'About',
    contact:     'Contact',
    pricing:     'Pricing',
    dashboard:   'Dashboard',
    login:       'Log In',
    signup:      'Sign Up Free',
    signout:     'Sign Out',
  },

  auth: {
    login: {
      title:    'Welcome back',
      subtitle: 'Sign in to your Credify account',
      submit:   'Sign In →',
      loading:  'Signing in…',
      google:   'Continue with Google',
      noAccount:'Don\'t have an account?',
      signupLink:'Sign up free',
      forgot:   'Forgot password?',
    },
    register: {
      title:    'Create Account',
      subtitle: 'Start building your verified skills portfolio today',
      submit:   'Create Account →',
      loading:  'Creating account…',
      google:   'Continue with Google',
      hasAccount:'Already have an account?',
      loginLink: 'Sign in',
      types: {
        student:  'Student',
        graduate: 'Graduate',
        company:  'Company',
      },
    },
    forgot: {
      title:    'Reset Password',
      subtitle: 'Enter your email and we\'ll send you a reset link.',
      submit:   'Send Reset Link',
      sent:     'Check Your Email',
      sentDesc: 'We sent a reset link to {email}. Check your inbox and spam folder.',
    },
    reset: {
      title:  'Set New Password',
      submit: 'Reset Password →',
    },
    completeProfile: {
      title: 'Complete Your Profile',
      steps: ['Basic Info', 'Education', 'Skills & Interests', 'Contact'],
    },
  },

  projects: {
    title:       'Browse Projects',
    subtitle:    'Real micro-projects from verified companies. Your selection is completely private.',
    startBtn:    'Start Project →',
    startGuest:  'Sign Up to Start →',
    closed:      'Project Closed',
    status: {
      open:   'Open',
      closed: 'Closed',
    },
    myProjects: {
      title:    'My Projects',
      subtitle: 'Track your project progress and reviewer feedback.',
      empty:    'You haven\'t started any projects yet. Browse the project board and pick one!',
      statuses: {
        inProgress: 'In Progress',
        submitted:  'Submitted',
        reviewed:   'Reviewed',
      },
    },
  },

  courses: {
    title:     'Courses',
    subtitle:  'Short, focused courses. Complete for a free badge, or pay GHS 20 for a verified certificate.',
    enrollBtn: 'Enrol Free',
    continueBtn: 'Continue →',
    completedBtn: '✓ Completed',
    certBtn:   'GHS 20 Cert',
  },

  badges: {
    title:       'My Badges',
    subtitle:    'Skill badges earned from completed projects and courses. All free and downloadable.',
    downloadBtn: 'Download Badge',
    certBtn:     'Get Cert — GHS 20',
    empty:       'Complete projects and courses to earn free skill badges for your portfolio.',
  },

  certificates: {
    title:    'Certificates',
    subtitle: 'Pay GHS 20 per certificate. Includes a unique verification ID, performance rating and your name.',
    payBtn:   'Pay & Get Certificate',
    downloadBtn: 'Download PDF',
    previewBtn:  'Preview certificate →',
    price:    'GHS 20',
    priceNote:'one-time fee',
    includes: ['Your full name', 'Project / Course title', 'Skill category', 'Performance rating', 'Unique verification ID', 'Issue date'],
  },

  leaderboard: {
    title:    'Top 10 Leaderboard',
    subtitle: 'Rankings based on: Score = (🟢×3) + (🟡×2) + (🔴×1). Projects and submissions are never shown.',
    formula:  'Score = (🟢 × 3) + (🟡 × 2) + (🔴 × 1)',
    privacy:  'Projects, submissions, and reviews are never visible to others.',
    yourRank: 'Your Rank',
  },

  ratings: {
    green:  { label: 'Excellent',          points: 3, emoji: '🟢' },
    yellow: { label: 'Satisfactory',       points: 2, emoji: '🟡' },
    red:    { label: 'Needs Improvement',  points: 1, emoji: '🔴' },
  },

  payments: {
    title:       'Payment',
    methods: {
      mtn:       'MTN Mobile Money',
      vodafone:  'Vodafone Cash',
      airteltigo:'AirtelTigo Money',
    },
    success: 'Payment successful! Certificate issued.',
    failed:  'Payment failed. Please try again.',
    pending: 'Payment pending. Check your phone for the prompt.',
    security:'You will receive a prompt on your phone to approve GHS 20.',
  },

  dashboard: {
    greeting: {
      morning:   'Good morning',
      afternoon: 'Good afternoon',
      evening:   'Good evening',
    },
    tabs: {
      overview:     'Overview',
      projects:     'My Projects',
      submissions:  'Submissions',
      courses:      'My Courses',
      badges:       'My Badges',
      certificates: 'Certificates',
      leaderboard:  'Leaderboard',
      profile:      'Profile',
    },
  },

  errors: {
    generic:      'Something went wrong. Please try again.',
    notFound:     'The page you\'re looking for doesn\'t exist.',
    unauthorized: 'You need to sign in to access this.',
    forbidden:    'You don\'t have permission to do that.',
    serverError:  'Server error. Our team has been notified.',
    networkError: 'Network error. Check your connection.',
  },

  common: {
    save:     'Save Changes',
    cancel:   'Cancel',
    delete:   'Delete',
    edit:     'Edit',
    view:     'View',
    submit:   'Submit',
    approve:  'Approve',
    reject:   'Reject',
    loading:  'Loading…',
    back:     '← Back',
    next:     'Continue →',
    done:     'Done',
    close:    'Close',
    confirm:  'Confirm',
    search:   'Search…',
    filter:   'Filter',
    all:      'All',
    none:     'None',
    required: 'This field is required',
    optional: '(optional)',
    or:       'or',
    and:      'and',
    free:     'Free',
    new:      'New',
    comingSoon: 'Coming Soon',
    viewAll:  'View all →',
    learnMore:'Learn more →',
    getStarted:'Get Started Free →',
    signUpCta: 'Create Free Account',
    privacyNote: '🔒 Private — only you and the reviewer can see this.',
  },
}

export default en
