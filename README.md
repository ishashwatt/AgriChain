# AgriChain — Farm-to-Fork Supply Chain Traceability Platform

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)

AgriChain is an interactive farm-to-fork agricultural supply chain traceability web application. It connects **Farmers**, **Distributors**, **Retailers**, and **Consumers** through a unified, real-time state machine so every handoff—from harvest registration to retail shelf availability and consumer QR verification—is tracked end-to-end.

---

## Table of Contents

- [Architecture & Workflow](#architecture--workflow)
- [Features & Routes](#features--routes)
- [Data Model](#data-model)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)

---

## Architecture & Workflow

AgriChain operates as a client-side Single Page Application (SPA) backed by a predefined seed dataset and browser `localStorage` synchronization (`agrichain_batches_v1`). All role portals read from and write to the same shared store, with cross-component and cross-tab event listeners keeping views synchronized in real time.

```text
┌──────────────────┐     Accept & Pick Up     ┌──────────────────┐     Transfer to Retailer     ┌──────────────────┐     Accept & Mark Received     ┌────────────────────┐
│  Farmer Portal   │ ───────────────────────► │   Distributor    │ ───────────────────────────► │  Retailer Portal │ ─────────────────────────────► │ Consumer QR Trace  │
│ (Awaiting Pickup)│                          │   (In Transit)   │                              │ (Pending Receival│                                │(Available for Sale)│
└──────────────────┘                          └──────────────────┘                              └──────────────────┘                                └────────────────────┘
```

---

## Features & Routes

| Route | Portal / Page | Capabilities |
| :--- | :--- | :--- |
| `/` | **Home** | Overview of the supply chain workflow with direct navigation to all portals |
| `/farmer` | **Farmer Dashboard** | Register new produce batches (with optional photo upload), generate and download batch QR codes, and monitor delivery status |
| `/distributor` | **Distributor Dashboard** | Accept batches awaiting pickup, manage in-transit shipments, and dispatch batches to target retailers |
| `/retailer` | **Retailer Dashboard** | Review incoming distributor transfers, confirm receipt, and manage products available for sale |
| `/scan` | **Scan & Trace** | Scan QR codes via device camera, search manually by Batch ID, or select any live batch |
| `/trace/:batchId` | **Traceability Timeline** | Displays complete product metadata and the timestamped supply chain event history |

- **One-Click Demo Reset**: Use the **Reset Data** button in the navigation bar at any time to restore the predefined seed batches (`BATCH001`–`BATCH005`).

---

## Data Model

Each batch stored in `src/data/agrichainStore.js` follows this structure:

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique batch identifier (e.g., `BATCH001`) |
| `name` | `string` | Produce name |
| `quantity` | `string` | Batch weight or unit count |
| `harvestDate` | `string` | Harvest date (`YYYY-MM-DD`) |
| `status` | `string` | `Awaiting Pickup` \| `In Transit` \| `Transferred to Retailer` \| `Available for Sale` |
| `farmer` | `string` | Farm or grower name |
| `farmLocation` | `string` | Origin location |
| `distributor` | `string` | Assigned distributor name |
| `retailer` | `string` | Destination retailer name |
| `notes` | `string` | Optional quality/batch notes |
| `photo` | `string` | Optional Base64 image data URL |
| `history` | `Array<Event>` | Chronological array of stage events (`id`, `stage`, `title`, `description`, `date`, `time`, `location`) |

---

## Tech Stack

- **Framework**: React 18 + Vite 5
- **Language**: JavaScript (JSX) + Tailwind CSS
- **UI Primitives**: Radix UI / shadcn/ui + Lucide React icons
- **Routing**: React Router v6
- **QR Generation & Scanning**: `qrcode.react` & `qr-scanner`
- **State Persistence**: Browser `localStorage` with custom event & storage synchronization

---

## Project Structure

```text
AgriChain/
├── public/
│   ├── _redirects                      # SPA fallback routing for Netlify / Cloudflare Pages
│   ├── placeholder.svg                 # Placeholder graphic asset
│   └── robots.txt                      # Search crawler directives
├── src/
│   ├── assets/
│   │   └── farm-hero.jpg               # Hero background image
│   ├── components/
│   │   ├── Navbar.jsx                  # Global navigation bar and demo data reset
│   │   └── ui/
│   │       ├── QrGenerator/
│   │       │   └── QrGenerator.jsx     # QR code generator & PNG download
│   │       ├── QrScanner/
│   │       │   └── QrScanner.jsx       # Camera QR code scanner
│   │       └── ...                     # Reusable shadcn/ui primitives
│   ├── data/
│   │   └── agrichainStore.js           # Predefined seed data, state transitions & React hook
│   ├── hooks/
│   │   ├── use-mobile.tsx              # Responsive viewport hook
│   │   └── use-toast.ts                # Toast notification hook
│   ├── lib/
│   │   └── utils.ts                    # Tailwind class merge helper
│   ├── pages/
│   │   ├── Index.jsx                   # Landing page
│   │   ├── FarmerDashboard.jsx         # Farmer batch registration & QR management
│   │   ├── DistributorDashboard.jsx    # Distributor pickup & retailer transfer
│   │   ├── RetailerDashboard.jsx       # Retailer receiving & store inventory
│   │   ├── ScanProduct.jsx             # QR scanner & manual batch lookup
│   │   ├── Traceability.jsx            # Public batch journey timeline
│   │   └── NotFound.jsx                # 404 fallback page
│   ├── App.jsx                         # Route definitions & providers
│   ├── index.css                       # Global Tailwind & theme variables
│   ├── main.jsx                        # React DOM entry point
│   └── vite-env.d.ts                   # Vite client type definitions
├── .gitignore                          # Git ignore rules
├── components.json                     # shadcn/ui configuration
├── eslint.config.js                    # ESLint configuration
├── index.html                          # HTML entry point
├── package.json                        # Project metadata, scripts & dependencies
├── postcss.config.js                   # PostCSS configuration
├── tailwind.config.ts                  # Tailwind CSS theme configuration
├── tsconfig.json                       # TypeScript / path alias configuration
├── tsconfig.app.json                   # App TypeScript configuration
├── tsconfig.node.json                  # Node/Vite TypeScript configuration
├── vercel.json                         # SPA rewrite rules for Vercel
└── vite.config.ts                      # Vite build & dev server configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** 9+

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server on port `8080` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production `dist/` bundle locally |
| `npm run lint` | Runs ESLint across the project |

---

## Deployment

AgriChain builds to a static bundle in `dist/` and includes SPA routing configuration out of the box:

- **Vercel**: Uses `vercel.json` to rewrite all routes to `/index.html`.
- **Netlify / Cloudflare Pages**: Uses `public/_redirects` (`/* /index.html 200`) so direct links and QR scans to `/trace/:batchId` work on page refresh.

Build command: `npm run build`  
Output directory: `dist`
