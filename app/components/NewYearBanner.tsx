import { useLayoutEffect, useState } from 'react'
import { celebrateName } from './celebrateName'
import './new-year.css'

const start = Date.parse('2026-12-26T00:00:00+08:00')
const midnight = Date.parse('2027-01-01T00:00:00+08:00')
const end = Date.parse('2027-01-02T00:00:00+08:00')

export function NewYearBanner() {
  const [seconds, setSeconds] = useState<number | null>(null)
  useLayoutEffect(() => {
    const theme = new URLSearchParams(location.search).get('theme')
    if (theme && ['cosmic', 'xmas', 'bts'].includes(theme)) return
    const root = document.documentElement
    let timer: number
    function tick() {
      const now = Date.now()
      const active = theme === 'newyear' || (now >= start && now < end)
      root.toggleAttribute('data-new-year', active)
      setSeconds(active ? Math.max(0, Math.ceil((midnight - now) / 1000)) : null)
      if (active && now < midnight) timer = window.setTimeout(tick, 1000 - now % 1000)
      else if (active && now < end) timer = window.setTimeout(tick, end - now)
      else if (now < start && start - now < 2147483647) timer = window.setTimeout(tick, start - now)
    }
    // Only observe name changes. Leave the existing form handlers untouched.
    function onSelect(event: Event) {
      const field = event.target
      if (root.hasAttribute('data-new-year') && field instanceof HTMLSelectElement &&
          /請選擇(你的)?姓名/.test(field.options[0]?.text ?? '')) celebrateName(field)
    }
    tick()
    document.addEventListener('change', onSelect, true)
    return () => {
      clearTimeout(timer)
      root.removeAttribute('data-new-year')
      document.removeEventListener('change', onSelect, true)
    }
  }, [])

  if (seconds === null) return null
  const units = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60]
  return (
    <section className="ny-banner" aria-label="2027 跨年">
      <em>Merry Christmas<i>Happy New Year</i></em>
      <div className="ny-year">2027</div>
      {seconds ? <>
        <b>跨年倒數 · 1 月 1 日</b>
        <div role="timer">{units.map((n, i) => (
          <span key={i}><strong>{String(n).padStart(2, '0')}</strong>{'天時分秒'[i]}</span>
        ))}</div>
        <small>台灣時間 ｜ 00:00 迎新年</small>
      </> : <b>新年快樂！</b>}
    </section>
  )
}
