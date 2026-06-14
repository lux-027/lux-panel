import { NextRequest, NextResponse } from 'next/server'

// Mock valid usernames per platform
const validUsers: Record<string, string[]> = {
  instagram: ['dswter', 'example_user', 'insta_pro', 'luxpanel', 'smm_master'],
  tiktok: ['tiktok_user', '@tiktok_creator', 'viral_star', 'content_king'],
  facebook: ['john.doe', 'facebook_user', 'mark_facebook', 'social_media_pro'],
  x: ['twitter_user', 'elon_musk', 'tech_enthusiast', 'x_official']
}

export async function POST(req: NextRequest) {
  try {
    const { username, platform } = await req.json()

    if (!username || !platform) {
      return NextResponse.json(
        { valid: false, message: 'Username ve platform gerekli.' },
        { status: 400 }
      )
    }

    const normalizedUsername = username.toLowerCase().replace('@', '')
    const platformUsers = validUsers[platform as keyof typeof validUsers] || []
    const isValid = platformUsers.some(u => u.toLowerCase() === normalizedUsername)

    if (isValid) {
      return NextResponse.json(
        {
          valid: true,
          message: `@${normalizedUsername} bulundu! ✓`,
          username: normalizedUsername
        },
        { status: 200 }
      )
    } else {
      return NextResponse.json(
        { valid: false, message: `Kullanıcı @${normalizedUsername} bulunamadı.` },
        { status: 404 }
      )
    }
  } catch (err: any) {
    return NextResponse.json(
      { valid: false, message: 'Doğrulama hatası.' },
      { status: 500 }
    )
  }
}
