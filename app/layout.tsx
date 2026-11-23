import type { Metadata } from 'next'
import { Noto_Sans_TC, Noto_Sans_KR, Chakra_Petch, Anton } from 'next/font/google'
import './globals.css'
import './xmas.css'
import CosmicShell from './components/CosmicShell'
import { FESTIVAL_INIT_SCRIPT } from '@/lib/festival'

// 中文內文（variable font，不需指定字重）；Google 沒有中文 subset 可預載，所以關掉 preload
const notoSansTC = Noto_Sans_TC({ subsets: ['latin'], variable: '--font-body', preload: false })
// 數字與英文小標
const chakraPetch = Chakra_Petch({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-tech' })
// BTS 倒數主題的海報風窄體大字（OFL 授權）
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-poster' })
// 聖誕紫色主題的韓文字「보라해」（Noto Sans TC 沒有韓文字，同家族補字；OFL 授權）
const notoSansKR = Noto_Sans_KR({ subsets: ['latin'], weight: '900', variable: '--font-kr', preload: false })

export const metadata: Metadata = {
  title: '辦公室午餐訂餐系統',
  description: '每日點餐、月底結算',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning：data-festival 由下面的 script 在瀏覽器端加上，和伺服器輸出的 HTML 本來就不同
    <html lang="zh-TW" className={`${notoSansTC.variable} ${chakraPetch.variable} ${anton.variable} ${notoSansKR.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: FESTIVAL_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen">
        <CosmicShell>{children}</CosmicShell>
      </body>
    </html>
  )
}
