// 節慶主題：照台灣日期自動切換，期間外一律回到星際介面
// 檔期一：BTS WORLD TOUR 高雄場倒數（10/19 ~ 11/22）
// 檔期二：聖誕紫色主題「BENTO TIME, SANTA」（11/23 ~ 12/25，12/26 自動換回星際）

export type Festival = 'none' | 'bts' | 'xmas'

// 主題顯示期間（含頭尾兩天）
export const BTS_START = '2026-10-19'
export const BTS_END = '2026-11-22'
export const XMAS_START = '2026-11-23'
export const XMAS_END = '2026-12-25'
export const XMAS_DATE = '2026-12-25'

// 三場演出日
export const BTS_SHOWS = [
  { date: '2026-11-19', label: 'DAY 1' },
  { date: '2026-11-21', label: 'DAY 2' },
  { date: '2026-11-22', label: 'DAY 3' },
]

const ymd = (s: string) => Number(s.split('-').join(''))

// 在 <head> 同步執行、畫面出來前就設好 <html data-festival>，避免先閃一下星際介面。
// 預覽用：網址加 ?theme=bts 或 ?theme=xmas 強制套用，?theme=cosmic 強制星際（只影響當次開啟）。
export const FESTIVAL_INIT_SCRIPT = `(function(){try{
var q=new URLSearchParams(location.search).get('theme');
var t=new Date(Date.now()+8*3600e3);
var d=t.getUTCFullYear()*10000+(t.getUTCMonth()+1)*100+t.getUTCDate();
var f='';
if(d>=${ymd(BTS_START)}&&d<=${ymd(BTS_END)})f='bts';
else if(d>=${ymd(XMAS_START)}&&d<=${ymd(XMAS_END)})f='xmas';
if(q==='bts'||q==='xmas')f=q;if(q==='cosmic')f='';
if(f)document.documentElement.setAttribute('data-festival',f);
}catch(e){}})();`

// 和上面 script 同一套判斷，給 React 畫完之後再補設一次用：
// 靜態頁面裡的日期文字是建置當天的，隔天打開會 hydration 不符，React 會整頁重畫並把 <html> 上的
// data-festival 洗掉（2026-10-21 實際發生，整站變回星際），所以 CosmicShell 會在畫面出來前再設一次。
export const applyFestival = () => {
  const q = new URLSearchParams(location.search).get('theme')
  const t = new Date(Date.now() + 8 * 3600e3)
  const d = t.getUTCFullYear() * 10000 + (t.getUTCMonth() + 1) * 100 + t.getUTCDate()
  let f: Festival = 'none'
  if (d >= ymd(BTS_START) && d <= ymd(BTS_END)) f = 'bts'
  else if (d >= ymd(XMAS_START) && d <= ymd(XMAS_END)) f = 'xmas'
  if (q === 'bts' || q === 'xmas') f = q
  if (q === 'cosmic') f = 'none'
  if (f !== 'none') document.documentElement.setAttribute('data-festival', f)
  else document.documentElement.removeAttribute('data-festival')
}

// 只能在瀏覽器端呼叫（overlay 這類送出後才出現的元件）
export const currentFestival = (): Festival => {
  if (typeof document === 'undefined') return 'none'
  const f = document.documentElement.dataset.festival
  return f === 'bts' || f === 'xmas' ? f : 'none'
}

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

// 離聖誕節還有幾天：0 = 今天就是聖誕節；過了回傳 null
export const xmasCountdown = (): number | null => {
  const days = Math.round((dayMs(XMAS_DATE) - taiwanToday()) / 86400e3)
  return days >= 0 ? days : null
}
