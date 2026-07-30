# ⚡ PayFlow AI - Next-Gen Enterprise UPI & Financial Platform

**PayFlow AI** is a completely original, enterprise-grade, production-ready Fintech platform inspired by modern UPI & digital payment applications. Built with Next.js 16, NestJS, TypeScript, PostgreSQL (Prisma), Redis, MongoDB, and Tailwind CSS with Glassmorphism aesthetic.

---

## 🌟 Key Features

### 🚀 Core Payments & UPI
- **UPI VPA Manager**: Link NPCI-compliant bank accounts (HDFC, ICICI, SBI, Axis), create custom Virtual Payment Address handles (`@payflow`), set/reset 4-6 digit MPINs.
- **UPI Lite**: Enable lightweight on-device wallet for instant sub-₹500 transactions without PIN input.
- **Dynamic & Static QR Scanner**: Dynamic QR payload generation with custom amount/note, camera scan crosshair overlay simulation, and gallery image upload parser.
- **Multi-channel Money Transfers**: Send money to Phone Contact, VPA ID, Bank Account + IFSC, or execute Self Transfer between accounts.
- **NPCI Official PDF Receipts**: Interactive receipt viewer with instant download and share options.

### 💡 Recharges & Utility Bill Payments
- **Mobile & DTH Recharge**: Catalog with Jio, Airtel, and Vi prepaid & 5G plans.
- **Utility Bills**: BBPS integration for Electricity, Piped Gas, Water, Broadband, FASTag, Credit Card, and Rent Payments.
- **AutoPay**: Automated recurring bill payment scheduler.

### 📈 Wealth & Investment Suite
- **24K 99.9% Digital Gold**: Live price ticker and 24K pure gold buy/sell order book.
- **Mutual Funds SIP**: Automated SIP registration and portfolio performance analytics.
- **Fixed Deposits**: High-yield 7.8% p.a. bank FD calculator and lock-in options.

### 🧠 AI Intelligence Suite
- **AI Fraud Sentinel**: Real-time risk scoring engine (0-100 score) monitoring transaction velocity, location anomaly, and suspicious recipient handles.
- **AI Voice Assistant**: Natural language voice parser converting commands like *"Pay ₹500 to Ananya for dinner"* into actionable payment intent cards.
- **Spending Analytics**: Categorized monthly expense tracking with AI financial optimization tips.

### 🎮 Gamification & Rewards
- **Interactive Scratch Cards**: Gamified canvas scratch cards rewarding instant cashback and PayFlow Reward Coins.
- **Refer & Earn**: Referral link generator providing cash bonuses to both referrer and invitee.

### 🛡️ Enterprise Security & Admin Control
- **Full KYC Verification**: PAN & Aadhaar validation badge.
- **Security Enclave**: Hardware Biometric unlock (FaceID/TouchID simulator), 2FA toggle, active device sessions killer, IP audit logging.
- **Admin Control Center**: Real-time daily transaction volume dashboard, NPCI bank gateway status monitors, fraud alert stream, and customer dispute resolution modal.

---

## 💻 Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19/20, TypeScript, Tailwind CSS, Framer Motion, Redux Toolkit, React Query, Lucide Icons, QRCode.react
- **Backend**: NestJS (TypeScript), REST API, OpenAPI/Swagger Documentation (`/api/docs`), Class Validator, JWT
- **Databases**: PostgreSQL (Prisma ORM), MongoDB (Audits & Telemetry), Redis (Session Cache & Rate Limiting)
- **DevOps**: Docker Compose, Dockerfiles, Kubernetes (`k8s/`), GitHub Actions CI/CD Pipeline, Terraform IaC (`terraform/`)

---

## 🛠️ Quick Start & Local Execution

### Prerequisites
- Node.js 20+
- Docker Desktop & Docker Compose

### 1. Clone & Install Dependencies
```bash
# Install monorepo dependencies
npm install
```

### 2. Launch Local Stack with Docker Compose
```bash
# Start PostgreSQL, MongoDB, Redis, NestJS Server, and Next.js Web App
docker-compose up --build -d
```

### 3. Database Migration & Seeding
```bash
# Generate Prisma Client and Push Schema
npm run db:push

# Seed Database with Mock Banks and Users
npm run db:seed
```

### 4. Access Local Services
- **Web App**: [http://localhost:3000](http://localhost:3000)
- **Backend Server**: [http://localhost:4000/api/v1](http://localhost:4000/api/v1)
- **Swagger API Docs**: [http://localhost:4000/api/docs](http://localhost:4000/api/docs)
