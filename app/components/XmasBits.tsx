'use client'

import { useEffect, useState } from 'react'
import { xmasCountdown } from '@/lib/festival'

// 聖誕紫色主題（BENTO TIME, SANTA）的小元件。全部只在 <html data-festival="xmas"> 時顯示（靠 CSS 的 .xmas-only）。
// 視覺：扁平紫色色塊、路標箭頭、應援棒、彩帶方塊禮物。應援棒是自繪的通用造型（圓球＋右上小按鈕＋握把）。

const HEART = 'M12 21 C3 14 2 8 6.5 5.5 C9 4 11 5.5 12 7.5 C13 5.5 15 4 17.5 5.5 C22 8 21 14 12 21 Z'
const SEVEN = [0, 1, 2, 3, 4, 5, 6]

// 倒數天數在瀏覽器端算（伺服器預先產生的頁面不知道今天幾號）
function useXmasDays() {
  const [days, setDays] = useState<number | null | undefined>(undefined)
  useEffect(() => { setDays(xmasCountdown()) }, [])
  return days
}

// 小應援棒（橫幅、路標、按鈕用）。tone="light" 給紫色底，"dark" 給白色底
export function MiniStick({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  const handle = tone === 'light' ? '#e4d9ff' : '#2a1650'
  const knob = tone === 'light' ? '#ffffff' : '#6d3fc0'
  return (
    <svg className={className} width="11" height="20" viewBox="-7.5 -7.5 15 25" aria-hidden>
      <rect x="-2" y="4" width="4" height="13" rx="1.5" fill={handle} />
      <rect x="3.2" y="-7.2" width="3.6" height="3.4" rx="0.8" fill={knob} transform="rotate(45 5 -5.5)" />
      <circle r="6" fill="#ffffff" stroke={tone === 'dark' ? '#6d3fc0' : 'none'} strokeWidth="2" />
      <circle r="2.5" fill="#8b63d6" />
    </svg>
  )
}

// 大應援棒：globe / inner / heart / halo 都有 class，送出動畫靠 CSS 讓它們「亮起來」
export function Lightstick({ className = '' }: { className?: string }) {
  return (
    <svg className={`ls ${className}`} viewBox="0 0 60 110" aria-hidden>
      <circle className="ls-halo" cx="30" cy="30" r="29" />
      <rect x="24" y="48" width="12" height="58" fill="#2a1650" />
      <rect x="24" y="72" width="12" height="4" fill="#8b63d6" />
      <rect x="21" y="46" width="18" height="8" fill="#6d3fc0" />
      <rect x="42.3" y="10.2" width="8" height="7" rx="1.5" fill="#6d3fc0" transform="rotate(45 46.3 13.7)" />
      <circle className="ls-globe" cx="30" cy="30" r="20" stroke="#6d3fc0" strokeWidth="4" />
      <circle className="ls-inner" cx="30" cy="30" r="13" />
      <path className="ls-heart" d="M30 39 C21 32.5 22.5 23 30 27.5 C37.5 23 39 32.5 30 39 Z" />
    </svg>
  )
}

// 導覽列下方的橫幅
export function XmasBanner() {
  const days = useXmasDays()
  return (
    <div className="xmas-only xmas-banner">
      <div className="max-w-4xl mx-auto px-4 py-2 flex items-center justify-center gap-x-3 gap-y-1 flex-wrap">
        <span className="xmas-banner-title"><span lang="ko">보라해</span> · CHRISTMAS I PURPLE YOU</span>
        <span className="flex items-center gap-1" aria-hidden>
          {SEVEN.map(i => <MiniStick key={i} />)}
        </span>
        {days !== undefined && (
          <span className="text-sm">
            {days === null ? 'ARMY，新年快樂' : days === 0 ? '今天就是聖誕節！' : <>聖誕節 12/25 還有 <span className="xmas-banner-d">{days}</span> 天</>}
          </span>
        )}
      </div>
    </div>
  )
}

// 取代標題旁行星的小應援棒，佔差不多的空間
export function XmasMark({ className = '' }: { className?: string }) {
  return (
    <div className={`xmas-only xmas-mark ${className}`} aria-hidden>
      <Lightstick />
    </div>
  )
}

// 午餐首頁的大標：三塊錯開的紫色字塊，第一個字母放大（B / T / S）
export function XmasHero() {
  return (
    <div className="xmas-only xmas-hero" aria-hidden>
      <div className="xmas-words">
        <span className="xmas-word xmas-word--1"><span className="xmas-cap">B</span>ENTO</span>
        <span className="xmas-word xmas-word--2"><span className="xmas-cap">T</span>IME,</span>
        <span className="xmas-word xmas-word--3"><span className="xmas-cap">S</span>ANTA</span>
      </div>
      <p className="xmas-sub">ARMY Merry Christmas</p>
      <div className="xmas-bar">
        <span lang="ko">보라해</span>
        <svg width="13" height="13" viewBox="0 0 24 24"><path d={HEART} fill="#b9a3ea" /></svg>
        <span>CHRISTMAS I PURPLE YOU</span>
      </div>
    </div>
  )
}

// 午餐首頁右側的插圖：應援棒、MERRY XMAS 立牌、白色直立牌、彩帶方塊禮物、倒數方塊、色塊聖誕樹
export function XmasHeroArt({ className = '' }: { className?: string }) {
  const days = useXmasDays()
  const dLabel = days === undefined || days === null ? 'XMAS' : days === 0 ? 'D-DAY' : `D-${days}`
  return (
    <svg className={`xmas-only xmas-art ${className}`} viewBox="-10 0 410 340" aria-hidden>
      <path d="M0 296 H400 L384 330 H16 Z" fill="#d9cbf5" />
      <rect x="96" y="22" width="118" height="274" fill="#8b63d6" />
      <g fontFamily="var(--font-body), 'Noto Sans TC', sans-serif" fontWeight="900" fontSize="34" fill="#ffffff" textAnchor="middle">
        <text x="155" y="78">MERRY</text>
        <text x="155" y="118">XMAS</text>
        <text x="155" y="158">2026</text>
      </g>
      <path d="M214 22 L262 40 V296 H214 Z" fill="#ffffff" stroke="#6d3fc0" strokeWidth="2" />
      <g transform="translate(243 64) rotate(90)" fontFamily="var(--font-kr), var(--font-body), sans-serif" fontWeight="900" fontSize="17" fill="#5b2fb8">
        <text x="0" y="0" textLength="52" lengthAdjust="spacingAndGlyphs">보라해</text>
        <path d="M66 -4 C58 -10 59 -18 66 -14 C73 -18 74 -10 66 -4 Z" fill="#8b63d6" />
        <text x="80" y="0" textLength="140" lengthAdjust="spacingAndGlyphs">ARMY WELCOME</text>
      </g>
      <polygon points="336,84 304,140 368,140" fill="#6d3fc0" />
      <polygon points="336,120 294,192 378,192" fill="#8b63d6" />
      <polygon points="336,168 284,252 388,252" fill="#6d3fc0" />
      <rect x="328" y="252" width="16" height="44" fill="#2a1650" />
      <path d="M336 86 C324 76 326 62 336 69 C346 62 348 76 336 86 Z" fill="#f2c46d" />
      {[[322, 160], [352, 214], [316, 226]].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <rect x="-1.8" y="4" width="3.6" height="8" fill="#2a1650" />
          <rect x="2.6" y="-5.8" width="3" height="2.6" rx="0.6" fill="#ffffff" transform="rotate(45 4.1 -4.5)" />
          <circle r="5" fill="#ffffff" />
          <circle r="2.2" fill="#6d3fc0" />
        </g>
      ))}
      <circle cx="50" cy="104" r="44" fill="#c9b6f2" opacity="0.55" />
      <path d="M50 46 V36 M88 66 L95 59 M12 66 L5 59 M98 104 H108 M2 104 H-8" stroke="#8b63d6" strokeWidth="3" />
      <rect x="41" y="134" width="18" height="94" fill="#2a1650" />
      <rect x="41" y="168" width="18" height="6" fill="#8b63d6" />
      <rect x="38" y="130" width="24" height="11" fill="#6d3fc0" />
      <rect x="69.2" y="74.3" width="11" height="10" rx="2" fill="#6d3fc0" transform="rotate(45 74.7 79.3)" />
      <circle cx="50" cy="104" r="31" fill="#ffffff" stroke="#6d3fc0" strokeWidth="5" />
      <circle cx="50" cy="104" r="21" fill="#ede4ff" />
      <path d="M50 118 C36 107 38 91 50 98 C62 91 64 107 50 118 Z" fill="#8b63d6" />
      <rect x="10" y="226" width="70" height="70" fill="#ffffff" stroke="#6d3fc0" strokeWidth="2" />
      <path d="M10 226 L26 210 H96 L80 226 Z" fill="#ede4ff" stroke="#6d3fc0" strokeWidth="2" strokeLinejoin="round" />
      <path d="M80 226 L96 210 V280 L80 296 Z" fill="#d9cbf5" stroke="#6d3fc0" strokeWidth="2" strokeLinejoin="round" />
      <rect x="40" y="227" width="10" height="68" fill="#8b63d6" />
      <rect x="11" y="256" width="68" height="10" fill="#8b63d6" />
      <polygon points="40,226 50,226 66,210 56,210" fill="#8b63d6" />
      <polygon points="14,222 84,222 92,214 22,214" fill="#8b63d6" />
      <polygon points="80,256 96,240 96,250 80,266" fill="#6d3fc0" />
      <path d="M53 218 L46 234 M53 218 L60 234" stroke="#6d3fc0" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M53 218 C40 198 26 205 40 216 Z M53 218 C66 198 80 205 66 216 Z" fill="#6d3fc0" stroke="#5b2fb8" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M53 224 C46 218 47 211 53 215 C59 211 60 218 53 224 Z" fill="#f2c46d" stroke="#5b2fb8" strokeWidth="1.2" />
      <rect x="128" y="250" width="46" height="46" fill="#ffffff" stroke="#6d3fc0" strokeWidth="2" />
      <path d="M128 250 L140 238 H186 L174 250 Z" fill="#ede4ff" stroke="#6d3fc0" strokeWidth="2" strokeLinejoin="round" />
      <path d="M174 250 L186 238 V284 L174 296 Z" fill="#d9cbf5" stroke="#6d3fc0" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="178,246 182,242 182,288 178,292" fill="#8b63d6" />
      <polygon points="132,246 178,246 182,242 136,242" fill="#8b63d6" />
      <path d="M157 244 C148 230 138 235 147 242 Z M157 244 C166 230 176 235 167 242 Z" fill="#6d3fc0" stroke="#5b2fb8" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="157" cy="244" r="3.2" fill="#f2c46d" stroke="#5b2fb8" strokeWidth="1.2" />
      <text x="151" y="280" textAnchor="middle" fontFamily="var(--font-body), 'Noto Sans TC', sans-serif" fontWeight="900"
        fontSize={dLabel.length > 4 ? 13 : 18} fill="#5b2fb8">{dLabel}</text>
    </svg>
  )
}

