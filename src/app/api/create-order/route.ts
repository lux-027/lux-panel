import { NextRequest, NextResponse } from 'next/server'
import { createOrder } from '@/lib/orders'

export async function POST(req: NextRequest) {
  try {
    const { platform, service, username, quantity } = await req.json()

    if (!platform || !service || !username || !quantity) {
      return NextResponse.json(
        { success: false, message: 'Tüm alanlar gerekli.' },
        { status: 400 }
      )
    }

    const order = createOrder({
      platform: platform as any,
      service,
      username: username.toLowerCase().replace('@', ''),
      quantity: Number(quantity)
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Sipariş başarıyla oluşturuldu!',
        order
      },
      { status: 201 }
    )
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: 'Sipariş oluşturulamadı.' },
      { status: 500 }
    )
  }
}
