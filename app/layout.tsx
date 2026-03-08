import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Khushal Agrawal | AI & Systems Engineer',
  description: 'AI engineer specializing in LLMs, MCPs, Agentic Systems, and intelligent workflow automation. Currently working with Gemini at Google.',
  generator: 'v0.app',
  keywords: ['AI Engineer', 'LLM', 'MCPs', 'Agentic Systems', 'ML'],
  openGraph: {
    title: 'Khushal Agrawal | AI & Systems Engineer',
    description: 'AI engineer specializing in LLMs, MCPs, and Agentic Systems',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
