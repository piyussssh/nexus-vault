# Nexus Vault - Password Manager

A modern, secure password management application built with Next.js, Tailwind CSS, and DaisyUI.

## Features

- 🔐 Secure PIN-based authentication
- 🔑 Password vault with encrypted storage
- 🎲 Strong password generator
- 📱 Responsive design with mobile support
- 🎨 Modern UI with DaisyUI components
- ⚙️ User settings and profile management

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library for Tailwind
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Default Login

- **PIN**: `1234`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main application page
│   └── globals.css     # Global styles
├── components/
│   ├── ui/             # Reusable UI components
│   │   ├── Button.tsx
│   │   └── Input.tsx
│   ├── AddItemModal.tsx
│   ├── LoginScreen.tsx
│   ├── PasswordGenerator.tsx
│   ├── PasswordItem.tsx
│   ├── SettingsView.tsx
│   └── Sidebar.tsx
└── lib/
    └── utils.ts        # Utility functions
```

## Build for Production

```bash
npm run build
npm start
```

## License

MIT

