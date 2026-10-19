'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { daysToD11 } from '@/lib/festival'

// 星空外框：依目前頁面決定主題色（純視覺），導覽列與星雲光跟著換色
type Theme = 'lunch' | 'drinks' | 'celebration' | 'admin'

const LINKS: { href: string; label: string }[] = [
  { href: '/', label: '午餐' },
  { href: '/drinks', label: '飲料/下午茶' },
  { href: '/celebration', label: '慶祝活動' },
  { href: '/report', label: '月結報表' },
  { href: '/admin', label: '管理後台' },
]

const themeOf = (path: string): Theme =>
  path.startsWith('/drinks') ? 'drinks'
    : path.startsWith('/celebration') ? 'celebration'
    : path.startsWith('/report') || path.startsWith('/admin') ? 'admin'
    : 'lunch'

const isActive = (path: string, href: string) =>
  href === '/' ? path === '/' : path.startsWith(href)

// 雙十一橫幅的倒數文字；日期在瀏覽器端算（伺服器預先產生的頁面不知道今天幾號）
function D11Countdown() {
  const [days, setDays] = useState<number | null>(null)
  useEffect(() => { setDays(daysToD11()) }, [])
  if (days === null) return null
  if (days === 0) return <>就是今天！吃飽再來搶</>
  if (days < 0) return <>狂歡延長賽，吃飽再說</>
  return <>距離 <span className="cosmic-num d11-countdown-num">11.11</span> 還有 <span className="cosmic-num d11-countdown-num">{days}</span> 天</>
}

export default function CosmicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '/'

  return (
    <div className="cosmic-sky" data-theme={themeOf(pathname)}>
      <div className="nebula nebula--a" aria-hidden />
      <div className="nebula nebula--b" aria-hidden />
      <nav className="cosmic-nav">
        <div className="max-w-4xl mx-auto px-4 py-2.5 flex gap-x-2 gap-y-2 items-center flex-wrap">
          <span className="cosmic-brand font-bold text-base mr-2">
            公司點餐<span className="d11-only d11-brand-tag">11.11</span>
          </span>
          {LINKS.map(l => (
            <a key={l.href} href={l.href} className="cosmic-navlink text-sm"
              aria-current={isActive(pathname, l.href) ? 'page' : undefined}>
              {l.label}
            </a>
          ))}
        </div>
      </nav>
      {/* 雙十一橫幅：只在 <html data-festival="d11"> 時顯示 */}
      <div className="d11-only d11-ribbon" aria-hidden>
        <div className="max-w-4xl mx-auto px-4 py-2 flex items-center justify-center gap-x-3 gap-y-0.5 flex-wrap text-sm">
          <span className="d11-ribbon-title">雙十一 午餐狂歡節</span>
          <span className="d11-ribbon-sub"><D11Countdown /></span>
        </div>
      </div>
      <main className="max-w-4xl mx-auto px-4 py-6">{children}</main>
    </div>
  )
}
