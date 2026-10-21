// 節慶主題：照台灣日期自動切換，期間外一律回到星際介面
// 目前檔期：BTS WORLD TOUR 高雄場倒數（10/19 起到 11/23，11/24 自動換回星際）

export type Festival = 'none' | 'bts'

// 主題顯示期間（含頭尾兩天）
export const BTS_START = '2026-10-19'
export const BTS_END = '2026-11-23'

// 三場演出日
export const BTS_SHOWS = [
  { date: '2026-11-19', label: 'DAY 1' },
  { date: '2026-11-21', label: 'DAY 2' },
  { date: '2026-11-22', label: 'DAY 3' },
]

const ymd = (s: string) => Number(s.split('-').join(''))

// 在 <head> 同步執行、畫面出來前就設好 <html data-festival>，避免先閃一下星際介面。
// 預覽用：網址加 ?theme=bts 強制套用，?theme=cosmic 強制星際（只影響當次開啟）。
export const FESTIVAL_INIT_SCRIPT = `(function(){try{
var q=new URLSearchParams(location.search).get('theme');
var t=new Date(Date.now()+8*3600e3);
var d=t.getUTCFullYear()*10000+(t.getUTCMonth()+1)*100+t.getUTCDate();
var on=d>=${ymd(BTS_START)}&&d<=${ymd(BTS_END)};
if(q==='bts')on=true;if(q==='cosmic')on=false;
if(on)document.documentElement.setAttribute('data-festival','bts');
}catch(e){}})();`

// 和上面 script 同一套判斷，給 React 畫完之後再補設一次用：
// 靜態頁面裡的日期文字是建置當天的，隔天打開會 hydration 不符，React 會整頁重畫並把 <html> 上的
// data-festival 洗掉（2026-10-21 實際發生，整站變回星際），所以 CosmicShell 會在畫面出來前再設一次。
export const applyFestival = () => {
  const q = new URLSearchParams(location.search).get('theme')
  const t = new Date(Date.now() + 8 * 3600e3)
  const d = t.getUTCFullYear() * 10000 + (t.getUTCMonth() + 1) * 100 + t.getUTCDate()
  let on = d >= ymd(BTS_START) && d <= ymd(BTS_END)
  if (q === 'bts') on = true
  if (q === 'cosmic') on = false
  if (on) document.documentElement.setAttribute('data-festival', 'bts')
  else document.documentElement.removeAttribute('data-festival')
}

// 只能在瀏覽器端呼叫（overlay 這類送出後才出現的元件）
export const currentFestival = (): Festival =>
  typeof document !== 'undefined' && document.documentElement.dataset.festival === 'bts' ? 'bts' : 'none'

// 台灣今天的日期（UTC 零點的毫秒數，只拿來算差幾天）
const taiwanToday = () => {
  const t = new Date(Date.now() + 8 * 3600e3)
  return Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())
}
const dayMs = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}

// 下一場還有幾天：days = 0 表示今天就是演出日；全部演完回傳 null
export const btsCountdown = (): { days: number; label: string; date: string } | null => {
  const today = taiwanToday()
  for (const s of BTS_SHOWS) {
    const days = Math.round((dayMs(s.date) - today) / 86400e3)
    if (days >= 0) return { days, label: s.label, date: s.date }
  }
  return null
}
