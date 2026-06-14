import React from 'react'
import Link from 'next/link'

export default function DashboardPage() {
  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="text-slate-500 mt-1">Sosyal Medya Servisleri</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/instagram" className="group">
          <article className="bg-white rounded-2xl shadow-sm hover:shadow-md p-6 border border-slate-100 transition">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium">Instagram</h3>
                <p className="text-sm text-slate-500 mt-1">Takipçi, beğeni ve etkileşim servisleri</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z" />
                </svg>
              </div>
            </div>
          </article>
        </Link>
      </div>
    </section>
  )
}
