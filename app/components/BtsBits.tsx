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
      {/* undefined = 還在算；null = 三場都演完了（11/23 最後一天） */}
      <span className="bts-ticket-d">{cd ? dLabel(cd) : cd === null ? 'ARMY' : 'D-'}</span>
      <span className="bts-ticket-sub">{cd ? cd.label : cd === null ? 'SEE YOU' : ''}</span>
    </div>
  )
}

// 巡演三圈圖，照官網原圖的比例重畫（半徑 98、圓心間距 210.5）；白色部分是挖空的，蓋在任何底色上都成立
export function BtsCircles({ className = '' }: { className?: string }) {
  // 單一圓的座標：圓心 (0,0)。上橫帶右上角、下橫帶左下角是大弧線收邊（量原圖的弧線得到的圓心與半徑）
  const bands = (
    <>
      <path d="M-110 -47.5H41A107 107 0 0 1 107.3 -25H-110Z" />
      <path d="M110 47H-42.4A103 103 0 0 1 -105.8 25H110Z" />
    </>
  )
  return (
    <svg className={className} viewBox="0 0 617.5 196" aria-hidden>
      <defs>
        <mask id="bts-circles-cut">
          <rect width="617.5" height="196" fill="#fff" />
          <g fill="#000">
            <circle cx="98" cy="98" r="25" />
            <g transform="translate(308.75 98)">{bands}</g>
            <g transform="translate(519.5 98)">
              {bands}
              <rect x="-7" y="-26" width="14" height="52" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask="url(#bts-circles-cut)" fill="currentColor">
        <circle cx="98" cy="98" r="98" />
        <circle cx="308.75" cy="98" r="98" />
        <circle cx="519.5" cy="98" r="98" />
      </g>
    </svg>
  )
}
