# Navigation Guide

## 🗺️ Complete Site Map

```
Home (/)
├── Hero Section
├── Features Section
└── CTA Section

Get Started (/get-started)
├── Installation Steps
├── Code Blocks
├── Demo Video Section (#demo)
└── Documentation

Pricing (/pricing)
├── Starter Plan ($0)
├── Pro Plan ($49)
└── Enterprise Plan ($199)

Sign Up (/auth)
├── Full Name
├── Email
├── Password
├── Terms Checkbox
└── Social Login (Google, GitHub)

Login (/login) ⭐ NEW
├── Email
├── Password
├── Remember Me
├── Forgot Password Link
└── Social Login (Google, GitHub)

Dashboard (/dashboard)
├── Identity Keys
├── Usage Stats
└── Quick Start
```

## 🔗 Navigation Links

### Navbar
```
┌─────────────────────────────────────────────────┐
│ 🗄️ MongoDB Assistant                            │
│                                                  │
│  Home  Features  Demo  Pricing  [Sign Up] [Login]│
└─────────────────────────────────────────────────┘
```

**Link Destinations:**
- **Home** → `/`
- **Features** → `/get-started`
- **Demo** → `/get-started#demo` (scrolls to video)
- **Pricing** → `/pricing`
- **Sign Up** → `/auth`
- **Login** → `/login` ⭐ NEW

### Page Cross-Links

#### From Sign Up Page (/auth)
- "Already have an account? **Log in**" → `/login`

#### From Login Page (/login)
- "Don't have an account? **Sign up**" → `/auth`

#### From Get Started Page
- "Go to Dashboard" → `/dashboard`

## 🎯 User Flows

### New User Flow
```
Home → Sign Up (/auth) → Dashboard (/dashboard)
```

### Returning User Flow
```
Home → Login (/login) → Dashboard (/dashboard)
```

### Demo Flow
```
Home → Click "Demo" in navbar → Get Started page scrolls to #demo section
```

### Installation Flow
```
Get Started (/get-started)
  ↓
Step 1: Sign Up → /auth
  ↓
Step 2: Pull Docker Container (code shown)
  ↓
Step 3: Run with Credentials (code shown)
  ↓
Go to Dashboard → /dashboard
```

## 📄 Page Purposes

### Home (/)
**Purpose:** Landing page to attract users
**Key Actions:**
- Get Started Free → `/get-started`
- Watch Demo → Scroll to demo
- Sign Up → `/auth`

### Get Started (/get-started)
**Purpose:** Installation guide and demo
**Key Actions:**
- View installation steps
- Copy Docker commands
- Watch demo video
- Go to Dashboard → `/dashboard`

### Pricing (/pricing)
**Purpose:** Show pricing tiers
**Key Actions:**
- Get Started Free (Starter)
- Start Free Trial (Pro)
- Contact Sales (Enterprise)

### Sign Up (/auth)
**Purpose:** Create new account
**Key Actions:**
- Fill registration form
- Sign up with email
- Sign up with Google/GitHub
- Link to Login → `/login`

### Login (/login) ⭐ NEW
**Purpose:** Access existing account
**Key Actions:**
- Enter email and password
- Toggle password visibility
- Remember me checkbox
- Forgot password
- Login with Google/GitHub
- Link to Sign Up → `/auth`

### Dashboard (/dashboard)
**Purpose:** User workspace
**Key Actions:**
- Manage API keys
- View usage statistics
- Access documentation

## 🔐 Authentication Pages

### Differences Between Auth and Login

| Feature | Sign Up (/auth) | Login (/login) |
|---------|----------------|----------------|
| Full Name | ✅ Required | ❌ Not needed |
| Email | ✅ Required | ✅ Required |
| Password | ✅ Required | ✅ Required |
| Confirm Password | ❌ Not shown | ❌ Not shown |
| Terms Checkbox | ✅ Required | ❌ Not needed |
| Remember Me | ❌ Not shown | ✅ Optional |
| Forgot Password | ❌ Not shown | ✅ Link shown |
| Password Strength | ✅ Shown | ❌ Not shown |
| Social Login | ✅ Available | ✅ Available |
| Link to other | "Log in" → `/login` | "Sign up" → `/auth` |

## 🎨 Visual Consistency

All pages share:
- ✅ Same navbar
- ✅ Same footer
- ✅ Same color scheme (Green #00eb62)
- ✅ Same font (Manrope)
- ✅ Same icons (Material Symbols)
- ✅ Dark mode support
- ✅ Responsive design

## 📱 Mobile Navigation

On mobile (< 768px):
- Navbar shows hamburger menu icon
- Links collapse into menu
- Sign Up and Login buttons remain visible
- Footer simplifies

## ⚡ Quick Access

### For New Users
1. Click "Sign Up" in navbar
2. Fill form at `/auth`
3. Access dashboard

### For Existing Users
1. Click "Login" in navbar
2. Enter credentials at `/login`
3. Access dashboard

### To Watch Demo
1. Click "Demo" in navbar
2. Auto-scroll to video section
3. Upload or watch demo video

## 🔄 Navigation Loop Prevention

- Sign Up page links to Login
- Login page links to Sign Up
- Both link to Dashboard after auth
- Dashboard has no back link to auth pages
