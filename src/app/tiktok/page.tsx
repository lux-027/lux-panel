"use client"

import React, { useState } from 'react'

export default function TiktokPage() {
  const [tab, setTab] = useState<'followers' | 'likes' | 'views'>('followers')
  const [username, setUsername] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [quantity, setQuantity] = useState<number>(10)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = {
      service: tab,
      input: tab === 'followers' ? username : videoUrl,
      quantity
    }
    alert(JSON.stringify(payload, null, 2))
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">TikTok Servisleri</h2>

        <div className="flex gap-2 mb-4">
          <button
            type="button"
            onClick={() => setTab('followers')}
            className={`px-4 py-2 rounded-md ${tab === 'followers' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 border'}`}
          >
            Takipçi
          </button>
          <button
            type="button"
            onClick={() => setTab('likes')}
            className={`px-4 py-2 rounded-md ${tab === 'likes' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 border'}`}
          >
            Beğeni
          </button>
          <button
            type="button"
            onClick={() => setTab('views')}
            className={`px-4 py-2 rounded-md ${tab === 'views' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 border'}`}
          >
            Görüntülenme
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'followers' ? (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">TikTok Kullanıcı Adı (@kullanici)</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="@kullanici"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-50"
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Video Linki (URL)</label>
              <input
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.tiktok.com/..."
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-50"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Gönderilecek Miktar</label>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-50"
            />
          </div>

          <div>
            <button type="submit" className="w-full bg-brand hover:bg-brand-700 text-white py-3 rounded-md shadow">
              Siparişi Gönder
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
