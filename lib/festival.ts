// 節慶主題：照台灣日期自動切換，期間外一律回到星際介面
// 改檔期只要改這裡的月日（含頭尾兩天）

export type Festival = 'none' | 'd11'

export const D11_MONTH = 11
export const D11_START_DAY = 1
export const D11_END_DAY = 11

// 在 <head> 同步執行、畫面出來前就設好 <html data-festival>，避免先閃一下星際介面。
// 預覽用：網址加 ?theme=d11 強制雙十一，?theme=cosmic 強制星際（只影響當次開啟）。
export const FESTIVAL_INIT_SCRIPT = `(function(){try{
var q=new URLSearchParams(location.search).get('theme');
var t=new Date(Date.now()+8*3600e3);
var on=t.getUTCMonth()+1===${D11_MONTH}&&t.getUTCDate()>=${D11_START_DAY}&&t.getUTCDate()<=${D11_END_DAY};
if(q==='d11')on=true;if(q==='cosmic')on=false;
if(on)document.documentElement.setAttribute('data-festival','d11');
}catch(e){}})();`

// 只能在瀏覽器端呼叫（overlay 這類送出後才出現的元件）
export const currentFestival = (): Festival =>
  typeof document !== 'undefined' && document.documentElement.dataset.festival === 'd11' ? 'd11' : 'none'

// 距離 11/11 還有幾天（台灣日期），0 = 就是今天
export const daysToD11 = () => {
  const t = new Date(Date.now() + 8 * 3600e3)
  const today = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())
  const target = Date.UTC(t.getUTCFullYear(), D11_MONTH - 1, D11_END_DAY)
  return Math.round((target - today) / 86400e3)
}