// 頁面最底下的兩個路標
export function XmasFooter() {
  return (
    <div className="xmas-only xmas-footer" aria-hidden>
      <span className="xmas-sign xmas-sign--l"><span>WELCOME ARMY</span></span>
      <span className="xmas-sign xmas-sign--r"><span>{SEVEN.map(i => <MiniStick key={i} tone="dark" />)}</span></span>
    </div>
  )
}

// ---------- 送出動畫：應援棒亮起來 ----------
// 0.15s / 0.3s / 0.45s 兩側小應援棒由外往內一對對亮起 → 0.75s 中間大應援棒亮起、光暈擴散、噴出愛心
// → 亮著的應援棒輕輕左右搖 → 1.45s 標題逐字出現（沿用 done-title-char）。時間軸寫在 globals.css 的 xmas-done-*。
const SIDE_STICKS = [
  { x: -142, y: 118, r: -22, d: 0.15 }, { x: 142, y: 118, r: 22, d: 0.15 },
  { x: -98, y: 96, r: -14, d: 0.3 }, { x: 98, y: 96, r: 14, d: 0.3 },
  { x: -56, y: 84, r: -7, d: 0.45 }, { x: 56, y: 84, r: 7, d: 0.45 },
]
const HEARTS = Array.from({ length: 9 }, (_, i) => {
  const a = (-90 + (i - 4) * 32) * (Math.PI / 180)
  const dist = 92 + (i % 3) * 22
  return { dx: `${Math.round(Math.cos(a) * dist)}px`, dy: `${Math.round(Math.sin(a) * dist)}px`, d: `${0.8 + (i % 3) * 0.06}s`, c: ['#c084fc', '#ffffff', '#f2c46d'][i % 3] }
})

