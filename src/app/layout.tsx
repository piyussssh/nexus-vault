import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vault Secure - Password Manager',
  description: 'Secure password management application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="dark">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}

