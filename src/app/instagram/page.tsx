import React from 'react'
import ServiceForm from '../../components/ServiceForm'

export default function InstagramPage() {
  return (
    <section className="max-w-xl mx-auto">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">Instagram Takipçi Gönderimi</h1>
        <p className="text-slate-500 mt-1">Kullanıcı adı ve miktarı girip talep oluşturun.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <ServiceForm platform="instagram" />
      </div>
    </section>
  )
}
