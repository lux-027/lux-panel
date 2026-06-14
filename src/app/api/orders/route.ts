import { NextResponse } from 'next/server'
import { getOrders, getStats } from '@/lib/orders'

export async function GET() {
  const orders = getOrders()
  const stats = getStats()

  return NextResponse.json(
    {
      success: true,
      orders,
      stats
    },
    { status: 200 }
  )
}
