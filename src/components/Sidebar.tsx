"use client"
import Link from 'next/link'
import React from 'react'

export default function Sidebar() {
  return (
    <aside className="w-72 border-r border-slate-100 p-6 bg-white">
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-brand">LuxPanel</h2>
        <p className="text-sm text-slate-500 mt-1">SMM Yönetim Paneli</p>
      </div>

      <nav className="space-y-2">
        <Link href="/" className="block px-4 py-2 rounded-xl hover:bg-brand-50 transition text-slate-700">Dashboard</Link>
        <Link href="/instagram" className="block px-4 py-2 rounded-xl hover:bg-brand-50 transition text-slate-700">Instagram</Link>
      </nav>

      <div className="mt-8 text-sm text-slate-500">Version 0.1</div>
    </aside>
  )
}
