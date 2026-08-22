# 💌 Email Service Frontend (Developer Studio)

A state-of-the-art, developer-first email testing studio and Bring-Your-Own-Credentials (BYOC) control center built with **React 19, Vite, Tailwind CSS, Lucide React, and Clerk**.

---

## ✨ Features

- 🖥️ **Multi-Device Real-Time Live Preview**:
  - **Desktop (Mac Mail)**: macOS window controls, sender avatar chip, subject badge, and timestamp.
  - **Tablet (iPad)**: 640px responsive framing with camera bezel.
  - **Mobile (iPhone 16 Pro)**: Ultra-realistic frame with **Dynamic Island**, iOS Status Bar (9:41, 5G, battery), and home swipe indicator.
- 🌓 **Dark Mode Simulation**: Test how email HTML renders across light and dark mode mobile/desktop clients with a single toggle.
- 🔍 **Zoom & Popout Tools**: 100% / 85% / 75% zoom scaling, 1-click HTML clipboard copy, and standalone popout window.
- 🧩 **Dynamic Template Variables**: Real-time `{name}` / `{{name}}` variable interpolation in composer and live preview.
- 🎨 **Pre-Built Template Library**:
  - **Welcome Onboarding** (with CTA buttons)
  - **OTP Verification** (6-digit security code box)
  - **Invoice / Payment Receipt** (itemized billing table)
  - **Security / Password Reset Alert**
- ⚡ **Multi-Language Code Generator**: Instant, copy-ready code snippets for your exact email payload in:
  - **cURL** (terminal)
  - **JavaScript Fetch** (Node.js / Browser)
  - **Python Requests** (Backend)
- 🔑 **Bring-Your-Own-Credentials Modal**: Enter Gmail App Passwords or OAuth2 credentials with real-time connection testing and optional cloud sync.
- 🔐 **Clerk User Authentication**: Google Sign-In, Email OTP verification, and user profiles.
- 📜 **Delivery History Log**: Live audit trail of delivered, pending, and failed emails with error diagnostics.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS (Tailwind v4) + Vanilla CSS
- **Icons**: Lucide React
- **Authentication**: `@clerk/clerk-react`
- **Fonts**: Fraunces & Manrope (Google Fonts)

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── Button.jsx                 # Styled action button with micro-interactions
│   ├── CodeSnippetGenerator.jsx   # cURL / JS / Python snippet generator
│   ├── CredentialsModal.jsx       # BYOC configuration & test connection modal
│   ├── EmailPreview.jsx           # Multi-device live email simulator
│   ├── HistoryLog.jsx             # Activity & delivery audit table
│   ├── Input.jsx                  # Glassmorphic styled input field
│   └── Textarea.jsx               # Monospace styled HTML editor
├── data/
│   └── emailTemplates.js          # Pre-built HTML templates & metadata
├── pages/
│   └── Home.jsx                   # Studio layout, composer, tabs & state
├── services/
│   └── api.js                     # Centralized API fetch client
├── App.jsx
├── main.jsx                       # ClerkProvider setup & bootstrap
└── index.css                      # Design tokens, custom scrollbars & animations
```

---

## 🚀 Getting Started

### 1. Installation
```bash
git clone https://github.com/A-D-H-I-56/email-service-frontend.git
cd email-service-frontend
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory (see `.env.example`):

```env
# Backend API Base URL
VITE_API_BASE_URL=http://localhost:5050

# Clerk Authentication Publishable Key (pk_test_... or pk_live_...)
VITE_CLERK_PUBLISHABLE_KEY=pk_live_...
```

### 3. Run Locally
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 📦 Building for Production

```bash
# Generate production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 🌐 Deployment (Vercel)

1. Import the repository into **Vercel**.
2. Add the environment variables:
   - `VITE_API_BASE_URL`: `https://your-backend-api.vercel.app`
   - `VITE_CLERK_PUBLISHABLE_KEY`: `pk_live_...`
3. Deploy! The included `vercel.json` ensures all Single Page Application (SPA) routes resolve seamlessly.

---

## 📄 License

MIT © [Adnan Alam](https://github.com/A-D-H-I-56)
