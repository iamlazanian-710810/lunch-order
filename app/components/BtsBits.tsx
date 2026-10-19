'use client'

import { useEffect, useState } from 'react'
import { btsCountdown } from '@/lib/festival'

// BTS 倒數主題的小元件。全部只在 <html data-festival="bts"> 時顯示（靠 CSS 的 .bts-only）。

type Countdown = ReturnType<typeof btsCountdown>

// 倒數天數在瀏覽器端算（伺服器預先產生的頁面不知道今天幾號）
function useBtsCountdown() {
  const [cd, setCd] = useState<Countdown | undefined>(undefined)
  useEffect(() => { setCd(btsCountdown()) }, [])
  return cd
}

const shortDate = (s: string) => {
  const d = new Date(s + 'T12:00:00')
  const wd = d.toLocaleDateString('zh-TW', { weekday: 'narrow' })
  return `${d.getMonth() + 1}/${d.getDate()}（${wd}）`
}

export const dLabel = (cd: NonNullable<Countdown>) => (cd.days === 0 ? 'D-DAY' : `D-${cd.days}`)

// 導覽列下方的倒數橫幅
export function BtsBanner() {
  const cd = useBtsCountdown()
  return (
    <div className="bts-only bts-banner" aria-hidden>
      <div className="max-w-4xl mx-auto px-4 py-2 flex items-center justify-center gap-x-3 gap-y-1 flex-wrap">
        <span className="bts-banner-title">BTS WORLD TOUR ARIRANG · 高雄場</span>
        {cd && (
          <span className="flex items-center gap-2">
            <span className="bts-tape bts-banner-d">{dLabel(cd)}</span>
            <span className="text-sm">
              {cd.label} · {shortDate(cd.date)}{cd.days === 0 ? ' 就是今天！' : ''}
            </span>
          </span>
        )}
        {cd === null && <span className="text-sm">ARMY 辛苦了，下次見</span>}
      </div>
    </div>
  )
}

// 取代標題旁行星的倒數票根，佔一樣的空間
export function BtsTicket({ className = '' }: { className?: string }) {
  const cd = useBtsCountdown()
  return (
    <div className={`bts-only bts-ticket ${className}`} aria-hidden>
      <span className="bts-ticket-d">{cd ? dLabel(cd) : 'D-'}</span>
      <span className="bts-ticket-sub">{cd ? cd.label : ''}</span>
    </div>
  )
}

// 巡演三圈圖（用程式重畫的印章版），白色部分是挖空的，蓋在任何底色上都成立
export function BtsCircles({ className = '' }: { className?: string }) {
  // 單一圓的座標：半徑 48、圓心 (0,0)；兩條橫帶一條從左邊切進、一條從右邊切進
  const bands = (
    <>
      <rect x="-60" y="-18" width="88" height="11" rx="5.5" />
      <rect x="-28" y="7" width="88" height="11" rx="5.5" />
    </>
  )
  return (
    <svg className={className} viewBox="0 0 330 100" aria-hidden>
      <defs>
        <mask id="bts-circles-cut">
          <rect width="330" height="100" fill="#fff" />
          <g fill="#000">
            <circle cx="50" cy="50" r="11" />
            <g transform="translate(165 50)">{bands}</g>
            <g transform="translate(280 50)">
              {bands}
              <rect x="4" y="-8" width="11" height="16" />
            </g>
          </g>
        </mask>
        {/* 印章的斑駁感：用雜訊挖掉一些小點，邊緣稍微抖一下 */}
        <filter id="bts-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix in="noise" type="matrix" result="speck"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  14 0 0 0 -10.4" />
          <feComposite in="SourceGraphic" in2="speck" operator="out" result="inked" />
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="2" result="warp" />
          <feDisplacementMap in="inked" in2="warp" scale="2.5" />
        </filter>
      </defs>
      <g mask="url(#bts-circles-cut)" filter="url(#bts-ink)" fill="currentColor">
        <circle cx="50" cy="50" r="48" />
        <circle cx="165" cy="50" r="48" />
        <circle cx="280" cy="50" r="48" />
      </g>
    </svg>
  )
}
