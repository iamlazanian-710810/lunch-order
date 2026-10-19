// 帶光環的小行星（純裝飾）。顏色跟著最近的 data-theme，大小由 CSS 的 --size 控制。
// 光環拆前後兩層：後半圈在星球後面，前半圈只留下半疊在前面，看起來才是「繞著」星球。
// 雙十一期間 CSS 會把行星藏起來、改顯示同尺寸的購物袋（兩個都輸出，才不會在載入時閃一下）。
export default function Planet({ children, className = '' }: { children?: React.ReactNode; className?: string }) {
  return (
    <>
    <div className={`planet cosmic-only ${className}`} aria-hidden>
      <div className="planet__tilt">
        <div className="planet__ring" />
        <div className="planet__body">
          <div className="planet__surface" />
          <div className="planet__shade" />
          {children}
        </div>
        <div className="planet__ring planet__ring--front" />
      </div>
    </div>
    <div className={`d11-only d11-bag ${className}`} aria-hidden>
      <svg viewBox="0 0 64 64" width="100%" height="100%">
        <path d="M22 22v-5a10 10 0 0 1 20 0v5" fill="none" stroke="#ffe7a8" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M12 22h40l-3.5 34a4 4 0 0 1-4 3.6h-25a4 4 0 0 1-4-3.6z" fill="url(#d11-bag-fill)" />
        <path d="M12 22h40l-.6 6H12.6z" fill="#fff" opacity=".22" />
        <text x="32" y="47" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#7a0d12"
          fontFamily="var(--font-tech), sans-serif">11.11</text>
        <defs>
          <linearGradient id="d11-bag-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd86b" />
            <stop offset="1" stopColor="#ff8a3d" />
          </linearGradient>
        </defs>
      </svg>
    </div>
    </>
  )
}
