import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Cost Leaderboard — Compare AI Prompt Costs Across Providers',
  description: 'Real-time cost comparison for identical prompts across OpenAI, Anthropic, and Google with quality scoring. Built for AI developers and startups.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="12ae55f5-5be3-4e36-b182-f7c183d7e136"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
