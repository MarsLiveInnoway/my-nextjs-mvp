import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Simple Preview App',
  description: 'A simple app with UI and buttons for testing',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
