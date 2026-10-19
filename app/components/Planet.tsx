import { BtsTicket } from './BtsBits'

// 帶光環的小行星（純裝飾）。顏色跟著最近的 data-theme，大小由 CSS 的 --size 控制。
// 光環拆前後兩層：後半圈在星球後面，前半圈只留下半疊在前面，看起來才是「繞著」星球。
// BTS 倒數期間 CSS 會把行星藏起來、改顯示同尺寸的倒數票根（兩個都輸出，才不會在載入時閃一下）。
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
    <BtsTicket className={className} />
    </>
  )
}
