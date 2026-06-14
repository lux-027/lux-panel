import '../styles/globals.css'
import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export const metadata = {
  title: 'LuxPanel',
  description: 'SMM Panel - LuxPanel'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="bg-white text-slate-800 min-h-screen">
        <Header />
        <div className="min-h-screen pt-16">
          <Sidebar />
          <main className="md:ml-64 flex-1 p-8">
            <div className="max-w-6xl mx-auto">{children}</div>
          </main>
        </div>
      </body>
    </html>
  )
}