export function XmasDoneStage() {
  return (
    <div className="done-stage xmas-done-stage" aria-hidden>
      <div className="xmas-done-glow" />
      {SIDE_STICKS.map((s, i) => (
        <div key={i} className="xmas-stick xmas-stick--side"
          style={{ '--x': `${s.x}px`, '--y': `${s.y}px`, '--r': `${s.r}deg`, '--d': `${s.d}s` } as React.CSSProperties}>
          <Lightstick />
        </div>
      ))}
      <div className="xmas-stick xmas-stick--main" style={{ '--x': '0px', '--y': '6px', '--r': '0deg', '--d': '0.75s' } as React.CSSProperties}>
        <Lightstick />
      </div>
      <div className="xmas-done-ring" />
      {HEARTS.map((h, i) => (
        <svg key={i} className="xmas-done-heart" width="18" height="18" viewBox="0 0 24 24"
          style={{ '--dx': h.dx, '--dy': h.dy, '--d': h.d } as React.CSSProperties}>
          <path d={HEART} fill={h.c} />
        </svg>
      ))}
    </div>
  )
}

// 送出後副標：聖誕倒數
export function xmasDoneSubtext(days: number | null) {
  if (days === null) return 'ARMY，謝謝你一整年的陪伴'
  if (days === 0) return 'Merry Christmas！今天就是聖誕節'
  return `應援棒亮起來了！離聖誕節還有 ${days} 天`
}
