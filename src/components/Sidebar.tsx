"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/instagram', label: 'Instagram' },
  { href: '/tiktok', label: 'TikTok' }
]

export default function Sidebar() {
  const pathname = usePathname() || '/'

  return (
    // Hidden on small screens, visible from md upwards
    <aside className="hidden md:fixed md:left-0 md:top-0 md:w-64 md:h-screen bg-white shadow-sm border-r">
      <div className="h-16 flex items-center px-6 border-b">
        <Link href="/" className="text-2xl font-semibold text-brand">LuxPanel</Link>
      </div>

      <nav className="p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2 rounded-md transition-colors duration-150 ${
                    active
                      ? 'bg-blue-50 text-brand'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {/* simple inline icons */}
                  <span className="w-5 h-5 flex items-center justify-center text-slate-500">
                    {item.href === '/' && (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M13 5v6h6" />
                      </svg>
                    )}
                    {item.href === '/instagram' && (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10v10H7z" />
                      </svg>
                    )}
                    {item.href === '/tiktok' && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                        <path d="M9 3v10.5A4.5 4.5 0 0 1 13.5 18H16v-3h-2.5A1.5 1.5 0 0 0 12 13.5V6h-3z" />
                      </svg>
                    )}
                  </span>
                  <span className="truncate">{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

