'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname() || '/'

  const platforms = [
    { href: '/instagram', label: 'Instagram', icon: '📷' },
    { href: '/tiktok', label: 'TikTok', icon: '🎵' },
    { href: '/facebook', label: 'Facebook', icon: 'f' },
    { href: '/x', label: 'X', icon: '𝕏' }
  ]

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 shadow-sm z-50">
      <div className="max-w-full h-full flex items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-brand">
          LuxPanel
        </Link>

        {/* Platform Links */}
        <nav className="flex gap-1 md:gap-2">
          {platforms.map((platform) => {
            const isActive = pathname.startsWith(platform.href)
            return (
              <Link
                key={platform.href}
                href={platform.href}
                className={`px-3 md:px-4 py-2 rounded-lg text-sm md:text-base font-medium transition ${
                  isActive
                    ? 'bg-brand text-white shadow-md'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="hidden sm:inline">{platform.label}</span>
                <span className="sm:hidden">{platform.icon}</span>
              </Link>
            )
          })}
        </nav>

        {/* Dashboard Link */}
        <Link
          href="/"
          className={`px-3 md:px-4 py-2 rounded-lg text-sm md:text-base font-medium transition ${
            pathname === '/'
              ? 'bg-brand text-white shadow-md'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          Dashboard
        </Link>
      </div>
    </header>
  )
}
