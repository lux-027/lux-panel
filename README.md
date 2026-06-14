# LuxPanel — SMM Panel (Next.js + TypeScript + Tailwind)

Bu proje hızlı bir başlangıç iskeletidir. Next.js (App Router), TypeScript ve Tailwind CSS kullanır.

Kurulum:

```bash
npm install
npm run dev
```

Notlar:
- Tasarım temiz, beyaz zemin ve Google mavisi vurgu ile yapılandırıldı.
- Tailwind kullanımı için `src/styles/globals.css` içinde Tailwind direktifleri bulunmaktadır.
- API istekleri frontend'ten doğrudan yapılmaz; `src/app/api/order/route.ts` route handler üçüncü taraf API'ye istek iletir.
