import './globals.css'
import Link from 'next/link'
// Font setup below was added with Claude Code for the theme.
import { Press_Start_2P } from 'next/font/google'

const pixelFont = Press_Start_2P({ weight: '400', subsets: ['latin'] })

// Root layout, nav, and metadata export follow the layouts and SEO metadata parts of this tutorial.
// Source: Sumit Saha, "Learn Next.js the Fast Way: Build a Recipe Sharing App in 10 Minutes" - https://dev.to/sumitsaha/learn-nextjs-15-the-fast-way-build-a-recipe-sharing-app-from-scratch-in-10-minutes-l68
// What I learned: the root layout wraps every page, and exporting metadata sets the title/description.
export const metadata = {
  title: 'Server Hub',
  description: 'Plugins and info for our Minecraft server',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" style={{ '--font-pixel': pixelFont.style.fontFamily }}>
      <body>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/plugins">Plugins</Link>
          <Link href="/suggest">Suggest</Link>
          <Link href="/suggestions">Suggestions</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  )
}