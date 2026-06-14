import { NextResponse } from 'next/server'
import type { OrderRequest, OrderResponse } from '../../../types'

const THIRD_PARTY_URL = process.env.SMM_API_URL || 'https://ornek-smm.com/api/v2'

function mockSuccess(body: any) {
  return {
    id: `mock_${Date.now()}`,
    status: 'queued',
    forwarded: body
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as OrderRequest

    // Basic validation
    if (!body.username || typeof body.username !== 'string' || !body.username.trim()) {
      return NextResponse.json({ success: false, message: 'Kullanıcı adı gerekli.' } as OrderResponse, { status: 400 })
    }
    if (!body.quantity || typeof body.quantity !== 'number' || body.quantity <= 0 || body.quantity > 100000) {
      return NextResponse.json({ success: false, message: 'Miktar 1 ile 100000 arasında olmalıdır.' } as OrderResponse, { status: 400 })
    }
    // Platform default
    const platform = body.platform || 'instagram'

    // Allow a mock mode for local development
    if (process.env.SMM_API_MOCK === 'true') {
      const fake = mockSuccess({ action: 'add', username: body.username.trim(), quantity: body.quantity, platform })
      return NextResponse.json({ success: true, message: 'Mock: İstek kuyruğa alındı.', data: fake } as OrderResponse)
    }

    // Forward request to third-party SMM API
    try {
      const thirdResp = await fetch(THIRD_PARTY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'add', username: body.username.trim(), quantity: body.quantity, platform })
      })

      const thirdJson = await thirdResp.json().catch(() => null)

      if (!thirdResp.ok) {
        return NextResponse.json({ success: false, message: 'Üçüncü taraf API hatası.', data: thirdJson } as OrderResponse, { status: 502 })
      }

      return NextResponse.json({ success: true, message: 'İstek başarıyla iletildi.', data: thirdJson } as OrderResponse)
    } catch (err: any) {
      // Network/fetch level error
      return NextResponse.json({ success: false, message: `Üçüncü taraf API unreachable: ${err?.message || 'fetch error'}` } as OrderResponse, { status: 502 })
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message || 'Sunucu hatası.' } as OrderResponse, { status: 500 })
  }
}
