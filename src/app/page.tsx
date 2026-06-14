'use client'

import React, { useState, useEffect } from 'react'
import { Order } from '@/lib/orders'

interface DashboardData {
  success: boolean
  orders: Order[]
  stats: {
    totalOrders: number
    completedOrders: number
    currentBalance: number
  }
}

export default function Home() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/orders')
        const result = await res.json()
        setData(result)
      } catch (err) {
        console.error('Error fetching orders:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="py-8 px-4 md:px-8 bg-white">
        <div className="flex items-center justify-center h-64">
          <p className="text-slate-600">Yükleniyor...</p>
        </div>
      </div>
    )
  }

  const stats = data?.stats || { totalOrders: 0, completedOrders: 0, currentBalance: 0 }
  const orders = data?.orders || []

  return (
    <div className="py-8 px-4 md:px-8 bg-white">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
          Hoş Geldin, Kullanıcı
        </h1>
        <p className="text-slate-600 text-lg">
          Hesap özetiniz ve son siparişleriniz aşağıdadır.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Card 1: Current Balance */}
        <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 mb-1">Mevcut Bakiye</p>
              <p className="text-2xl md:text-3xl font-bold text-brand">₺{stats.currentBalance.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6 text-brand"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.768 0-1.535.219-2.121.659m0 0C9.012 12.659 9 13.48 9 14.25c0 2.289 1.692 4.25 4 4.25s4-1.961 4-4.25c0-.77-.012-1.591-.879-2.182m.879-2.182a2.25 2.25 0 0 0-2.25-2.25h-1.5a2.25 2.25 0 0 0-2.25 2.25m11.721-7.97l-1.028.585a2.25 2.25 0 1 0 2.25 3.897l.97-.56m0-2.922a2.25 2.25 0 0 0-1.192-3.982m0 0c-.648-.313-1.355-.313-2.003 0m2.003 0l-1.005.582c-.648.313-.648.998 0 1.311m0 0a2.25 2.25 0 1 1-2.25-3.898l1.005-.582m0 0a2.25 2.25 0 1 0 2.25 3.898l1.005-.582"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Card 2: Total Orders */}
        <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 mb-1">Toplam Sipariş</p>
              <p className="text-2xl md:text-3xl font-bold text-slate-900">{stats.totalOrders}</p>
            </div>
            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6 text-slate-700"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.148.414-.238.612m5.801 0a48.374 48.374 0 0 0-7.228 0m5.801 0c1.131.094 1.976 1.057 1.976 2.192v11.286c0 1.135-.845 2.098-1.976 2.192m0 0A48.997 48.997 0 0 0 5.064 18.0m10.875 0a48.996 48.996 0 0 0-10.875 0m0 0c-1.131-.094-1.976-1.057-1.976-2.192v-11.286c0-1.135.845-2.098 1.976-2.192m0 0a48.374 48.374 0 0 1 7.228 0"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Card 3: Completed */}
        <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 mb-1">Tamamlanan</p>
              <p className="text-2xl md:text-3xl font-bold text-green-600">{stats.completedOrders}</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6 text-green-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Services */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Popüler Servisler</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Instagram Card */}
          <a href="/instagram">
            <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all hover:border-brand border border-slate-100 cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Instagram Servisleri</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Takipçi, Beğeni, İzlenme gönder
                  </p>
                </div>
                <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6 text-brand"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.07 1.645.07 4.849 0 3.205-.012 3.584-.07 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
                  </svg>
                </div>
              </div>
              <button className="w-full bg-brand hover:bg-brand-700 text-white py-2 rounded-lg text-sm font-medium transition">
                Servisleri Gör
              </button>
            </div>
          </a>

          {/* TikTok Card */}
          <a href="/tiktok">
            <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all hover:border-brand border border-slate-100 cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">TikTok Servisleri</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Takipçi, Beğeni, Görüntülenme gönder
                  </p>
                </div>
                <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6 text-brand"
                  >
                    <path d="M19.498 3.75V16.125c0 2.25-1.949 4.125-4.5 4.125s-4.5-1.875-4.5-4.125V5.25m9-1.5H4.5v15c0 1.688 1.312 3 3 3h12c1.688 0 3-1.312 3-3V3.75Z" />
                  </svg>
                </div>
              </div>
              <button className="w-full bg-brand hover:bg-brand-700 text-white py-2 rounded-lg text-sm font-medium transition">
                Servisleri Gör
              </button>
            </div>
          </a>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Son Siparişler</h2>
        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 text-center">
            <p className="text-slate-600">Henüz sipariş yok</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Platform</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Hizmet</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Kullanıcı</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Miktar</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {orders.slice(0, 10).map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4 text-sm text-slate-900 font-medium capitalize">{order.platform}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{order.service}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">@{order.username}</td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-semibold">{order.quantity.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm">
                      {order.status === 'completed' && (
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          Tamamlandı
                        </span>
                      )}
                      {order.status === 'processing' && (
                        <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                          İşleniyor
                        </span>
                      )}
                      {order.status === 'pending' && (
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          Beklemede
                        </span>
                      )}
                      {order.status === 'failed' && (
                        <span className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                          Başarısız
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
