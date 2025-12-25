import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Security Patrol System',
  description: 'QR Code based security patrolling system with location tracking',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
