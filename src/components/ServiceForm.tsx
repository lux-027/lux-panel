"use client"
import React, { useState, useEffect } from 'react'
import type { ServiceFormProps, OrderResponse } from '../types'

export default function ServiceForm({ platform = 'instagram' }: ServiceFormProps) {
  const [username, setUsername] = useState('')
  const [quantity, setQuantity] = useState<number | ''>('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [previewUsername, setPreviewUsername] = useState<string>('')
  const [avatarError, setAvatarError] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setResult(null)

    if (!username.trim()) {
      setResult({ type: 'error', message: 'Kullanıcı adı boş olamaz.' })
      return
    }
    if (!quantity || Number(quantity) <= 0) {
      setResult({ type: 'error', message: 'Geçerli bir miktar girin.' })
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), quantity: Number(quantity), platform })
      })
      const data: OrderResponse = await res.json()
      if (data.success) {
        setResult({ type: 'success', message: data.message || 'İşlem başarılı.' })
        setUsername('')
        setQuantity('')
      } else {
        setResult({ type: 'error', message: data.message || 'Sunucu hatası.' })
      }
    } catch (err: any) {
      setResult({ type: 'error', message: err?.message || 'Ağ hatası.' })
    } finally {
      setLoading(false)
    }
  }

  // Debounce username for preview
  useEffect(() => {
    setAvatarError(false)
    const t = setTimeout(() => {
      const u = username.trim()
      setPreviewUsername(u)
    }, 400)
    return () => clearTimeout(t)
  }, [username])

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Preview */}
      {previewUsername ? (
        <div className="flex items-center gap-4 p-3 rounded-xl border border-slate-100">
          <img
            src={avatarError ? `https://ui-avatars.com/api/?name=${encodeURIComponent(previewUsername)}&background=1a73e8&color=fff&rounded=true&size=128` : `https://unavatar.io/instagram/${previewUsername}`}
            alt={previewUsername}
            onError={() => setAvatarError(true)}
            className="w-16 h-16 rounded-xl object-cover"
          />
          <div>
            <a href={`https://instagram.com/${previewUsername}`} target="_blank" rel="noreferrer" className="text-sm font-medium text-brand hover:underline">
              @{previewUsername}
            </a>
            <div className="text-xs text-slate-500">Instagram profiline git</div>
          </div>
        </div>
      ) : null}
      {result && (
        <div className={`p-3 rounded-xl ${result.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {result.message}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-700">Kullanıcı Adı</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="ör. ornek_kullanici"
          className="mt-2 w-full rounded-xl border border-slate-200 p-3 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Miktar</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value === '' ? '' : Number(e.target.value))}
          placeholder="Örn. 100"
          className="mt-2 w-full rounded-xl border border-slate-200 p-3 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center px-4 py-2 rounded-2xl bg-brand text-white hover:bg-brand-700 disabled:opacity-60 transition"
        >
          {loading ? 'Yükleniyor...' : 'Gönder'}
        </button>
      </div>
    </form>
  )
}
