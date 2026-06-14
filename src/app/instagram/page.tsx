'use client'

import React, { useState } from 'react'

type Service = 'followers' | 'likes' | 'views'

export default function InstagramPage() {
  const [service, setService] = useState<Service>('followers')
  const [username, setUsername] = useState('')
  const [quantity, setQuantity] = useState<number>(100)
  const [isValidating, setIsValidating] = useState(false)
  const [isValid, setIsValid] = useState<boolean | null>(null)
  const [validationMessage, setValidationMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleUsernameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    setUsername(value)

    if (!value.trim()) {
      setIsValid(null)
      setValidationMessage('')
      return
    }

    setIsValidating(true)
    try {
      const res = await fetch('/api/validate-username', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: value, platform: 'instagram' })
      })
      const data = await res.json()
      setIsValid(data.valid)
      setValidationMessage(data.message)
    } catch (err) {
      setIsValid(false)
      setValidationMessage('Doğrulama hatası.')
    } finally {
      setIsValidating(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValid) return

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: 'instagram',
          service,
          username,
          quantity
        })
      })
      const data = await res.json()
      if (data.success) {
        alert(`Sipariş başarıyla oluşturuldu!\n\nSipariş ID: ${data.order.id}`)
        setUsername('')
        setQuantity(100)
        setIsValid(null)
        setValidationMessage('')
      } else {
        alert('Sipariş oluşturulamadı: ' + data.message)
      }
    } catch (err) {
      alert('Hata oluştu.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Instagram Servisleri</h2>
          <p className="text-slate-600">Takipçi, Beğeni ve İzlenme hizmetleri</p>
        </div>

        {/* Service Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {(['followers', 'likes', 'views'] as Service[]).map((svc) => (
            <button
              key={svc}
              type="button"
              onClick={() => setService(svc)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                service === svc
                  ? 'bg-brand text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {svc === 'followers' && 'Takipçi'}
              {svc === 'likes' && 'Beğeni'}
              {svc === 'views' && 'İzlenme'}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Instagram Kullanıcı Adı
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={handleUsernameChange}
                placeholder="@kullanici"
                disabled={isSubmitting}
                className={`w-full border rounded-lg px-4 py-2 focus:outline-none transition ${
                  isValidating
                    ? 'border-slate-300 bg-slate-50'
                    : isValid === true
                    ? 'border-green-500 bg-green-50 focus:ring-2 focus:ring-green-200'
                    : isValid === false
                    ? 'border-red-500 bg-red-50 focus:ring-2 focus:ring-red-200'
                    : 'border-slate-300 focus:ring-2 focus:ring-brand-50'
                }`}
              />
              {isValidating && (
                <span className="absolute right-3 top-3 text-slate-500 text-sm">
                  Kontrol ediliyor...
                </span>
              )}
              {isValid === true && (
                <span className="absolute right-3 top-3 text-green-600 text-lg">✓</span>
              )}
              {isValid === false && (
                <span className="absolute right-3 top-3 text-red-600 text-lg">✕</span>
              )}
            </div>
            {validationMessage && (
              <p
                className={`text-xs mt-1 ${
                  isValid ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {validationMessage}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Gönderilecek Miktar
            </label>
            <input
              type="number"
              min={1}
              max={50000}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              disabled={isSubmitting}
              className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-50"
            />
            <p className="text-xs text-slate-500 mt-1">Min: 1 | Max: 50,000</p>
          </div>

          <button
            type="submit"
            disabled={!isValid || isSubmitting}
            className={`w-full py-3 rounded-lg font-semibold text-white transition ${
              !isValid || isSubmitting
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-brand hover:bg-brand-700 shadow-md'
            }`}
          >
            {isSubmitting ? 'İşleniyor...' : 'Siparişi Gönder'}
          </button>
        </form>
      </div>
    </div>
  )
}
