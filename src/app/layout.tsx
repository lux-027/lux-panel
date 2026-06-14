import '../styles/globals.css'
import React from 'react'
import Sidebar from '../components/Sidebar'

export const metadata = {
  title: 'LuxPanel',
  description: 'SMM Panel - LuxPanel'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="bg-white text-slate-800 min-h-screen">
        <div className="min-h-screen">
          <Sidebar />
          <main className="md:ml-64 flex-1 p-8">
            <div className="max-w-6xl mx-auto">{children}</div>
          </main>
        </div>
      </body>
    </html>
  )
}
