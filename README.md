# ⛓️ EstateChain: Blockchain-based Land Registry System

> 🔥 **A government-grade blockchain platform + modern fintech SaaS frontend built for India's digital real estate future.**

EstateChain is a production-ready, dark-themed frontend application built to support a secure, blockchain-powered land registry system. Designed with a premium glassmorphic aesthetic and robust role-based functionality, it empowers citizens, registrars, and administrators to interact seamlessly with property networks, execute ownership transfers, verify documents, and detect fraudulent activities.

---

## ✨ Key Features

- **Role-Based Workflows**: Separate, secure dashboard views and workflows for **Citizens**, **Registrar Officers**, and **System Admins**.
- **Modern Fintech Aesthetic**: Beautiful "dark-mode-first" UI featuring glassmorphism, soft neon glows, fluid hover animations, and subtle gradient accents.
- **Property Management Engine**: Browse properties via grid/table views, view property timelines on interactive details cards, and list new plots.
- **Secure Ownership Transfers**: Step-by-step form interface allowing seamless buyer-to-seller property transfers.
- **Public Verification Portal**: Allows anyone to independently verify a property's authenticity and ownership via ID or generated QR code.
- **Integrated Maps**: Built on top of Leaflet for accurate property coordinate viewing.
- **Fraud Monitoring System**: Built-in alert UI panels designed for government officials to track and flag disputed estates.

---

## 🛠️ Technology Stack

- **Framework**: [React.js](https://reactjs.org/) (Functional Components, Hooks)
- **Build Tool**: [Vite](https://vitejs.dev/) (For ultra-fast HMR and optimized builds)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (With heavily customized utility tokens and vanilla CSS fallbacks)
- **Routing**: [React Router v7](https://reactrouter.com/) (Role-protected declarative routing)
- **State Management**: React Context API (`AuthContext`)
- **API Fetching**: Axios (Mock HTTP Services/Interceptors ready)
- **Map Visualizations**: `react-leaflet` & `leaflet`
- **Other UI Libraries**: `framer-motion` (Animations), `lucide-react` (Icons), `qrcode.react` (Quick Response verification), `react-hot-toast` (Notifications)

---

## 📂 Project Architecture

```text
/src
 ├── /assets           # Static files (images, vectors, etc.)
 ├── /components
 │    ├── /layout      # Navbar, Footer layout wrappers
 │    └── /ui          # Granular UI kit (GlassCard, Modals, GradientButton, Badges)
 ├── /context          # Application-wide global contexts (AuthContext.jsx)
 ├── /hooks            # Custom React hooks (e.g., useDebounce)
 ├── /pages            # Complete Page Views (10+ distinct pages)
 ├── /services         # Axios API configuration & endpoints (api.js)
 ├── /utils            # Utilities and robust Mock Data variables
 ├── App.jsx           # Main Application Router & Protected Routes Wrapper
 └── index.css         # Global Styles, CSS custom properties, and Keyframes
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine (v18+ recommended).

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Chirag00555/EstateChain.git
   cd EstateChain
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Visit the app:**
   Open your browser and navigate to `http://localhost:5173`.

---

## 👥 User Roles

EstateChain relies heavily on robust role-based rendering to ensure users only access what they are cleared for:

- **Citizen:** Can view their owned properties, initiate transfer requests, and upload documents.
- **Registrar Officer:** Reviews transfer requests, registers pending properties, and resolves property disputes.
- **Admin:** Possesses a holistic overview of the system, complete with charts, transaction volume stats, and high-level fraud alerts.

*(Note: Currently, different roles can be explored via the mock login UI provided on the Authentication page).*

---

## 🎨 Design Philosophy

To execute the government-grade fintech feel, the following design rules are strictly enforced:
- **Base Background:** Deep, near-black space (`#05010A`)
- **Secondary Surfaces:** Dark blue hue (`#0B0B1F`) transitioning into Card Backgrounds (`#11122A`)
- **Accent Tokens:** A robust set of dynamic purples (`#7B61FF`) and blues (`#4D9EFF`) powering glows and active timeline indicators.
- **Typography:** `Inter` and `Outfit` for maximum legibility and strict modernist appeal.

---

## 🔮 Future Enhancements
- **Smart Contract Integration:** Connecting the React frontend directly to a Solidity backend using `Ethers.js` or `viem`.
- **Light Theme Toggle:** Creating dynamic variable flips for environments requiring lighter contrast.
- **IPFS Storage:** Upgrading the document manager to natively upload to IPFS (InterPlanetary File System) for immutable record-keeping. 

---

*Built for a secure, digitized property future.* 
