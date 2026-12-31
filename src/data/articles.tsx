import { ReactNode } from 'react';
import { XCircle, CloudRain, Leaf, Bomb, Sparkles, Lightbulb, Flame, Plane, Backpack, Smartphone, ShieldCheck, Map, Ship, CalendarDays, BedDouble, ShoppingCart, CheckCircle2, Ticket, AlertTriangle, Coins, QrCode, Wifi, Clock, Compass, Coffee, FileText, Receipt, Umbrella, Train, DollarSign, Building, BatteryCharging, Zap, CreditCard, Navigation, Utensils, Car, Package, RefreshCw, Tag, MousePointer, ShieldAlert, BadgePercent, Pill, Bus, HeartPulse, Scale, Luggage, UserCheck, ShowerHead, Moon, HelpCircle, Truck , MapPin, Snowflake, ShoppingBag, Footprints } from 'lucide-react';

export interface Article {
  id: string;
  title: string;
  author: string;
  readTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  badge?: string;
  category: string;
  content: ReactNode;
}

export const CATEGORIES = ['必讀攻略', '行李圖解', '最新消息', '票券攻略'];

export const AffiliateFooter = () => (
  <>
    <h4 className="text-xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-3 py-1 bg-gray-50">
      <ShoppingCart className="w-5 h-5"/> 行前守護清單：避開超重與突發狀況
    </h4>
    <p className="mb-4">
      除了買機票時算好行李重量，出國防身裝備也絕對不能少！我幫大家整理了廉航常客必備的三大法寶：
    </p>

    <div className="grid md:grid-cols-3 gap-4 mb-8">
      <a href="/go/luggage" target="_blank" rel="noopener" className="sketch-border p-4 hover:bg-yellow-50 transition-colors bg-white group">
        <div className="font-bold text-lg mb-2 text-yellow-700">1. 行李防塵套 & 壓縮收納神器</div>
        <p className="text-sm text-gray-600 mb-4">寄黑貓怕刮傷箱子、怕廉航超重被罰錢？電子行李秤、真空壓縮袋與防塵保護套行前先備齊！</p>
        <span className="text-sm font-bold underline decoration-wavy underline-offset-4 group-hover:text-yellow-600">看蝦皮熱銷旅遊裝備 →</span>
      </a>
      <a href="/go/esim" target="_blank" rel="noopener" className="sketch-border p-4 hover:bg-blue-50 transition-colors bg-white group">
        <div className="font-bold text-lg mb-2 text-blue-700">2. 吃到飽網卡/eSIM</div>
        <p className="text-sm text-gray-600 mb-4">在機場被卡住還要查資料？免換卡直接掃 QR Code 落地就上網，解決迷路危機。</p>
        <span className="text-sm font-bold underline decoration-wavy underline-offset-4 group-hover:text-blue-600">選購網上吃到飽</span>
      </a>
      <a href="/go/insurance" target="_blank" rel="noopener" className="sketch-border p-4 hover:bg-orange-50 transition-colors bg-white group">
        <div className="font-bold text-lg mb-2 text-orange-700">3. 旅遊不便險</div>
        <p className="text-sm text-gray-600 mb-4">行李不僅可能超重，還可能被寄丟！花杯咖啡錢買理賠後盾，搭廉航必備護身符。</p>
        <span className="text-sm font-bold underline decoration-wavy underline-offset-4 group-hover:text-orange-600">立即試算保費</span>
      </a>
    </div>
  </>
);

export const articlesData: Article[] = [
  {
    id: 'japan-eat-in-takeout-tax-mobile-order-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本內用 10% vs 外帶 8% 消費稅＆點餐攻略】超商買外帶坐著吃會被補稅？麥當勞／星巴克免開口 Mobile Order 與點餐機省錢法！',
    author: '黑白飛特派團隊',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本內用10%外帶8%消費稅差異超商座位與手機點餐避雷攻略',
    badge: '省錢點餐必看',
    excerpt: '去日本超商、星巴克或麥當勞結帳時，店員常會問一句「イートイン（Eat-in / 內用）？」或指著「店内／お持ち帰り」問你——很多人不知道這句一答錯，消費稅就直接從 8% 變成 10%！而且如果你在超商結帳選了 8% 外帶，卻直接坐進店內用餐區吃，店員是有權請你補繳 2% 稅差或請離的！本篇一次整理日本內用外帶稅率差別、酒精類例外，以及不會日文也能輕鬆點餐的 Mobile Order 神技！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            別坐錯區被補 2% 稅
          </div>
          <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-amber-950">
            <Sparkles className="w-5 h-5 text-amber-700" />
            先看結論：日本 8% vs 10% 消費稅 3 個現場規矩
          </h3>
          <ul className="space-y-2.5 text-sm md:text-base text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>外帶（お持ち帰り／テイクアウト）8%、內用（店内／イートイン）10%：</strong>同一杯星巴克或同一份麥當勞，帶走吃就是比較便宜；只要坐在店內座位區或超商內用桌吃，法定就是收 10%。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>買 8% 外帶坐進超商內用區＝違規：</strong>7-11、Lawson、FamilyMart 內用區牆上都會貼公告，外帶 8% 結帳後不能坐著吃（部分門市甚至會在座位旁貼「請主動告知店員補 2% 稅額」）。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>酒類與非食品永遠是 10%：</strong>不管外帶或內用，啤酒、清酒、威士忌與免稅前的所有日用品，通通適用標準稅率 10%，沒有 8% 優惠。</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Receipt className="w-6 h-6 text-black" />
          一、常見消費場景稅率對照表（別再結帳一臉懵）
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">消費場所與情境</th>
                <th className="p-3 border border-black">適用稅率</th>
                <th className="p-3 border border-black">現場應對小撇步</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">超商買飯糰／咖啡帶回飯店吃</td>
                <td className="p-3 font-bold text-emerald-800">8%（外帶）</td>
                <td className="p-3">店員問「溫めますか（要加熱嗎）」與「袋に入れますか（要袋子嗎）」，外帶直接搖頭說 No 或拿去自助結帳最省事。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">百貨地下街買熟食／美食街坐著吃</td>
                <td className="p-3 font-bold text-red-700">10%（內用）</td>
                <td className="p-3">美食街共用座位區一樣算內用（10%）；若是買回飯店當宵夜則主動說「持ち帰り（Mochikaeri）」算 8%。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">麥當勞／星巴克／松屋點餐機</td>
                <td className="p-3">依按鈕 8% / 10%</td>
                <td className="p-3">螢幕上會直接讓你選<strong>「店内（Eat-in）」</strong>或<strong>「お持ち帰り（Takeout）」</strong>，可切繁體中文／英文介面不怕按錯。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">拉麵店、咖啡廳 QR Code 手機點餐</td>
                <td className="p-3">10%（內用）</td>
                <td className="p-3">現在日本餐廳越來越多掃 QR Code 點餐（或用 <a href="/go/esim-jp" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black font-bold">日本高速吃到飽 eSIM →</a> 連網用 Mobile Order 免排隊），不用會講日文也能直接下單！</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Smartphone className="w-6 h-6 text-black" />
          二、不會日文也能秒點！3 個超實用點餐省時技巧
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">📱 1. 麥當勞／星巴克「Mobile Order」免排隊</div>
            <p className="text-gray-600 leading-relaxed">
              新宿、涉谷、道頓堀的星巴克與麥當勞尖峰時段常排到門口，直接用手機網頁／App 選 Mobile Order（支援 Apple Pay / 信用卡），坐好或快走到店前下單，到店直接取餐不用跟店員比手畫腳！
            </p>
          </div>
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">🍜 2. 拉麵店食券機先「投錢」再按品項</div>
            <p className="text-gray-600 leading-relaxed">
              日本傳統拉麵店／牛丼店食券機跟台灣相反：<strong>要先投進鈔票或感應西瓜卡（Suica），品項按鈕燈亮了才能按</strong>！按完別忘了把吐出來的紙券交給店員，並保留找零。
            </p>
          </div>
        </div>

        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-red-800">
            <AlertTriangle className="w-5 h-5" />
            日本點餐結帳最常踩的 3 個誤會
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>「外帶塑膠袋」要另外加錢（3～5 日圓）：</strong>日本全面實施購物袋收費，如果帶環保袋記得跟店員說「袋はいりません（不用袋子）」。</li>
            <li><strong>「餐廳訂位＆居酒屋小菜費」：</strong>進居酒屋坐下來會多收 300～800 日圓的「お通し（開胃小菜人頭費）」，熱門餐廳建議先看 <a href="/articles/japan-restaurant-reservation-tabelog-google-maps-guide-2026" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black font-bold">Tabelog 訂位與免踩雷攻略 →</a>。</li>
            <li><strong>「超商熱食＆清零錢」：</strong>想順便把口袋裡一堆 1 日圓花掉，超商自助結帳機最方便！可搭配 <a href="/articles/japan-convenience-store-hacks-2026" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black font-bold">日本超商隱藏神吃法＆結帳攻略 →</a> 一起存起來。</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'japan-hair-iron-cordless-flight-voltage-guide-2026',
    category: '行李圖解',
    title: '【2026-2027 離子夾＆吹風機帶去日本全攻略】無線離子夾「手提＆託運」全禁！日本 100V 電壓會燒壞 Dyson 嗎？機場安檢紅線一次看懂！',
    author: '黑白飛特派團隊',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027離子夾電捲棒吹風機帶去日本航空安檢與100V電壓規定攻略',
    badge: '安檢紅線必讀',
    excerpt: '飛日本最容易在機場安檢被當場沒收銷毀的東西，除了行動電源，第二名就是「無線充電式離子夾／電捲棒」！依日本國土交通省航空規定，內建不可拆卸鋰電池的無線離子夾「禁止手提上機、也禁止放進託運行李」，從日本回台灣安檢抓超嚴！此外，台灣帶去的 110V Dyson 吹風機插上日本 100V 插座為什麼會閃紅燈不能吹？本篇幫你一次整理有線／無線離子夾安檢規定與日韓電壓實測！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            回程日本安檢抓超嚴
          </div>
          <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-amber-950">
            <Sparkles className="w-5 h-5 text-amber-700" />
            先看結論：帶整髮器／吹風機飛日本 3 條鐵則
          </h3>
          <ul className="space-y-2.5 text-sm md:text-base text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>電池不可拆的「無線離子夾／電捲棒」完全不能飛：</strong>不管放手提還是託運通通禁止！去程台灣安檢有時沒攔，但<strong>從日本回台灣（成田／關西／新千歲）100% 攔截沒收</strong>，千萬別抱僥倖心態。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>帶「有線插電式」最穩：</strong>只要有電線、無內建鋰電池的離子夾、電捲棒與吹風機，<strong>手提或託運都沒有限制</strong>（建議優先選標示 <code>100V–240V</code> 國際雙電壓款）。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>台灣買的 110V Dyson 吹風機別帶去日本：</strong>日本電壓只有 100V，高瓦數台灣版 Dyson 常會觸發低電壓保護直接<strong>閃紅燈無法啟動</strong>，而且日本商務飯店多半已經配有 Panasonic / ReFa / Salonia 吹風機。</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Plane className="w-6 h-6 text-black" />
          一、離子夾／電捲棒／吹風機：2026 航空安檢對照表
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">整髮電器類型</th>
                <th className="p-3 border border-black">手提上機</th>
                <th className="p-3 border border-black">託運行李</th>
                <th className="p-3 border border-black">實戰建議</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-red-50/40">
                <td className="p-3 font-bold">無線離子夾／電捲棒<br /><span className="text-xs font-normal text-red-700">內建「不可拆卸」鋰電池</span></td>
                <td className="p-3 font-bold text-red-700">❌ 禁止</td>
                <td className="p-3 font-bold text-red-700">❌ 禁止</td>
                <td className="p-3">日本國土交通省明文禁止攜帶（包含 Dyson Corrale 飛航鎖定也常在部分日本機場被拒，不建議賭）。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">無線離子夾<br /><span className="text-xs font-normal text-gray-500">電池「可完全拔下」且 ≤160Wh</span></td>
                <td className="p-3 text-emerald-800 font-bold">✅ 電池必須手提</td>
                <td className="p-3">✅ 拔掉電池後機身可託運</td>
                <td className="p-3">安檢時主動把拆下來的電池拿出來過 X 光，避免海關誤判整支沒收。</td>
              </tr>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">有線插電式離子夾／電捲棒<br /><span className="text-xs font-normal text-gray-500">支援 100V–240V 國際電壓</span></td>
                <td className="p-3 text-emerald-800 font-bold">✅ 可以</td>
                <td className="p-3 text-emerald-800 font-bold">✅ 可以</td>
                <td className="p-3"><strong>最推薦！</strong>無電池限制，放託運最省事，出發前確認機身標示 <code>100-240V</code> 即可（可參考 <a href="/go/hair-iron-gear" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-amber-900 hover:text-black font-bold">雙電壓有線離子夾＆防燙收納袋（蝦皮挑款） →</a>）。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">韓國、泰國買插頭注意<br /><span className="text-xs font-normal text-gray-500">日本 100V 兩孔扁插</span></td>
                <td className="p-3 text-emerald-800 font-bold">✅ 可以</td>
                <td className="p-3 text-emerald-800 font-bold">✅ 可以</td>
                <td className="p-3">日本插頭與台灣完全通用（兩孔扁腳），但韓國是 220V 兩圓腳，去韓國記得帶萬國轉接頭並看清楚是否支援 220V。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Zap className="w-6 h-6 text-black" />
          二、日本 100V vs 台灣 110V：到底會不會燒壞電器？
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">🔌 1. 台灣電器帶去日本：沒那麼熱或閃紅燈</div>
            <p className="text-gray-600 leading-relaxed">
              台灣標示單一電壓 <code>110V</code> 的傳統離子夾／吹風機帶去日本 <code>100V</code> 使用，通常不會馬上燒壞，但因為電壓略低，會出現<strong>升溫變慢、風力變小</strong>；而精密溫控的台灣版 Dyson 吹風機則常直接感測低壓保護而<strong>無法啟動</strong>。
            </p>
          </div>
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">⚠️ 2. 日本買電器帶回台灣：小心高功率跳電</div>
            <p className="text-gray-600 leading-relaxed">
              日本買回來的 <code>100V</code> 高功率發熱電器（吹風機、快煮鍋、水波爐）插在台灣 <code>110V</code>（實測常達 115V）插座長期使用，發熱元件容易過載減壽，詳細清單可看 <a href="/articles/japan-appliances-bring-back-taiwan-customs-guide-2026" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black font-bold">日本電器帶回台灣海關與電壓實測 →</a>。
            </p>
          </div>
        </div>

        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-red-800">
            <AlertTriangle className="w-5 h-5" />
            最常被現場沒收的 3 個地雷
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>「只帶去程沒事，回程被日本安檢丟掉」：</strong>日本機場 X 光對圓柱狀發熱金屬＋鋰電池非常敏感，平價 USB 無線玉米鬚夾／瀏海夾是近年被沒收冠軍。</li>
            <li><strong>「瓦斯／丁烷加熱式離子夾」一樣禁止：</strong>早期免插電的瓦斯罐加熱捲髮棒，依航空危險物品規範一樣<strong>嚴禁手提與託運</strong>。</li>
            <li><strong>「飯店浴室插座只有 1200W 上限」：</strong>在日本商務飯店同時插兩支高功率電器容易跳電，想順便檢查行動電源規定可看 <a href="/articles/japan-korea-powerbank-flight-rules-wh-chargespot-2026" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black font-bold">日韓行動電源 Wh 數值與託運安檢紅線 →</a>！</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'japan-onsen-sento-etiquette-tattoo-rules-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本溫泉＆錢湯避坑全攻略】毛巾能下水嗎？刺青怎麼辦、混浴年齡新制、150 日圓入湯稅與泡湯防暈地雷一次搞懂！',
    author: '黑白飛特派團隊',
    readTime: '9 分鐘',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本溫泉錢湯禮儀刺青遮蓋混浴年齡入湯稅避雷攻略',
    badge: '冬日泡湯必讀',
    excerpt: '冬天飛日本泡溫泉、住溫泉飯店或體驗在地錢湯，最怕一腳踏進去踩到當地人白眼的潛規則！小毛巾到底要放頭頂還是池邊？有小刺青一定不能泡嗎？帶小孩進男女湯的混浴年齡上限現在很多縣市已經降到 6 歲／120cm？還有吃飽喝啤酒馬上泡湯超危險的「熱休克」、以及退房多收的 150 日圓入湯稅！本篇把 2026 最新日本大浴場、傳統錢湯與私人湯屋禮儀一次整理好！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            泡湯別踩白眼雷
          </div>
          <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-amber-950">
            <Sparkles className="w-5 h-5 text-amber-700" />
            先看結論：日本泡湯 3 個最容易被誤會的規矩
          </h3>
          <ul className="space-y-2.5 text-sm md:text-base text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>小毛巾絕對不能泡進溫泉水裡：</strong>進浴池前必須先在淋浴區坐著沖洗乾淨；小毛巾可以<strong>摺好放在頭頂、池邊乾燥石頭上，或留在置物籃</strong>，千萬別拿去池裡搓澡或擰乾！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>小刺青不是完全沒救，但先看場所：</strong>傳統「公營錢湯（如東京澡堂）」大多允許刺青者入場；但多數「溫泉飯店大浴場」仍禁止外露刺青，需用 <a href="/go/onsen-gear" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-amber-900 hover:text-black font-bold">膚色防水遮蓋貼布／泡湯收納袋（蝦皮挑款） →</a>（僅限巴掌內大小）或直接預約「貸切風呂（私人湯屋）」。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>吃飽／喝酒別立刻下水，小心「熱休克」：</strong>日本冬天浴室與更衣室溫差大，飯後 1 小時內或飲酒後泡高溫湯容易血壓驟降頭暈，進池前先用溫水從腳底、手腳慢慢潑身體適應溫度。</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <BedDouble className="w-6 h-6 text-black" />
          一、溫泉飯店大浴場 vs 街邊錢湯 vs 貸切湯屋：差別一次看懂
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">泡湯類型</th>
                <th className="p-3 border border-black">費用＆毛巾備品</th>
                <th className="p-3 border border-black">刺青＆入湯稅重點</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">溫泉飯店大浴場<br /><span className="text-xs font-normal text-gray-500">箱根、河口湖、多美迎等</span></td>
                <td className="p-3">房客免費（少數需在房間拿大小毛巾帶去，務必先看房內說明）。</td>
                <td className="p-3">多數禁止刺青外露；入住或退房現場會另收<strong>每人每晚約 150 日圓「入湯稅」</strong>（不含在線上房價內）。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">街邊傳統錢湯<br /><span className="text-xs font-normal text-gray-500">東京、大阪在地澡堂</span></td>
                <td className="p-3">約 <strong>500～550 日圓</strong>（投幣買券），多數只提供熱水池／電氣浴，毛巾與洗沐需自備或現場加購（約 100～300 日圓）。</td>
                <td className="p-3 text-emerald-800 font-bold">多數錢湯對刺青友善（公眾浴場法規範），但仍以門口公告為準，免收飯店入湯稅。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">貸切風呂／私人湯屋<br /><span className="text-xs font-normal text-gray-500">情侶、親子、刺青族首選</span></td>
                <td className="p-3">計時制（約 45～60 分鐘 <strong>2,500～5,000 日圓</strong>，部分溫泉旅館房客免費預約）。</td>
                <td className="p-3"><strong>刺青完全不受限</strong>、全家人可一起泡不受混浴年齡限制；也可透過 <a href="/go/klook" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-orange-800 hover:text-black font-bold">Klook 預訂日歸溫泉／萬葉俱樂部門票 →</a> 省排隊。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <ShowerHead className="w-6 h-6 text-black" />
          二、日本泡湯最常踩的 4 個潛規則（90% 初次去都會搞錯）
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">🧼 1. 沖洗區一定要「坐著洗」</div>
            <p className="text-gray-600 leading-relaxed">
              日本浴場淋浴蓮蓬頭旁都會附小矮凳與水瓢。務必<strong>坐著沖洗</strong>，避免站著沖水把泡沫濺到旁邊正在洗澡的客人；洗完記得把矮凳與水瓢沖乾淨放回原位、蓮蓬頭掛好。
            </p>
          </div>
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">👧 2. 親子混浴年齡上限已收緊至 6 歲</div>
            <p className="text-gray-600 leading-relaxed">
              近年東京、京都、北海道等地陸續修訂條例，<strong>多數浴場已將可隨異性家長入場的年齡上限從 9～10 歲下修至「6 歲以下（未就學）」或「身高 120cm 以下」</strong>，帶國小生出遊務必先看門口標示或改約貸切湯屋。
            </p>
          </div>
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">👟 3. 拖鞋夾與置物櫃鑰匙手環</div>
            <p className="text-gray-600 leading-relaxed">
              進大浴場門口的「公用拖鞋」長得都一樣，非常容易被別人穿錯！建議用浴場提供的<strong>號碼夾子夾好自己的拖鞋</strong>，或記住置放格編號；更衣室置物櫃的鑰匙手環直接套在手腕或腳踝下水即可。
            </p>
          </div>
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">📱 4. 更衣室嚴禁滑手機＆長髮要盤起</div>
            <p className="text-gray-600 leading-relaxed">
              就算沒在拍照，在更衣室拿出手機滑也是大忌（避免誤會偷拍）；進池前長髮務必用髮圈綁高，不要讓髮尾飄進池水裡。泡完回房間前記得多喝水或來瓶冰牛奶補水分！
            </p>
          </div>
        </div>

        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-red-800">
            <AlertTriangle className="w-5 h-5" />
            出發泡湯前必看的 3 個避坑提醒
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>別穿著泳衣、內褲進傳統大浴場：</strong>除非標明「水着着用（穿泳衣區）」（如箱根小涌園ユネッサン），否則日本溫泉與錢湯一律全裸入浴（也禁止帶浴巾包身上進池）。</li>
            <li><strong>生理期或剛做完醫美／有傷口避免泡大眾池：</strong>除了衛生考量，高溫溫泉水也容易刺激傷口或引起不適，可改選房間內附設的半露天風呂（露天風呂付客室）。</li>
            <li><strong>冬天泡完湯走回車站別著涼：</strong>剛泡完身體微熱、毛孔全開，走出暖氣房吹冷風最容易感冒！建議搭配 <a href="/articles/japan-winter-outfit-layering-heattech-snow-gear-guide-2026" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black font-bold">日本冬天玉米式穿法＆防風外套指南 →</a>，也順便參考 <a href="/articles/tokyo-hakone-freepass-romancecar-owakudani-guide-2026" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black font-bold">東京箱根溫泉周遊券省錢路線 →</a>！</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'japan-winter-outfit-layering-heattech-snow-gear-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本冬天穿搭＆防寒裝備實測】去東京大阪／北海道別穿厚毛衣！玉米式穿法、雪地防滑鞋套與「室內暖氣熱到爆」避雷！',
    author: '黑白飛特派團隊',
    readTime: '10 分鐘',
    image: 'https://images.unsplash.com/photo-1542640244-7e672d6cef4e?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本冬天穿搭防寒裝備實測東京大阪北海道玉米式穿法雪地防滑避雷攻略',
    badge: '防寒免帶厚重',
    excerpt: '冬天去東京、大阪、首爾或北海道最常犯的錯誤，就是穿了一堆超厚高領毛衣跟發熱衣出門——結果室外 3 度剛剛好，一走進電車、百貨公司或居酒屋，暖氣直接開到 26 度，全身悶汗又脫不掉超痛苦！其實日韓冬天內行人一律採用「玉米式穿法（內層排汗薄長袖＋外層防風厚羽絨）」，進室內只要脫掉一件外套就涼爽，行李箱體積也直接少一半！本篇整理東京/關西 vs 北海道/韓國零下溫差穿法、雪地防滑鞋底對策與必備輕量防寒小物！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            別穿高領厚毛衣
          </div>
          <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Snowflake className="w-5 h-5 text-amber-700" />
            一句話先看懂：冬天飛日韓 3 大穿衣黃金鐵則
          </h4>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>改用「玉米式穿法」別穿「洋蔥式 4～5 層」：</strong>日韓電車、飯店與餐廳冬天暖氣極強（常達 24～27°C）！內層穿「輕薄長袖／圓領一般發熱衣」，外層直接套一件「防風長版羽絨或大衣」，進室內一秒脫外套最舒服，不會在百貨公司脫到滿手衣服。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>東京／大阪（3～10°C）千萬別穿「極暖/超極暖發熱衣」：</strong>都市逛街走路＋搭地鐵一直進出室內，穿極暖發熱衣流汗後走出室外吹冷風反而更容易感冒！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>厚外套與羽絨用「壓縮袋」打包省一半空間：</strong>出發前先用 <a href="/go/winter-gear" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-amber-900 hover:text-black font-bold">手捲式壓縮袋＆冬季防寒裝備（蝦皮挑款） →</a> 收納，才不會兩件外套就把 28 吋行李箱塞爆！</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Flame className="w-6 h-6 text-black" />
          一、東京／大阪 vs 北海道／首爾：冬天怎麼穿才對？
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">地區＆冬季氣溫</th>
                <th className="p-3 border border-black">上身玉米式搭配</th>
                <th className="p-3 border border-black">下身＆鞋子重點</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">東京 / 大阪 / 京都 / 福岡<br /><span className="text-xs font-normal text-gray-500">約 2°C ～ 11°C（乾冷）</span></td>
                <td className="p-3"><strong>內：</strong>一般款 Heattech 或純棉薄長袖<br /><strong>中：</strong>薄針織衫 / 大學 T<br /><strong>外：</strong>防風短羽絨或羊毛大衣</td>
                <td className="p-3">牛仔褲／寬褲即可（免穿發熱褲），搭配好走防潑水運動鞋＋中筒厚襪。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">北海道 / 東北 / 首爾<br /><span className="text-xs font-normal text-blue-700">約 -8°C ～ 2°C（會下雪）</span></td>
                <td className="p-3"><strong>內：</strong>中階或極暖發熱衣（忌不透氣）<br /><strong>中：</strong>抓絨刷毛或輕羽絨背心<br /><strong>外：</strong>防風防水長版羽絨（蓋過屁股）</td>
                <td className="p-3 font-bold text-red-700">發熱褲＋防風外褲；鞋子務必防潑水＋深紋止滑鞋底（或外掛冰爪）！</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Footprints className="w-6 h-6 text-black" />
          二、比冷更可怕的是「結冰滑倒」＆「乾燥靜電」！4 個必備救命小物
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">🥾 1. 簡易橡膠防滑冰爪（雪地必備）</div>
            <p className="text-gray-600 leading-relaxed">
              札幌、小樽或輕井澤融雪後的地面會變成透明「黑冰（Black Ice）」，穿一般球鞋或雪靴一樣會滑到四腳朝天！出發前在蝦皮或當地便利商店買一組 <a href="/go/winter-gear" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-amber-900 hover:text-black font-bold">可套鞋底的簡易防滑鞋套（點此挑款） →</a>，進室內前拆下來收進小袋子就好（切記：穿釘子冰爪踩進飯店大理石或木地板會滑倒且刮傷地板）。
            </p>
          </div>
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">🧣 2. 可拆式圍巾＋觸控防風手套＋毛帽</div>
            <p className="text-gray-600 leading-relaxed">
              日本冬天室外體感冷，90% 是因為「脖子、耳朵跟手指吹風」！帶這三樣小配件比穿三件毛衣更有用，進室內或電車一秒塞進包包，手機查 Google Maps 時不用脫手套手凍僵。
            </p>
          </div>
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">💧 3. 高保濕護唇膏＋護手霜＋靜電噴霧</div>
            <p className="text-gray-600 leading-relaxed">
              日本冬季濕度常低於 30%（飯店開暖氣更乾），每天摸金屬門把或拉行李箱拉桿都會被電到尖叫！睡前飯店房間記得放一條濕毛巾或開加濕器，護唇膏隨身帶。
            </p>
          </div>
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base">🔥 4. 貼式暖暖包別「直接貼」或進機場託運</div>
            <p className="text-gray-600 leading-relaxed">
              去北海道建議貼在「肩胛骨中間」或買「鞋墊式暖暖包」貼襪底；另外提醒：傳統鐵粉一次性暖暖包可手提也能託運（少量自用），但<strong>充電式鋰電池暖手寶只能手提隨身、嚴禁放進託運行李</strong>（出發前順手檢查：<a href="/articles/japan-korea-powerbank-flight-rules-wh-chargespot-2026" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black font-bold">日韓行動電源 Wh 數值與託運安檢紅線 →</a>）！
            </p>
          </div>
        </div>

        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-red-800">
            <AlertTriangle className="w-5 h-5" />
            冬天飛日韓穿衣絕對要避開的 3 個地雷
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>別穿「刷毛厚褲＋發熱褲」兩層去東京大阪：</strong>在戶外走 15 分鐘進百貨公司會熱到雙腿發癢冒汗，完全沒地方脫！</li>
            <li><strong>別在雪地穿「白色帆布鞋／網布慢跑鞋」：</strong>雪水融化滲進鞋面半小時整雙腳就濕透凍傷，務必噴防水噴霧或穿防水靴／Gore-Tex 鞋款。</li>
            <li><strong>大外套別全塞進 7kg 手提登機箱：</strong>搭廉航不想超重，出發與回程時把最厚重的外套直接穿在身上或掛在手臂上過登機門，能多省下 1.5～2 公斤行李額度（想只帶登機箱玩一週？看這篇 <a href="/articles/japan-hotel-coin-laundry-packing-7kg-guide-2026" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black font-bold">日本飯店投幣洗衣機＋7kg 輕裝打包攻略 →</a>）！</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'seoul-incheon-airport-arex-bus-night-transit-guide-2026',
    category: '票券攻略',
    title: '【2026-2027 首爾仁川機場進市區全攻略】AREX 直達車 vs 普通車 vs 機場巴士 6001/6015 實測！深夜紅眼班機回明洞弘大怎麼搭最省？',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027首爾仁川機場進市區AREX直達車機場巴士60016015深夜紅眼交通攻略',
    badge: '紅眼班機救星',
    excerpt: '飛韓國首爾仁川機場（ICN），下飛機後去弘大、明洞、東大門到底該搭「AREX 機場快線直達車」、「普通車」還是「機場巴士 6001 / 6015」？其實去弘大千萬別買 AREX 直達車（根本不停弘大，直接刷 T-money 或氣候同行卡搭普通車只要 ₩4,450 還免對號！）；帶 29 吋大行李住明洞、乙支路、東大門，直接搭機場巴士免爬地鐵樓梯最爽！本篇實測比較三大交通費用、停靠站、深夜 N6001/N6701 夜間巴士時刻與紅眼班機進市區解法！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            弘大別買直達車
          </div>
          <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Train className="w-5 h-5 text-amber-700" />
            一句話先看懂：仁川機場進首爾市區「不搭錯」口訣
          </h4>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>住「弘大入口」選 AREX 普通車：</strong>直達車<strong>不停弘大</strong>！搭一般「普通車（All Stop Train）」刷 T-money / <a href="/go/klook-wowpass" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black font-bold">WOWPASS（仁川機場領取預約） →</a> / 氣候同行卡，53 分鐘直達弘大只要約 <strong>₩4,450</strong>（台幣約 100 元），班次又超多！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>住「首爾站 / 需接轉 KTX」選 AREX 直達車：</strong>仁川機場 T1 43 分鐘／T2 51 分鐘直達首爾站不中停，全車對號座、有獨立大行李架，提前在 <a href="/go/klook-arex" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-orange-800 hover:text-black font-bold">Klook 線上買 AREX 優惠票 →</a> 比現場買更划算！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>住「明洞 / 乙支路 / 東大門 / 江南」選機場巴士 6001/6015/6002：</strong>韓國地鐵換線很多樓梯沒手扶梯！搭機場巴士上車司機幫你扛行李放車底，直接送到飯店門口（單程約 ₩17,000）。</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Coins className="w-6 h-6 text-black" />
          一、仁川機場（T1 / T2）進市區 3 大方式實測比較
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">交通工具</th>
                <th className="p-3 border border-black">參考車資＆時間</th>
                <th className="p-3 border border-black">停靠重點站</th>
                <th className="p-3 border border-black">優缺點實測</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">AREX 普通車<br /><span className="text-xs font-normal text-green-700">藍線・每站都停</span></td>
                <td className="p-3 font-bold text-green-700">約 ₩4,450～₩5,050<br />（53～66 分鐘）</td>
                <td className="p-3">金浦機場、數位媒體城、<strong>弘大入口</strong>、孔德、首爾站</td>
                <td className="p-3">最便宜！但像捷運橫排座位沒有專屬行李架，拿 29 吋大箱尖峰時段較擠。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">AREX 直達車<br /><span className="text-xs font-normal text-orange-700">橘線・對號快車</span></td>
                <td className="p-3 font-bold">約 ₩11,000（線上優惠約 NT$210～250）<br />（T1 43 分 / T2 51 分）</td>
                <td className="p-3"><strong>只停首爾站</strong>（中間完全不停！）</td>
                <td className="p-3">對號座超舒適＋有免費 Wi-Fi＆大行李架，回程還可在首爾站辦「市區預辦登機＋先託運行李」！</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">機場高級巴士<br /><span className="text-xs font-normal text-blue-700">6001 / 6015 / 6002</span></td>
                <td className="p-3 font-bold">約 ₩17,000<br />（65～90 分鐘）</td>
                <td className="p-3"><strong>6015</strong> 明洞・乙支路<br /><strong>6001</strong> 明洞・東大門<br /><strong>6002</strong> 弘大・新村・鐘路</td>
                <td className="p-3">大沙發座椅超好睡、行李放車腹免扛樓梯；唯一缺點是上下班時間進市區可能微塞車。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Moon className="w-6 h-6 text-black" />
          二、搭紅眼班機「凌晨降落仁川」怎麼回市區？
        </h3>
        <div className="p-5 bg-gray-50 sketch-border mb-8 space-y-3 text-sm text-gray-800 leading-relaxed">
          <p>
            AREX 地鐵末班車大約在 <strong>23:30～23:50</strong> 就收班了！如果你搭廉航紅眼班機在半夜 00:00～04:30 才出關，還有這 3 種解法：
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>1. 深夜機場巴士（N6000 / N6001 / N6701 / N6703）：</strong><br />專為紅眼旅客開的夜間巴士！其中 <strong>N6001</strong> 開往首爾站（部分班次可接市區），<strong>N6701</strong> 直達市廳／乙支路／東大門 DDP，票價同樣約 ₩17,000（部分路線需先在 T-money / 售票機／APP 購票）。</li>
            <li><strong>2. 機場 24 小時汗蒸幕 / 膠囊旅館（Spa On Air / Darakhyu）：</strong><br />凌晨 2 點進市區其實很多飯店也不能提前入住，直接在仁川機場 T1 B1 的「Spa On Air」或 T1/T2 膠囊旅館「閣樓休（Darakhyu）」洗澡補眠到早上 6 點，再搭首班 AREX 普通車進市區超省力！</li>
            <li><strong>3. 3～4 人同行直接預約機場專車接送：</strong><br />半夜出關累到不想等夜間巴士（1～2 小時才一班），3～4 人平分包車從仁川直達弘大或明洞飯店門口，半夜不塞車只要 50 分鐘就躺上床！</li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-black" />
          三、仁川機場搭車必避的 3 個新手地雷
        </h3>
        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>別刷「氣候同行卡」直接搭 AREX 去機場：</strong>氣候同行卡（Climate Card）<strong>可以使用於「市區 ➔ 仁川機場」的 AREX 普通車</strong>，但要注意過去部分外圍路段規範異動，且<strong>絕對不能拿來搭橘色 AREX 直達車</strong>，上車前務必確認閘門顏色（藍色普通車 vs 橘色直達車）！</li>
            <li><strong>T1（第一航廈）與 T2（第二航廈）別跑錯：</strong>大韓航空、真航空、華航在 T2；長榮、星宇、虎航、韓亞、濟州、德威、釜山航空在 T1。搭機場巴士或買 AREX 車票時航廈要選對。</li>
            <li><strong>機場巴士要先看「現金還是刷 T-money / 買票」：</strong>仁川機場出來在客運售票機或櫃檯買票劃位最穩，T-money 餘額不足 ₩17,000 會被司機請下車儲值；出發前建議先備好 <a href="/go/esim" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black font-bold">韓國上網 eSIM →</a>，在機場用 Naver Map 查巴士即時到站時間超準！</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'japan-restaurant-reservation-tabelog-google-maps-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本餐廳訂位不求人全攻略】不會講日文怎麼訂燒肉／居酒屋？Tabelog vs Google Maps 免費預約、日本手機號碼卡關與「No-show 扣款」防雷！',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本餐廳訂位不求人TabelogGoogleMaps預約燒肉居酒屋免日文防雷攻略',
    badge: '不會日文也能訂',
    excerpt: '去日本最崩潰的瞬間之一，就是冒著寒風排隊 1 小時才被店員告知「今晚預約已滿（予約で満席）」！其實現在根本不用會講日文打電話，也不用花冤枉錢找代訂：只要學會「Tabelog 中文版」、「Google Maps 一鍵訂位」與「HotPepper / AutoReserve 避坑」，30 秒就能用台灣門號或信箱訂到敘敘苑、利久牛舌、熱門燒肉與居酒屋！本篇實測比較日本四大免費訂位平台、破解「沒有日本手機門號怎麼填」、以及訂位放鳥（No-show）高額取消費地雷！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            免講日文 30 秒訂位
          </div>
          <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-amber-700" />
            一句話先看懂：日本餐廳線上訂位 3 大黃金原則
          </h4>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>首選「Google Maps 訂位」或「Tabelog（食べログ）」：</strong>全繁體中文介面、免手續費、即時確認位置！尤其是 Tabelog 2026 年繁中／英文預約系統已支援多數熱門燒肉與居酒屋。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>沒日本門號也能訂的秘密：</strong>遇上必須填日本電話的訂位表單，若系統不用收簡訊驗證（SMS），可填<strong>「入住飯店的電話號碼」</strong>並在備註寫明入住旅客姓名；需要驗證的則改用 Tabelog 繁中版或 <a href="/go/klook" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-orange-800 hover:text-black font-bold">Klook 餐廳訂位 / 美食餐券 →</a>！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>千萬別放鳥（No-show）或臨時少人：</strong>日本許多中高價餐廳會綁定信用卡預授權，當天沒到或未提前取消會直接扣<strong>全額套餐費或每人 ¥3,000～¥10,000 違約金</strong>！</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Smartphone className="w-6 h-6 text-black" />
          一、日本 4 大線上訂位平台實測比較（免會日文）
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">平台名稱</th>
                <th className="p-3 border border-black">語言與門檻</th>
                <th className="p-3 border border-black">手續費</th>
                <th className="p-3 border border-black">最適合訂什麼餐廳＆避雷提醒</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">Google Maps<br /><span className="text-xs font-normal text-green-700">直接點「預訂」</span></td>
                <td className="p-3">全中文介面<br />只需 Google 帳號＋台灣電話/信箱</td>
                <td className="p-3 font-bold text-green-700">免費（$0）</td>
                <td className="p-3">最無腦！實際會串接 Tabelog / HotPepper / ぐるなび，一分鐘完成訂位並自動寫入行事曆。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">Tabelog（食べログ）<br /><span className="text-xs font-normal text-amber-700">日本最大美食網</span></td>
                <td className="p-3">有繁體中文版<br />部分名店需收取系統使用費（約 ¥440/人）</td>
                <td className="p-3">免費～¥440/人<br /><span className="text-xs font-normal text-gray-500">（外國人預約系統）</span></td>
                <td className="p-3"><strong>燒肉、壽喜燒、居酒屋、百名店數量最多！</strong>建議優先看「席のみ予約（僅訂位）」就不用先被綁死套餐。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">Klook 美食預訂<br /><span className="text-xs font-normal text-orange-700">中文＋台幣結帳</span></td>
                <td className="p-3">全中文客服<br />免日本門號、免煩惱溝通</td>
                <td className="p-3">含於餐券/預約費內</td>
                <td className="p-3">適合<strong>敘敘苑、蟹道樂、高級和牛/懷石料理</strong>等搶手名店，買好套餐直接給 QR Code 報到！<br /><a href="/go/klook" target="_blank" rel="noopener noreferrer" className="underline text-orange-700 font-bold">查看 Klook 日本人氣餐廳預約 →</a></td>
              </tr>
              <tr>
                <td className="p-3 font-bold">TableCheck / OMAKASE</td>
                <td className="p-3">英文 / 繁中<br />多數需綁信用卡預授權</td>
                <td className="p-3">依店家而定（約 ¥0～¥390）</td>
                <td className="p-3"><strong>高級壽司、板前料理、米其林餐廳</strong>專用，務必看清楚取消期限（常為 48～72 小時前）。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-black" />
          二、訂位填表必看！台灣人最常卡關的 3 個問題
        </h3>
        <div className="p-5 bg-gray-50 sketch-border mb-8 space-y-3 text-sm text-gray-800 leading-relaxed">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>1. 日文片假名（フリガナ / カナ）名字怎麼填？</strong><br />如果用日文版網頁訂位，系統會要求填「全形片假名」。只要用 Google 搜「中文轉片假名（Name變換君）」，把你的護照英文名或中文翻成片假名貼進去（例如 <code>ワン</code>）即可過關，到現場給店員看訂位確認信的英文姓名或預約編號就好。</li>
            <li><strong>2. 只有支援電話訂位的名店怎麼辦？</strong><br />部分老字號燒肉店沒有網路訂位，這時可<strong>請入住的日本飯店櫃檯人員幫忙打電話預約</strong>（尤其有附禮賓服務的中高階飯店），或者使用信用卡秘書服務（如 Visa / Mastercard 御璽卡白金秘書）免費代訂！</li>
            <li><strong>3. 到現場連上網出示預約畫面：</strong><br />很多餐廳門口確認預約信時需要即時載入網頁或 Email 憑證，記得手機先裝好穩定的 <a href="/go/esim-jp" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black font-bold">JOYTEL 日本吃到飽 eSIM →</a>，別在地下室居酒屋門口轉圈圈找不到確認信。</li>
          </ul>
        </div>

        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-red-800">
            <AlertTriangle className="w-5 h-5" />
            千萬別踩！日本餐廳訂位 3 個高機率扣款地雷
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>訂位時間遲到超過 15 分鐘：</strong>日本餐廳非常準時，遲到 15 分鐘未主動致電告知，系統會直接視為 No-show 取消座位並扣取違約金。</li>
            <li><strong>同時段多訂兩家「先佔位」忘記取消：</strong>若行程改變，務必在規定截止前（通常 1～3 天前）從確認信裡的取消連結點選「キャンセル（Cancel）」，否則不僅被扣信用卡費，還會讓該門號或帳號被黑名單。</li>
            <li><strong>別把「幾歲小孩」漏算進人數：</strong>日本居酒屋與燒肉店大多依人頭算座位甚至有「お通し（小菜費）」，帶嬰幼兒或兒童務必在訂位時如實填入人數並勾選兒童需求。</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'japan-taxi-go-app-uber-comparison-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本叫計程車實測攻略】GO App vs Uber 誰比較便宜？3～4 人短程分攤竟然比地鐵划算！預約手續費與「上車地點別亂設」避雷！',
    author: '黑白飛特派團隊',
    readTime: '10 分鐘',
    image: 'https://images.unsplash.com/photo-1554797589-7241bb691973?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本叫計程車攻略GOAppUber比較車資分攤夜間加成避雷指南',
    badge: '3人分攤超省',
    excerpt: '很多人以為去日本搭計程車一定貴到爆，其實這是 10 年前的舊觀念！在東京、大阪、京都短程 2～3 公里內（例如逛完百貨拿滿戰利品、帶長輩小孩回飯店），跳錶往往只要 ¥900～¥1,300（台幣 200 多元），如果 3～4 個人平分，每個人只要台幣 60～70 元，比轉兩趟地鐵還便宜又不用爬樓梯！本篇實測比較日本兩大叫車 App「GO」vs「Uber」誰車最多、台灣門號註冊限制、手配料（派車費）怎麼算，以及日本計程車「禁止路邊亂停」與自動開門避雷！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            人均 NT$60 免爬樓梯
          </div>
          <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Car className="w-5 h-5 text-amber-700" />
            一句話先看懂：日本叫計程車 3 大省錢與避雷真相
          </h4>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>3～4 人短程移動比地鐵還便宜：</strong>東京市區起跳 ¥500（約 1.096 km）、大阪起跳約 ¥500～¥600。2.5 公里短程總車資約 <strong>¥1,000～¥1,300</strong>，4 個人平分每人只要台幣 55～70 元，直接從超市或百貨門口坐回飯店！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>叫車雙雄「GO App」車最多、「Uber」免台灣收簡訊最順：</strong>日本本地龍頭 <strong>GO（舊 JapanTaxi）</strong> 叫車速度最快；但若怕在台灣沒先開漫遊收不到簡訊驗證碼，直接用台灣原本裝好的 <strong>Uber App</strong> 也能在東京/大阪/京都叫到合作計程車，還常有新戶折價券！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>一定要有穩定網路才能街邊叫車：</strong>在地下街出口或巷弄定位上車點極吃定位精準度，建議手機先備好高速 <a href="/go/esim-jp" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black font-bold">JOYTEL 日本吃到飽 eSIM →</a>，免怕路邊卡住叫不到車。</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Smartphone className="w-6 h-6 text-black" />
          一、日本叫車「GO App」vs「Uber」vs「路邊攔車」實測比較
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">叫車方式</th>
                <th className="p-3 border border-black">派車範圍與速度</th>
                <th className="p-3 border border-black">額外費用 / 優惠</th>
                <th className="p-3 border border-black">實測建議與限制</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">GO App<br /><span className="text-xs font-normal text-amber-700">日本市佔第一</span></td>
                <td className="p-3 font-bold text-green-700">全日本覆蓋最廣、1～3 分鐘就有車</td>
                <td className="p-3">部分地區加收 App 手配料 ¥100～¥500（依車行迎車費而定）</td>
                <td className="p-3">支援台灣手機門號註冊＋Apple Pay / 信用卡綁定，但<strong>建議在台灣出發前先註冊綁卡完成</strong>，到日本直接叫。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">Uber<br /><span className="text-xs font-normal text-blue-700">台灣直接能用</span></td>
                <td className="p-3">東京、大阪、京都、札幌、沖繩等主要城市皆可叫</td>
                <td className="p-3">有時有乘車折扣券，亦會計入迎車費</td>
                <td className="p-3"><strong>免重載 App、介面全中文</strong>，派來的其實就是日本合法計程車；二線鄉下城市車較少。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">路邊招手 / 計程車招呼站</td>
                <td className="p-3">大車站出口、百貨門口隨時有排班</td>
                <td className="p-3 font-bold text-green-700">免「迎車費」與 App 手配料（最省！）</td>
                <td className="p-3">車頭燈亮紅字「<strong>空車</strong>」才能攔；若在車站門口，務必走到「タクシー乗り場（計程車乘車處）」排隊。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Coins className="w-6 h-6 text-black" />
          二、日本搭計程車什麼時候最划算？（3 個必搭黃金場景）
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 sketch-border bg-white">
            <div className="font-bold text-base mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-600" />
              1. 飯店⇄車站（有大行李）
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              從東京車站／京都車站／博多站搭到 2 公里內的飯店，4 個人帶 4 個行李箱直接攔一台大車（或叫兩台一般車），免拖行李在地下鐵找無障礙電梯！
            </p>
          </div>
          <div className="p-4 sketch-border bg-white">
            <div className="font-bold text-base mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-700" />
              2. 帶長輩或小孩走不動時
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              京都清水寺、嵐山或東京明治神宮逛完腳快斷掉，若剛好 3～4 人同行，地鐵一個人也要 ¥210～¥280（4 人就 ¥1,000），直接搭計程車送到餐廳門口價錢幾乎一樣！
            </p>
          </div>
          <div className="p-4 sketch-border bg-white">
            <div className="font-bold text-base mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              3. 超市 / 唐吉訶德買爆後
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              晚上去 Lopia、OK Store 或唐吉訶德掃了一大袋草莓、泡麵與飲料，花 ¥1,000 直接把戰利品塞進後車廂送回飯店，爽度滿分。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-black" />
          三、日本搭計程車一定要知道的 4 個潛規則（別被司機拒載）
        </h3>
        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-800 leading-relaxed">
            <li><strong>左後車門是「全自動開關」，千萬別自己硬拉硬關：</strong>日本計程車駕駛座會控制左後門自動開啟與關閉，乘客只要站著等門開就好，下車也不要伸手去甩車門，會把自動門機構弄壞！</li>
            <li><strong>「上車點」別設在大路口紅綠燈或禁止臨停區：</strong>用 GO 或 Uber 叫車時，把大頭針插在<strong>「大馬路旁的巷口、便利商店門口或飯店車道」</strong>，避免司機不能停靠被開罰單而直接取消你的訂單。</li>
            <li><strong>深夜 22:00～清晨 05:00 會加收 20% 夜間加成：</strong>晚上十點後跳錶速度會變快 2 成，長距離移動要注意時間。</li>
            <li><strong>「迎車費（お迎え料金）」怎麼看：</strong>透過 App 叫車除了原本跳錶費外，常會加上 ¥300～¥500 迎車費（加上部分 App 服務費）；如果是大馬路邊看得到空車，<strong>直接路邊招手最省錢</strong>！</li>
            <li><strong>4 人以上從機場直奔飯店別直接跳錶：</strong>成田／關西機場距離市區遠，跳錶常破 ¥25,000～¥30,000；若帶長輩小孩或大箱子不想轉電車，建議提前預訂 <a href="/go/klook-transfer" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-orange-800 hover:text-black font-bold">Klook 日本機場專車接送（固定價免怕塞車跳錶） →</a>。</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'tokyo-shibuya-sky-teamlab-tickets-sunset-guide-2026',
    category: '票券攻略',
    title: '【2026-2027 東京兩大搶票神級景點】SHIBUYA SKY 日落場 vs teamLab 怎麼搶？現場買不到票、帽子置物櫃＆下雨關閉退改全攻略！',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027東京SHIBUYASKY日落場teamLabPlanetsBorderless搶票攻略避坑指南',
    badge: '日落搶票神招',
    excerpt: '去東京自由行最常發生的後悔清單第一名，就是到現場才發現「SHIBUYA SKY」跟「teamLab」當日票早就賣光，只能站在樓下乾瞪眼！尤其 SHIBUYA SKY 傍晚 16:00～17:30 的「日落黃金時段」，開賣當天 10 分鐘內就會秒殺；teamLab 則分豐洲 Planets（涉水赤腳版）與麻布台 Borderless（無界光影版），穿錯衣服或沒帶防水袋超尷尬！本篇完整拆解開賣時間、日落時段抓法、SHIBUYA SKY 頂樓強制寄物規定，以及遇到下雨停飛能不能退票！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            現場買不到票
          </div>
          <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Ticket className="w-5 h-5 text-amber-700" />
            一句話先看懂：SHIBUYA SKY &amp; teamLab 搶票 3 大鐵則
          </h4>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>SHIBUYA SKY 日落時段提前 2 週（14 天前）開搶：</strong>2026 年起 SHIBUYA SKY 官網與 Klook 僅開放<strong>14 天前</strong>購票（日本時間 00:00 / 台灣時間 23:00 釋票），想看夕陽＋夜景請搶「日落前 40 分鐘」入場場次！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>teamLab 兩館別跑錯：</strong>「<strong>豊洲 Planets</strong>」會赤腳踩進及膝水池（<strong>別穿長裙、緊身牛仔褲</strong>）；「<strong>麻布台之丘 Borderless</strong>」全乾地免脫鞋、看得到東京鐵塔，適合穿美美拍照！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>兩者皆建議在 <a href="/go/klook-shibuya" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-orange-800 hover:text-black font-bold">Klook 線上預訂 SHIBUYA SKY 日落場電子票 →</a>：</strong>支援台幣結帳、繁體中文選場次與手機 QR Code 直接掃描入場，不必擔心日本官網刷台灣信用卡被擋！</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Clock className="w-6 h-6 text-black" />
          一、SHIBUYA SKY 日落場怎麼抓時間才完美？（季節時間表）
        </h3>
        <p className="mb-4 text-gray-700 leading-relaxed">
          SHIBUYA SKY 入場有嚴格的「20 分鐘梯次限制」，但<strong>進場後不限停留時間</strong>！想一次拍到「白天富士山遠景 ➔ 金黃夕陽 ➔ 藍色魔幻時刻 ➔ 東京百萬夜景」，進場時間要抓在<strong>「日落前 40～60 分鐘」</strong>（因排隊搭電梯與寄放包包約需 15～20 分鐘）：
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">前往季節</th>
                <th className="p-3 border border-black">東京大概日落時間</th>
                <th className="p-3 border border-black">最推薦搶購的入場場次</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">冬季（11 月～2 月）</td>
                <td className="p-3">約 16:30 ～ 17:15</td>
                <td className="p-3 font-bold text-orange-800">15:40 ～ 16:20 場次（空氣最清澈、最容易看到富士山！）</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">春秋（3～5 月、9～10 月）</td>
                <td className="p-3">約 17:30 ～ 18:30</td>
                <td className="p-3 font-bold text-orange-800">16:40 ～ 17:40 場次</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">夏季（6 月～8 月）</td>
                <td className="p-3">約 18:30 ～ 19:00</td>
                <td className="p-3 font-bold text-orange-800">17:40 ～ 18:20 場次</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-black" />
          二、teamLab Planets（豐洲）vs Borderless（麻布台）怎麼選？
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">比較項目</th>
                <th className="p-3 border border-black">teamLab Planets（豐洲）</th>
                <th className="p-3 border border-black">teamLab Borderless（麻布台之丘）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">展覽最大特色</td>
                <td className="p-3">赤腳涉水走在錦鯉光影水池、巨大蘭花漂浮空間，體感互動最強。</td>
                <td className="p-3">沒有地圖的無界美術館，作品會在房間之間流動，視覺華麗好拍。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">穿搭禁忌</td>
                <td className="p-3 font-bold text-red-700">地板多鏡面＋水深到小腿肚！嚴禁穿短裙、不易捲起的緊身褲。</td>
                <td className="p-3 font-bold text-green-700">免脫鞋、不濕腳，只有部分鏡面地板建議穿褲裝或長裙。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">周邊順遊</td>
                <td className="p-3">豐洲市場吃海鮮、台場購物逛街。</td>
                <td className="p-3">麻布台之丘免費景觀層、步行可拍東京鐵塔。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Umbrella className="w-6 h-6 text-black" />
          三、SHIBUYA SKY 上頂樓前必知的 3 個嚴格規定＆下雨對策
        </h3>
        <div className="p-5 bg-gray-50 sketch-border mb-8 space-y-3 text-sm text-gray-800 leading-relaxed">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>「包包、帽子、自拍棒、飲料」全部不准帶上頂樓露天區：</strong>為了防止 229 公尺高空強風吹落物品砸傷路人，46 樓設有投幣退還式置物櫃（需準備 <strong>¥100 硬幣</strong>，取物會退還）。只允許帶「手機、有背帶或放口袋的相機」，且<strong>手機沒掛繩不能靠在最外側玻璃欄杆拍</strong>！</li>
            <li><strong>沒搶到日落票怎麼辦？買「早上 10:00～11:00」或「晚上 19:40 後」：</strong>白天場順光拍富士山超清楚，晚上 8 點後看整片渋谷十字路口夜景人潮少一半，在手扶梯拍照也不用排隊 30 分鐘！</li>
            <li><strong>下雨或強風關閉露天頂樓能退票嗎？</strong>如果因為天氣惡劣導致「屋頂露天展望台（SKY STAGE）」全面關閉，但室內層（46 樓 SKY GALLERY）仍開放，通常可依購買平台規定申請改期或部分/全額處理（請務必出發前看清楚所購票券方案的取消條款；建議等天氣預報穩定再或選可免費改期方案）。</li>
          </ul>
        </div>

        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-red-800">
            <AlertTriangle className="w-5 h-5" />
            東京搶票最後提醒：別在 100% 沒票時跑去現場排
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>當日現場櫃檯幾乎沒票：</strong>SHIBUYA SKY 只要線上售罄，現場就會直接立牌「Sold Out」，排隊也沒票可買，千萬別賭運氣。</li>
            <li><strong>遲到超過梯次時間會進不去：</strong>無論是 SHIBUYA SKY 還是 teamLab，旺季若遲到超過指定入場區間（例如 SHIBUYA SKY 規定入場時段 20 分鐘內），工作人員有權拒絕入場，請提早 15 分鐘抵達渋谷 Scramble Square 14 樓電梯口。</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'japan-airport-express-skyliner-nex-haruka-nankai-guide-2026',
    category: '票券攻略',
    title: '【2026-2027 日本機場鐵路直達終極比較】成田 Skyliner vs N’EX、關西 HARUKA vs 南海電鐵誰最快最省？QR Code 免排隊進站與劃位避雷！',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本機場鐵路比較成田SkylinerNEX關西HARUKA南海電鐵QRCode進站攻略',
    badge: '第100篇里程碑',
    excerpt: '飛東京成田或大阪關西機場，下飛機最怕在售票機前排隊 40 分鐘才發現買錯車票、多花冤枉錢！其實只要記住「住哪一區就搭哪一條」：東京住上野/淺草選京成 Skyliner（36 分鐘進日暮里）、住新宿/東京車站選 N’EX 成田特快；關西去京都/新大阪直衝 JR HARUKA（免排人工櫃檯直接刷 QR Code 或自動機領票）、住難波心齋橋選南海電鐵 Rapi:t！本篇實測比較四大機場特急票價、時間、行李放置與現場掃碼免排隊撇步！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            下飛機 3 分鐘直接上車
          </div>
          <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Train className="w-5 h-5 text-amber-700" />
            一句話先看懂：東京・關西機場快線不買錯黃金公式
          </h4>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>飛東京成田（NRT）：</strong>住「上野、日暮里、淺草」選 <strong>京成 Skyliner</strong>（36～41 分鐘最快最省）；住「東京車站、新宿、澀谷、品川、橫濱」選 <strong>JR N’EX 成田特快</strong>（直達免轉乘）。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>飛大阪關西（KIX）：</strong>去「天王寺、新大阪、京都」唯一推薦 <a href="/go/klook-haruka" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-orange-800 hover:text-black font-bold">JR HARUKA 關空特急（線上買免排人工櫃檯） →</a>；住「難波、心齋橋、道頓堀」選 <strong>南海電鐵 Rapi:t</strong>（直達南海難波站）。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>現場買最虧、線上買最快：</strong>不論 Skyliner、HARUKA 還是 Rapi:t，<strong>在 Klook 提前用外國人優惠買</strong>，價格比現場原價便宜約 10%～30%，而且不用在綠窗口排到天荒地老！</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Clock className="w-6 h-6 text-black" />
          一、東京成田機場（NRT）：Skyliner vs N’EX 終極比較
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">比較項目</th>
                <th className="p-3 border border-black">京成電鐵 Skyliner</th>
                <th className="p-3 border border-black">JR N’EX 成田特快</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">直達終點＆時間</td>
                <td className="p-3 font-bold text-green-700">日暮里 36 分 / 京成上野 41 分</td>
                <td className="p-3">東京車站 53 分 / 品川・新宿約 75～85 分</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">參考票價（線上優惠）</td>
                <td className="p-3 font-bold">單程約 ¥2,300～¥2,580<br /><span className="text-xs font-normal text-gray-500">（搭配地鐵 24/48/72H 套票更划算）</span></td>
                <td className="p-3">單程 ¥3,070 起<br /><span className="text-xs font-normal text-gray-500">（買外國人「東京去回車票」來回 ¥5,000 最省）</span></td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">行李放置＆座位</td>
                <td className="p-3">全車對號座，車廂連結處有寬敞大型行李架。</td>
                <td className="p-3">全車指定席、行李架附密碼鎖，座位較寬敞。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">最適合誰</td>
                <td className="p-3">住上野、淺草、押上（晴空塔）或想轉山手線去池袋的人。</td>
                <td className="p-3">住新宿、澀谷、東京車站、橫濱且帶 29 吋大行李不想在車站轉車的人。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Ticket className="w-6 h-6 text-black" />
          二、大阪關西機場（KIX）：HARUKA vs 南海電鐵 Rapi:t 怎麼選？
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">比較項目</th>
                <th className="p-3 border border-black">JR 關空特急 HARUKA</th>
                <th className="p-3 border border-black">南海電鐵 Rapi:t</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">直達站點＆時間</td>
                <td className="p-3 font-bold text-orange-800">天王寺 35 分 / 大阪(梅田) 47 分 / 新大阪 50 分 / 京都 80 分</td>
                <td className="p-3 font-bold text-indigo-800">天下茶屋 34 分 / 新今宮 36 分 / 南海難波 38 分</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">線上優惠票價</td>
                <td className="p-3 font-bold text-green-700">外國人優惠約 ¥1,300～¥2,200 起（比現場原價省近一半！）</td>
                <td className="p-3">線上優惠約 ¥1,100～¥1,350 起</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">進站方式（重要！）</td>
                <td className="p-3">支援 <strong>Klook 買好直接 QR Code 感應進站</strong>（或綠色機台掃護照領票），完全免排人工窗口！</td>
                <td className="p-3">線上買好憑 QR Code 至南海電鐵專用掃碼機／窗口換車票進站。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">誰不要搭錯？</td>
                <td className="p-3"><strong>去京都／梅田／天王寺</strong>選這台！<br /><a href="/go/klook-haruka" target="_blank" rel="noopener noreferrer" className="underline text-orange-700 font-bold">立即看 HARUKA 優惠票 →</a></td>
                <td className="p-3"><strong>住難波／心齋橋／道頓堀</strong>選這台！千萬別搭去新大阪再轉地鐵，會多繞半小時。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <QrCode className="w-6 h-6 text-black" />
          三、內行人才知道的 3 個機場搭車省時間密技
        </h3>
        <div className="p-5 bg-gray-50 sketch-border mb-8 space-y-3 text-sm text-gray-800 leading-relaxed">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>別去排 JR 綠色人工櫃檯（みどりの窓口）：</strong>關西機場與成田機場的 JR 人工櫃檯常常大排長龍 40～60 分鐘！現在買 <a href="/go/klook-haruka" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-orange-800 hover:text-black font-bold">HARUKA 電子票</a> 可以直接在手機選好班次劃位，或用白色「WEST QR」專用閘門掃碼進站，下飛機拿完行李 5 分鐘內就坐上車了！</li>
            <li><strong>Skyliner 下飛機在行李轉盤旁就能先上網買：</strong>班機延誤怕趕不上固定班次？其實在等行李時連上 <a href="/go/esim-jp" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black font-bold">日本 eSIM</a> 打開 Klook 下單即可，拿到憑證再去「Skyliner 自動售票機」掃 QR Code 就能直接選最近一班車的座位。</li>
            <li><strong>東京 N’EX 來回票「14 天內有效」超省：</strong>如果你去東京超過 5 天、住新宿或東京車站且來回都搭 N’EX，直接買外國人限定「N’EX 東京去回車票（¥5,000）」，單程只要 ¥2,500，比單買兩張省下超過 ¥1,100！</li>
          </ul>
        </div>

        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-red-800">
            <AlertTriangle className="w-5 h-5" />
            機場鐵路最容易踩的 3 個冤枉錢地雷
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>只刷 Suica / ICOCA 直接進站坐特急：</strong>特急列車（Skyliner、N’EX、HARUKA、Rapi:t）除了基本車資外<strong>還需要另購「特急券（指定席券）」</strong>！只刷 IC 卡上車會被車長當場補收原價特急費（還可能沒位子坐）。</li>
            <li><strong>紅眼／深夜班機沒查末班車時間：</strong>這 4 條機場快線末班車多在 <strong>22:30～23:10</strong> 之間，若搭深夜紅眼班機降落，請改搭深夜利木津巴士或先預約機場接送。</li>
            <li><strong>HARUKA 買錯區間站點：</strong>買優惠票時要選對下車區域（「天王寺」、「大阪・新大阪」與「京都」票價不同），坐過站補票會以原價計算。</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'japan-hotel-coin-laundry-packing-7kg-guide-2026',
    category: '行李圖解',
    title: '【2026-2027 日本自助洗衣全攻略】玩 7 天只帶 3 套衣服免買託運！飯店洗烘衣機 vs 街邊 Coin Laundry 實測、日文按鈕圖解與不烘縮水避雷！',
    author: '黑白飛特派團隊',
    readTime: '10 分鐘',
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本自助洗衣飯店投幣洗衣機CoinLaundry日文按鈕圖解省行李託運攻略',
    badge: '7kg免託運神招',
    excerpt: '搭廉航飛日本不想多花 NT$ 2,500～3,500 買來回託運行李？其實日本幾乎所有商務飯店（東橫INN、APA、Dormy Inn、相鐵）與街邊巷口都有超乾淨的投幣式自助洗烘衣機（Coin Laundry）！只要帶 3 天份換洗衣物，花 ¥400～¥600 洗＋烘 1 小時直接穿出門，不僅行李箱空出大半空間塞戰利品，回國還不用洗一大堆臭衣服！本篇一次教你看懂日本洗烘機日文按鈕、自動投入洗劑判定、房間電視看剩餘時間密技，以及防縮水＆防被拿走避雷！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            省下 NT$3,000 託運費
          </div>
          <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-amber-700" />
            一句話先看懂：日本自助洗衣 3 大省錢省力真相
          </h4>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>只帶 3 套衣服＋善用洗烘，7 天行程照樣輕裝 7kg 出門：</strong>冬天大衣外套重複穿，貼身衣物與上衣每 3 天洗一次，省下的行李空間全部拿來裝日本藥妝與零食！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>多數新式機台「洗劑自動投入」免自己買：</strong>現代連鎖飯店（如東橫INN、Dormy Inn、三井花園、相鐵 Fresa Inn）與 24H 街邊 Coin Laundry 多已內建自動加洗劑功能，投幣按下就開始，不必特地買大罐洗衣精。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>街邊 24H「Coin Laundry」烘衣火力完勝飯店：</strong>如果帶比較厚的帽 T 或牛仔褲，巷口大型獨立自助洗衣店（¥100 烘 8～10 分鐘）比飯店小型機更容易一次全乾！</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Building className="w-6 h-6 text-black" />
          一、飯店洗衣機 vs 街邊 Coin Laundry 怎麼選？
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">比較項目</th>
                <th className="p-3 border border-black">商務飯店投幣洗衣機</th>
                <th className="p-3 border border-black">街邊 24H Coin Laundry</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">參考價格</td>
                <td className="p-3">洗衣 ¥300～¥400<br />烘衣 ¥100 / 30 分鐘（或洗脫烘一體 ¥500～¥600）</td>
                <td className="p-3">洗脫烘一體中型機約 ¥700～¥1,000<br />單獨大型烘乾機 ¥100 / 8～10 分鐘</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">最大優點</td>
                <td className="p-3 font-bold text-green-700">穿著睡衣搭電梯就能洗！部分飯店還能從房間電視看「剩餘幾分鐘」＆「哪台空著」。</td>
                <td className="p-3 font-bold text-blue-700">工業級瓦斯烘衣機火力超猛，厚帽 T、羽絨衣、全家四天份衣物 30 分鐘徹底烘乾！</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">常見痛點</td>
                <td className="p-3">晚上 21:00～23:00 尖峰時段常排滿；小台烘衣機烘 30 分鐘領口袖口常還微濕。</td>
                <td className="p-3">需走去附近巷口（Google Maps 搜「コインランドリー」即找得到），且多為純日文或簡圖介面。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">推薦對象</td>
                <td className="p-3">1～2 人輕裝旅遊、只洗貼身衣物與薄上衣</td>
                <td className="p-3">親子家庭 3～4 人、冬天厚衣物、飯店機台全滿時</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-black" />
          二、日本投幣洗衣機「日文按鈕＆功能」秒懂對照表
        </h3>
        <p className="mb-4 text-gray-700 leading-relaxed">
          面對全機日文面板不用慌！只要認得下面這幾個核心漢字與假名，10 秒就能操作完成：
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base border-b border-dashed border-gray-300 pb-1">
              🧼 常見行程模式（コース）
            </div>
            <p><strong>• 洗濯＋乾燥（標準）：</strong>全自動「洗＋脫＋烘」，最省事（約 100～120 分鐘）。</p>
            <p><strong>• 洗濯のみ：</strong>只洗脫不烘（約 35 分鐘），怕縮水的衣服選這個，回房開除濕機/冷氣吹一晚就乾。</p>
            <p><strong>• 乾燥のみ：</strong>純烘衣（通常 ¥100 可烘 10～30 分鐘）。</p>
            <p><strong>• 槽洗浄 / ドラム洗浄：</strong>「免費洗淨洗衣槽」按鈕！投幣前按一次會先沖洗滾筒 1～2 分鐘再放衣服，潔癖族必用！</p>
          </div>
          <div className="p-4 sketch-border bg-white space-y-2 text-sm">
            <div className="font-bold text-base border-b border-dashed border-gray-300 pb-1">
              🔐 密碼鎖與洗劑（暗証番号・洗剤）
            </div>
            <p><strong>• 洗剤自動投入：</strong>表示機器會自己加洗衣精與柔軟精，<strong>千萬不要自己再倒洗衣粉</strong>，會滿出泡泡！</p>
            <p><strong>• 暗証番号（あんしょうばんごう）：</strong>飯店滾筒機常見的 4 位數取衣密碼鎖！設定好密碼才不會被下一個急著洗的人打開拿出來。</p>
            <p><strong>• 両替機（りょうがえき）：</strong>兌幣機，只收 ¥1,000 鈔票換 ¥100 硬幣（部分新機已支援 Suica/PayPay）。</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Clock className="w-6 h-6 text-black" />
          三、內行人私藏 3 招：洗得更乾淨、不怕縮水又不浪費時間
        </h3>
        <div className="p-5 bg-gray-50 sketch-border mb-8 space-y-3 text-sm text-gray-800 leading-relaxed">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>先用房間電視看「ランドリー使用状況」：</strong>像 APA、Dormy Inn、東橫INN 等多數分店，打開房間電視首頁就能即時看到「幾號機還要幾分鐘完成」，不用白跑一趟洗衣間乾等！</li>
            <li><strong>自備 2 個小洗衣袋＋折疊衣架：</strong>從台灣帶 2 個<a href="/go/laundry-bag" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-amber-800 hover:text-black font-bold">平價旅行細網洗衣袋（蝦皮挑款） →</a>，把貼身衣物與襪子裝袋再丟進公用洗衣機，既衛生又能防止勾紗變形；怕高溫烘乾縮水的發熱衣或針織衫，洗完直接拿回房間掛在空調出風口或浴室抽風機下，一晚就全乾。</li>
            <li><strong>設定手機倒數計時提早 3 分鐘下樓：</strong>飯店洗衣間尖峰時間常有人等機台，若洗完超過 15 分鐘沒人領，有的飯店工作人員或下一位房客會幫忙拿出來放籃子，設個鬧鐘準時取衣最安心。</li>
          </ul>
        </div>

        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-red-800">
            <AlertTriangle className="w-5 h-5" />
            使用日本自助洗衣一定要避開的 3 個地雷
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>塞太滿一定烘不乾：</strong>洗衣量建議只裝到滾筒 <strong>6～7 分滿</strong>，塞爆不僅洗不乾淨，烘衣熱風吹不進去，多投好幾個 ¥100 還是濕的。</li>
            <li><strong>先確認口袋有沒有日圓硬幣／發票／護唇膏：</strong>日本感熱紙收據或 1 円硬幣掉進機台容易卡住排水閥，丟進去前務必翻一次口袋。</li>
            <li><strong>部分街邊舊店「不找零」且兌幣機只吃千圓鈔：</strong>身上不要只帶 ¥10,000 大鈔去洗衣店，記得先在超商買瓶水找開成 ¥1,000 紙鈔或 ¥100 硬幣。</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'japan-korea-powerbank-flight-rules-wh-chargespot-2026',
    category: '行李圖解',
    title: '【2026-2027 日韓行動電源上飛機全攻略】禁放頭頂置物櫃、強制夾鏈袋＆Wh 換算表！沒印規格直接被沒收，附日本 ChargeSPOT 租借實測！',
    author: '黑白飛特派團隊',
    readTime: '10 分鐘',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本韓國行動電源鋰電池上飛機規定Wh換算夾鏈袋ChargeSPOT租借攻略',
    badge: '搭機防沒收必讀',
    excerpt: '飛韓國、日本注意了！2026 年起日韓與台灣多家航空全面收緊行動電源上機規範：飛韓國（大韓、韓亞、濟州、釜山、德威等）嚴禁把行動電源放進頭頂上方置物櫃，且必須用透明夾鏈袋或絕緣保護套個別裝好；日本安檢則是只要機身「沒有清楚印出 Wh 或 mAh 標示」（包含字體磨損看不見），現場直接沒收不准帶上機！本篇完整整理 Wh 瓦時換算公式、100Wh～160Wh 數量限制、充電線／無線電捲棒避雷，以及忘記帶時日本超商 ChargeSPOT 租借實測！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            安檢現場最常被丟
          </div>
          <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
            <BatteryCharging className="w-5 h-5 text-amber-700" />
            一句話先看懂：2026-2027 帶行動電源飛日韓 3 大鐵則
          </h4>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>一律「只能手提隨身」，嚴禁託運＋禁放頭頂櫃：</strong>所有行動電源與備用鋰電池都<strong>不能放託運行李箱</strong>；飛韓國航班更規定<strong>不能放上方頭頂行李架</strong>，必須放隨身包包或前方座椅下，且在機上禁止使用或對行動電源充電（視各航司最新公告）。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>機身「沒有清楚標示 Wh / mAh」直接沒收：</strong>日本與台灣機場安檢都會翻看行動電源背面印刷！字體磨光、雜牌無標示、或買來就沒印容量的款式，安檢有權現場丟棄。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>飛韓國建議自備「透明夾鏈袋」或絕緣套：</strong>韓國航空規定每顆行動電源需單獨絕緣包裝（透明夾鏈袋、保護套或貼絕緣膠帶遮住 USB 接孔），避免金屬摩擦短路。</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Zap className="w-6 h-6 text-black" />
          一、行動電源容量（Wh）怎麼算？帶幾顆才安全？
        </h3>
        <p className="mb-4 text-gray-700 leading-relaxed">
          民航局與國際航空規範都是看<strong>「瓦時（Wh）」</strong>而不是只看 mAh！換算公式非常簡單：<strong>Wh ＝ (mAh ÷ 1,000) × 電壓 (V)</strong>（一般行動電源內部電芯標稱電壓多為 <code>3.7V</code> 或 <code>3.85V</code>）：
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">常見標示容量</th>
                <th className="p-3 border border-black">換算瓦時（以 3.7V 計）</th>
                <th className="p-3 border border-black">航空攜帶規定</th>
                <th className="p-3 border border-black">實務建議</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">10,000 mAh</td>
                <td className="p-3 font-bold text-green-700">約 37 Wh</td>
                <td className="p-3">≤ 100 Wh 免申請可帶</td>
                <td className="p-3">最推薦尺寸！輕巧好放隨身包，一般限帶多顆（通常 2～5 顆內依各航司規定）。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">20,000 mAh</td>
                <td className="p-3 font-bold text-green-700">約 74 Wh</td>
                <td className="p-3">≤ 100 Wh 免申請可帶</td>
                <td className="p-3">免申報的甜蜜上限，兩支手機出國整天夠充，注意背面字體別磨花。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">27,000 mAh ～ 30,000 mAh</td>
                <td className="p-3 font-bold text-amber-700">約 100 ～ 111 Wh</td>
                <td className="p-3">100～160 Wh 需航空公司同意</td>
                <td className="p-3"><strong>地雷區！</strong>超過 100 Wh 最多只能帶 2 顆且須在報到櫃檯申報核准，飛韓國部分廉航甚至不收超過 100Wh！</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">40,000 mAh 以上 / 露營電源</td>
                <td className="p-3 font-bold text-red-700">超過 160 Wh</td>
                <td className="p-3 font-bold text-red-700">嚴禁手提＆嚴禁託運</td>
                <td className="p-3">完全無法帶上任何客機，買前務必看清楚規格。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Plane className="w-6 h-6 text-black" />
          二、韓國 vs 日本搭機最新差別（2026-2027 實戰重點）
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="p-5 sketch-border bg-white">
            <div className="font-bold text-lg mb-2 flex items-center gap-2 text-indigo-900">
              🇰🇷 飛韓國（仁川 / 金浦 / 釜山）最新規定
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 leading-relaxed">
              <li><strong>禁放頭頂置物櫃：</strong>韓國國土交通部與各大韓籍航空（大韓、韓亞、濟州、釜山、德威、易斯達、真航空）嚴格要求行動電源必須放在<strong>隨身口袋、座位前方置物袋或腳邊隨身包</strong>，方便機組員第一時間發現異常。</li>
              <li><strong>強制單獨絕緣保護：</strong>每顆行動電源需裝入<strong>獨立透明夾鏈袋</strong>，或保護套／用膠帶封住金屬插孔，不能跟鑰匙、硬幣混丟在包裡。</li>
              <li><strong>機上禁止充放電：</strong>部分韓籍航司已禁止在機上使用行動電源替手機充電，也禁止插機上 USB 孔替行動電源充電，建議登機前先充飽手機。</li>
            </ul>
          </div>
          <div className="p-5 sketch-border bg-white">
            <div className="font-bold text-lg mb-2 flex items-center gap-2 text-rose-900">
              🇯🇵 飛日本（成田 / 羽田 / 關西 / 福岡）實測重點
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 leading-relaxed">
              <li><strong>無規格標示直接丟棄：</strong>日本安檢對「機身外殼印刷」抓得非常嚴，如果外殼沒有清楚寫明 <code>mAh</code> 與 <code>Wh</code>（或外殼貼滿貼紙蓋住規格、字跡磨損），安檢人員會直接請你放棄丟棄。</li>
              <li><strong>自帶「不可拆卸電池」無線離子夾：</strong>日本安檢最大地雷！<strong>內建鋰電池無法拔除的無線離子夾／電捲棒</strong>，既不能託運也不能手提（直接沒收），一定要帶<strong>插電式</strong>或<strong>電池可拔出隨身帶</strong>的款式。</li>
              <li><strong>手持小風扇（含鋰電池）：</strong>可手提上機，但同樣不能放託運行李箱（若電池可拆卸需拆下隨身帶）。</li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Smartphone className="w-6 h-6 text-black" />
          三、如果行動電源被沒收或忘了帶：日本「ChargeSPOT」救命實測
        </h3>
        <div className="p-5 bg-gray-50 sketch-border mb-8 space-y-3 text-sm text-gray-800 leading-relaxed">
          <p>
            萬一行動電源在機場安檢被攔下，或在日本玩到一半手機快沒電，<strong>完全不用花台幣 1,000 多元在電器行重買一顆</strong>！日本各地便利商店、車站跟百貨公司到處都有共享行動電源 <strong>ChargeSPOT</strong>：
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>台灣手機直接免下載 App 借：</strong>用台灣的 <strong>LINE（LINE 內建 ChargeSPOT 小程式）</strong> 或事先下載 ChargeSPOT App 綁定信用卡／Apple Pay，到日本 7-Eleven、FamilyMart、Lawson 就能直接掃 QR Code 租借！</li>
            <li><strong>自帶三合一線超方便：</strong>機身內建 Lightning、USB-C（Type-C）與 Micro-USB 線，iPhone 15/16/17 與舊款都能直接充。</li>
            <li><strong>參考費用：</strong>日本租借前 1 小時內約 ¥165（未滿 3 小時約 ¥330～¥430），還可以直接<strong>甲地借、乙地還</strong>，回飯店或車站找一台機器插回去就結束計費，比買一顆只用兩天的雜牌行動電源划算太多。</li>
          </ul>
        </div>

        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-red-800">
            <ShieldAlert className="w-5 h-5" />
            出門前 10 秒檢查清單：避免在機場當場心痛丟掉
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>翻到背面看一次：</strong>確認 <code>Wh</code> 或 <code>mAh</code>＋<code>V</code> 印刷清晰沒被磨掉（若快磨掉，趁出發前換一顆有國家認證＋清楚標示的 10,000mAh 行動電源）。</li>
            <li><strong>準備 2 個透明夾鏈袋：</strong>把行動電源與備用相機電池各裝一袋放進隨身背包，過台灣與日韓安檢一秒過關。</li>
            <li><strong>檢查電動牙刷／刮鬍刀／無線美髮器：</strong>含鋰電池且不能拔電池的家電，務必看清楚航空規定；最保險就是帶<strong>插電式</strong>或<strong>傳統 3 號/4 號乾電池款</strong>。</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'japan-yen-coins-self-checkout-suica-clear-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本零錢硬幣清零全攻略】回國前 1 円、5 円硬幣堆滿錢包怎麼花？超商/超市自助結帳機直接「整把倒進去」、Suica 10 円加值與免被白眼神招！',
    author: '黑白飛特派團隊',
    readTime: '9 分鐘',
    image: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本旅遊日圓硬幣1円5円零錢清零攻略超商超市自助結帳機Suica加值',
    badge: '零錢清零神招',
    excerpt: '去日本旅遊最後一天最崩潰的困擾之一，就是錢包裡塞滿超重的 1 円、5 円、10 円日圓硬幣，帶回台灣銀行又不能換！其實根本不用在櫃檯一個一個數錢怕店員白眼：7-Eleven 的半自助結帳機、日本超市自助收銀機都有「硬幣投入口」，可以直接把整把零錢倒進去自動數錢；還有 JR 車站售票機 ¥10 起跳儲值 Suica/PASMO、機場扭蛋與伴手禮補差額實戰技巧，一篇教你回國前把日圓硬幣清到 0 元！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            告別超重零錢包
          </div>
          <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-700" />
            一句話先看懂：日本 1 円、5 円零錢最快清零 3 招
          </h4>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>第一名神招「超商 / 超市自助結帳機」：</strong>7-Eleven 的「半自助付款機」與 AEON、Lopia、Life 等日本超市自助收銀台，都有寬口硬幣投入口，可以<strong>整把零錢直接倒進去</strong>自動點算！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>第二名「車站儲值 Suica / PASMO」：</strong>10 円、50 円、100 円、500 円硬幣，在支援「10 円單位加值」的藍色/紫色 JR 或私鐵售票機（或精算機），能一次全部存進交通卡！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>台灣銀行不收外幣硬幣：</strong>回台灣後銀行<strong>只收紙鈔、不收任何日圓硬幣</strong>，一定要在進機場安檢前把硬幣花光或存進 IC 卡。</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <ShoppingBag className="w-6 h-6 text-black" />
          一、日本 5 種日圓硬幣清零管道實測比較
        </h3>
        <p className="mb-4 text-gray-700 leading-relaxed">
          日本消費稅常出現 ¥108、¥216、¥538 這類尾數，只要付一次大鈔就會找回一堆 1 円、5 円鋁幣與銅幣。回國前一天只要依照你手上的硬幣種類選對管道，1 分鐘就能讓錢包變輕：
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">處理方式</th>
                <th className="p-3 border border-black">可消化硬幣</th>
                <th className="p-3 border border-black">操作難易度</th>
                <th className="p-3 border border-black">實測心得與限制</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">超商 / 超市自助機<br /><span className="text-xs font-normal text-amber-700">7-11・AEON・Life</span></td>
                <td className="p-3 font-bold text-green-700">1円～500円 全收</td>
                <td className="p-3 font-bold">★ 最簡單</td>
                <td className="p-3">店員刷完條碼後自己到螢幕旁投幣，不用面對店員數錢壓力；注意單次上限約 20～30 枚避免卡幣。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">交通卡 10 円加值<br /><span className="text-xs font-normal text-gray-500">Suica / PASMO / ICOCA</span></td>
                <td className="p-3 font-bold">10円 / 50円 / 100円 / 500円</td>
                <td className="p-3">★ 簡單</td>
                <td className="p-3">部分東京 Metro / 私鐵售票機或便利商店櫃檯支援 ¥10 起跳儲值，不收 1 円與 5 円。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">機場免稅店「零錢＋刷卡」<br /><span className="text-xs font-normal text-gray-500">伴手禮/星巴克</span></td>
                <td className="p-3 font-bold">1円～500円 全收</td>
                <td className="p-3">★★ 中等</td>
                <td className="p-3">出境後最後一關！買白色戀人、ROYCE 或星巴克時先把硬幣全付掉，剩下差額直接刷信用卡。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">Pocket Change 兌換機<br /><span className="text-xs font-normal text-gray-500">機場/車站設置</span></td>
                <td className="p-3 font-bold">1円～500円 全收</td>
                <td className="p-3">★ 最無腦</td>
                <td className="p-3">直接把硬幣倒進機器，可轉成 Suica（實體卡）或公益捐款，但換匯匯率偏低、較適合清少量小幣。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">機場扭蛋 / 募捐箱<br /><span className="text-xs font-normal text-gray-500">出境大廳前</span></td>
                <td className="p-3 font-bold">100円（扭蛋）<br /><span className="text-xs font-normal text-gray-500">1円・5円（捐款）</span></td>
                <td className="p-3">★ 簡單</td>
                <td className="p-3">100 円多剛好拿來扭最後幾顆機場限定扭蛋；零星 1 円、5 円可直接投入安檢旁的紅十字捐款箱。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-black" />
          二、超商＆超市「倒零錢不卡機」3 個內行細節
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 sketch-border bg-white">
            <div className="font-bold text-base mb-2 flex items-center gap-2">
              <Receipt className="w-4 h-4 text-amber-700" />
              1. 認明 7-11「半自助機」
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              日本 7-Eleven 多數門市都已換成「店員掃條碼、客人自己按螢幕付款」的半自助機台。選「現金（Cash）」後直接把零錢投入右下方投幣槽，多出來的錢機器還會自動幫你把小硬幣合併找成大面額（例如投 15 個 1 円找回 1 個 10 円 + 1 個 5 円）！
            </p>
          </div>
          <div className="p-4 sketch-border bg-white">
            <div className="font-bold text-base mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              2. 一次別倒超過 20～30 枚
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              很多自助結帳機設有「單次投幣枚數上限」（日本法律規定同面額硬幣單筆支付上限也是 20 枚）。如果整把倒超過 30 枚容易造成感應器卡幣亮紅燈，建議分兩把慢慢倒進去最順暢！
            </p>
          </div>
          <div className="p-4 sketch-border bg-white">
            <div className="font-bold text-base mb-2 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-blue-600" />
              3. 超額部分可「現金＋刷卡」嗎？
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              注意！多數超商自助機<strong>不支援</strong>「先投零錢再刷信用卡補差額」，必須整筆用現金（零錢＋紙鈔）結清；只有百貨公司、藥妝店或機場免稅店人工櫃檯，才可請店員先收走全部零錢、餘額改刷信用卡。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Train className="w-6 h-6 text-black" />
          三、Suica / ICOCA 零錢加值密技（10 円起跳！）
        </h3>
        <div className="p-5 bg-gray-50 sketch-border mb-8 space-y-3 text-sm text-gray-800 leading-relaxed">
          <p>
            很多人以為儲值西瓜卡（Suica / PASMO / ICOCA）一次最少都要 ¥1,000，其實不對！
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>私鐵與地鐵售票機：</strong>像東京 Metro、都營地下鐵、東急電鐵等部分機台，點選「チャージ（Charge）」後會有<strong>「10 円單位指定加值」</strong>按鈕，可以把手上的 10 円、50 円、100 円硬幣全部投進去儲值！</li>
            <li><strong>超商櫃檯儲值（更直覺）：</strong>在 7-Eleven 或 Lawson 結帳前跟店員說「Suica Charge（スイカ チャージ）」，直接把整把 10 円／50 円／100 円拿出來算好金額（例如 ¥380）儲進卡裡，之後綁在 iPhone Apple Pay 裡就能一直用，完全不會過期浪費！</li>
            <li><strong>實體卡精算機小技巧：</strong>進站搭車若刷餘額不足，去「のりこし精算機」補票時也可以把零錢投進去抵扣。</li>
          </ul>
        </div>

        <div className="bg-black text-white p-5 sketch-border mb-4">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            黑白飛省錢小結：日本購物其實能直接「零錢變無感」
          </h4>
          <p className="text-sm text-gray-200 leading-relaxed">
            平常逛街買飲料或搭車盡量用 iPhone 綁定 Suica 或高回饋信用卡感應，就能少拿 8 成的找零硬幣；最後兩天真的累積了一堆 1 円、5 円，進一趟 7-Eleven 或超市自助結帳機直接整把倒進去買宵夜飲料，回國前就能輕鬆把零錢包清空到 0 元！
          </p>
        </div>
      </>
    )
  },
  {
    id: 'japan-luggage-storage-ecbo-cloak-yamato-delivery-guide-2026',
    category: '行李圖解',
    title: '【2026-2027 日本自由行寄放行李＆宅急便全攻略】車站置物櫃全滿怎麼辦？ecbo cloak 預約、黑貓宅急便 vs Airporter 當日飯店＆機場寄送實測！',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本自由行寄放行李車站置物櫃ecbo cloak黑貓宅急便Airporter當日機場寄送全攻略',
    badge: '空手觀光神招',
    excerpt: '去東京、京都、大阪自由行最崩潰的瞬間，絕對是拉著 29 吋大行李箱在車站繞了 20 分鐘卻發現大型置物櫃「全滿」！其實內行人都改用手機預約車站周邊店家寄放（ecbo cloak），或是直接用「黑貓宅急便 / Airporter」把行李從飯店當日直寄機場！本篇完整拆解 2026-2027 最新大型置物櫃價格與找櫃技巧、ecbo cloak 預約流程、超商＆飯店寄黑貓宅急便填單眉角，以及當日飯店寄機場省力實測！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            告別拖行李爬樓梯
          </div>
          <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Luggage className="w-5 h-5 text-amber-700" />
            一句話先看懂：日本寄放＆寄送行李 3 大黃金原則
          </h4>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>大站置物櫃早上 10 點後必滿：</strong>東京、新宿、京都、難波站能放 28～29 吋行李箱的大型櫃（¥700～¥1,000）極少，建議改用 <strong>ecbo cloak</strong> 提前預約周邊咖啡廳、漫畫店或百貨寄放（一律 ¥800/件）。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>跨城市移動用「黑貓宅急便」最輕鬆：</strong>從東京飯店寄 28 吋行李到大阪飯店約 <strong>¥2,300～¥2,800</strong>（隔天到），雙手空空搭新幹線完全不用搶「特大行李席」！</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <span><strong>最後一天推薦「Airporter / LuggAgent」當日寄機場：</strong>退房後把行李交給飯店櫃檯，當天傍晚直接到成田／羽田／關西機場領取，最後一天照樣輕鬆逛到起飛前！</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Coins className="w-6 h-6 text-black" />
          一、日本 4 大行李寄放＆寄送方式比較表
        </h3>
        <p className="mb-4 text-gray-700 leading-relaxed">
          很多人以為只有投幣式置物櫃（Coin Locker）能寄放行李，結果在新宿或京都車站推著 25 公斤大箱子走到懷疑人生。其實依照你的「停留時間」與「移動路線」，選對方式反而更便宜省力：
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border-collapse sketch-border bg-white">
            <thead>
              <tr className="bg-black text-white text-left">
                <th className="p-3 border border-black">方式</th>
                <th className="p-3 border border-black">參考費用（大型箱）</th>
                <th className="p-3 border border-black">適合情境</th>
                <th className="p-3 border border-black">優缺點實測</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">車站投幣置物櫃<br /><span className="text-xs font-normal text-gray-500">Coin Locker</span></td>
                <td className="p-3 font-bold text-green-700">¥700～¥1,000 / 次</td>
                <td className="p-3">同站短暫逛街 2～6 小時</td>
                <td className="p-3">最直覺，但大櫃極少、上午 10 點後常全滿；部分舊櫃只收百元硬幣或 IC 卡。</td>
              </tr>
              <tr className="border-b border-gray-300 bg-amber-50/40">
                <td className="p-3 font-bold">ecbo cloak 預約<br /><span className="text-xs font-normal text-amber-700">APP / 網頁預約</span></td>
                <td className="p-3 font-bold text-amber-700">¥800 / 日（大型）<br /><span className="text-xs font-normal text-gray-500">¥500 / 日（包包）</span></td>
                <td className="p-3">大站怕沒櫃子、想提前鎖定位置</td>
                <td className="p-3">可指定日期時間預約，還能寄放嬰兒車、雪板等超大件；需留意店家營業時間。</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-3 font-bold">黑貓宅急便<br /><span className="text-xs font-normal text-gray-500">Yamato / 超商寄</span></td>
                <td className="p-3 font-bold">約 ¥2,100～¥2,900<br /><span className="text-xs font-normal text-gray-500">（依尺寸與距離）</span></td>
                <td className="p-3">跨縣市換飯店（如東京→京都）</td>
                <td className="p-3">隔日送達（寄機場需提前 2 天），免扛行李搭新幹線或爬地鐵樓梯，CP 值極高。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold">當日飯店→機場<br /><span className="text-xs font-normal text-blue-700">Airporter / LuggAgent</span></td>
                <td className="p-3 font-bold text-blue-700">約 ¥2,500～¥4,500 / 件</td>
                <td className="p-3">回程班機在晚上，想空手逛到最後</td>
                <td className="p-3">早上 9 點前放飯店櫃檯，當天下午/傍晚在機場領取，省時又不用回飯店拿。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Smartphone className="w-6 h-6 text-black" />
          二、車站置物櫃滿了怎麼辦？3 招秒找空位
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 sketch-border bg-white">
            <div className="font-bold text-base mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-600" />
              1. 用「Locker Concierge」查空櫃
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              JR 東日本與東京 Metro 多數電子置物櫃都有連線！出發前用手機搜尋「コインロッカーなび」或 JR 站內的觸控螢幕，就能即時看到哪個出口還有大型空櫃，不用盲目繞圈。
            </p>
          </div>
          <div className="p-4 sketch-border bg-white">
            <div className="font-bold text-base mb-2 flex items-center gap-2">
              <Train className="w-4 h-4 text-blue-600" />
              2. 往「冷門小出口」或「下一站」找
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              像新宿站東口／南口永遠爆滿，但往「新南口」或都營地下鐵通道走 3 分鐘就常有空櫃；京都站則是 B1 地下東口、八條口側邊比中央口更好找。
            </p>
          </div>
          <div className="p-4 sketch-border bg-white">
            <div className="font-bold text-base mb-2 flex items-center gap-2">
              <Building className="w-4 h-4 text-amber-600" />
              3. 直接開 ecbo cloak 預約店家
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              支援繁體中文介面與信用卡付款！合作據點遍布 JR 車站內服務中心、卡拉 OK、百貨服務台與連鎖咖啡廳，現場出示 QR Code 拍照存證即可，完全不怕被偷或沒位。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Truck className="w-6 h-6 text-black" />
          三、黑貓宅急便「寄飯店 / 寄機場」實戰教學
        </h3>
        <p className="mb-4 text-gray-700 leading-relaxed">
          日本飯店幾乎 9 成以上都支援代寄黑貓宅急便（日本叫「宅急便 たっきゅうびん」），7-Eleven 與 FamilyMart 也能寄！只要記住以下 3 個時間差與填單重點，絕對不會寄丟或來不及：
        </p>

        <div className="space-y-4 mb-8">
          <div className="p-4 bg-gray-50 sketch-border">
            <h4 className="font-bold text-base mb-1 flex items-center gap-2">
              <Clock className="w-4 h-4 text-black" />
              1. 飯店寄飯店：務必抓「前一天下午截單前」寄出
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              關東⇄關西（例如東京寄大阪/京都）正常為<strong>隔天送達</strong>。建議在退房前一天傍晚 16:00 前拿到飯店櫃檯寄件，只留一個小背包過夜，隔天退房就能直接搭車玩透透，晚上到新飯店時行李已經在房間等你了！
            </p>
          </div>

          <div className="p-4 bg-gray-50 sketch-border">
            <h4 className="font-bold text-base mb-1 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              2. 黑貓「機場宅急便」要提前 2～3 天寄！
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              用傳統黑貓寄到成田、羽田或關西機場，通常有<strong>提前 2 天（部分偏遠地區 3 天）的截單規定</strong>！如果你是最後一天才退房想當天在機場拿到，請改用專門的當日配送服務（如 <strong>Airporter</strong>、<strong>LuggAgent</strong> 或東京/關西車站的當日配送櫃檯），才不會人到機場行李還在半路上。
            </p>
          </div>

          <div className="p-4 bg-gray-50 sketch-border">
            <h4 className="font-bold text-base mb-1 flex items-center gap-2">
              <Package className="w-4 h-4 text-green-700" />
              3. 填單必寫「入住日期＋訂房人英文拼音」
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              寄件前建議先問一下下一間飯店是否可代收（部分純無人自助民宿不代收包裹）。託運單上除了寫飯店地址電話，一定要在備註欄寫清楚<strong>「Check-in Date（入住日）」與「與護照相同的訂房人英文姓名」</strong>，飯店櫃檯才方便核對收件。
            </p>
          </div>
        </div>

        <div className="bg-red-50 border-2 border-black p-5 sketch-border mb-8">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-red-800">
            <AlertTriangle className="w-5 h-5" />
            寄送＆寄放行李絕對要避開的 3 個地雷
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-800">
            <li><strong>行動電源＆打火機別放託運行李箱：</strong>寄往機場的行李箱若會直接進機場託運，請務必先把行動電源、鋰電池與備用電池拿出來隨身攜帶，避免在機場安檢被攔下開箱。</li>
            <li><strong>投幣置物櫃「跨日加價」與 3 天上限：</strong>多數車站置物櫃以「跨午夜 00:00」或「凌晨 02:00」計算新的一天費用，連續放超過 3 天會被車站人員清空集中保管。</li>
            <li><strong>硬殼行李箱直接寄送會微刮傷：</strong>黑貓宅急便不會幫行李箱包紙箱（可加購簡易防塵套約 ¥600），若是高單價鋁框行李箱，建議自備彈性防塵套再交寄。</li>
          </ul>
        </div>

        <div className="bg-black text-white p-5 sketch-border mb-8">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            黑白飛省錢小結：把力氣留在逛街，別留給樓梯
          </h4>
          <p className="text-sm text-gray-200 leading-relaxed">
            花個 ¥800 預約 ecbo cloak，或花 ¥2,500 把 29 吋大行李箱直接寄去下一間飯店，換算台幣不過 170～500 多元，就能換來一整天不用扛箱子找電梯的自由度！搭紅眼廉航早到或晚回時尤其值得投資。
          </p>
        </div>
      </>
    )
  },
  {
    id: 'japan-100yen-shop-daiso-seria-3coins-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本百元店＆3COINS 掃貨全攻略】大創 Daiso / Seria / Can★Do / 3COINS 誰最值得逛？出國必買 ¥110 壓縮袋、三麗鷗小物與「標價不含稅」避坑指南！',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本百元商店Daiso大創Seria3COINSStandardProducts出國必買省錢掃貨全攻略',
    badge: '百元神物掃貨',
    excerpt: '去日本不要只逛藥妝跟唐吉訶德！其實日本最強的「百元商店」與「3COINS（¥330）」才是隱藏版挖寶天堂：在台灣動輒賣台幣兩三百元的旅行壓縮袋、行李吊牌、磁吸手機支架、質感餐具與正版三麗鷗/迪士尼聯名小物，在日本竟然只要 ¥110（台幣 20 幾元）或 ¥330！本篇實測比較日本五大平價雜貨品牌（Daiso / Standard Products / Seria / Can★Do / 3COINS）必買清單、3COINS 推坑神物，以及結帳時「非 100 日圓標籤」與多數無免稅避雷提醒！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            台幣 20 元挖寶天堂
          </div>
          <h3 className="font-bold text-lg text-amber-950 mb-2 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-700" /> 日本百元店跟台灣賣的完全不一樣！3 大必逛省錢真相
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            很多旅人覺得「台灣也有大創，去日本幹嘛逛大創？」——只要走進去一次就會徹底改觀！日本當地的大創與 <strong>Seria、3COINS、Standard Products</strong> 不僅品項是台灣的 5 倍以上，而且日圓匯率換算下來，<strong>台幣 23 元就能買到大量台灣買不到的「日本限定質感好物」</strong>！
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              🎨 <strong>文青顏值選 Seria</strong>：全店幾乎統一 ¥110！聯名三麗鷗/迪士尼文具、露營餐具顏值最高！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🧳 <strong>旅行神物選 3COINS</strong>：主打 ¥330（約台幣 70 元），可套在行李箱把手的防摔旅行袋、推車神器爆紅！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              ⚠️ <strong>多數無免稅・看清價格標</strong>：百元店多不辦退稅，且 Daiso 店內常混放 ¥300 / ¥500 商品，拿之前看清楚！
            </div>
          </div>
        </div>

        {/* 區塊 1: 五大百元店評比 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Tag className="w-6 h-6 text-indigo-600" /> 1. 日本五大平價雜貨店真實評比：Daiso / Seria / 3COINS 各自強在哪？
        </h3>
        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">商店品牌</th>
                <th className="p-3 border-r-2 border-black font-black">價格帶 (含稅)</th>
                <th className="p-3 border-r-2 border-black font-black">最推薦必買品項</th>
                <th className="p-3 font-black">特派員實測點評</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-xs">
              <tr className="bg-rose-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-rose-900">
                  3COINS（スリーコインズ）<br/>
                  <span className="font-normal text-rose-700">（車站百貨超常見！質感爆棚）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">
                  主打 ¥330 起<br/>（少數商品 ¥550～¥1,650）
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  <strong>行李箱拉桿掛袋、透氣洗衣收納袋、無線磁吸配件、應援小物、兒童雨具</strong>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  <strong>台灣女生與自由行旅客最愛！</strong>設計完全像韓系/日系選物店（無印極簡大地色系），旅行包袋耐用度極高，大間分店叫「3COINS+plus」。
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-blue-900">
                  Seria（セリア）
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold text-emerald-700">
                  全店統一 ¥110！
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  <strong>三麗鷗/迪士尼/吉伊卡哇周邊、和風陶瓷碗盤、手帳貼紙、烘焙模具</strong>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  日本公認「最有設計感」的百元店！且堅持全店幾乎都是 ¥110 不會買一買突然變 ¥550，逛起來最安心！
                </td>
              </tr>
              <tr className="bg-amber-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-amber-900">
                  Daiso（大創）＋ Standard Products
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  ¥110 ～ ¥1,100
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  <strong>旅行真空手捲壓縮袋、行李吊牌、指甲剪、Standard Products 無印風香氛與餐具</strong>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  銀座旗艦店一次集結「Daiso ＋ Standard Products ＋ THREEPPY」三品牌！其中 Standard Products 被稱為「平價版無印良品」，質感超驚艷！
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">
                  Can★Do（キャンドゥ）
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  ¥110 ～ ¥550
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  聯名角色襪子、創意廚房小物、輕便摺疊水壺與手機掛繩
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  常推出與熱門動漫或網紅插畫家的獨家聯名，車站商場內經常能遇到。
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 區塊 2: 出國旅人必掃 6 大實用神物 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Sparkles className="w-6 h-6 text-purple-600" /> 2. 出國第一天就先買！百元店 6 大「省空間又省錢」神物清單
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8 text-xs">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-1.5">1. 免吸塵器「手捲式真空壓縮袋」(¥110)</h4>
            <p className="text-gray-700 leading-relaxed">
              冬天買了厚毛衣與羽絨衣塞不進行李箱？大創或 Seria 買幾張旅行手捲壓縮袋，把衣服放進去捲一捲空氣就排光，行李箱空間瞬間多出 50%！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-1.5">2. 3COINS「大容量可摺疊拉桿袋」(¥330～¥550)</h4>
            <p className="text-gray-700 leading-relaxed">
              後面有專屬織帶可以直接套在登機箱拉桿上，買爆藥妝或伴手禮時打開裝進去，託運時也能當手提行李或備用袋（注意廉航手提件數限制！）。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-1.5">3. 泡湯/溫泉必備「一次性壓縮毛巾＆髮圈」(¥110)</h4>
            <p className="text-gray-700 leading-relaxed">
              不佔空間的小圓錠遇水立刻膨脹成純棉洗臉巾/擦手巾，搭紅眼班機或去戶外極簡旅遊超級好用！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-1.5">4. 行李箱輪子防髒套 ＆ 防撞保護角 (¥110)</h4>
            <p className="text-gray-700 leading-relaxed">
              推著行李箱在日本街頭走一天輪子超髒，回飯店套上硅膠輪套就能直接推進房內不怕弄髒地毯！
            </p>
          </div>
        </div>

        {/* 區塊 3: 結帳與帶回台避雷 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-red-600" /> 3. 逛日本百元店最容易忽略的 3 個結帳小地雷
        </h3>
        <div className="sketch-border p-5 bg-rose-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            🏷️ <strong>地雷 1：沒有貼標才是 ¥110，有貼「300 / 500」價格標的是高價品！</strong><br/>
            大創（Daiso）與 Can★Do 現在越來越多 ¥220、¥330、¥550、¥1,100 的商品混在貨架上，結帳前看一眼商品背面或角落有沒有貼數字圓標！
          </p>
          <p>
            🧾 <strong>地雷 2：多數百元商店「不提供免稅服務」＋ 自助結帳看付款方式</strong><br/>
            除極少數開在大型百貨內的分店外，百元店大多不辦理免稅；且近年大量改為自助結帳機，部分機台可使用 Suica / 信用卡，部分僅收現金，排隊前看清機器上方標示。
          </p>
          <p>
            🚫 <strong>地雷 3：修眉刀/剪刀/美工刀＆噴霧罐「必須放託運」！</strong><br/>
            在百元店買了很紅的修容剪刀、指甲剪（帶鋒利銼刀）或迷你美工刀、防曬噴霧，過海關安檢前一定要放進託運行李箱，否則現場會直接被沒收！
          </p>
        </div>

        {/* 區塊 4: 行前裝備總結 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 4. 去日本掃貨雜貨必備 2 樣神器
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Luggage className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. 隨身電子行李秤（陶瓷碗盤很重別超重！）</strong>
              <p className="text-xs text-gray-600 mt-1">
                Seria 跟 Standard Products 的和風陶瓷餐盤超美又便宜，但幾個疊在一起重量驚人！回飯店打包時用行李秤控重最安全。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 高速吃到飽 eSIM（即時搜「3COINS+plus」旗艦店位置）</strong>
              <p className="text-xs text-gray-600 mt-1">
                想買齊所有旅行神物一定要找大型店！用 Google Maps 搜尋「3COINS+plus」或「Seria 大型店」，搭配穩定 eSIM 導航直達不迷路。
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'japan-supermarket-ok-store-lopia-half-price-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本超市掃貨＆半價貼紙全攻略】OK Store / Lopia / 業務超市 / AEON 誰最便宜？晚上幾點貼「半額」壽司和牛、買草莓伴手禮省一半與超市結帳避雷！',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本超市掃貨半價貼紙攻略OKStore業務超市LopiaAEON草莓和牛握壽司省錢實測',
    badge: '在地省錢神招',
    excerpt: '去日本旅遊只會逛 7-11、Lawson 跟百貨地下街嗎？其實日本在地主婦與省錢達人買草莓、和牛、生魚片、零食伴手禮，全都衝進「日本平價超市」！不僅白天原價就比超商便宜 30%～50%，每天晚上 19:00 後熟食、握壽司與便當更會陸續貼上「2割引 ➔ 3割引 ➔ 半額 (50% OFF)」貼紙，一盒黑毛和牛或豪華握壽司只要台幣一百元左右！本篇實測整理五大日本神級超市（OK Store / Lopia / 業務超市 / Life / AEON）強項對比、貼標黃金時段與只收現金/自備購物袋避坑指南！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            2026 在地主婦省錢術
          </div>
          <h3 className="font-bold text-lg text-amber-950 mb-2 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-700" /> 為什麼去日本買草莓、和牛、宵夜一定要改逛「在地超市」？
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            超商（7-11 / 全家 / Lawson）雖然方便，但飲料、水果與熟食定價較高；百貨地下街（Depachika）和牛與草莓又常貴得驚人。只要走進飯店周邊的日本平價超市，<strong>同樣產地的草莓、零食與現做熟食價格直接砍半</strong>！出發掃貨前先看懂這 3 大秘密：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              🍣 <strong>19:30～20:30 半價黃金期</strong>：熟食便當、炸物與生魚片壽司通常 19:00 起開始打 8 折，19:45 後直殺「半額 (5 折)」！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🥩 <strong>現金超市便宜到誇張</strong>：像「OK Store」與「Lopia」多數只收現金，卻把刷卡手續費直接壓低到商品售價上！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🍓 <strong>水果飲料伴手禮神價</strong>：超商賣 ¥170 的瓶裝茶，超市只要 ¥78～¥98；整盒新鮮日本草莓也只要百貨一半價！
            </div>
          </div>
        </div>

        {/* 區塊 1: 五大日本神級超市比較表 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Tag className="w-6 h-6 text-indigo-600" /> 1. 日本五大必逛超市真實評比：OK Store / Lopia / 業務超市 / Life / AEON 買什麼最省？
        </h3>
        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">超市品牌</th>
                <th className="p-3 border-r-2 border-black font-black">付款方式</th>
                <th className="p-3 border-r-2 border-black font-black">必買王牌商品</th>
                <th className="p-3 font-black">特派員實測亮點</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-xs">
              <tr className="bg-emerald-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-emerald-900">
                  OK Store（オーケー）<br/>
                  <span className="font-normal text-emerald-700">（關東・東京超強低價王）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  現金享約 3% 折扣<br/>（亦可刷卡）
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  <strong>¥299 超平價現烤披薩、黑毛和牛、瓶裝飲料、明治/哈根達斯冰淇淋</strong>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  日本連續多年顧客滿意度第一！「Everyday Low Price」策略，零食飲料價格幾乎全市最低，現烤手工披薩一個只要台幣 65 元！
                </td>
              </tr>
              <tr className="bg-rose-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-rose-900">
                  Lopia（ロピア）<br/>
                  <span className="font-normal text-rose-700">（日本版 Costco・肉品天堂）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold text-red-700">
                  多數分店僅收現金
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  <strong>A5 黑毛和牛燒肉片、超厚切鮭魚壽司、當季大顆草莓</strong>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  肉店起家，和牛與生鮮壽司份量驚人且價格極甜！非常適合住有小廚房的公寓式飯店買和牛回來煎！
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-amber-900">
                  業務超市（業務スーパー）
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  部分僅收現金 / 逐步支援刷卡
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  <strong>1 公升牛奶盒布丁、大包裝抹茶粉/咖啡豆、調理包、超平價醬料</strong>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  批發價等級！買大包裝零食、日式咖哩塊、芝麻醬與冷凍甜點回台超划算（注意生鮮熟食較少，主打乾貨與冷凍食品）。
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-blue-900">
                  Life（ライフ） / Summit / Maruetsu
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  可刷卡 / Apple Pay / 西瓜卡
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  <strong>現做熟食便當、烤雞串、綜合生魚片、當季水果</strong>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  東京、大阪車站或住宅區最常見！很多分店開到 23:00～24:00，晚上回飯店前順路去搶半價宵夜最方便！
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">
                  AEON（永旺）/ MaxValu / 玉出超市
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  AEON 可刷卡免稅<br/>玉出多收現金
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  Topvalu 自有品牌零食、泡麵、草莓、大阪玉出 ¥1 元/超低價熟食
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  大型 AEON Mall 買滿額還能辦理退稅！大阪心齋橋/日本橋周邊則可體驗「玉出超市」的極致庶民低價。
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 區塊 2: 半價貼紙時間密碼 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Clock className="w-6 h-6 text-purple-600" /> 2. 日本超市「折扣貼紙」怎麼看？晚上幾點去搶「半額 (50% OFF)」最準！
        </h3>
        <div className="sketch-border p-5 bg-white border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            日本超市為了當天把生鮮熟食清完，會有非常規律的<strong>階段性降價貼標時間表</strong>（依各分店打烊時間微調，以下為 22:00 打烊店之常見節奏）：
          </p>
          <div className="grid md:grid-cols-3 gap-3 font-mono">
            <div className="p-3 bg-gray-50 sketch-border border border-black">
              🏷️ <strong>18:30 ～ 19:15｜「2 割引」（打 8 折）</strong><br/>
              <span className="text-gray-600 font-sans">品項最齊全！熱門壽司拼盤、唐揚雞、天婦羅都還在，怕被搶光的人 8 折就能先拿。</span>
            </div>
            <div className="p-3 bg-amber-50 sketch-border border border-black">
              🏷️ <strong>19:30 ～ 20:00｜「3～4 割引」（打 6～7 折）</strong><br/>
              <span className="text-gray-600 font-sans">上班族與主婦開始聚集在熟食區等待店員推車出來貼標！</span>
            </div>
            <div className="p-3 bg-rose-50 sketch-border border border-black">
              🔥 <strong>20:15 ～ 打烊前｜「半額」（直接半價 5 折！）</strong><br/>
              <span className="text-gray-600 font-sans">看到黃底紅字「半額」貼紙別猶豫直接放進籃子，晚 5 分鐘就被掃光！</span>
            </div>
          </div>
          <p className="text-gray-600 pt-1">
            💡 <strong>注意漢字差別</strong>：「<strong>2 割引</strong>」＝打 8 折（減 20%）；「<strong>20% OFF</strong>」也是打 8 折；「<strong>半額</strong>」＝直接半價 5 折！
          </p>
        </div>

        {/* 區塊 3: 超市結帳 3 大避雷 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-red-600" /> 3. 在日本超市結帳千萬別犯的 3 個錯誤（袋子/自助結帳/推車）
        </h3>
        <div className="sketch-border p-5 bg-rose-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            🛍️ <strong>避雷 1：沒有自動給免費塑膠袋！而且店員不幫你裝袋</strong><br/>
            日本實施塑膠袋全面收費，結帳時店員會問「袋はいりますか？（需要袋子嗎？）」，若不需要直接說「<strong>大丈夫です（Daijobu desu）</strong>」。付完錢後，<strong>請自己把整籃商品拿到後方的「自助裝袋台（サッカー台）」裝進環保袋</strong>，千萬別傻傻站在收銀台前等店員裝！
          </p>
          <p>
            🛒 <strong>避雷 2：Lopia 推車要先投 ¥100 日圓硬幣！</strong><br/>
            許多大型超市（如 Lopia）的購物推車需要投入 <strong>¥100 硬幣</strong>才能解鎖，還車插回鎖扣就會退幣；另外有些無現金專用自助結帳機只收信用卡/Suica，<strong>現金結帳請排「有人收銀台」或「精算機（Semi-Self）」</strong>！
          </p>
          <p>
            🍓 <strong>避雷 3：日本草莓＆水果「嚴禁帶回台灣」！</strong><br/>
            在超市買整盒超便宜的日本草莓、蜜柑或水蜜桃，<strong>一定要在日本飯店通通吃光</strong>！任何新鮮水果皆禁止攜帶入境台灣海關，被抓到會直接沒收並面臨高額罰款。
          </p>
        </div>

        {/* 區塊 4: 行前裝備總結 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 4. 去日本超市掃貨必帶 2 樣法寶
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Luggage className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. 可折疊大容量環保袋 ＋ 隨身行李秤</strong>
              <p className="text-xs text-gray-600 mt-1">
                在業務超市或 AEON 買一堆咖哩塊、芝麻醬、瓶裝飲料與零食很容易超重！自備環保袋省袋子錢，回程用行李秤控重最安心。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 日本雙網高速 eSIM（在飯店附近搜「スーパー」找最近超市）</strong>
              <p className="text-xs text-gray-600 mt-1">
                開 Google Maps 直接輸入「スーパー」或「OK Store / Life / Lopia」，搭配高速不斷線 eSIM，1 分鐘就能找到飯店巷口最近的半價宵夜基地！
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'japan-drugstore-os-drug-matsukiyo-donki-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本藥妝比價全攻略】OS Drug 不退稅卻更便宜真相！大國藥妝 vs 松本清 vs 唐吉訶德「買什麼最划算」分流清單、免稅拆封陷阱與回國 36 瓶規定！',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本藥妝比價攻略OSDrug大國藥妝松本清唐吉訶德免稅與回國海關限量36瓶',
    badge: '2026省錢掃貨',
    excerpt: '去日本東京上野阿美橫丁或大阪心齋橋買藥妝，千萬不要走進第一家店就一口氣結帳！90% 觀光客都曾踩過「為了湊免稅卻買貴兩三成」的盲點：像日本在地人最愛去的「OS Drug」雖然只收現金、不提供免稅，但單品標價竟然比大國藥妝或唐吉訶德免稅完還便宜一大截！本篇實測拆解四大日本藥妝通路（OS Drug / 大國 / 松本清・Sundrug / 唐吉訶德）的強項與地雷商品、折價券疊加秘訣與 2026 退稅/攜帶上限規範！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-emerald-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            藥妝省錢比價密碼
          </div>
          <h3 className="font-bold text-lg text-emerald-950 mb-2 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-700" /> 為什麼有免稅反而比較貴？日本藥妝店 3 大真相！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            很多台灣與香港旅客去日本逛藥妝，第一眼只看門口有沒有掛大大的「Tax-Free 免稅」招牌，卻不知道不少觀光區免稅店把「店租與人力成本」直接灌進商品定價！想真正省到錢，出發前先記住這 3 個內行秘密：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              💊 <strong>常備藥看 OS Drug</strong>：只收現金且多數不退稅，但合利他命、EVE、眼藥水常比別家免稅後還便宜 15～30%！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              💄 <strong>專櫃美妝選松本清</strong>：開架彩妝與日系保養品齊全，搭配官方 10% 免稅＋最高 7% 折價券最划算！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              📦 <strong>回台上限「共 36 瓶」</strong>：台灣海關規定非處方藥妝每種限 12 個、合計最多 36 個，別幫代購塞爆！
            </div>
          </div>
        </div>

        {/* 區塊 1: 四大藥妝店比價表 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Tag className="w-6 h-6 text-indigo-600" /> 1. 日本四大藥妝通路真實評比：OS Drug / 大國 / 松本清 / 唐吉訶德怎麼分開買？
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          聰明的旅人不會在一家店買完所有東西，而是「<strong>不同品項去不同店掃貨</strong>」，光一趟日本行就能省下台幣兩三千元：
        </p>

        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">藥妝店 / 通路</th>
                <th className="p-3 border-r-2 border-black font-black">付款與退稅</th>
                <th className="p-3 border-r-2 border-black font-black">最划算必買品項</th>
                <th className="p-3 font-black">特派員避雷提醒</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-xs">
              <tr className="bg-amber-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-amber-900">
                  OS Drug（オーエスドラッグ）<br/>
                  <span className="font-normal text-amber-700">（上野阿美橫丁/心齋橋神店）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold text-red-700">
                  只收現金・多無免稅
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  <strong>合利他命 EX、EVE 止痛藥、大正感冒藥、龍角散、腸胃藥、護唇膏</strong>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  <strong>常備醫藥品價格天花板！</strong>因為沒有刷卡手續費與免稅人工，直接把價差回饋給客人，單買幾盒立刻省很多，但彩妝品項較少且走道狹窄。
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-blue-900">
                  大國藥妝（Daikoku）
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  可刷卡・支援免稅
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  人氣保健品、眼藥水、酸痛貼布、生活零食（有時會有超低門店特價）
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  觀光客多、台灣/中文店員多好溝通！但不同分店價格落差極大（心齋橋鬧區店常較貴，巷內或非觀光站點分店較便宜）。
                </td>
              </tr>
              <tr className="bg-indigo-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">
                  松本清 / Sundrug（尚都樂客）
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  全支付/刷卡・免稅＋折價券
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  <strong>日系開架彩妝、專櫃保養品（資生堂/佳麗寶）、面膜、洗髮精</strong>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  <strong>彩妝保養控首選！</strong>買滿額配合官方折價券（10% 退稅＋最高 5%～7% 折扣），且商品最新最齊全（注意特定熱銷專櫃品不適用額外折扣）。
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">
                  唐吉訶德（Donki / 驚安殿堂）
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  24小時・免稅＋折價券
                </td>
                <td className="p-3 border-r-2 border-black text-gray-800">
                  一蘭拉麵禮盒、餅乾糖果、行李箱、美妝小物、深夜急需日用品
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  優勢是「24 小時營業＋一次買齊」，但<strong>熱門藥品定價常比 OS Drug 貴上 15～25%</strong>，且半夜退稅櫃台常需大排長龍！
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 區塊 2: 買藥妝必知 3 大避坑 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-rose-600" /> 2. 掃貨藥妝最容易踩的 3 大地雷（折價券/託運/海關）
        </h3>
        <div className="sketch-border p-5 bg-rose-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            🚨 <strong>地雷 1：沒有退稅限制≠可以無限帶回台灣！海關「36 瓶」紅線</strong><br/>
            台灣海關明確規定，旅客自用「非處方藥品」每種最多 <strong>12 瓶（盒/罐）</strong>，所有種類<strong>合計上限 36 瓶</strong>！一旦被海關抽檢超過數量，超標部分必須申報或當場沒收！
          </p>
          <p>
            🚨 <strong>地雷 2：超過 100ml 化妝水／凝膠／噴霧「千萬別放隨身手提」</strong><br/>
            像薏仁化妝水（500ml）、護手霜、凝露狀面膜、防曬噴霧（壓縮氣瓶注意容積上限）只要單瓶超過 100ml，過安檢一定被當場丟進垃圾桶！請一律放進<strong>託運行李</strong>。
          </p>
          <p>
            🚨 <strong>地雷 3：退稅前「先驗貨再託運」與金額門檻</strong><br/>
            依 2026 日本新制與機場規範，高單價或大量退稅品請先在機場完成 KIOSK 掃描與確認是否需海關抽查驗貨，再把行李箱拿去航空櫃台託運，才不會被取消退稅！
          </p>
        </div>

        {/* 區塊 3: 行前小撇步 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 3. 特派員實戰省錢小撇步
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Coins className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. 去 OS Drug 記得準備足額日圓現金</strong>
              <p className="text-xs text-gray-600 mt-1">
                多數 OS Drug 分店只收日幣現金（極少數支援刷卡或掃碼），逛阿美橫丁或心齋橋前先備好小鈔，買完直接省一筆！
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Luggage className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 藥妝與乳液超級重！隨身帶行李秤</strong>
              <p className="text-xs text-gray-600 mt-1">
                瓶瓶罐罐的化妝水、洗髮精與貼布非常壓秤，兩大袋就能輕鬆多出 6～8 公斤！回飯店打包時用電子行李秤確認重量，別在廉航櫃台多繳超重費。
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'tokyo-hakone-freepass-romancecar-owakudani-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 東京近郊箱根全攻略】箱根周遊券 ¥6,100 回本精算 vs 浪漫特快加價陷阱、水上鳥居免排2小時逆時針動線、大涌谷與蘆之湖海賊船末班避雷！',
    author: '黑白飛特派團隊',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1578271887552-5ac3a72752bc?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027東京近郊箱根自由行箱根周遊券浪漫特快水上鳥居大涌谷海賊船逆時針攻略',
    badge: '冬日泡湯必去',
    excerpt: '冬天去東京，最療癒的就是搭小田急浪漫特快衝「箱根」泡溫泉、看富士山＋吃大涌谷黑蛋！但 90% 新手去箱根都踩這三大地雷：以為買了「箱根周遊券 (¥6,100)」就能直接坐浪漫特快結果在車上被查票補錢、順時針逛到箱根神社水上鳥居時排隊 2 小時拍 30 秒且大逆光、以及沒算準山區空中纜車與海賊船「16:30 末班停駛」差點困在零度寒風中！本篇一次整理箱根周遊券回本公式、浪漫特快展望席搶位密技與省時 2 小時的逆時針路線！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            冬日溫泉＋富士山
          </div>
          <h3 className="font-bold text-lg text-amber-950 mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-700" /> 80 分鐘逃離東京喧囂！2026 箱根自由行 3 大行前必知
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            箱根（Hakone）是東京近郊結合「火山地熱、富士山倒影、海賊船、美術博物館與百年溫泉旅館」的終極度假勝地。冬天晴天率高，從蘆之湖望向雪白富士山美到像明信片，但箱根交通牽涉 5 種以上工具，出發前務必先看懂這 3 件事：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              🚄 <strong>周遊券不含浪漫特快</strong>：箱根周遊券只能搭一般急行車；搭「浪漫特快」須另加買 <strong>¥1,200 特急券</strong>！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              ⛩️ <strong>水上鳥居走「逆時針」</strong>：早上 08:30 先衝元箱根港水上鳥居，完全免排 2 小時隊伍又順光！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              ⏰ <strong>16:30 末班車警報</strong>：大涌谷纜車與海賊船冬季 16:30～17:00 就停駛，務必提早下山！
            </div>
          </div>
        </div>

        {/* 區塊 1: 箱根周遊券與浪漫特快精算 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Ticket className="w-6 h-6 text-indigo-600" /> 1. 「箱根周遊券 (¥6,100)」到底划不划算？與浪漫特快加價規則一次看懂
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          小田急電鐵推出的<strong>「箱根周遊券（Hakone Freepass，2日券新宿出發 ¥6,100）」</strong>涵蓋了新宿往返小田原／箱根湯本的一般電車，以及箱根山區<strong>「8 大交通工具無限搭乘」</strong>（登山電車、登山纜車、空中纜車、海賊船、登山巴士等）。
        </p>

        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">玩法組合</th>
                <th className="p-3 border-r-2 border-black font-black">單買原價估算</th>
                <th className="p-3 border-r-2 border-black font-black">用周遊券成本</th>
                <th className="p-3 font-black">特派員實測結論</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-xs">
              <tr className="bg-emerald-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-emerald-900">
                  完整海陸空一圈<br/>
                  <span className="font-normal text-emerald-700">（電車＋纜車＋大涌谷＋海賊船＋巴士）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">
                  約 ¥7,600 ～ ¥8,400
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold text-emerald-700">
                  ¥6,100（2日券）
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  <strong>✅ 絕對必買！現省 ¥1,500+</strong>，而且不用在每個車站排隊買票，強羅公園、雕刻之森美術館還能出示周遊券享門票折扣！
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">
                  單純去溫泉旅館住一晚放空<br/>
                  <span className="font-normal text-gray-600">（只搭車到箱根湯本／強羅就泡湯）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">
                  約 ¥2,540 ～ ¥3,400
                </td>
                <td className="p-3 border-r-2 border-black font-mono text-red-700 font-bold">
                  ¥6,100（不划算）
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  ❌ 不需買周遊券，直接刷 Suica 或單買浪漫特快車票即可！
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-indigo-50/60 p-4 sketch-border border-2 border-black mb-8 text-xs text-gray-800 leading-relaxed">
          🚄 <strong>浪漫特快（Romancecar）加價與「展望席」搶票秘訣</strong>：<br/>
          • 持有箱根周遊券時，若想搭<strong>80 分鐘直達箱根湯本的「浪漫特快」</strong>，需於小田急官網（EMot / e-Romancecar）額外加購<strong>單程 ¥1,200 特急券</strong>。<br/>
          • 想搶「GSE / VSE 列車最前排或最後排<strong>全景透明展望席</strong>」？請在乘車日<strong>「前 1 個月日本時間 10:00（台灣時間 09:00）」</strong>準時上官網開搶！
        </div>

        {/* 區塊 2: 逆時針免排隊神動線 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Compass className="w-6 h-6 text-emerald-600" /> 2. 聰明旅人這樣走！省下 2 小時排隊的「逆時針箱根動線」
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          90% 的觀光客都會照著「順時針」走（湯本 ➔ 強羅 ➔ 大涌谷 ➔ 桃源台搭海賊船 ➔ 下午 15:00 才到元箱根水上鳥居），結果<strong>下午水上鳥居排隊長達 1.5～2 小時</strong>，還要在大逆光下搶拍！改成<strong>「逆時針走法」</strong>立刻完美避開人潮：
        </p>

        <div className="space-y-3 mb-8 text-xs">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-sm text-indigo-900">🌅 08:30 ｜箱根湯本站 ➔ 直接搭「箱根登山巴士 (H線)」直衝元箱根港（水上鳥居）</strong>
            <p className="text-gray-700 mt-1">
              早上先跳過強羅，直接從箱根湯本站搭巴士約 35 分鐘抵達「元箱根港」！早上 09:00 前的<strong>箱根神社「平和の鳥居（水上鳥居）」幾乎不用排隊或只需等 10 分鐘</strong>，還能拍到晨光順光照耀湖面的絕美富士山倒影！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-sm text-indigo-900">🏴‍☠️ 10:30 ｜搭乘「箱根海賊船」橫越蘆之湖（元箱根港 ➔ 桃源台港）</strong>
            <p className="text-gray-700 mt-1">
              從元箱根港上船前往桃源台，航程約 25 分鐘。晴天時在甲板吹風就能遠眺雪白富士山頂，氣勢十足！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-sm text-indigo-900">🥚 11:30 ｜箱根空中纜車 ➔ 「大涌谷」吃延壽黑蛋＋看地獄谷噴煙</strong>
            <p className="text-gray-700 mt-1">
              從桃源台搭纜車緩緩攀升越過山脊，必吃現煮「大涌谷黑蛋（5 顆 ¥500，據說吃一顆延壽 7 年）」與黑香草冰淇淋！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-sm text-indigo-900">🚋 14:00 ｜早雲山登山纜車 ➔ 強羅（雕刻之森美術館）➔ 箱根湯本溫泉街</strong>
            <p className="text-gray-700 mt-1">
              下午下山前往「強羅」逛工藝公園或到「雕刻之森美術館」拍彩色玻璃塔，最後搭乘復古箱根登山電車下山回箱根湯本吃溫泉饅頭、泡日歸溫泉完美收尾！
            </p>
          </div>
        </div>

        {/* 區塊 3: 山區氣候與停駛警報 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-red-600" /> 3. 大涌谷停駛＆山區 3 大避雷提醒
        </h3>
        <div className="sketch-border p-5 bg-rose-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            🌬️ <strong>地雷 1：強風／火山氣體導致空中纜車與海賊船臨時停駛</strong><br/>
            大涌谷標高超過 1,000 公尺，冬季強風時纜車容易停駛；此時請至箱根官網查詢「運行情報」，改搭「伊豆箱根巴士」或「箱根登山巴士」繞行下山（周遊券一樣可搭替代巴士！）。
          </p>
          <p>
            ⏰ <strong>地雷 2：切勿拖到 16:30 後還在山上</strong><br/>
            冬季箱根纜車約 <strong>16:15～16:30 末班</strong>，錯過後只能等班距很長的公車，且山區天黑後氣溫驟降至零度附近，務必提前規劃下山時間！
          </p>
          <p>
            🧳 <strong>地雷 3：大行李千萬別扛上登山巴士！善用「箱根行李託運服務」</strong><br/>
            若在箱根住溫泉旅館，可在「箱根湯本站」使用<strong>箱根行李託運服務（Hakone Baggage Service）</strong>，當日 12:30 前寄件直接幫你把 28 吋大行李箱送到溫泉飯店，讓你兩手空空輕鬆玩一圈！
          </p>
        </div>

        {/* 區塊 4: 行前裝備 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 4. 去箱根前必備 2 樣神隊友
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. 日本雙網吃到飽 eSIM（山區訊號不失聯）</strong>
              <p className="text-xs text-gray-600 mt-1">
                大涌谷與蘆之湖山區偶有訊號死角，挑選支援 Docomo / SoftBank 雙網自動切換的 eSIM，隨時能查「箱根交通運行狀況」與巴士時刻表！
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Umbrella className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 防風厚羽絨 ＋ 口罩（大涌谷硫磺味防護）</strong>
              <p className="text-xs text-gray-600 mt-1">
                大涌谷與蘆之湖甲板寒風刺骨，氣溫比東京低 5～7°C；若有呼吸道敏感者，建議在火山噴煙區戴上口罩。
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'tokyo-kamakura-enoshima-enoden-slamdunk-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 東京近郊鎌倉・江之島一日遊全攻略】江之電一日券 ¥800 回本精算 vs 小田急周遊券比較、灌籃高手平交道拍照新規與冬季看富士山絕景動線！',
    author: '黑白飛特派團隊',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027東京近郊鎌倉江之島自由行江之電一日券灌籃高手平交道富士山絕景一日遊全攻略',
    badge: '東京近郊必去',
    excerpt: '冬天去東京自由行，千萬別錯過湘南海岸「鎌倉・江之島」！12 月～2 月空氣乾燥晴朗，能見度最高，站在七里濱與江之島海邊就能直接望見整座雪白富士山！但 90% 新手去鎌倉都踩這三大地雷：上午 10 點後去「鎌倉高校前（灌籃高手平交道）」人擠人還被現場警衛吹哨驅離、沒算清楚「江之電一日券 (¥800)」搭幾站才回本、以及傻傻從新宿繞遠路浪費 1 小時車程！本篇實測整理新宿/東京車站出發最快路線、江之電不走回頭路時間表、小町通美食與江之島夕陽富士山秘境！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-cyan-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            冬日富士山海岸線
          </div>
          <h3 className="font-bold text-lg text-cyan-950 mb-2 flex items-center gap-2">
            <Compass className="w-5 h-5 text-cyan-700" /> 為什麼冬天最適合去鎌倉・江之島？3 大行前核心必知
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            距離東京市區僅約 <strong>60 分鐘車程</strong>的鎌倉與江之島，擁有古都寺院、百年復古「江之電」電車與閃耀的湘南海岸。很多人夏天去卻遇上霧茫茫看不到富士山——其實 <strong>12 月～2 月才是鎌倉看雪白富士山最清楚、最夢幻的季節</strong>！出發前先掌握這 3 個關鍵：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              📸 <strong>平交道 08:30 前拍</strong>：10:00 後「鎌倉高校前」爆滿且現場有警衛嚴格管制，站馬路拍照秒被吹哨驅離！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🎫 <strong>江之電搭 4 趟才回本</strong>：江之電一日券「のりおりくん」¥800，只搭 2～3 站直接刷 Suica 更便宜！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🗻 <strong>16:30 衝江之島看夕陽</strong>：晴天傍晚在七里濱或江之島稚兒之淵，可拍到「夕陽海浪＋富士山頂」神級剪影！
            </div>
          </div>
        </div>

        {/* 區塊 1: 交通票券比較 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Train className="w-6 h-6 text-indigo-600" /> 1. 新宿／東京出發怎麼搭？「小田急江之島・鎌倉周遊券」vs「JR + 江之電一日券」精算
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          去鎌倉最常被問：「到底要買小田急周遊券，還是直接刷西瓜卡？」其實只要看你的<strong>「東京住宿地點」</strong>就能一秒決定：
        </p>

        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">出發地點 / 交通方案</th>
                <th className="p-3 border-r-2 border-black font-black">票價參考</th>
                <th className="p-3 border-r-2 border-black font-black">單程時間</th>
                <th className="p-3 font-black">特派員實測推薦對象</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-xs">
              <tr className="bg-indigo-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">
                  小田急「江之島・鎌倉周遊券」<br/>
                  <span className="font-normal text-indigo-700">（新宿出發來回＋江之電無限搭）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">
                  ¥1,640（成人）
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  約 65 分鐘<br/>
                  <span className="text-gray-500">（新宿 ➔ 藤澤/片瀨江之島）</span>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  <strong>✅ 住新宿・池袋・涉谷者唯一首選！</strong>含新宿往返車票＋全線江之電隨便搭，去回不走回頭路，CP 值爆表！
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-emerald-900">
                  JR 湘南新宿線 / 橫須賀線<br/>
                  ＋ 江之電一日券 (¥800)
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">
                  JR 單程約 ¥950<br/>
                  ＋ 江之電一日券 ¥800
                </td>
                <td className="p-3 border-r-2 border-black font-mono">
                  約 55 分鐘<br/>
                  <span className="text-gray-500">（東京/品川/上野 ➔ 鎌倉站）</span>
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  <strong>✅ 住東京車站・銀座・上野・淺草首選！</strong>直接搭 JR 橫須賀線或上野東京線免換車直達「鎌倉站」，出站就是小町通！
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-amber-50 p-4 sketch-border border-2 border-black mb-8 text-xs text-gray-800 leading-relaxed">
          💡 <strong>江之電一日券（のりおりくん ¥800）回本小提醒</strong>：<br/>
          江之電單程票價為 ¥200～¥310。如果你當天至少會搭 <strong>4 次以上</strong>（例如：鎌倉 ➔ 長谷大佛 ➔ 鎌倉高校前 ➔ 七里濱吃 Bills 鬆餅 ➔ 江之島），買 ¥800 一日券就回本且免一直排隊買票；若只搭 2～3 趟（例如鎌倉 ➔ 高校前 ➔ 江之島），直接刷 iPhone Suica 只要 ¥460～¥520 更省錢！
        </div>

        {/* 區塊 2: 不走回頭路黃金一日遊時間表 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Clock className="w-6 h-6 text-purple-600" /> 2. 鎌倉・江之島「逆向順遊」零遺憾一日時間表（含夕陽富士山）
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          大部分觀光客都 10:30 才從鎌倉站出發，一路擠到下午才去江之島。照著這份<strong>錯峰不走回頭路動線</strong>，拍照、美食、富士山一次全收：
        </p>

        <div className="space-y-3 mb-8 text-xs">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-sm text-indigo-900">🌅 08:00～09:00 ｜「鎌倉高校前」灌籃高手平交道（最清靜！）</strong>
            <p className="text-gray-700 mt-1">
              早上先直接搭車衝「鎌倉高校前站」，此時觀光大軍還沒到，海面閃閃發亮！拍完經典綠色江之電通過平交道後，順道在海邊步道散步 5 分鐘去七里濱。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-sm text-indigo-900">🥞 09:30～11:30 ｜七里濱海景早餐 ＋ 長谷站（鎌倉大佛 / 長谷寺）</strong>
            <p className="text-gray-700 mt-1">
              可到七里濱「Bills」吃海景香蕉鬆餅或「Pacific DRIVE-IN」，接著搭江之電至「長谷站」參拜高德院鎌倉大佛與長谷寺。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-sm text-indigo-900">🍡 12:00～14:30 ｜鎌倉小町通美食掃街 ＋ 鶴岡八幡宮</strong>
            <p className="text-gray-700 mt-1">
              回到「鎌倉站」逛小町通：必吃吻仔魚丼飯（しらす丼）、現烤糰子、鎌倉茶茶抹茶冰淇淋與豊島屋鴿子餅乾，沿若宮大路參拜鶴岡八幡宮。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-sm text-indigo-900">🗻 15:00～17:30 ｜江之島神社 ＋ 稚兒之淵看夕陽富士山</strong>
            <p className="text-gray-700 mt-1">
              搭江之電至「江之島站」，買大章魚仙貝一路逛上江之島神社（可購買付費電扶梯 Escar 省腳力），傍晚 16:30 準時在「海蠟燭展望台」或島尾「稚兒之淵」欣賞夕陽與雪白富士山同框！回程直接從「片瀨江之島站」搭小田急或「湘南單軌電車」接大船站回東京。
            </p>
          </div>
        </div>

        {/* 區塊 3: 3 大踩雷警告 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-red-600" /> 3. 鎌倉旅遊 3 大踩雷新規（千萬別觸犯！）
        </h3>
        <div className="sketch-border p-5 bg-rose-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            🚨 <strong>地雷 1：站在馬路中間拍灌籃高手平交道</strong><br/>
            因近年發生多起遊客闖入車道拍照險象，鎌倉高校前路口已全天候派駐保全警衛並架設護欄！<strong>嚴禁跨越人行道白線、嚴禁站上馬路或進入平交道黃線內拍照</strong>，違規會被當場吹哨警告驅離。
          </p>
          <p>
            🚨 <strong>地雷 2：江之電「極易客滿擠不上車」＋ 週末別帶大行李</strong><br/>
            江之電只有 2～4 節迷你車廂，下午 14:00～17:00 在鎌倉高校前站經常連續兩班擠不上去！<strong>絕對不要拖著 28 吋大行李箱搭江之電</strong>，全車廂走道窄到根本塞不下。
          </p>
          <p>
            🚨 <strong>地雷 3：小町通「嚴禁邊走邊吃」條例</strong><br/>
            鎌倉市政府已明文制定禁止「邊走邊吃（食べ歩き）」禮儀條例！在小町通買完可樂餅、糰子或冰淇淋，務必站在店門口或指定立食區吃完並把垃圾丟進店家回收桶再離開。
          </p>
        </div>

        {/* 區塊 4: 行前清單 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 4. 去湘南海岸必備 3 小法寶
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. Apple Pay Suica ＋ 雙網高速 eSIM</strong>
              <p className="text-xs text-gray-600 mt-1">
                JR、小田急、江之電與湘南單軌電車全線支援手機交通卡，進出站免排隊；搭配不斷線 eSIM，隨時上「富士山見指數」網站確認當天能不能看到清楚富士山！
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Umbrella className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 防風保暖大衣與圍巾（海邊體感溫度極低）</strong>
              <p className="text-xs text-gray-600 mt-1">
                冬季江之島海風極大，體感溫度會比東京市區再低 3～5°C，傍晚等夕陽時記得帶好圍巾、毛帽與暖暖包！
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'tokyo-karuizawa-winter-ski-outlet-shinkansen-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 東京近郊輕井澤冬日全攻略】北陸新幹線 65 分鐘直達！JR 東京廣域周遊券 ¥15,000 回本精算、王子滑雪場新手體驗、Outlet 掃貨動線與冬天騎單車避雷！',
    author: '黑白飛特派團隊',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1551524164-687a55dd1126?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027東京近郊輕井澤自由行北陸新幹線JR東京廣域周遊券王子滑雪場Outlet避坑全攻略',
    badge: '東京近郊必玩',
    excerpt: '想去東京看雪、玩滑雪又想逛全日本最美 Outlet，但不想大老遠飛北海道？從東京車站搭北陸新幹線只要 65 分鐘就能直奔「輕井澤」！但新手常踩三大坑：沒精算就跟風買 ¥15,000 的「JR 東京廣域周遊券」結果只跑輕井澤一日遊反而虧本、冬天看著舊攻略去租腳踏車結果凍到手指沒知覺且路面結冰危險、以及沒搶對新幹線指定席與大行李置物櫃位置！本篇一次算清交通回本公式、輕井澤王子滑雪場/Outlet 黃金動線與冬日防寒避坑指南！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-sky-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            東京 65 分鐘直達雪國
          </div>
          <h3 className="font-bold text-lg text-sky-950 mb-2 flex items-center gap-2">
            <Snowflake className="w-5 h-5 text-sky-700" /> 不用飛北海道也能玩雪！2026 輕井澤自由行 3 大行前必知
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            位於長野縣的<strong>輕井澤（Karuizawa）</strong>，冬天氣溫乾爽、人造雪與天然雪覆蓋山頭，加上車站南口一出來就是超好買的<strong>輕井澤王子購物廣場（Outlet）</strong>與<strong>輕井澤王子大飯店滑雪場</strong>，是東京近郊冬日CP值最高的王牌景點！但出發前務必先看懂這 3 件事：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              🚄 <strong>只去輕井澤別買 Pass</strong>：單買新幹線來回約 ¥11,600，買 ¥15,000 周遊券只去輕井澤會<strong>倒虧三千多</strong>！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🚲 <strong>冬天千萬別租腳踏車</strong>：零下寒風騎車極痛苦且路面有暗冰易摔車，請改搭公車或計程車！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🛍️ <strong>Outlet 19:00 就關門</strong>：冬季輕井澤 Outlet 平日多在 19:00 打烊，千萬別排在滑雪後才去逛一小時！
            </div>
          </div>
        </div>

        {/* 區塊 1: JR 東京廣域周遊券回本精算 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Ticket className="w-6 h-6 text-indigo-600" /> 1. 「JR 東京廣域周遊券 (¥15,000)」買不買？輕井澤新幹線真實回本精算
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          「JR 東京廣域周遊券（JR TOKYO Wide Pass）」漲價至 <strong>成人 ¥15,000（連續 3 日）</strong>後，已經不是閉著眼睛買都能回本的神卡了！請直接對照你的行程天數：
        </p>

        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">行程規劃組合</th>
                <th className="p-3 border-r-2 border-black font-black">單買車票總價</th>
                <th className="p-3 border-r-2 border-black font-black">周遊券 (¥15,000)</th>
                <th className="p-3 font-black">特派員結論</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-xs">
              <tr className="bg-rose-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-rose-900">
                  只排「東京 ⇄ 輕井澤」來回
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">
                  約 ¥11,360 ～ ¥12,040<br/>
                  <span className="font-normal text-gray-500">（北陸新幹線指定席來回）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono text-red-700 font-bold">
                  ¥15,000（反虧 ¥3,000！）
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  <strong>❌ 不要買周遊券！</strong>直接用「JR 東日本官網 (Eki-net)」單買早鳥特價票（えきねっとトクだ値，最高可打 7～85 折）更便宜！
                </td>
              </tr>
              <tr className="bg-emerald-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-emerald-900">
                  3 天內跑「輕井澤 ＋ 河口湖（富士回遊）」或「越後湯澤滑雪」
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">
                  約 ¥20,000 ～ ¥27,000<br/>
                  <span className="font-normal text-gray-500">（含 NEX 成田特快更省）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono text-emerald-700 font-bold">
                  ¥15,000（激省 ¥5,000+！）
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  <strong>✅ 必買回本神券！</strong>只要 3 天內有「輕井澤＋越後湯澤 GALA」或「輕井澤＋富士回遊＋成田機場 NEX」，直接現賺五千日圓以上！
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 區塊 2: 輕井澤一日/兩日不走回頭路動線 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Compass className="w-6 h-6 text-emerald-600" /> 2. 南口 vs 北口完全不同世界！輕井澤冬天最順不繞路攻略
        </h3>
        <div className="grid md:grid-cols-2 gap-5 mb-8 text-xs">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2">⛷️ 南口（出站即達：滑雪場 ＋ Outlet）</h4>
            <p className="text-gray-700 leading-relaxed space-y-1.5">
              • <strong>輕井澤王子大飯店滑雪場</strong>：從車站南口搭免費接駁巴士只要 <strong>2 分鐘</strong>（走路約 10 分鐘）！超過一半是緩坡初級雪道，<strong>非常適合第一次體驗雙板/單板滑雪的新手與親子玩雪</strong>，且全套雪具雪衣皆可在現場租借。<br/>
              • <strong>輕井澤王子購物廣場（Outlet）</strong>：擁有 240 家品牌（Gucci、Coach、Nike、North Face、Le Creuset 等），森林木屋造景超美。<strong>提醒：冬季營業多為 10:00～19:00，建議最晚下午 15:30 就進去開逛！</strong>
            </p>
          </div>
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2">🌲 北口 / 中輕井澤（舊輕井澤銀座 ＋ 星野溫泉）</h4>
            <p className="text-gray-700 leading-relaxed space-y-1.5">
              • <strong>雲場池 ＆ 舊輕井澤銀座通</strong>：逛完老街必買「澤屋果醬」、Mikado 摩卡霜淇淋、淺野屋麵包。<br/>
              • <strong>星野度假區（榆樹街小鎮 ＋ 高原教堂 ＋ 蜻蜓之湯）</strong>：冬天晚上在輕井澤高原教堂常有浪漫點燈活動，滑完雪去「星野蜻蜓之湯」泡露天溫泉超療癒！<br/>
              • <strong>交通提醒</strong>：從輕井澤站可搭「信濃鐵道」1 站到「中輕井澤站」，或搭乘西武觀光巴士/星野免費接駁車前往。
            </p>
          </div>
        </div>

        {/* 區塊 3: 冬天 3 大避坑提醒 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-amber-600" /> 3. 輕井澤冬季自由行 3 大血淚避坑提醒
        </h3>
        <div className="sketch-border p-5 bg-amber-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            🚲 <strong>避坑 1：別信「四季皆宜騎腳踏車」！12 月～3 月騎車會後悔</strong><br/>
            春夏秋騎電動腳踏車逛輕井澤非常愜意，但 <strong>12 月～3 月氣溫常在 -5°C ～ 3°C</strong>，騎車迎風像刀割，且樹蔭下與橋面常有結冰（Black Ice）非常危險！冬季請改搭巴士或 2～4 人分攤計程車（車站到星野溫泉車資約 ¥2,000～¥2,500）。
          </p>
          <p>
            🧳 <strong>避坑 2：Outlet 逛街千萬別拖行李箱！置物櫃搶位秘訣</strong><br/>
            若預計買大包小包回東京，輕井澤車站與 Outlet 內雖有投幣置物櫃，但假日早上 10:30 後大型置物櫃就滿了！建議住東京的人<strong>兩手空空一日往返最輕鬆</strong>（戰利品裝進輕便摺疊大購物袋即可）。
          </p>
          <p>
            🚄 <strong>避坑 3：北陸新幹線「かがやき (Kagayaki)」全車指定席！</strong><br/>
            開往輕井澤的北陸新幹線中，「はくたか (Hakutaka)」與「あさま (Asama)」才有自由席車廂；如果看到「かがやき」標示，它通常不停輕井澤且全車皆須劃位，上車前務必看清列車名稱與車廂號碼！
          </p>
        </div>

        {/* 區塊 4: 行前裝備總結 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 4. 特派員總結：去輕井澤必帶 3 樣裝備
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. 防滑防水鞋 ＋ 墨鏡（滑雪場防雪盲）</strong>
              <p className="text-xs text-gray-600 mt-1">
                輕井澤 Outlet 與街道積雪融雪後非常濕滑，穿防潑水且鞋底紋路深的鞋最安全；若要玩雪滑雪，強烈建議戴太陽眼鏡防止雪地反光刺眼。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 日本雙網高速 eSIM（查巴士時刻表＋叫車）</strong>
              <p className="text-xs text-gray-600 mt-1">
                輕井澤郊區公車班距約 30～60 分鐘一班，手機隨時查 Google Maps 公車動態與新幹線班次才不會在寒風中苦等！
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Luggage className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">3. 折疊手提袋 ＋ 隨身行李秤</strong>
              <p className="text-xs text-gray-600 mt-1">
                在輕井澤 Outlet 買冬衣、球鞋與鍋具極易爆買超重！回程前用行李秤把關重量，避開廉航登機門高額超重罰金。
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'japan-sakura-2027-forecast-flight-booking-guide',
    category: '必讀攻略',
    title: '【2027 日本賞櫻早鳥全攻略】2 月河津櫻 vs 3～4 月東京/京都/大阪/福岡滿開預測、避開清明連假貴3倍搶票公式、賞櫻野餐地雷與清晨零人潮名所時間表！',
    author: '黑白飛特派團隊',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2027日本賞櫻自由行東京京都大阪福岡櫻花預測河津櫻早鳥機票避坑攻略',
    badge: '2027賞櫻搶票',
    excerpt: '想在 2027 年春天去日本看滿開櫻花，現在 12 月正是鎖定早鳥甜甜價的最後黃金窗口！但 90% 賞櫻新手常踩三大地雷：傻傻等到清明連假才飛結果機票貴 2～3 倍還只看到長滿綠葉的「葉櫻」、不知道 2 月底就能搭車去伊豆看爆開粉紅「河津櫻」且機票只要淡季一半價、以及晚上賞夜櫻穿太少凍到發抖！本篇整理 2027 日本五大賞櫻區花期參考、錯峰省萬元搶票時間表、夜櫻防寒與上野/目黑川/嵐山避開人潮拍攝時段！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-pink-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            2027 早鳥搶票窗口
          </div>
          <h3 className="font-bold text-lg text-pink-950 mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-pink-700" /> 為什麼 12 月就要開始看 2027 日本賞櫻機票？3 大省錢關鍵
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            每年 3 月下旬至 4 月初是日本旅遊最狂熱的旺季，只要等到 1 月底櫻花預測正式公布後才下手，廉航來回含稅票價往往瞬間飆破 NT$ 16,000～22,000，連市區商旅房價都會翻倍！想用「NT$ 6,000～9,000」漂亮價格追櫻，一定要趁現在先抓準這 3 個秘密：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              🌸 <strong>3 月下旬已滿開</strong>：近年暖冬效應，東京/福岡常在 <strong>3/20～3/30</strong> 滿開，別死守 4 月清明連假！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🚄 <strong>2 月搶先看河津櫻</strong>：2 月中～3 月初機票還在淡季低點，從東京出發 2.5 小時就能看滿山粉紅早櫻！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🏨 <strong>先訂可免費取消飯店</strong>：看到心儀區間先用「免費取消」鎖住東橫 INN / 連鎖飯店，再等促銷機票！
            </div>
          </div>
        </div>

        {/* 區塊 1: 2027 各區花期對照表 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CalendarDays className="w-6 h-6 text-pink-600" /> 1. 2027 日本各區賞櫻黃金週期參考表（早櫻 / 染井吉野櫻 / 晚櫻）
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          日本櫻花從「開花」到「滿開」約 5～7 天，滿開後約可維持 7 天（若遇春雨會提早吹雪）。依據歷年氣象趨勢與花種特性，幫大家整理出<strong>最穩妥的訂票日期區間</strong>：
        </p>

        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">賞櫻地區 / 品種</th>
                <th className="p-3 border-r-2 border-black font-black">歷年滿開黃金週</th>
                <th className="p-3 border-r-2 border-black font-black">機票價格帶</th>
                <th className="p-3 font-black">必去代表名所與特派員建議</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-xs">
              <tr className="bg-pink-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-pink-900">
                  伊豆・河津櫻<br/>
                  <span className="font-normal text-pink-700">（早春粉紅濃櫻）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">2 月中旬 ～ 3 月初</td>
                <td className="p-3 border-r-2 border-black font-bold text-emerald-700">💚 淡季甜甜價<br/>(省 50% 以上！)</td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  <strong>CP 值最高首選！</strong>花期長達一個月、顏色極粉嫩。從東京站搭「踊子號」直達約 2.5 小時，還可順遊熱海梅園與伊豆溫泉。
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">
                  東京 / 福岡（九州）
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">3 月 23 日 ～ 4 月 2 日</td>
                <td className="p-3 border-r-2 border-black font-bold text-amber-700">⚠️ 3 月底較甜<br/>4 月連假翻倍</td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  東京推薦<strong>千鳥之淵、目黑川、新宿御苑</strong>；福岡推薦<strong>舞鶴公園、西公園</strong>。強烈建議 3/23～3/31 出發避開清明連假！
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">
                  大阪 / 京都（關西）
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">3 月 28 日 ～ 4 月 6 日</td>
                <td className="p-3 border-r-2 border-black font-bold text-red-700">🔥 旺季高價區<br/>(務必早鳥鎖票)</td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  京都推薦<strong>哲學之道、背割堤、鴨川、嵐山</strong>；大阪推薦<strong>大阪城公園、造幣局（4月中晚櫻）</strong>。
                </td>
              </tr>
              <tr className="bg-sky-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-sky-900">
                  東北 / 北海道（晚櫻）
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">4 月中旬 ～ 5 月初</td>
                <td className="p-3 border-r-2 border-black font-bold text-emerald-700">💚 避開清明人潮</td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  錯過 3 月末沒關係！<strong>弘前公園（青森）、角館（秋田）、五稜郭（函館）</strong>在 4 月下旬接力滿開，且北海道還能賞到壯觀櫻吹雪！
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 區塊 2: 避開貴 3 倍機票的搶票心法 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Plane className="w-6 h-6 text-indigo-600" /> 2. 不想買貴 3 倍！2027 春季賞櫻機票 3 大聰明買法
        </h3>
        <div className="sketch-border p-5 bg-amber-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            💸 <strong>解法 1：鎖定「3/20～3/29 週二去、週一或週二回」避開連假</strong><br/>
            台灣清明與兒童節連假（4/2～4/5）是全年最恐怖的票價黑洞！只要把出發日提前到 <strong>3 月第 4 週平日</strong>，不僅正好搭上東京、福岡、京都最美開花～滿開期，機票含稅常常比連假便宜 NT$ 6,000～10,000！
          </p>
          <p>
            💸 <strong>解法 2：改買「鄰近機場不同點進出」或飛名古屋 / 福岡</strong><br/>
            當東京、關西機場票價飆高時，飛<strong>名古屋（中部國際機場）</strong>賞名城櫻花、或買<strong>福岡進＋廣島/大阪出</strong>，機票常有意想不到的甜甜價，還能一次解鎖不同城市！
          </p>
          <p>
            💸 <strong>解法 3：善用「早鳥飯店免費取消」先卡位</strong><br/>
            賞櫻季的「房價漲幅比機票更誇張」！建議現在就可以先在訂房網鎖定 2 個候選週期的「<strong>可免費取消房型</strong>」，等廉航冬季大促或甜甜價出現一併買機票，再把沒用到的飯店免費退掉（但務必設行事曆提醒退房截止日！）。
          </p>
        </div>

        {/* 區塊 3: 清晨無人潮時段與野餐避坑 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Clock className="w-6 h-6 text-purple-600" /> 3. 告別萬人頭海！賞櫻名所「清晨包場時間表」與夜櫻 3 大地雷
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8 text-xs">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-2">📸 清晨 06:30～08:00 才是真正仙境！</h4>
            <p className="text-gray-700 leading-relaxed">
              目黑川、上野公園、京都哲學之道在上午 10:00 後就會擠滿旅行團與野餐人潮，拍照背景全是路人。<strong>只要早起在 07:00 前抵達</strong>，晨光斜射在粉白花瓣上超夢幻，且幾乎只有晨跑的日本居民，隨手拍都是電影畫面！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-2">🌙 賞夜櫻與草地野餐 3 大防踩雷提醒</h4>
            <p className="text-gray-700 leading-relaxed">
              1. <strong>防寒必備</strong>：3 月底東京/京都晚上常降到 6°C～9°C，看夜櫻記得穿防風外套＋帶暖暖包！<br/>
              2. <strong>嚴禁扯折樹枝＆踩草根</strong>：日本公園巡邏員會嚴格制止拉櫻花樹枝拍照或踩踏樹根。<br/>
              3. <strong>自備垃圾袋</strong>：賞櫻季垃圾桶常爆滿，請將食物包裝自行帶回飯店或超商丟棄。
            </p>
          </div>
        </div>

        {/* 區塊 4: 行前總結 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 4. 2027 賞櫻出發前 3 大必備裝備
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. 高速雙網 eSIM ＋ 即時開花情報 App（「桜のきもち」）</strong>
              <p className="text-xs text-gray-600 mt-1">
                賞櫻最需要每天早上看最新「滿開實況」機動調整景點！搭配不斷線吃到飽 eSIM，隨時查地圖改行程不卡頓。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Umbrella className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 輕便摺疊晴雨傘 ＆ 旅遊不便險</strong>
              <p className="text-xs text-gray-600 mt-1">
                俗稱「催花雨」的春雨說下就下，且春季氣流較不穩偶有側風誤點，隨身攜帶摺疊傘並投保不便險最安心。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Luggage className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">3. 隨身行李秤（防櫻花限定商品買到超重）</strong>
              <p className="text-xs text-gray-600 mt-1">
                每年春天星巴克櫻花杯、限定甜點與春裝超好買！帶著行李秤精準控重，避免回程廉航被罰超重費。
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'korea-seoul-busan-dining-taxi-winter-traps-2026',
    category: '必讀攻略',
    title: '【2026-2027 韓國首爾・釜山避坑全攻略】餐廳「一人不接待／烤肉最少點2份」潛規則、明洞弘大防黑車叫車術、220V 雙圓孔轉接頭與零下手機防關機實測！',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027韓國首爾釜山自由行避坑攻略餐廳一人不接待KakaoT叫車防黑車220V轉接頭零下手機防關機',
    badge: '2026韓國必讀',
    excerpt: '去韓國首爾、釜山吃烤肉、逛弘大明洞，千萬不要拿著台灣或日本的旅遊習慣直接衝！90% 第一次飛韓國的新手都曾踩過這四大陷阱：走進烤肉店或一隻雞卻被告知「一人不接待」或「最少須點 2 份起跳」、深夜在弘大路邊攔計程車被司機拒絕或亂喊價、忘記韓國是 220V「豬鼻子雙圓孔插座」導致電器插不進去、以及零下寒風中 iPhone 電量剩 40% 直接秒關機！本篇完整整理 2026 韓國獨旅/雙人用餐解方、Uber/Kakao T 安全叫車、Olive Young 現場免稅門檻與冬季保命裝備！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-blue-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            2026 韓國防踩雷指南
          </div>
          <h3 className="font-bold text-lg text-blue-950 mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-700" /> 首爾・釜山自由行出發前必看！台港旅客最常踩的 3 大韓國潛規則
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            韓國物價親民、機票含稅常只要台幣 4 千～6 千元，是週末快閃首選！但韓國的餐飲文化、計程車生態與電力規格都跟日本截然不同，出發前先把這 3 件事記起來，保證整趟旅程順暢不踩雷：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              🥩 <strong>烤肉/鍋物最少點 2 份</strong>：多數傳統餐廳拒絕「1 人用餐」，獨旅請鎖定「혼밥（獨食）專門店」或一人鍋！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🚕 <strong>拒絕路邊喊價黑車</strong>：在明洞/弘大請用 <strong>Uber (UT) 或 Kakao T</strong> 叫車，別搭黑色模範計程車（貴兩倍）！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🔌 <strong>220V 雙圓孔＋低溫防關機</strong>：台灣扁平插頭完全插不進去！冬天出門手機跟行動電源務必貼身保暖！
            </div>
          </div>
        </div>

        {/* 區塊 1: 一人不接待與低消潛規則 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Utensils className="w-6 h-6 text-rose-600" /> 1. 餐廳「一人不接待（혼밥拒絕）」？韓國烤肉、部隊鍋與一隻雞點餐真相
        </h3>
        <div className="sketch-border p-5 bg-white border-2 border-black mb-8 space-y-3 text-sm text-gray-800">
          <p>
            韓國文化講究「大家一起圍桌共食」，因此<strong>許多烤肉店、陳玉華一隻雞、馬鈴薯排骨湯、部隊鍋都有「2 인분 이상（需點 2 人份以上）」的鐵則</strong>！就算一個人願意花兩份錢，部分熱門排隊店在尖峰時段仍會拒絕單人佔用四人桌。
          </p>
          <div className="bg-rose-50/70 p-4 sketch-border border border-black space-y-2 text-xs leading-relaxed">
            <p>✅ <strong>獨旅／小食量旅人的 3 大完美解法</strong>：</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li><strong>關鍵字搜尋「혼밥（獨食）」</strong>：在 Naver Map 搜尋「餐廳名 + 혼밥」，或在弘大/新村/江南挑選專門的一人烤肉（如「獨享烤肉 싸움의고수」）、雪濃湯、豬肉湯飯、血腸湯飯與飯捲天國，一個人吃超自在！</li>
              <li><strong>避開 18:30～20:30 晚餐大尖峰</strong>：若真的很想一個人吃兩份烤肉，選在下午 14:30～16:30 冷門離峰時段入店，老闆通常會點頭放行！</li>
              <li><strong>外送回飯店享用</strong>：透過「Creatrip」或飯店櫃台代訂橋村炸雞（BHC / Kyochon），一人在飯店配啤酒追劇最爽！</li>
            </ul>
          </div>
        </div>

        {/* 區塊 2: 計程車防坑與叫車 App */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Car className="w-6 h-6 text-amber-600" /> 2. 明洞・弘大深夜叫車防坑術：別被「路邊喊價黑車」跟「模範計程車」宰割！
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8 text-xs">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-2">❌ 千萬別碰的兩種計程車</h4>
            <p className="text-gray-700 leading-relaxed space-y-1.5">
              1. <strong>深夜路邊不跳表喊價車</strong>：在明洞、東大門或弘大夜店街外排班的車，常直接對外國人開價 ₩30,000～₩50,000（原本跳表只要 ₩8,000）！<br/>
              2. <strong>黑色「模範計程車（모범택시）」</strong>：車身全黑掛黃色頂燈，起跳價是一般橘/銀色計程車的 <strong>1.5～2 倍</strong>，搭 15 分鐘就破台幣五六百元！
            </p>
          </div>
          <div className="sketch-border p-4 bg-emerald-50/50 border-2 border-black">
            <h4 className="font-bold text-sm text-emerald-950 mb-2">✅ 最安全省錢的叫車 App</h4>
            <p className="text-gray-700 leading-relaxed">
              • <strong>Uber（韓國版 UT）</strong>：不需韓國手機號碼！直接用台灣/香港原本的 Uber 帳號與信用卡綁定扣款，中文介面、上車前顯示預估車資，<strong>完全杜絕繞路與語言溝通問題</strong>！<br/>
              • <strong>Kakao T</strong>：韓國國民叫車軟體，車量最多，選擇「Pay to Driver（現場付款）」即可免綁韓國卡，下車刷 WOWPASS / T-money 或現金！
            </p>
          </div>
        </div>

        {/* 區塊 3: 電壓轉接頭與零下防關機 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Zap className="w-6 h-6 text-indigo-600" /> 3. 220V「豬鼻子雙圓孔」轉接頭陷阱 ＆ 冬天零下手機電量 40% 秒關機！
        </h3>
        <div className="sketch-border p-5 bg-amber-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            🔌 <strong>台灣扁頭插頭完全不能用！韓國是「220V 雙圓孔（Type C / Type F 豬鼻子）」</strong>：<br/>
            很多人以為日韓一樣，結果到首爾飯店才發現牆壁插座是凹進去的圓洞！雖然台灣手機充電器本身支援 100-240V 國際電壓，但<strong>一定要帶「圓柱直徑 4.8mm 的歐規/韓規雙圓孔轉接頭」</strong>（若帶只支援 110V 的吹風機或離子夾直接插上去會當場燒毀冒煙！）。
          </p>
          <p>
            🥶 <strong>冬季首爾 -5°C ～ -12°C 手機電池保護機制</strong>：<br/>
            冬天的首爾體感極寒，把 iPhone 拿在手上邊走邊查 Naver Map，鋰電池在低溫下電壓驟降，<strong>常常電量還有 35%～45% 就突然黑屏關機</strong>！一旦關機，電子登機證、WOWPASS App 與叫車軟體全不能用！<br/>
            👉 <strong>保命對策</strong>：手機不滑時放進有暖暖包的大衣內袋（別直接貼著暖暖包，隔一層布即可），並隨身攜帶 10,000mAh 行動電源！
          </p>
        </div>

        {/* 區塊 4: Olive Young 與韓國現場退稅門檻 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Receipt className="w-6 h-6 text-emerald-600" /> 4. Olive Young / 樂天超市買完直接免稅！2026 韓國退稅懶人門檻
        </h3>
        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">退稅方式</th>
                <th className="p-3 border-r-2 border-black font-black">最低消費門檻</th>
                <th className="p-3 border-r-2 border-black font-black">單筆 / 總額上限</th>
                <th className="p-3 font-black">實戰操作要點</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-xs">
              <tr className="bg-emerald-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-emerald-900">
                  現場立即免稅<br/>
                  <span className="font-normal text-emerald-700">（Immediate Tax Refund）</span>
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">單筆滿 ₩15,000</td>
                <td className="p-3 border-r-2 border-black font-mono">
                  單筆最高 ₩1,000,000<br/>
                  單趟總計 ₩5,000,000
                </td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  <strong>Olive Young、CU、GS25、大型樂天超市適用！</strong>結帳時直接出示<strong>「護照正本」</strong>，櫃台立刻扣除稅額結帳，<strong>去機場完全不用再排隊退稅</strong>！
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-blue-900">
                  市區退稅機 / 機場退稅
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">單筆滿 ₩15,000</td>
                <td className="p-3 border-r-2 border-black font-mono">依消費額級距退稅</td>
                <td className="p-3 text-gray-700 leading-relaxed">
                  若購買百貨精品、服飾或超過單筆百萬韓元限額，請向店員索取「Tax Free 退稅單」，並於仁川/金海機場過海關前至退稅機掃描護照與單據。
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 區塊 5: 行前清單 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-indigo-600" /> 5. 特派員總結：2026 韓國行前 3 大神器
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. Naver Map ＋ 韓國原生 SKT/KT 吃到飽 eSIM</strong>
              <p className="text-xs text-gray-600 mt-1">
                Google Maps 在韓國沒有步行與開車導航，出發前務必先裝好 Naver Map（支援繁體中文）與韓國原生高速網卡，地鐵轉乘與叫車才不會卡死。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <CreditCard className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. WOWPASS ＋ T-money 交通卡 ＋ 少許韓元現金</strong>
              <p className="text-xs text-gray-600 mt-1">
                95% 韓國商店可直接刷海外信用卡或 WOWPASS，但廣藏市場攤販、路邊魚板攤與 T-money 儲值仍需準備少量韓元紙鈔。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Luggage className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">3. 隨身行李秤（防 Olive Young 與零食買爆超重）</strong>
              <p className="text-xs text-gray-600 mt-1">
                首爾釜山廉航來回只要 4～6 千元，但現場托運行李超重費動輒上千元！行前帶上迷你行李秤，回程打包超安心。
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'japan-restaurant-dining-traps-otoshi-booking-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本餐廳點餐＆訂位避坑全攻略】居酒屋「お通し小菜座位費」潛規則、一人一杯飲料低消、舊食券機拒收新版日鈔與 Tabelog 放鳥扣款新規全實測！',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本餐廳點餐訂位避坑攻略お通し小菜費一人一杯低消新版日幣食券機Tabelog取消罰金',
    badge: '2026餐飲避雷',
    excerpt: '去日本吃美食，最怕開開心心排隊一小時，最後卻因為不懂當地規矩鬧得不愉快！90% 台灣與香港旅客都遇過這四大日本用餐地雷：居酒屋莫名送上沒點的小菜（お通し）結帳每人多收 ¥500～¥800、兩個人共吃一碗拉麵或只點一杯飲料被店員當場拒絕（One Drink 制）、拿 2024 年新版日幣紙鈔投拉麵食券機一直被吐出來、以及網路訂位臨時取消被信用卡直接扣款 100% 套餐費！本篇實測整理日本餐廳隱藏消費與訂位生存指南！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-orange-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            2026 美食防踩雷
          </div>
          <h3 className="font-bold text-lg text-orange-950 mb-2 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-orange-700" /> 結帳為什麼莫名多出一千多日圓？日本餐廳 3 大必知潛規則！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            日本餐飲文化講究職人精神與座位週轉率，有許多在台灣、香港餐廳不會遇到的「不成文規矩」。了解背後的邏輯，就不會在現場誤會店員多算錢，也不會不小心踩到店家的地雷！
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              🥢 <strong>お通し不是免費招待</strong>：居酒屋一入座端上的小菜是「強制座位費」，每人約 ¥350～¥800！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🍺 <strong>一人一杯／一人一碗</strong>：多數居酒屋規定每人必點一杯飲料，拉麵名店嚴禁兩人分食一碗麵！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              💴 <strong>新鈔在老店食券機卡關</strong>：不少拉麵店與投幣機仍未升級，務必隨身帶「舊版紙鈔與 ¥1,000 小鈔」！
            </div>
          </div>
        </div>

        {/* 區塊 1: お通し小菜費 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Receipt className="w-6 h-6 text-amber-600" /> 1. 沒點的小菜為何要算錢？居酒屋「お通し / 突き出し」潛規則真相
        </h3>
        <div className="sketch-border p-5 bg-white border-2 border-black mb-8 space-y-3 text-sm text-gray-800">
          <p>
            走進東京新宿、大阪道頓堀或福岡屋台的居酒屋，剛坐下來還沒開始點菜，店員就會先在每個人面前放一小碟毛豆、涼拌菜或生高麗菜。許多遊客以為是「免費開胃菜」，結帳看到帳單多出 <strong>¥1,000～¥1,600（2人）</strong> 才嚇一跳！
          </p>
          <div className="bg-amber-50 p-4 sketch-border border border-black space-y-2 text-xs leading-relaxed">
            <p>💡 <strong>這到底是什麼費用？</strong><br/>
              關東稱為「<strong>お通し（Otoshi）</strong>」、關西稱為「<strong>突き出し（Tsukidashi）</strong>」，本質上就是日本居酒屋的<strong>「人頭座位費（Table Charge）」</strong>！在等待現烤串燒或熱炒上桌前讓你墊胃，<strong>幾乎所有傳統居酒屋都是強制收取、不能退掉的</strong>（就算你一口都沒吃也要付）。
            </p>
            <p>✅ <strong>不想被收座位費怎麼辦？</strong><br/>
              部分平價連鎖店（例如「鳥貴族」全品均一價不收小菜費）或家庭餐廳（Saizeriya、Denny's）不收此費用；若不想花這筆錢，入座前可觀察門口菜單是否標註「<strong>お通しなし（無小菜費）</strong>」或「<strong>ノーチャージ（No Charge）</strong>」。
            </p>
          </div>
        </div>

        {/* 區塊 2: 一人一杯與禁止共食 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-rose-600" /> 2. 兩個人吃一碗拉麵竟被請出去？「一人一份低消」與飲料規則
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          台灣與香港朋友習慣「點幾樣菜大家分著吃，順便少點幾碗保留戰力逛夜市」，但在日本餐廳這樣做非常容易被店員當場糾正：
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8 text-xs">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-2">🍜 拉麵店・牛丼・定食店：嚴禁共食一碗</h4>
            <p className="text-gray-700 leading-relaxed">
              日本拉麵店座位極少（常只有吧台 8～12 席），靠高翻桌率維生。幾乎 100% 名店都明文規定<strong>「お一人様一杯（每人至少點一碗麵）」</strong>！帶小朋友或食量小的旅伴，若想兩個人共吃一碗麵、多佔一個座位，店家有權拒絕入座。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-2">🍻 居酒屋・燒肉・咖啡廳：One Drink 制</h4>
            <p className="text-gray-700 leading-relaxed">
              這類餐廳利潤主要來自酒水飲料！點餐時通常強制<strong>「每人必點一杯飲料（ワンドリンク制）」</strong>，不喝酒可點烏龍茶、可樂或無酒精氣泡飲（不能只喝免費冰水）。部分咖啡廳也規定每人必點一杯飲品，不可只點一份鬆餅分食。
            </p>
          </div>
        </div>

        {/* 區塊 3: 新版日幣紙鈔與只收現金陷阱 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Coins className="w-6 h-6 text-yellow-600" /> 3. 刷卡不通＋新鈔被吐出來！老店食券機與「現金のみ」實測對策
        </h3>
        <div className="sketch-border p-5 bg-neutral-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            💴 <strong>2024 年新版日幣紙鈔（澀澤榮一 1 萬 / 津田梅子 5 千 / 北里柴三郎 1 千）的隱形困擾</strong>：<br/>
            雖然日本大型百貨、超商與連鎖店都已支援新鈔，但<strong>許多巷弄人氣拉麵店、投幣式食券機（券売機）、鄉下公車零錢兌換機與神社投幣機仍未花大錢更換讀鈔模組</strong>！把剛從銀行換來的新鈔塞進去，機器會一直退鈔出來！
          </p>
          <p>
            💳 <strong>「現金のみ（僅收現金）」名店極多</strong>：<br/>
            排了一小時的百年鰻魚飯、京都抹茶老鋪、築地/黑門市場攤販或獨立小食堂，<strong>超過半數不收信用卡、也不支援 Apple Pay / PayPay</strong>！
          </p>
          <div className="bg-white p-3 sketch-border border border-black font-mono text-indigo-900">
            ✅ <strong>特派員保命解法</strong>：<br/>
            1. 如果食券機退新鈔，直接客氣拿給店員說「すみません、新札（しんさつ）です」請店員幫你換舊鈔或直接現場結帳！<br/>
            2. 每天身上務必隨時保留至少 <strong>¥5,000～¥10,000 現金與數張 ¥1,000 小鈔</strong>，免得吃完飯才發現不能刷卡超尷尬！
          </div>
        </div>

        {/* 區塊 4: Tabelog 與訂位放鳥罰款 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldAlert className="w-6 h-6 text-red-600" /> 4. Tabelog / 餐廳訂位「No Show 放鳥罰款」與外國人預付新規
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-base text-gray-900">1. 訂位綁定信用卡已成常態，當天取消最高扣 100% 套餐費！</strong>
            <p className="text-xs text-gray-700 mt-1 leading-relaxed">
              因過去外國旅客「一次訂 3 家最後只去 1 家」的放鳥 (No Show) 事件頻傳，現在透過 Tabelog、OMAKASE、TableCheck 或 Gurunavi 預約熱門和牛燒肉、壽司或螃蟹料理時，<strong>多數強制綁定信用卡擔保</strong>。若前一天或當天才臨時取消或無故未到，系統會直接從信用卡扣除每人數千至數萬日圓的取消費用！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-base text-gray-900">2. 「稅込 (含稅)」vs「稅別 (未稅)」與「深夜服務費 10%」</strong>
            <p className="text-xs text-gray-700 mt-1 leading-relaxed">
              日本法規雖要求標示含稅總額（税込），但部分居酒屋或高級餐廳菜單仍會另外在角落寫上「サービス料 10%（服務費）」或「深夜料金 10%（晚上 22:00 後入店加收）」。看到帳單多出 10% 不用驚慌，這是日本餐飲業合法的夜間加成！
            </p>
          </div>
        </div>

        {/* 區塊 5: 實戰急救日文小抄 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 5. 存進手機！日本餐廳點餐結帳 4 句超好用日文小抄
        </h3>
        <div className="sketch-border p-5 bg-emerald-50/50 border-2 border-black mb-8 space-y-2 text-xs font-mono text-gray-800">
          <p>📌 <strong>進門先問有位子嗎（2人）</strong>：「二人（ふたり）ですが、大丈夫ですか？」</p>
          <p>📌 <strong>詢問可以刷卡嗎</strong>：「カードは使えますか？」(Ka-do wa tsukaemasu ka?)</p>
          <p>📌 <strong>食券機新鈔刷不過請店員換</strong>：「すみません、両替（りょうがえ）できますか？」</p>
          <p>📌 <strong>確認是否需一人點一杯飲料</strong>：「ワンドリンク制ですか？」(One drink sei desu ka?)</p>
        </div>
      </>
    ),
  },
  {
    id: 'japan-hotel-booking-traps-semi-double-city-tax-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本訂房避坑全攻略】Semi-Double 床型慘案、按人頭計價加錢規則、東京/京都/北海道「住宿稅」現場加收清單與連鎖商旅 (APA/東橫INN/Dormy Inn) 挑選實測！',
    author: '黑白飛特派團隊',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本訂房避坑攻略Semi-Double雙人床面積人頭計價東京京都北海道住宿稅APA東橫INN實測',
    badge: '2026訂房必讀',
    excerpt: '去日本訂飯店，千萬不要只看價格便宜就按預訂！90% 的自由行新手都曾踩過這四大日本訂房陷阱：把「Semi-Double（半雙人床）」當成正常雙人床結果兩個人擠到失眠、28 吋行李箱在 12 平方公尺房間完全打不開、訂房只選「1 位大人」到現場被櫃台加收人頭費甚至拒住、以及 2026 年起東京/京都/大阪/北海道全面徵收或調漲「住宿稅（宿泊税）」現場還要再掏錢！本篇一次拆解日本房型面積密碼、親子兒童不佔床年齡紅線、五大連鎖商旅評比與環保連泊不打掃新規！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-indigo-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            2026 訂房防踩雷指南
          </div>
          <h3 className="font-bold text-lg text-indigo-950 mb-2 flex items-center gap-2">
            <BedDouble className="w-5 h-5 text-indigo-700" /> 為什麼日本飯店照片看起來很大，住進去卻連行李箱都打不開？
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            日本飯店向來以「寸土寸金、極致收納」著稱，加上訂房網翻譯常常把各種床型統稱為「雙人房」，導致許多台灣與香港旅客滿懷期待入住，開門瞬間卻當場傻眼！出發訂房前，務必先掌握這 3 大日本住宿潛規則：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              🛏️ <strong>認明床寬與㎡</strong>：避開 120cm「Semi-Double」，兩個人＋兩個大行李請至少選 <strong>16㎡ 以上</strong>或 Twin 雙床房！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              👥 <strong>嚴格按「人頭」計價</strong>：訂房人數沒選對「2 位大人」，現場入住極可能被加收 50%～100% 房費！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              💴 <strong>現場另收住宿稅</strong>：東京、京都、大阪、福岡、北海道已徵收「宿泊税」，多數須於 Check-in 時現場另付！
            </div>
          </div>
        </div>

        {/* 區塊 1: 床型與房間面積真相 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <BedDouble className="w-6 h-6 text-indigo-600" /> 1. 看懂日本床型與坪數密碼：為什麼 Semi-Double 讓人想哭？
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          在 Agoda、Booking.com 或 Trip.com 上搜尋日本飯店時，請絕對不要只看漢字「標準雙人房」，一定要點進「房間規格」看<strong>床寬（cm）</strong>與<strong>房間面積（㎡）</strong>：
        </p>

        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">日本房型名稱</th>
                <th className="p-3 border-r-2 border-black font-black">常見床寬 (cm)</th>
                <th className="p-3 border-r-2 border-black font-black">常見面積 (㎡)</th>
                <th className="p-3 font-black">特派員實測評價與行李展開度</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr className="bg-rose-50/60">
                <td className="p-3 border-r-2 border-black font-bold text-rose-900">
                  Semi-Double<br/>
                  <span className="text-xs text-rose-700 font-normal">（半雙人床 / 經濟雙人房）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono font-bold text-red-700">
                  120 cm ～ 140 cm<br/>
                  <span className="text-gray-500 font-normal">（其實就是加大型單人床）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono text-gray-800">
                  10㎡ ～ 13㎡
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  <strong>❌ 兩人出國重災區！</strong>120cm 的床兩位成年人躺上去一翻身就會互撞，且 11㎡ 房間扣掉浴室跟床，<strong>28 吋行李箱無法全開</strong>，只能輪流打開拿衣服或放床上攤開。
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-blue-900">
                  Double（標準大床房）
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono font-bold text-gray-900">
                  140 cm ～ 160 cm
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono text-gray-800">
                  14㎡ ～ 18㎡
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  ✅ <strong>情侶/夫妻基本安全線！</strong>建議選擇床寬 <strong>150cm（Queen Size）以上</strong>、面積 16㎡ 以上的房型，門口走道才能勉強攤開兩個行李箱。
                </td>
              </tr>
              <tr className="bg-emerald-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-emerald-900">
                  Twin（標準雙床房）<br/>
                  <span className="text-xs text-emerald-700 font-normal">（2 張獨立單人床）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono font-bold text-emerald-800">
                  100～110 cm × 2 張
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono text-gray-800">
                  18㎡ ～ 24㎡
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  🌟 <strong>朋友/親子/淺眠者唯一正解！</strong>一人一張床互不搶被子，且雙床房坪數通常比雙人大床房大很多，兩咖 29 吋大箱都能同時平躺展開！
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 區塊 2: 按人頭計價 & 兒童佔床陷阱 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-amber-600" /> 2. 訂房人數選錯直接拒住！「按人頭計價」與兒童年齡紅線
        </h3>
        <div className="sketch-border p-5 bg-amber-50 border-2 border-black mb-8 space-y-3 text-sm text-gray-800">
          <p>
            台灣與歐美訂房習慣「以一間房（Room）計價」，但<strong>日本飯店與溫泉旅館一律嚴格執行「按入住人數（Per Person）計價」</strong>，這也是台灣遊客最常在櫃台吵架的導火線：
          </p>
          <div className="bg-white p-4 sketch-border border border-black space-y-2 text-xs leading-relaxed">
            <p>🚨 <strong>地雷 1：搜尋時忘記改「2 位大人」，預設用「1 位大人」下訂 Double 雙人房</strong><br/>
              很多比價網預設搜尋「1 人」，雖然雙人房有擺一張雙人床，但「1 人入住價」與「2 人入住價」往往差了台幣 800～2,000 元！若兩人一起走進飯店 Check-in，櫃台依法有權現場加收第二人房費，甚至因消防安全法規限制單人房不可住兩人而拒載！
            </p>
            <p>🚨 <strong>地雷 2：帶小朋友未事先申報，6 歲以上小學生多數算「佔床大人價」</strong><br/>
              日本飯店對「不佔床兒童（添い寝）」非常嚴格：通常僅限 <strong>未滿 6 歲（未上小學）</strong> 的幼兒免費同睡，且規定「一張床最多只能免費帶 1 名幼兒」。只要滿 6 歲就讀小學，就必須計入入住人數算佔床價格！訂房前務必如實填寫兒童年齡。
            </p>
          </div>
        </div>

        {/* 區塊 3: 2026-2027 日本各地住宿稅 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Coins className="w-6 h-6 text-yellow-600" /> 3. 訂房網說「已含稅」，為什麼入住還要再掏錢？2026 各地住宿稅 (宿泊税) 清單
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          訂房網結帳時顯示的「含稅價」通常只包含日本 10% 消費稅，而各地地方政府徵收的<strong>「住宿稅（宿泊税 / Accommodation Tax）」</strong>多半由飯店櫃台於辦理入住時<strong>現場另行收取（每人每晚計價）</strong>，請預留現金或信用卡備用：
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8 text-xs">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-1.5">🗼 東京都 / 🐙 大阪府 / 🍜 福岡市</h4>
            <p className="text-gray-700 leading-relaxed font-mono">
              • <strong>東京</strong>：每晚房費 ¥10,000 以上收 ¥100～¥200 / 人<br/>
              • <strong>大阪</strong>：每晚房費 ¥5,000 以上起徵 ¥200～¥500 / 人<br/>
              • <strong>福岡</strong>：每人每晚 ¥200（高價房 ¥500）
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-1.5">⛩️ 京都市 / ❄️ 北海道（2026 新制注意！）</h4>
            <p className="text-gray-700 leading-relaxed font-mono">
              • <strong>京都（2026 起大調漲）</strong>：依房價分級課徵，平價商旅 ¥200～¥400，高級飯店最高可達每人每晚 ¥4,000～¥10,000！<br/>
              • <strong>北海道（札幌/小樽/函館等 2026 開徵）</strong>：道與市區依房價分級另收每人每晚 ¥100～¥500+ 住宿稅。
            </p>
          </div>
        </div>

        {/* 區塊 4: 五大日本連鎖商旅評比 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Building className="w-6 h-6 text-emerald-600" /> 4. 新手最常選的 5 大日本連鎖商旅怎麼挑？優缺點老實說
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-base text-gray-900">1. Dormy Inn（多米飯店 / 御宿野乃）— 泡湯＋免費宵夜天花板</strong>
            <p className="text-xs text-gray-700 mt-1">
              ✅ <strong>優點</strong>：幾乎全館配備天然大浴場、晚上 21:30 免費吃「夜鳴拉麵」、泡湯後免費吃冰棒/養樂多，早餐海鮮丼超強！<br/>
              ⚠️ <strong>注意</strong>：近年房價水漲船高，提早訂房或選淡季入手 CP 值較高。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-base text-gray-900">2. 東橫 INN（Toyoko Inn）— 全日本最多分店、免費早餐＆親子省錢神店</strong>
            <p className="text-xs text-gray-700 mt-1">
              ✅ <strong>優點</strong>：全館「小學生以下（12歲以下）兒童同床免費」超級佛心！且幾乎全分店附贈免費早餐飯糰，都在車站旁 3 分鐘。<br/>
              ⚠️ <strong>注意</strong>：設計偏傳統商務、部分舊館插座較少，官網會員可提早半年搶超搶手熱門分店。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-base text-gray-900">3. 相鐵 FRESA INN / 相鐵 GRAND FRESA — 備品自助吧＆交通無敵</strong>
            <p className="text-xs text-gray-700 mt-1">
              ✅ <strong>優點</strong>：大廳有超豐富 DHC 保養品、入浴劑、面膜免費拿，全館使用自助報到機光速入住，大多在核心地鐵口旁。<br/>
              ⚠️ <strong>注意</strong>：標準房型偏小（12㎡～14㎡），帶大行李建議直上「Twin 雙床房」或「Superior 房型」。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-base text-gray-900">4. 三井花園飯店 / 大和魯內（Daiwa Roynet）— 房間寬敞、行李箱友善首選</strong>
            <p className="text-xs text-gray-700 mt-1">
              ✅ <strong>優點</strong>：基本房型多從 18㎡～21㎡ 起跳，乾濕分離衛浴空間大，兩個人攤開兩個 29 吋行李箱毫無壓力，質感極佳。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <strong className="text-base text-gray-900">5. APA Hotel — 分店多又便宜，但房間「極致迷你」</strong>
            <p className="text-xs text-gray-700 mt-1">
              ✅ <strong>優點</strong>：床底下有專門留空設計可塞進打開的行李箱，部分新館有大浴場，單人獨旅搶特價非常省錢。<br/>
              ⚠️ <strong>注意</strong>：標準雙人房多為 11㎡，兩個人帶大行李箱會非常擁擠，請先有心理準備！
            </p>
          </div>
        </div>

        {/* 區塊 5: 環保連泊與寄放行李新規 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-blue-600" /> 5. 2026 入住必知 2 大新規：「環保連泊不打掃」與「自助寄放行李」
        </h3>
        <div className="sketch-border p-5 bg-neutral-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            ♻️ <strong>連泊不進房打掃已成常態（Eco Cleaning）</strong>：<br/>
            因日本缺工與環保政策，目前東橫 INN、APA、相鐵、Super Hotel 等商旅連住 2～3 晚時，<strong>白天預設「不進房整理床鋪與吸塵」</strong>，僅會將乾淨毛巾袋掛在門把上，垃圾桶與舊毛巾需自行放在房門口走廊回收。若需要進房清掃，需於早上 10:00 前貼出磁鐵牌或向櫃台申請。
          </p>
          <p>
            🧳 <strong>退房後「自助寄放行李鎖（Self-Cloak）」與無人飯店陷阱</strong>：<br/>
            現在越來越多日本商旅（如相鐵、部分東急 Stay）改用「密碼鎖鋼絲繩」在大廳讓旅客自行免費寄放行李；但<strong>部分民宿（Airbnb）或無人自助 Check-in 旅店完全不提供退房後寄放行李</strong>！訂房前請務必確認是否有「24 小時前台（24-hour Front Desk）」，否則最後一天拖著箱子找車站置物櫃會找到崩潰！
          </p>
        </div>
      </>
    ),
  },
  {
    id: 'japan-year-end-new-year-nenmatsunenshi-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 日本跨年與年末年始全攻略】12/29～1/3 百貨餐廳公休避坑、東海道新幹線「のぞみ取消自由席」新規、初詣參拜人潮與 1/2 福袋初賣掃貨時間表！',
    author: '黑白飛特派團隊',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026-2027日本跨年年末年始自由行百貨餐廳公休表新幹線全指定席新規初詣福袋初賣全攻略',
    badge: '跨年元旦必看',
    excerpt: '年底 12 月底到 1 月初要去日本東京、大阪、京都跨年過元旦嗎？小心「年末年始（12/29～1/3）」是日本人的大過年！90% 第一次年底飛日本的人都會踩到三大地雷：12/31 晚上百貨提早關門＋1/1 幾乎全面公休差點餓死街頭、東海道・山陽新幹線「のぞみ號」取消自由席沒劃位直接上不了車、以及搞錯 1/2 初賣福袋與冬季折扣時程！本篇實測整理 2026-2027 日本跨年營業清單、新幹線乘車新規、神社初詣防寒與餐廳訂位生存術！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-rose-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            2026-2027 年末年始必讀
          </div>
          <h3 className="font-bold text-lg text-rose-950 mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-rose-700" /> 日本的「過年」就是現在！12/29～1/3 跨年自由行 3 大震撼彈
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            對台灣與香港旅客來說，國曆 12/31 跨年與 1/1 元旦只是連假；但對日本而言，<strong>12/29 至 1/3 的「年末年始」就等於我們的農曆除夕到大年初三</strong>！如果照著平常旅遊的節奏去日本，很可能在寒風中找不到餐廳吃飯、甚至卡在車站上不了新幹線！
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              🏪 <strong>1/1 元旦全城大公休</strong>：90% 百貨、名店與個人餐廳 12/31 傍晚打烊，1/1 全面公休一天！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🚄 <strong>のぞみ號「無自由席」</strong>：12 月底～1 月初期間新幹線最速列車全車指定席，沒劃位禁止上車！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🛍️ <strong>1/2 初賣福袋開搶</strong>：1/2 一早百貨開門即開賣限定福袋與冬折，熱門款 10 分鐘秒殺！
            </div>
          </div>
        </div>

        {/* 區塊 1: 年末年始每日營業狀態表 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CalendarDays className="w-6 h-6 text-indigo-600" /> 1. 12/30 ～ 1/4 日本營業生死表：哪幾天百貨、名店會關門？
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          計畫年末跨年飛東京、大阪、京都或北海道，排行程前務必先對照這張<strong>真實營業時間對照表</strong>，把「逛街行程」與「寺廟參拜／自然景點」錯開才不會撲空！
        </p>

        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">日期</th>
                <th className="p-3 border-r-2 border-black font-black">百貨商場 / 藥妝電器</th>
                <th className="p-3 border-r-2 border-black font-black">熱門餐廳 / 個人小店</th>
                <th className="p-3 font-black">特派員推薦行程安排</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold font-mono text-gray-900">12/29 ～ 12/30</td>
                <td className="p-3 border-r-2 border-black text-xs text-emerald-700 font-bold">✅ 正常營業（生鮮超市極擠）</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-700">⚠️ 部分個人名店開始休年假</td>
                <td className="p-3 text-xs text-gray-700">把握最後正常購物日，趕快把必買藥妝、電器與伴手禮買齊！</td>
              </tr>
              <tr className="bg-amber-50/60">
                <td className="p-3 border-r-2 border-black font-bold font-mono text-amber-950">12/31（大晦日）</td>
                <td className="p-3 border-r-2 border-black text-xs text-amber-800 font-bold">⚠️ 提早打烊（多為 17:00～18:00 關門）</td>
                <td className="p-3 border-r-2 border-black text-xs text-red-700 font-bold">❌ 多數 15:00 後休息，僅連鎖店/飯店供餐</td>
                <td className="p-3 text-xs text-gray-700">白天逛淺草/築地或郊區，<strong>下午 17:00 前務必在超商或百貨地下街搶購跨年宵夜糧食</strong>！</td>
              </tr>
              <tr className="bg-rose-50/70">
                <td className="p-3 border-r-2 border-black font-bold font-mono text-rose-950">1/1（元旦）</td>
                <td className="p-3 border-r-2 border-black text-xs text-red-700 font-bold">❌ 90% 百貨全面公休（僅少數 Outlet 開門）</td>
                <td className="p-3 border-r-2 border-black text-xs text-red-700 font-bold">❌ 幾乎全休！建議吃連鎖牛丼、唐吉訶德周邊或飯店早餐</td>
                <td className="p-3 text-xs text-gray-700"><strong>千萬別排逛街！</strong>最適合安排晴空塔/東京鐵塔觀景台、迪士尼樂園、神社初詣或富士山一日遊。</td>
              </tr>
              <tr className="bg-emerald-50/50">
                <td className="p-3 border-r-2 border-black font-bold font-mono text-emerald-950">1/2（初賣日）</td>
                <td className="p-3 border-r-2 border-black text-xs text-emerald-800 font-bold">🔥 全員復工開賣！提早開門搶福袋</td>
                <td className="p-3 border-r-2 border-black text-xs text-amber-700">⚠️ 百貨美食街爆滿，獨立小店陸續開張</td>
                <td className="p-3 text-xs text-gray-700"><strong>一年一度「初賣（Hatsuri）」開跑！</strong>百貨服飾、家電福袋與冬季折扣正式啟動。</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold font-mono text-gray-900">1/3 ～ 1/4</td>
                <td className="p-3 border-r-2 border-black text-xs text-emerald-700 font-bold">✅ 全數恢復正常營業</td>
                <td className="p-3 border-r-2 border-black text-xs text-emerald-700 font-bold">✅ 約 85% 餐廳恢復正常</td>
                <td className="p-3 text-xs text-gray-700">恢復正常自由行節奏，但要注意返鄉收假潮，搭新幹線或機場線請提早出發。</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 區塊 2: 新幹線のぞみ無自由席新規 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Train className="w-6 h-6 text-blue-600" /> 2. 致命交通新規！東海道・山陽新幹線「のぞみ (Nozomi)」年末年始全面取消自由席
        </h3>
        <div className="sketch-border p-5 bg-amber-50 border-2 border-black mb-8">
          <h4 className="font-bold text-base text-amber-950 mb-2 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" /> 沒劃位直接上不了車！東京 ⇄ 京都 / 大阪 / 博多旅客必看
          </h4>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            JR 東海與 JR 西日本已將「三大運輸旺季（黃金週、盂蘭盆節、<strong>年末年始約 12/28～1/6</strong>）」期間的最高速列車<strong>「のぞみ號（Nozomi）」全面改為「全車指定席」</strong>，原本的 1～3 號自由席車廂在該期間全部消失！
          </p>
          <div className="bg-white p-4 sketch-border border border-black space-y-2 text-xs text-gray-800">
            <p>🚨 <strong>千萬別犯的錯</strong>：在車站自動售票機買了「自由席車票」，或是拿著全國版 JR Pass 想直接跳上 のぞみ 號站著去京都／大阪——<strong>現在完全禁止！若持自由席票硬闖，需在車上補收高額指定席差額且無位可坐！</strong></p>
            <p>✅ <strong>正確避坑解法</strong>：</p>
            <ul className="list-disc pl-5 space-y-1 font-mono text-gray-700">
              <li><strong>提前預約指定席</strong>：出發前 1 個月透過 SmartEX App 或 JR 官網搶訂 のぞみ 指定席（若有 160cm 以上大行李，務必選「特大行李放置處附帶席」）。</li>
              <li><strong>改搭「ひかり (Hikari)」或「こだま (Kodama)」</strong>：這兩種車次在年末年始期間<strong>依然保有自由席車廂</strong>，但數量少且會大排長龍，建議提早 30 分鐘到月台排隊。</li>
            </ul>
          </div>
        </div>

        {/* 區塊 3: 12/31 跨年夜飲食與交通生存術 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Utensils className="w-6 h-6 text-orange-600" /> 3. 12/31 跨年夜防餓死＆防困街頭指南：宵夜、地鐵通宵與計程車地獄
        </h3>
        <div className="grid md:grid-cols-2 gap-5 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              🍱 跨年夜為什麼超商貨架會被掃空？
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed mb-3">
              12/31 傍晚 18:00 後，百貨美食街與多數個人餐廳全面拉下鐵門，只剩少數 24 小時連鎖店（松屋、吉野家、一蘭拉麵部分分店）和便利商店苦撐。外國遊客與沒回家過年的上班族全湧進超商，<strong>晚上 21:00 後御飯糰、泡麵、炸雞與熱食櫃經常被搶購一空</strong>！
            </p>
            <p className="text-xs font-bold text-indigo-800 bg-indigo-50 p-2 sketch-border">
              💡 保命心法：12/31 下午 16:00～17:00 先在百貨地下街買好冷食便當、草莓甜點或超商泡麵帶回飯店放著，晚上想吃隨時有！
            </p>
          </div>

          <div className="sketch-border p-5 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              🚇 跨年交通陷阱：地鐵停駛與叫不到車
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed mb-3">
              這幾年日本各大鐵道公司大幅縮減 12/31 跨年夜「終夜運轉（通宵行駛）」的路線！例如東京地下鐵近年多半<strong>不實施全線通宵行駛</strong>，僅剩 JR 山手線部分區間或京成電鐵等少數路線配合初詣加開班次。深夜在明治神宮、淺草寺或增上寺跨完年，路邊攔計程車起跳等 1 小時起跳！
            </p>
            <p className="text-xs font-bold text-rose-800 bg-rose-50 p-2 sketch-border">
              💡 保命心法：跨年倒數請優先選擇「飯店步行 15 分鐘內可達」的區域，或事先確認該路線當年度 JR/私鐵是否宣布通宵加班車！
            </p>
          </div>
        </div>

        {/* 區塊 4: 初詣與 1/2 福袋搶購 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShoppingBag className="w-6 h-6 text-emerald-600" /> 4. 1/2 新年「初賣＆福袋」掃貨黃金攻略：到底該去哪裡買最划算？
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          撐過 1/1 的全城靜謐後，<strong>1/2 早上就是全年度血拼 CP 值最高的一天</strong>！日本百貨與品牌會在 1/2 推出限定「福袋（Fukubukuro）」與冬季大減價（Winter Sale）：
        </p>

        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Clock className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. Outlet 暢貨中心（御殿場 / 臨空城 / 木更津）：1/1 少數照常營業！</strong>
              <p className="text-xs text-gray-600 mt-1">
                許多大型 Outlet 在 1/1 元旦當天就會照常開門並直接開賣新年福袋，1/1 不想在市區乾等的人，直接安排搭巴士衝 Outlet 血拼超聰明！
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <ShoppingBag className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 電器與人氣藥妝店（Bic Camera / Yodobashi / 唐吉訶德）：1/1 即開戰</strong>
              <p className="text-xs text-gray-600 mt-1">
                唐吉訶德 24 小時全年無休；Bic Camera 與 Yodobashi 多半 1/1 照常開門，並提供 Apple、相機、吹風機等超搶手「福箱」（部分熱門款需提前於 12 月在官網登記抽籤）。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">3. 神社「初詣」錯峰心法：別 1/1 凌晨去明治神宮罰站 3 小時！</strong>
              <p className="text-xs text-gray-600 mt-1">
                12/31 晚上 23:00 ～ 1/1 凌晨 03:00 的明治神宮與淺草寺參拜隊伍常長達 2～4 小時，零度寒風吹到懷疑人生。強烈建議改在 <strong>1/2 或 1/3 早上 08:00 前</strong>再去參拜，人潮減少 70%，依然能買到限定新年御守與抽大吉籤！
              </p>
            </div>
          </div>
        </div>

        {/* 區塊 5: 行前裝備總結 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 5. 特派員總結：年末跨年赴日 4 大保命裝備
        </h3>
        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. 穩定不卡頓的雙網吃到飽 eSIM / 網卡</strong>
              <p className="text-xs text-gray-600 mt-1">
                跨年倒數時段涉谷、東京鐵塔、難波等熱點基地台極易塞車斷訊！挑選支援日本大電信（Docomo / SoftBank）的高品質網卡，臨時查餐廳營業狀況或改搭地鐵才不會失聯。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Umbrella className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 旅遊不便險（旺季班機調度必保）</strong>
              <p className="text-xs text-gray-600 mt-1">
                12 月底～1 月初是全球航空旺季加上冬季寒流風雪，一旦前班延誤極易連鎖大誤點！行前投保完整不便險，萬一滯留才能理賠高昂的跨年飯店住宿費。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Luggage className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">3. 手提電子行李秤 ＆ 真空壓縮袋</strong>
              <p className="text-xs text-gray-600 mt-1">
                1/2 掃完冬季大衣、厚毛衣與福袋後體積與重量一定暴增！靠壓縮袋壓扁冬衣、行李秤隨時控重，才不會在回程機場櫃台多花幾千元買超重費。
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'kyoto-bus-subway-crowd-avoidance-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 京都自由行新手攻略】公車一日券廢止後怎麼搭？地下鐵+巴士最省搭法、京都車站「大行李禁上公車」避坑新規、三大名勝（清水寺/伏見稻荷/嵐山）避開人潮完美時間表全實測！',
    author: '黑白飛特派團隊',
    readTime: '14 分鐘',
    image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026京都自由行交通攻略京都車站公車一日券廢止大行李限制清水寺伏見稻荷嵐山避開人潮時間表',
    badge: '2026京都最新版',
    excerpt: '去關西自由行，千萬不要再看舊攻略買「京都巴士一日券」了！京都已正式廢止 ¥700 舊版公車券，並嚴格限制「大型行李箱上公車」以緩解觀光公害。第一次去京都的新手常在京都車站公車站排隊 1 小時、推著 28 吋大行李被司機擋下、或在午後的清水寺被人潮推著走！本篇完整實測 2026 最新「地下鐵・巴士一日券 (¥1,100)」回本公式、京都車站 Crosta 行李直送飯店神招、鐵路轉乘避開大塞車心法，以及三大名勝（清水寺、伏見稻荷、嵐山）清晨零人潮完美時間表！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            2026 京都全新政策
          </div>
          <h3 className="font-bold text-lg text-amber-900 mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-700" /> 千年古都觀光大變革！2026 京都自由行 3 大行前必知核心
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            京都市近年面對龐大的觀光人潮（Overtourism），針對外國觀光客的大眾運輸與行李規範進行了歷史級的全面調整！如果依然拿著 2023 年以前的舊旅遊書或網路過期文章出發，保證第一天就在京都車站大迷航踩雷。
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              ❌ <strong>公車一日券已廢除</strong>：舊版 ¥700 巴士一日券已完全停止販售，改推 ¥1,100「地下鐵・巴士一日券」！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              ⚠️ <strong>嚴禁大行李上公車</strong>：推著 28 吋大箱子在市區公車硬擠會被拒載，請善用車站 Crosta 行李直送！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              🚆 <strong>鐵路為主公車為輔</strong>：京都車站前公車站常年排隊 40 分鐘，改搭地下鐵與 JR 省下一半時間！
            </div>
          </div>
        </div>

        {/* 區塊 1: 票券精算公式 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Ticket className="w-6 h-6 text-indigo-600" /> 1. 公車一日券廢止後怎麼買最省？「地下鐵・巴士一日券 (¥1,100)」精算公式
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          昔日台灣旅客去京都人手一張的「市巴士・京都巴士一日券（¥700）」已走入歷史。京都市政府為分流人潮改推<strong>「地下鐵・巴士一日券（Subway & Bus 1-Day Pass）」</strong>，到底該不該買？請看真實精算：
        </p>

        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">搭乘票券 / 支付方式</th>
                <th className="p-3 border-r-2 border-black font-black">票價</th>
                <th className="p-3 border-r-2 border-black font-black">適用範圍</th>
                <th className="p-3 font-black">回本門檻與特派員建議</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr className="bg-indigo-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">
                  地下鐵・巴士一日券<br/>
                  <span className="text-xs text-indigo-700 font-normal">（全新主力票券）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono font-bold text-gray-900">
                  成人：¥1,100<br/>
                  兒童：¥550
                </td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-800">
                  京都市地下鐵全線（烏丸線・東西線）<br/>
                  ＋ 京都市巴士全線<br/>
                  ＋ 京都巴士、JR巴士、京阪巴士部分路線
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  <strong>適合一天跑 3~4 個中長程景點的旅客！</strong><br/>
                  回本公式：當天只要搭乘 <strong>2 次地下鐵（約 ¥520）＋ 3 次公車（¥690）＝ ¥1,210</strong>，立刻回本！且搭地下鐵能完全避開地面大塞車，性價比極高。
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-emerald-900">
                  直接刷交通卡 (ICOCA / Suica)<br/>
                  <span className="text-xs text-emerald-700 font-normal">（iPhone 交通卡直刷）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono font-bold text-gray-800">
                  公車：單趟 ¥230<br/>
                  地下鐵：單趟 ¥220~¥360
                </td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-800">
                  全線通刷，上下車感應
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  <strong>適合散步放空、只排 1~2 個景點的慢活族！</strong><br/>
                  如果你只去「清水寺＋祇園」或「伏見稻荷＋錦市場」，一天搭車頂多 2~3 次（總花費 ¥460~¥700），<strong>直接刷交通卡最便宜省事</strong>，千萬別跟風買一日券！
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 區塊 2: 大行李禁上公車新規 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Luggage className="w-6 h-6 text-rose-600" /> 2. 京都車站「大行李嚴禁上公車」新規！拖 28 吋行李箱該如何去飯店？
        </h3>
        <div className="sketch-border p-5 bg-rose-50 border-2 border-black mb-8">
          <h4 className="font-bold text-base text-rose-950 mb-2 flex items-center gap-2">
            ⚠️ 慘痛真實案例：拉著行李在京都站前等公車，客滿被司機拒載、狼狽卡在路邊！
          </h4>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            京都市公車走道狹窄，為保障一般通勤族乘車權益，官方已於全站廣播宣導並執行<strong>「空手觀光（Hands-Free Tourism）」</strong>政策，<strong>嚴格勸導並禁止攜帶大型行李箱（24 吋以上）搭乘市區公車</strong>！
          </p>
          <div className="bg-white p-4 sketch-border border border-black space-y-3 text-xs text-gray-800">
            <div className="flex items-start gap-2">
              <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 font-bold rounded">神解法 1</span>
              <div>
                <strong>Crosta 京都（當日行李直送飯店服務，強烈推薦！）</strong>
                <p className="text-gray-600 mt-0.5">
                  抵達 JR 京都車站後，直奔地下 1 樓中央口的 <strong>Crosta 京都</strong> 櫃台，早上 14:00 前寄件，傍晚 17:00 前專車幫你送到京都市區飯店大廳！每件約 ¥1,000~¥1,500 日圓，下車直接兩手空空去伏見稻荷玩！
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="bg-blue-100 text-blue-800 px-2 py-0.5 font-bold rounded">神解法 2</span>
              <div>
                <strong>改搭地下鐵（烏丸線）轉乘</strong>
                <p className="text-gray-600 mt-0.5">
                  若飯店在四條、烏丸御池、三條或河原町附近，從京都站搭<strong>地下鐵烏丸線</strong>只要 3~5 分鐘！地下鐵各站均配有電梯與無障礙坡道，推大行李又快又輕鬆。
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="bg-amber-100 text-amber-800 px-2 py-0.5 font-bold rounded">神解法 3</span>
              <div>
                <strong>短程合資搭計程車（MK 計程車 / GO App）</strong>
                <p className="text-gray-600 mt-0.5">
                  京都車站到祇園或四條河原町車程約 10~15 分鐘，跳表車資約 ¥1,300 ~ ¥1,800 日幣。2~3 位旅伴分攤下來一人只要台幣百元出頭，行李放後車廂直達飯店門口，不用辛苦狼狽拖行李！
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 區塊 3: 防塞車鐵路避坑心法 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Train className="w-6 h-6 text-blue-600" /> 3. 告別排隊 1 小時！京都防堵塞神級交通心法：鐵路為主、公車為輔
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          京都車站前廣場的公車總站天天大排長龍，尖峰時刻排隊等 206 號公車往往要等 3 班以上（耗時 45 分鐘），好不容易擠上車又遇到東大路通地面大塞車！
          <strong>記住以下四大景點的「黃金鐵路搭乘法」，省下無數寶貴假期：</strong>
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-1 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-emerald-600" /> 前往【伏見稻荷大社】
            </h4>
            <p className="text-xs text-red-600 font-bold mb-1">❌ 千萬別在京都站等公車！</p>
            <p className="text-xs text-gray-700 leading-relaxed">
              ✅ <strong>正確搭法</strong>：在京都車站搭乘 <strong>JR 奈良線（普通車）</strong>，只要 <strong>5 分鐘（搭 2 站，票價 ¥150）</strong>直達「JR 稻荷站」，出站正門口就是千本鳥居起點，快到不可思議！
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-1 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-indigo-600" /> 前往【嵐山＆竹林小徑】
            </h4>
            <p className="text-xs text-red-600 font-bold mb-1">❌ 拒絕搭公車慢速搖晃 50 分鐘！</p>
            <p className="text-xs text-gray-700 leading-relaxed">
              ✅ <strong>正確搭法</strong>：在京都車站搭乘 <strong>JR 嵯峨野線（山陰本線）</strong>，僅需 <strong>16 分鐘（票價 ¥240）</strong>直奔「JR 嵯峨嵐山站」，走路 8 分鐘即達竹林小徑與渡月橋！
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-1 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-rose-600" /> 前往【清水寺＆祇園】
            </h4>
            <p className="text-xs text-red-600 font-bold mb-1">❌ 避開京都站排隊長龍！</p>
            <p className="text-xs text-gray-700 leading-relaxed">
              ✅ <strong>正確搭法</strong>：先從京都站搭<strong>地下鐵烏丸線至「四條站」</strong>，再轉搭公車（此時公車人潮已大幅減少），或轉乘<strong>京阪電車至「清水五條站」</strong>沿著五條坂漫步上山。
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-1 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-amber-600" /> 前往【金閣寺】
            </h4>
            <p className="text-xs text-red-600 font-bold mb-1">❌ 避免從市中心全程坐公車一路塞！</p>
            <p className="text-xs text-gray-700 leading-relaxed">
              ✅ <strong>正確搭法</strong>：搭地下鐵烏丸線至北部的<strong>「北大路站」</strong>（北大路公車總站），再轉乘 204 或 205 號公車，只要 10 分鐘即達金閣寺道，避開整個京都市區交通打結路段！
            </p>
          </div>
        </div>

        {/* 區塊 4: 三大名勝無人潮時間表 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Clock className="w-6 h-6 text-purple-600" /> 4. 三大名勝「零人潮包場」時間表：清水寺、伏見稻荷、嵐山錯峰實測
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          京都景點的美，取決於身邊有多少人。只要掌握各大名勝的「開門時間與陽光角度」，就能拍出空靈幽靜的大片：
        </p>

        <div className="space-y-4 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-base text-gray-900 flex items-center gap-2">
                🏮 清水寺（Kiyomizudera）＋ 二三年坂
              </h4>
              <span className="bg-purple-100 text-purple-900 font-mono text-xs font-bold px-2.5 py-1 sketch-border">
                黃金時刻：清晨 06:00 ~ 07:30
              </span>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              清水寺是全京都<strong>最早開門的寺院（每日清晨 06:00 即開放參拜）</strong>！當全世界的遊客還在飯店吃早餐時，06:30 抵達清水舞台，整座懸空舞台幾乎只有你一人，晨曦灑在古老櫸木上神聖空靈！參拜完約 07:30 沿著二年坂、三年坂（產寧坂）往下走，經典八坂塔石板路完全沒有任何觀光客入鏡！
            </p>
          </div>

          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-base text-gray-900 flex items-center gap-2">
                ⛩️ 伏見稻荷大社（Fushimi Inari）
              </h4>
              <span className="bg-purple-100 text-purple-900 font-mono text-xs font-bold px-2.5 py-1 sketch-border">
                黃金時刻：清晨 06:30 ~ 07:30 或 傍晚 16:30 後
              </span>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              伏見稻荷大社是 24 小時全天開放、免費參拜！早上 08:30 以後遊覽車與觀光大軍湧入，千本鳥居會變成寸步難行的沙丁魚罐頭。建議搭乘第一班 JR 奈良線在 07:00 前抵達，享受朱紅鳥居間晨霧瀰漫的靜謐之美。
            </p>
          </div>

          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-base text-gray-900 flex items-center gap-2">
                🎋 嵐山竹林小徑 ＆ 嵯峨野觀光小火車
              </h4>
              <span className="bg-purple-100 text-purple-900 font-mono text-xs font-bold px-2.5 py-1 sketch-border">
                黃金時刻：上午 08:00 前（竹林）/ 小火車首班車 09:02
              </span>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              嵐山竹林步道同樣 24 小時開放。08:00 前的竹林微風徐徐、竹葉婆娑，能聽見真正的竹林之音；嵯峨野觀光小火車（Torokko）強烈建議提前 1 個月透過 JR 官網搶購「第 1 班 09:02」或「第 5 節開放式車廂」，早去早回避開午後渡月橋的恐怖車潮！
            </p>
          </div>
        </div>

        {/* 區塊 5: 祇園攝影禁令與禮儀 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldAlert className="w-6 h-6 text-red-600" /> 5. 避免挨罰一萬日幣！祇園私道攝影禁令與舞妓禮儀嚴格提醒
        </h3>
        <div className="sketch-border p-5 bg-neutral-50 border-2 border-black mb-8 space-y-3 text-xs text-gray-800 leading-relaxed">
          <p>
            📸 <strong>祇園私道攝影禁令（開罰 ¥10,000）</strong>：<br/>
            祇園花見小路周邊的住宅小巷（私道）已全面豎立<strong>「禁止拍照（No Photography）」</strong>標誌！在此拍照屬於違法侵害隱私行為，巡邏人員會當場拍照開罰 1 萬日圓罰金，請務必僅在公共大馬路上取景。
          </p>
          <p>
            👘 <strong>舞妓・藝妓防騷擾規範</strong>：<br/>
            如果在祇園街道巧遇趕赴茶屋的藝妓或舞妓，<strong>請嚴格保持距離、嚴禁阻擋去路、觸碰和服或未經許可近距離懟臉拍照</strong>！請展現台灣旅人的優雅風度，以眼神致意即可。
          </p>
          <p>
            🍡 <strong>禁止邊走邊吃</strong>：<br/>
            錦市場、清水坂與嵐山大街均嚴禁「邊走邊吃」！購買小吃丸子後，請在店內或店家專屬立食區享用完畢並將垃圾丟棄於店家專用回收桶，嚴禁隨意棄置路邊。
          </p>
        </div>

        {/* 區塊 6: 行前總結與檢查清單 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 6. 特派員總結：2026 京都自由行行前 4 大準備清單
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          收拾行囊出發前，請務必備妥以下 4 項神級利器，讓您的京都文化巡禮優雅順暢：
        </p>

        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. iPhone 交通卡綁定 (Suica / ICOCA) ＋ 雙網高覆蓋 eSIM</strong>
              <p className="text-xs text-gray-600 mt-1">
                京都地鐵與公車全線支援 Apple Pay 交通卡，進出站免排隊購票。搭配日本 Docomo / SoftBank 雙網吃到飽網卡，在山區神社與寺院導航不卡頓。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Footprints className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 極致好走的防滑健走鞋（日行兩萬步必備）</strong>
              <p className="text-xs text-gray-600 mt-1">
                京都的石板路、寺廟碎石子階梯與清水坂斜坡極具挑戰性，每天步行 15,000 ~ 25,000 步是常態！請務必穿著減震支撐性佳的球鞋，避免穿硬底皮鞋或新鞋磨腳。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Luggage className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">3. 隨身行李秤與可折疊手提旅行袋</strong>
              <p className="text-xs text-gray-600 mt-1">
                清水燒陶瓷、宇治抹茶甜品、西陣織手工藝品是掃貨重災區！利用行李秤隨時監控托運行李重量，手提袋分擔隨身行李，避免在回程廉航櫃台被收取超重罰款。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Umbrella className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">4. 旅遊不便險與即時航班比價</strong>
              <p className="text-xs text-gray-600 mt-1">
                關西機場往返京都之 Haruka 特急列車遇強風或大雪偶有延誤情況，提前投保旅遊不便險並追蹤黑白飛機票觀測大盤，隨時掌握全額含稅甜甜價！
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'hokkaido-sapporo-new-chitose-transport-winter-guide-2026',
    category: '必讀攻略',
    title: '【2026 北海道自由行新手攻略】新千歲機場 (CTS) 交通評比（JR 快速 Airport vs 機場巴士）、交通卡 Kitaca/Suica 範圍避雷、國內線航廈必買伴手禮與雪季防滑穿搭實測！',
    author: '黑白飛特派團隊',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80',
    imageAlt: '2026北海道自由行新千歲機場交通JR快速Airport機場巴士Kitaca交通卡避雷雪季防滑穿搭實測',
    badge: '2026北海道新攻略',
    excerpt: '想去北海道看雪、吃拉麵海鮮？第一次飛新千歲機場 (CTS) 的新手常踩三大坑：下機拖大行李擠不上 JR 快速 Airport 號、以為全北海道都能刷 Suica 交通卡結果被卡在出站剪票口、不知道 90% 的必買伴手禮與名店都在「國內線航廈」而提早過海關餓肚子！本篇整理 2026 最新新千歲機場進札幌/小樽交通評比、u-seat 指定席劃位秘訣、直達薄野大通的機場巴士隱藏搭法、Kitaca 適用範圍圖解，以及冬季防滑冰爪與玉米式穿法實測！',
    content: (
      <>
        {/* 頂部速報與核心事實 */}
        <div className="bg-sky-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            2026 最新北海道實測
          </div>
          <h3 className="font-bold text-lg text-sky-900 mb-2 flex items-center gap-2">
            <Snowflake className="w-5 h-5 text-sky-700" /> 白雪與美食的國度！2026 新千歲機場 3 大行前必知核心
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            北海道是台灣人出國賞雪、滑雪與大啖帝王蟹海鮮的終極首選！但第一次抵達<strong>新千歲機場（CTS）</strong>的自由行旅客，最常遇到<strong>「大行李擠不進 JR 快速車廂」</strong>、<strong>「跨出札幌市區交通卡瞬間失效」</strong>以及<strong>「在太冷/太熱溫差中感冒」</strong>等突發狀況。
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono">
            <div className="bg-white p-2.5 sketch-border border border-black">
              📌 <strong>JR 指定席 u-seat</strong>：尖峰時段自由席極度擁擠且行李架有限，強烈建議加購 ¥840 指定席！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              📌 <strong>住薄野/大通選巴士</strong>：搭機場巴士免搬行李上下地鐵樓梯，直接在飯店門口下車！
            </div>
            <div className="bg-white p-2.5 sketch-border border border-black">
              📌 <strong>國內線才是本體</strong>：90% 的伴手禮名店與拉麵道場都在「國內線」，回程務必提早 3.5 小時開逛！
            </div>
          </div>
        </div>

        {/* 區塊 1: 交通全評比 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Train className="w-6 h-6 text-indigo-600" /> 1. 新千歲機場 ➔ 札幌 / 小樽交通全評比：JR 快速 Airport vs 機場巴士怎麼選？
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          新千歲機場距離札幌市中心約 45 公里，主要交通方式為 <strong>JR 鐵道</strong> 與 <strong>機場利木津巴士</strong>。兩者各有無法取代的優點，請依據您的「下榻飯店位置」與「同行人數行李量」挑選：
        </p>

        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">交通方式</th>
                <th className="p-3 border-r-2 border-black font-black">行車時間 (至札幌站)</th>
                <th className="p-3 border-r-2 border-black font-black">單程票價 (成人)</th>
                <th className="p-3 border-r-2 border-black font-black">大行李友善度</th>
                <th className="p-3 font-black">適合族群與避坑要點</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr className="bg-blue-50/40">
                <td className="p-3 border-r-2 border-black font-bold text-blue-900">
                  JR 快速 Airport 號<br/>
                  <span className="text-xs text-blue-700 font-normal">（快速エアポート）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono font-bold text-gray-800">
                  約 33 ~ 37 分鐘<br/>
                  <span className="text-gray-500 font-normal">（特別快速僅需 33 分）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono font-bold text-gray-900">
                  自由席：¥1,150<br/>
                  <span className="text-indigo-600">指定席 (u-seat)：¥1,990</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs text-amber-700">
                  ⚠️ 自由席極擠<br/>
                  指定席 4 號車有專屬行李區
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  <strong>追求速度首選！</strong>班次極為密集（約 12 分鐘一班）。直達小樽約 73 分鐘。若攜帶 28 吋以上大行李，<strong>強烈建議多花 ¥840 劃位第 4 車廂「u-seat」</strong>，否則尖峰人潮連站立都很吃力！
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-emerald-900">
                  機場聯絡巴士<br/>
                  <span className="text-xs text-emerald-700 font-normal">（北海道中央巴士/北都交通）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono text-gray-800">
                  約 60 ~ 80 分鐘<br/>
                  <span className="text-gray-500 font-normal">（依雪地路況與市區車流）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono font-bold text-gray-900">
                  ¥1,300 ~ ¥1,400<br/>
                  <span className="text-xs text-gray-500">（可用 IC 卡或售票機）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs text-emerald-700 font-bold">
                  ✅ 極佳！司機幫放行李艙
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  <strong>住薄野 (Susukino) / 大通公園 / 中島公園的救星！</strong>免在札幌車站大迷航轉乘地鐵，更不用在結冰的雪地上推著 20 公斤大行李走 15 分鐘，巴士直停飯店門口，保溫又舒適！
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">
                  定額計程車 / 機場專車接送
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono text-gray-800">
                  約 50 ~ 60 分鐘
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-mono font-bold text-gray-900">
                  約 ¥13,000 ~ ¥16,000 / 車<br/>
                  <span className="text-xs text-gray-500">（需事先預約定額制）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs text-emerald-700 font-bold">
                  ✅ 專車後車廂全載
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  適合 3~4 人家庭、長輩長幼同行或深夜/清晨紅眼抵達者。平均一人約台幣 $800~$1,000，點到點直達最安心。
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 區塊 2: 交通卡致命盲點 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-amber-600" /> 2. 交通卡致命陷阱：Kitaca / Suica 在北海道只有「札幌近郊」能刷！
        </h3>
        <div className="sketch-border p-5 bg-amber-50 border-2 border-black mb-8">
          <h4 className="font-bold text-base text-amber-950 mb-2 flex items-center gap-2">
            ⚠️ 慘痛真實案例：從札幌刷 iPhone Suica 去旭川看企鵝，出站直接被卡死！
          </h4>
          <p className="text-sm text-gray-800 leading-relaxed mb-3">
            很多人習慣了東京或大阪「一張 Suica / ICOCA 走天下」的便利性，來到北海道就慘遭滑鐵盧！
            <strong>北海道面積是台灣的 2.3 倍大，但 JR 北海道的 IC 卡（Kitaca、Suica、PASMO）感應機「僅建置在札幌近郊周邊 55 個車站」！</strong>
          </p>
          <div className="bg-white p-4 sketch-border border border-black space-y-2 text-xs text-gray-800">
            <p>✅ <strong>可以刷 IC 卡的常用區間</strong>：</p>
            <p className="pl-4 font-mono text-emerald-800 font-bold">
              新千歲機場 ⇄ 札幌 ⇄ 小樽、札幌地鐵全線、札幌市電、札幌市區主要巴士。
            </p>
            <p className="pt-2 text-red-600 font-bold">❌ 絕對不能刷 IC 卡的觀光熱點：</p>
            <p className="pl-4 font-mono text-red-700">
              旭川（旭山動物園）、富良野、美瑛（青池）、登別溫泉、洞爺湖、函館、帶廣、釧路。
            </p>
            <p className="pt-2 text-gray-600 leading-relaxed">
              💡 <strong>特派員防雷提醒</strong>：如果你從札幌刷卡進站搭特急列車前往旭川，抵達旭川後會發現沒有任何刷卡出站閘門！必須在人工窗口排隊由站務員開立證明、現金補票，且卡片還會處於「未出站異常狀態」，直到回到札幌站人工窗口才能解鎖消磁，白白浪費 30 分鐘！
              <strong>只要跨出札幌近郊，請一律在售票機購買「實體磁條車票」或事先購買「JR 北海道鐵路周遊券」！</strong>
            </p>
          </div>
        </div>

        {/* 區塊 3: 機場購物與國內線秘密 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShoppingBag className="w-6 h-6 text-rose-600" /> 3. 內行人才知道的新千歲秘密：為什麼回程要提早 3.5 小時去「國內線航廈」？
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          新千歲機場被無數旅人評為<strong>「全日本最好逛、最好吃、最像百貨公司的機場」</strong>，但這句話的背後有一個巨大前提：<strong>絕不是國際線，而是「國內線航廈」！</strong>
        </p>

        <div className="grid md:grid-cols-2 gap-5 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <Utensils className="w-5 h-5 text-orange-600" /> 國內線 3F：北海道拉麵道場 (Ramen Dojo)
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed mb-3">
              聚集了全北海道最強的 10 家拉麵名店！下了飛機或回國前，一定要來這裡嗑一碗熱騰騰的道地拉麵：
            </p>
            <ul className="text-xs text-gray-800 space-y-1.5 list-disc pl-4 font-mono">
              <li><strong>一幻拉麵（えびそば一幻）</strong>：爆濃甜蝦頭熬製湯頭，長年排隊第一名！</li>
              <li><strong>白樺山莊</strong>：札幌經典味噌拉麵，店內提供免費水煮蛋無限享用。</li>
              <li><strong>弟子屈拉麵</strong>：摩周湖名水與道產醬油叉燒，濃醇回甘不油膩。</li>
            </ul>
          </div>

          <div className="sketch-border p-5 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" /> 國內線 2F：全日最狂伴手禮採購大道
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed mb-3">
              國際線過海關後的免稅店只有寥寥幾間，商品常被掃購一空。國內線 2 樓才是真正齊全的伴手禮聚落：
            </p>
            <ul className="text-xs text-gray-800 space-y-1.5 list-disc pl-4 font-mono">
              <li><strong>北菓樓</strong>：「夢不思議大泡芙」酥皮薄脆爆漿卡士達，每人限購秒殺！</li>
              <li><strong>六花亭</strong>：萊姆葡萄奶油夾心餅乾、草莓白巧克力球，機場直營齊全。</li>
              <li><strong>LeTAO</strong>：小樽雙層乳酪蛋糕，店員可提供專用保冷袋打包上機。</li>
              <li><strong>Royce' Chocolate World</strong>：現場透明工廠製作巧克力，造型限定款超可愛。</li>
            </ul>
          </div>
        </div>

        <div className="bg-neutral-50 p-4 sketch-border border border-black mb-8 text-xs text-gray-800 leading-relaxed">
          <p className="font-bold text-sm mb-1 text-neutral-900">🛫 聰明旅人的黃金回程動線（SOP）：</p>
          <ol className="list-decimal pl-5 space-y-1 font-mono">
            <li>起飛前 3.5 ~ 4 小時抵達新千歲機場「國際線航廈」。</li>
            <li>先前往航空公司櫃台辦理報到與託運大行李（若櫃台未開，可先使用投幣置物櫃暫存）。</li>
            <li>沿著 2 樓或 3 樓的「室內聯絡步道」步行 5 分鐘前往「國內線航廈」。</li>
            <li>在國內線大啖拉麵、掃貨伴手禮（買完可裝進隨身手提袋，注意液體與乳酪布丁限制）。</li>
            <li>起飛前 70 ~ 80 分鐘返回國際線過安檢出境，時間充裕不慌亂！</li>
          </ol>
        </div>

        {/* 區塊 4: 雪季生存防滑與穿搭 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldAlert className="w-6 h-6 text-blue-600" /> 4. 冬季防寒防滑生存指南：不想在雪地摔成骨折？冰爪與「玉米式穿法」實測
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          北海道冬天的室內與室外是「兩個完全不同的世界」：室外氣溫常年 -5°C 到 -15°C，但電車與室內商場暖氣開到爆表的 22°C~25°C！如果穿著錯誤，不僅會熱到全身冒汗感冒，還會在結冰路面摔得四腳朝天。
        </p>

        <div className="space-y-4 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" /> 鞋底結冰剋星：便利商店 ¥1,200「防滑冰爪鞋套」必買！
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed mb-2">
              台灣旅客常穿一般的慢跑鞋、球鞋或平底靴就衝去北海道。在鬆軟新雪上走還好，一旦走到被人群踩實結冰的<strong>「黑冰路面（Black Ice）」</strong>，摩擦力直接歸零，隨便一踩就是後腦杓著地或手腕骨折！
            </p>
            <div className="bg-gray-50 p-3 sketch-border border border-black text-xs text-gray-800 space-y-1 font-mono">
              <p>🥾 <strong>解法一（最划算）</strong>：在札幌機場或市區超商（Lawson / 7-11 / Seicomart），直接跟店員買<strong>「スベラナイズ（防滑鞋套/冰爪）」</strong>，約 ¥1,000 ~ ¥1,500 日圓，直接套在自己球鞋外面，金屬釘爪能狠狠咬住冰面！</p>
              <p>🥾 <strong>解法二</strong>：走路時切記採用<strong>「企鵝步伐」</strong>：重心微向前傾、步伐放小、腳底全平面垂直著地，絕不要用腳後跟著地！</p>
            </div>
          </div>

          <div className="sketch-border p-5 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <Compass className="w-5 h-5 text-indigo-600" /> 拒絕洋蔥式！北海道唯一正解是「玉米式穿搭」
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed mb-2">
              很多人習慣穿「發熱衣 + 襯衫 + 毛衣 + 外套」好幾層，一進室內暖氣房無法脫掉毛衣，直接在室內悶出大汗，走回室外寒風一吹立刻中風感冒！
            </p>
            <div className="grid md:grid-cols-3 gap-3 text-xs text-gray-800 font-mono mt-2">
              <div className="p-3 bg-neutral-50 sketch-border border border-black">
                <strong>內層（透氣發熱）</strong><br/>
                一件薄款吸濕排汗發熱衣（避免穿太厚），維持肌膚乾爽。
              </div>
              <div className="p-3 bg-neutral-50 sketch-border border border-black">
                <strong>中層（普通便服）</strong><br/>
                普通長袖大學 T 或長袖襯衫，進入室內只需單穿這一件。
              </div>
              <div className="p-3 bg-neutral-50 sketch-border border border-black">
                <strong>外層（絕對防禦）</strong><br/>
                一件高蓬鬆度、長版、防風、防水的連帽厚羽絨大衣，一進室內直接整件脫下！
              </div>
            </div>
          </div>
        </div>

        {/* 區塊 5: 行前總結與檢查清單 */}
        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 5. 特派員總結：2026 北海道自由行 4 大關鍵裝備清單
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          收拾行李出發前，請對照以下 4 項關鍵裝備，確保您的北國假期萬無一失：
        </p>

        <div className="space-y-3 mb-8 text-sm">
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. 雙網高覆蓋吃到飽 eSIM / 上網卡</strong>
              <p className="text-xs text-gray-600 mt-1">
                北海道佔地遼闊，小樽天狗山、定山溪、旭川或美瑛郊區對訊號要求極高。建議挑選支援日本三大電信（Docomo / SoftBank）自動切換之吃到飽網卡，才不會在雪山地圖大迷路。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Umbrella className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. 冬季旅遊不便險（含班機延誤與意外醫療）</strong>
              <p className="text-xs text-gray-600 mt-1">
                冬季新千歲機場遇暴風雪經常跑道關閉除雪，班機延誤 4~6 小時甚至停飛是家常便飯。出發前務必投保足額的旅遊不便險，保留所有餐飲住宿收據與延誤證明。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Luggage className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">3. 隨身行李秤與真空壓縮袋</strong>
              <p className="text-xs text-gray-600 mt-1">
                厚重羽絨外套、雪靴與六花亭伴手禮極易佔用空間並超重！利用手動壓縮袋將衣物體積縮小 50%，並隨時以行李秤監控重量，避免在廉航登機門被開罰高額超重費。
              </p>
            </div>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black flex items-start gap-3">
            <Clock className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">4. 行程預約與 u-seat 劃位時程</strong>
              <p className="text-xs text-gray-600 mt-1">
                出發前一個月可透過 JR 官方網站預約 JR 快速 Airport 指定席 u-seat；若欲造訪熱門企鵝散步或美瑛一日遊，也請及早預訂專屬中文一日遊巴士行程！
              </p>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'northern-kyushu-fukuoka-kumamoto-aso-yufuin-guide-2026',
    category: '必讀攻略',
    title: '【2026-2027 北九州自由行全攻略】福岡/熊本/阿蘇/由布院黃金大環線！由布院之森搶票實測、阿蘇橫斷巴士預約、JR北九州周遊券回本玩法與不走回頭路行程',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
    imageAlt: '2026北九州自由行福岡熊本阿蘇火山由布院之森觀光列車JRPass不走回頭路全攻略',
    badge: '九州自由行',
    excerpt: '台積電熊本廠帶動直飛熱潮，北九州成為 2026-2027 全台搜尋成長率第一名的日本勝地！但「熊本到由布院中間隔著阿蘇山脈，沒有直達鐵路」成為無數旅客的最大痛點！本篇實測整理北九州黃金環線破解法：JR 北九州鐵路周遊券 (3日/5日) 最強回本玩法、「由布院之森」秒殺指定席搶票時間、熊本到由布院必搭的「九州橫斷巴士」預約教學，以及 5 天 4 夜不走回頭路經典示範！',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-emerald-600">
          <div className="sketch-badge -top-3 left-4 bg-emerald-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026-2027 爆紅首選航線
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Flame className="w-5 h-5 text-emerald-600" />
            台積電效應直飛大爆發！為什麼 2026 大家都改衝「北九州」？
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            厭倦了東京、大阪人擠人的高昂房價？<strong>「北九州（福岡、熊本、阿蘇、由布院）」</strong>正是目前台灣自由行搜尋熱度竄升最快的地區！除了中華航空與星宇航空相繼直飛<strong>熊本機場 (KMJ)</strong>、台灣虎航直飛<strong>福岡 (FUK)</strong>，更擁有<strong>全球罕見的活火山景觀（阿蘇中岳火山口）</strong>、<strong>全日本票選第一名的溫泉渡假勝地（由布院）</strong>與<strong>超高速新幹線</strong>。
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            但安排北九州行程最大的「大魔王地雷」在於：<strong>「熊本與由布院之間被阿蘇山脈阻隔，完全沒有直達鐵路！」</strong>無數新手排行程時大迷航，本篇將為你完整解密這條黃金環線的最順走法！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">新幹線極速</div>
              <div className="text-base font-black text-black">博多 ➔ 熊本 38分</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">活火山奇景</div>
              <div className="text-base font-black text-red-600">阿蘇火口直升機</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">夢幻觀光特急</div>
              <div className="text-base font-black text-emerald-700">由布院之森</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">交通省錢神器</div>
              <div className="text-base font-black text-indigo-600">JR 北九州周遊券</div>
            </div>
          </div>
        </section>

        {/* 核心痛點：熊本到由布院怎麼接？ */}
        <section className="bg-yellow-50/60 p-6 sketch-border relative border-l-4 border-l-amber-600">
          <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-700" />
            魔王難題破解：熊本 ➔ 阿蘇 ➔ 由布院 怎麼搭最順？
          </h3>
          <p className="text-sm text-gray-700 mb-4">
            打開 Google Maps 會發現熊本到由布院如果搭火車，必須繞大半個九州回鳥栖轉車，耗時 3~4 小時！實戰中最完美的解法只有以下兩種：
          </p>

          <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
            <div className="bg-white p-4 sketch-border">
              <div className="font-bold text-base text-amber-900 mb-2 flex items-center gap-1.5">
                <Bus className="w-4 h-4 text-amber-600" />
                方案 A（大眾運輸首選）：預約「九州橫斷巴士」
              </div>
              <p className="text-gray-600 leading-relaxed mb-2">
                由九州產交巴士營運的「九州橫斷巴士」，直接翻越阿蘇山脈！從<strong>熊本站前 / 阿蘇站前</strong>出發，免換車直接開到<strong>由布院站前巴士中心</strong>。
              </p>
              <div className="bg-amber-50 p-2 border border-amber-200 rounded text-xs text-amber-900 font-bold">
                ⚠️ 注意：此路線需提前 1 個月在「Japan Bus Online」線上劃位預約，不包含在 JR Pass 內需另自費（約 3,000~3,500円）。
              </div>
            </div>

            <div className="bg-white p-4 sketch-border">
              <div className="font-bold text-base text-blue-900 mb-2 flex items-center gap-1.5">
                <Car className="w-4 h-4 text-blue-600" />
                方案 B（自由度最高）：熊本租車 ➔ 由布院還車
              </div>
              <p className="text-gray-600 leading-relaxed mb-2">
                行駛著名的「山波公路 (Yamanami Highway)」，沿途飽覽九重連山、長者原與黑川溫泉，被譽為日本百大最美公路之一！
              </p>
              <div className="bg-blue-50 p-2 border border-blue-200 rounded text-xs text-blue-900 font-bold">
                💡 提醒：冬季（12~2月）山區有路面結冰機率，租車務必加購雪胎（Studless Tire）。
              </div>
            </div>
          </div>
        </section>

        {/* 由布院之森搶票攻略 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Ticket className="w-5 h-5 text-black" />
            夢幻觀光列車「由布院之森 (Yufuin no Mori)」秒殺劃位秘技
          </h3>
          <p className="text-sm text-neutral-600">
            全車指定席、墨綠色經典復古外觀、車廂內全木質裝潢的高人氣觀光列車！如果沒搶到指定席是無法上車的。以下是搶票黃金規則：
          </p>

          <div className="bg-white p-5 sketch-border space-y-3 text-xs md:text-sm">
            <div className="flex items-start gap-3">
              <div className="bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded shrink-0">開搶時間</div>
              <p className="text-gray-700">
                <strong>乘車日 1 個月前的台灣時間上午 09:00（日本時間 10:00）</strong>正式開賣！例如 4 月 10 日要搭車，3 月 10 日早上 9 點準時在 JR 九州官方預約網站搶位。
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded shrink-0">JR Pass 劃位</div>
              <p className="text-gray-700">
                持有「JR 北九州鐵路周遊券」的旅客，可在官網以每人每單程 <strong>1,500 日圓</strong>的指定席預約費提前鎖定座位，避免到日本現場窗口排隊時早已售罄。
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded shrink-0">沒搶到備案</div>
              <p className="text-gray-700">
                若由布院之森客滿，可改搭同區間運行的紅色特急<strong>「由布號 (Yufu)」</strong>（速度一樣快，車次更多）或是博多直達由布院的<strong>高速巴士「由布院號」</strong>。
              </p>
            </div>
          </div>
        </section>

        {/* JR 北九州 Pass 回本試算 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Coins className="w-5 h-5 text-black" />
            JR 北九州鐵路周遊券：到底有多划算？
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">搭乘區間與列車</th>
                  <th className="p-3">單買原價 (約)</th>
                  <th className="p-3 text-emerald-700">持 JR 北九州 3 日券 (¥12,000)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3">博多 ⇄ 熊本（九州新幹線來回）</td>
                  <td className="p-3 font-bold">¥10,460</td>
                  <td className="p-3 text-emerald-600 font-bold">免費搭乘</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3">熊本 ➔ 阿蘇（JR 豐肥本線特急）</td>
                  <td className="p-3 font-bold">¥2,280</td>
                  <td className="p-3 text-emerald-600 font-bold">免費搭乘</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3">由布院 ➔ 博多（特急由布院之森）</td>
                  <td className="p-3 font-bold">¥4,640</td>
                  <td className="p-3 text-emerald-600 font-bold">免費搭乘 (僅需付指定席費)</td>
                </tr>
                <tr className="bg-emerald-50 font-black">
                  <td className="p-3">總行程交通費比較</td>
                  <td className="p-3 text-red-600">¥17,380 日圓</td>
                  <td className="p-3 text-emerald-700">現省超過 ¥5,380 日圓！</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 5 天 4 夜不走回頭路黃金行程 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-black" />
            北九州 5 天 4 夜「不走回頭路」黃金示範行程
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">天數</th>
                  <th className="p-3">交通工具</th>
                  <th className="p-3">行程景點重點</th>
                  <th className="p-3">推薦住宿</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-blue-900">Day 1 福岡入境</td>
                  <td className="p-3">機場地鐵 5 分鐘</td>
                  <td className="p-3">抵達福岡機場 ➔ 博多車站換取 JR Pass ➔ 博多運河城 ➔ 中洲屋台吃博多拉麵</td>
                  <td className="p-3">博多站周邊飯店</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-amber-50/30">
                  <td className="p-3 font-bold text-amber-900">Day 2 熊本霸氣古城</td>
                  <td className="p-3">九州新幹線 (38分)</td>
                  <td className="p-3">博多直奔熊本 ➔ 熊本城天守閣 ➔ 水前寺成趣園 ➔ 櫻之馬場城彩苑品嚐馬肉可樂餅與勝烈亭豬排</td>
                  <td className="p-3">熊本站或辛島町周邊</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-red-50/30">
                  <td className="p-3 font-bold text-red-900">Day 3 阿蘇火山 ➔ 溫泉</td>
                  <td className="p-3">JR特急 + 九州橫斷巴士</td>
                  <td className="p-3">熊本出發到阿蘇站 ➔ 草千里騎馬眺望 ➔ 中岳火山口看壯麗火山煙 ➔ 搭橫斷巴士直達由布院</td>
                  <td className="p-3">由布院頂級溫泉旅館（一泊二食）</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-900">Day 4 由布院晨霧 ➔ 博多</td>
                  <td className="p-3">特急由布院之森 (2小時)</td>
                  <td className="p-3">清晨散步金鱗湖欣賞夢幻朝霧 ➔ 湯之坪街道吃金賞可樂餅與大豆布丁 ➔ 搭「由布院之森」景觀列車返回博多天神大採購</td>
                  <td className="p-3">博多市區</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-purple-900">Day 5 太宰府 ➔ 返台</td>
                  <td className="p-3">西鐵電車 / 機場巴士</td>
                  <td className="p-3">太宰府天滿宮參拜祈求學業平安 ➔ 吃現烤梅枝餅 ➔ 隈研吾設計星巴克拍照 ➔ 福岡機場大買福砂屋與明太子返台</td>
                  <td className="p-3">溫暖的家</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 專屬 LINE 導流引導 */}
        <section className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 sketch-border border-l-4 border-l-emerald-500">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-lg font-black text-emerald-900 flex items-center gap-2">
                💬 準備攻略北九州？讓黑白飛 AI 替你排好交通接駁！
              </h4>
              <p className="text-xs md:text-sm text-emerald-800">
                在官方 LINE（ID：<strong>@349bnumb</strong>）輸入「<strong>九州</strong>」，免費領取最新《2026 北九州 5 天 4 夜鐵路時刻表 ✕ 由布院之森指定席搶票日程手帳》！
              </p>
            </div>
            <a
              href="https://line.me/R/ti/p/@349bnumb"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-lg shadow-sm text-sm transition-all sketch-border"
            >
              加入 LINE 領取地圖 ➔
            </a>
          </div>
        </section>

        {/* 推薦裝備與保險 */}
      </div>
    ),
  },
  {
    id: 'okinawa-no-car-bus-travel-guide-2026',
    category: '必讀攻略',
    title: '【2026 沖繩不開車自由行完全指南】不會開車也能爽玩沖繩！那霸單軌 Yui Rail 沿線景點、美麗海水族館高速巴士直達秘技、慶良間跳島渡輪與包車一日遊不踩雷規劃',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    imageAlt: '2026沖繩不開車自由行公車巴士單軌電車美麗海水族館交通景點全攻略',
    badge: '沖繩不開車',
    excerpt: '誰說去沖繩一定要自駕租車？不會開車、不敢開右駕、或是想省下昂貴租車停車費的旅人看過來！本篇深度整理 2026 最新「沖繩不自駕大眾運輸全攻略」：那霸單軌電車 (Yui Rail) 沿線景點與一日券省錢算法、直達美麗海水族館的 2 大高速巴士 (Yanbaru Express / 機場利木津) 搭乘教學、慶良間諸島 (渡嘉敷/座間味) 當天來回跳島渡輪，以及最省力的中文觀光巴士一日遊行程規劃！',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-cyan-600">
          <div className="sketch-badge -top-3 left-4 bg-cyan-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026 自由行無痛新玩法
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Compass className="w-5 h-5 text-cyan-600" />
            誰說沖繩只能自駕？「不開車」反而更輕鬆的 3 大神級優勢！
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            許多台灣旅客想去沖繩放鬆，卻因為<strong>「沒有駕照」</strong>、<strong>「害怕日本右駕逆向」</strong>或是<strong>「不敢在狹窄巷弄開車」</strong>而猶豫不決。其實只要善用沖繩發達的<strong>單軌電車、長途高速觀光巴士、中文一日遊行程與跳島快艇</strong>，完全不開車也能無痛玩遍沖繩本島與絕美離島！
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-cyan-700 font-bold">優勢 1</div>
              <div className="text-base font-black text-black">零右駕事故風險</div>
              <div className="text-xs text-gray-500 mt-1">免賠償高額 NOC 營業損失</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-cyan-700 font-bold">優勢 2</div>
              <div className="text-base font-black text-emerald-700">省下巨額停車費</div>
              <div className="text-xs text-gray-500 mt-1">那霸飯店每晚現省 1,500~2,000円</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-cyan-700 font-bold">優勢 3</div>
              <div className="text-base font-black text-purple-700">全車放鬆隨意喝</div>
              <div className="text-xs text-gray-500 mt-1">居酒屋 Orion 生啤暢飲無負擔</div>
            </div>
          </div>
        </section>

        {/* 沖繩大眾交通 4 大神器速查 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Train className="w-5 h-5 text-black" />
            沖繩不開車「4 大神級交通工具」定位全解
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 sketch-border border-l-4 border-l-blue-500">
              <h4 className="font-bold text-base text-blue-900 mb-1 flex items-center gap-2">
                <Train className="w-4 h-4 text-blue-500" />
                1. 那霸單軌電車 (Yui Rail)
              </h4>
              <p className="text-xs md:text-sm text-gray-700 mb-2">
                連接「那霸機場」到「浦添前田」共 19 個站，串聯國際通、首里城、新都心購物圈與波上宮。班次密集（6~10 分鐘一班），支援 Suica / ICOCA 感應進站。
              </p>
              <div className="text-xs text-gray-500 font-bold">適合區域：那霸市區景點、美居美食、逛街購物。</div>
            </div>

            <div className="bg-white p-4 sketch-border border-l-4 border-l-emerald-500">
              <h4 className="font-bold text-base text-emerald-900 mb-1 flex items-center gap-2">
                <Bus className="w-4 h-4 text-emerald-500" />
                2. 山原急行巴士 (Yanbaru Express)
              </h4>
              <p className="text-xs md:text-sm text-gray-700 mb-2">
                直衝北部的救星！走高速公路直達「美麗海水族館」、「名護市」與「今歸仁城跡」。車上有行李置物空間，可事先線上購票或刷卡搭乘。
              </p>
              <div className="text-xs text-gray-500 font-bold">適合區域：直奔北部海洋博公園、免轉車首選。</div>
            </div>

            <div className="bg-white p-4 sketch-border border-l-4 border-l-amber-500">
              <h4 className="font-bold text-base text-amber-900 mb-1 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                3. 中文觀光巴士一日遊
              </h4>
              <p className="text-xs md:text-sm text-gray-700 mb-2">
                性價比最高！專車在那霸市區接送，一天搞定「萬座毛 + 古宇利島 + 水族館 + 美國村」。含景點門票約 NT$ 1,200~1,500，車上睡覺醒來就到景點。
              </p>
              <div className="text-xs text-gray-500 font-bold">適合區域：帶長輩、小孩或想一口氣打卡全島經典。</div>
            </div>

            <div className="bg-white p-4 sketch-border border-l-4 border-l-cyan-500">
              <h4 className="font-bold text-base text-cyan-900 mb-1 flex items-center gap-2">
                <Ship className="w-4 h-4 text-cyan-500" />
                4. 泊港 (Tomarin) 高速渡輪
              </h4>
              <p className="text-xs md:text-sm text-gray-700 mb-2">
                從那霸市區泊港搭乘高速船，僅需 35~50 分鐘即可直達「慶良間諸島」（渡嘉敷島、座間味島），海水透明度世界頂級，海龜浮潛當天來回！
              </p>
              <div className="text-xs text-gray-500 font-bold">適合區域：夢幻果凍海、浮潛跳島、遠離人潮。</div>
            </div>
          </div>
        </section>

        {/* 單軌一日券省錢小撇步 */}
        <section className="bg-yellow-50/60 p-6 sketch-border relative border-l-4 border-l-yellow-600">
          <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
            <Ticket className="w-5 h-5 text-yellow-700" />
            單軌電車一日券「跨日 24 小時制」神級買法！
          </h3>
          <p className="text-sm text-gray-700 mb-3">
            很多人不知道，沖繩 Yui Rail 的「一日乘車券 (800 日圓)」不是以當天午夜 12 點為限，而是<strong>實打實的「連續 24 小時有效制」</strong>！
          </p>
          <div className="bg-white p-4 sketch-border text-xs md:text-sm space-y-2">
            <div className="font-bold text-black flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              實戰示範：下午搭機抵達那霸的最佳買法
            </div>
            <p className="text-gray-600">
              若你第一天下午 15:30 抵達那霸機場並購買「24 小時乘車券」：
              <br />
              ➔ <strong>第一天下午：</strong>機場搭到旭橋飯店 Check-in ➔ 晚上搭到牧志站逛國際通吃燒肉。
              <br />
              ➔ <strong>第二天上午：</strong>早上搭去首里站參觀首里城 ➔ 中午去新都心 (おもろまち) 吃午餐購物 ➔ <strong>效期一路持續到第二天下午 15:29！</strong>
              <br />
              只要搭超過 3 趟就直接回本，還能憑票根在首里城等指定景點享有門票 8 折優惠！
            </p>
          </div>
        </section>

        {/* 4天3夜不開車行程推薦 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-black" />
            沖繩 4 天 3 夜「不自駕經典示範行程」
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">天數</th>
                  <th className="p-3">交通工具</th>
                  <th className="p-3">行程重點規劃</th>
                  <th className="p-3">住宿推薦</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-blue-900">Day 1 那霸漫遊</td>
                  <td className="p-3">單軌電車 (Yui Rail)</td>
                  <td className="p-3">抵達那霸機場 ➔ 飯店放行李 ➔ 波上宮神社與沙灘 ➔ 國際通屋台村晚餐</td>
                  <td className="p-3">縣廳前站 / 旭橋站周邊</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-900">Day 2 全島大巡禮</td>
                  <td className="p-3">中文觀光巴士一日遊</td>
                  <td className="p-3">那霸出發 ➔ 萬座毛象鼻岩 ➔ 美麗海水族館看黑潮之海鯨鯊 ➔ 古宇利大橋 ➔ 美國村夕陽散步</td>
                  <td className="p-3">續住那霸（免搬行李）</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-cyan-50/30">
                  <td className="p-3 font-bold text-cyan-900">Day 3 慶良間跳島</td>
                  <td className="p-3">泊港高速船 (35分)</td>
                  <td className="p-3">那霸泊港 ➔ 渡嘉敷島阿波連海灘浮潛（慶良間藍果凍海）➔ 下午搭船回那霸 ➔ 新都心購物</td>
                  <td className="p-3">續住那霸市區</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-purple-900">Day 4 海景咖啡返台</td>
                  <td className="p-3">東京客運 / 單軌 / 計程車</td>
                  <td className="p-3">首里城公園文化巡禮 ➔ 搭接駁巴士至「瀨長島 Umikaji Terrace」吃幸福鬆餅看飛機降落 ➔ 那霸機場免稅大採購返台</td>
                  <td className="p-3">溫暖的家</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 避坑指南 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            沖繩不開車必讀 3 大防踩雷重點
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 sketch-border">
              <div className="font-bold text-black mb-1">1. 避開一般市區公車</div>
              <p className="text-xs text-gray-600">
                沖繩普通路線巴士（市區公車）脫班極為嚴重，遇到尖峰塞車常延遲 30~50 分鐘！長途移動請務必鎖定走專用高速公路的「山原急行巴士」或預訂「觀光巴士一日遊」。
              </p>
            </div>
            <div className="p-4 bg-gray-50 sketch-border">
              <div className="font-bold text-black mb-1">2. 住宿務必選「旭橋站」或「縣廳前」</div>
              <p className="text-xs text-gray-600">
                旭橋站正下方就是「那霸巴士總站 (Naha Bus Terminal)」，所有長途巴士、觀光一日遊集合點都在這裡。住這裡每天出門搭車省下大筆腳程！
              </p>
            </div>
            <div className="p-4 bg-gray-50 sketch-border">
              <div className="font-bold text-black mb-1">3. 慶良間跳島高速船提早預訂</div>
              <p className="text-xs text-gray-600">
                夏秋旺季前往渡嘉敷島與座間味島的高速船（Marine Liner）座位有限，建議出發前 2 個月在官網預約完成，現場排隊常會撲空！
              </p>
            </div>
          </div>
        </section>

        {/* 專屬 LINE 導流引導 */}
        <section className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 sketch-border border-l-4 border-l-cyan-500">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-lg font-black text-cyan-950 flex items-center gap-2">
                💬 準備出發沖繩？讓黑白飛 AI 替你安排不開車路線！
              </h4>
              <p className="text-xs md:text-sm text-cyan-800">
                在官方 LINE（ID：<strong>@349bnumb</strong>）輸入「<strong>沖繩</strong>」，免費領取最新《2026 沖繩不開車全島巴士路線時刻表 ✕ 慶良間跳島預約懶人包》！
              </p>
            </div>
            <a
              href="https://line.me/R/ti/p/@349bnumb"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 bg-cyan-700 hover:bg-cyan-800 text-white font-bold px-5 py-2.5 rounded-lg shadow-sm text-sm transition-all sketch-border"
            >
              加入 LINE 領取地圖 ➔
            </a>
          </div>
        </section>

        {/* 推薦裝備與保險 */}
      </div>
    ),
  },
  {
    id: 'tokyo-disney-fantasy-springs-guide-2026',
    category: '票券攻略',
    title: '【2026 東京迪士尼完全攻略】Fantasy Springs 夢幻泉鄉免抽進場秘技！DPA 快速通關搶購順序、免費預約等候卡 Standby Pass、陸地 vs 海洋必玩設施與 App 綁定防雷',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=800&q=80',
    imageAlt: '2026東京迪士尼海洋全新園區Fantasy Springs夢幻泉鄉冰雪奇緣魔髮奇緣小飛俠DPA與預約等候卡入園攻略',
    badge: '2026迪士尼',
    excerpt: '東京迪士尼海洋全新園區「Fantasy Springs 夢幻泉鄉」徹底震撼全球玩家！想進入冰雪王國、小飛俠夢幻島與樂佩天燈城堡？千萬注意：光買海洋門票是進不去的！本篇整理 2026 最新官方入園規則：DPA (迪士尼尊享卡) 搶購順序、免費 Standby Pass 撿漏技巧、東京迪士尼陸地 (Land) vs 海洋 (Sea) 怎麼選、浮動門票比價，以及出國前一定要先搞定的官方 App 信用卡綁定實測！',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-purple-600">
          <div className="sketch-badge -top-3 left-4 bg-purple-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026 官方最新入園實測
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            買了海洋門票卻進不去新園區？「Fantasy Springs 夢幻泉鄉」4 種合法通關方式全解
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            規劃去東京迪士尼（Tokyo Disney Resort）的旅人請注意！耗資 3,200 億日圓打造的東京迪士尼海洋全新第 8 大園區<strong>「Fantasy Springs 夢幻泉鄉」</strong>已正式成為全亞洲最火爆的旅遊景點。但無數遊客到現場才發現殘酷事實：<strong>光持有一般東京迪士尼海洋（Tokyo DisneySea）門票，是無法直接穿過入口通道走進去夢幻泉鄉的！</strong>
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            想要踏進《冰雪奇緣》艾倫戴爾王國、《魔髮奇緣》高塔與《小飛俠》夢幻島，目前官方僅開放以下 <strong>4 種唯一取得入園資格（入場保證）的途徑</strong>：
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-purple-600 font-bold">途徑 1 (省錢首選)</div>
              <div className="text-base font-black text-black">免費預約等候卡</div>
              <div className="text-xs text-gray-500 mt-1">Standby Pass (入園秒抽)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-purple-600 font-bold">途徑 2 (免排隊)</div>
              <div className="text-base font-black text-purple-700">DPA 尊享卡</div>
              <div className="text-xs text-gray-500 mt-1">2,000円/項 (快速通關)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-purple-600 font-bold">途徑 3 (保證入園)</div>
              <div className="text-base font-black text-emerald-600">官方假期套票</div>
              <div className="text-xs text-gray-500 mt-1">Vacation Package (含住宿)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-purple-600 font-bold">途徑 4 (尊榮暢遊)</div>
              <div className="text-base font-black text-indigo-600">夢幻泉鄉大飯店</div>
              <div className="text-xs text-gray-500 mt-1">專屬手環全日無限次暢玩</div>
            </div>
          </div>
        </section>

        {/* 4 大新設施評比 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Ticket className="w-5 h-5 text-black" />
            夢幻泉鄉 4 大全新設施深度評比：先搶哪一個？
          </h3>
          <p className="text-sm text-neutral-600">
            入園後你的手機只能在同一個時間段搶一項 DPA 或 Standby Pass，因此「搶票優先順序」至關重要。以下是特派團隊實測後的熱門度與推薦指數：
          </p>

          <div className="space-y-3">
            <div className="bg-white p-4 sketch-border border-l-4 border-l-blue-500">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h4 className="font-bold text-base text-blue-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-500" />
                  1. 安娜與艾莎的冰雪之旅 (Anna and Elsa's Frozen Journey)
                </h4>
                <span className="text-xs bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded">最熱門！DPA 開園 3 分鐘秒殺</span>
              </div>
              <p className="text-xs md:text-sm text-gray-700 mb-2">
                搭乘木船穿越《冰雪奇緣》故事，重現艾莎在冰雪城堡高歌〈Let It Go〉震撼特效！船身伴隨音樂向後俯衝，聲光、水霧與機械人偶細緻度堪稱全球迪士尼之最。
              </p>
              <div className="text-xs text-gray-500 flex gap-4">
                <span>⏱ 體驗時間：約 6.5 分鐘</span>
                <span>🎟 支援方式：DPA (2,000円) / Standby Pass (免費)</span>
                <span>💡 搶票建議：<strong>入園第一手優先搶 DPA！</strong></span>
              </div>
            </div>

            <div className="bg-white p-4 sketch-border border-l-4 border-l-amber-500">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h4 className="font-bold text-base text-amber-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  2. 樂佩昇天燈傳奇 (Rapunzel's Lantern Festival)
                </h4>
                <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded">情侶必搭！浪漫天燈海夜景</span>
              </div>
              <p className="text-xs md:text-sm text-gray-700 mb-2">
                全球首座《魔髮奇緣》主題乘船設施！乘小船重溫樂佩與費林的浪漫水上天燈節，當無數金色天燈在水面上閃耀倒影時，現場浪漫指數破表。傍晚或入夜後搭乘氣氛最佳。
              </p>
              <div className="text-xs text-gray-500 flex gap-4">
                <span>⏱ 體驗時間：約 5 分鐘</span>
                <span>🎟 支援方式：DPA (2,000円) / Standby Pass (免費)</span>
                <span>💡 搶票建議：抽完冰雪奇緣後，建議以此為第二順位。</span>
              </div>
            </div>

            <div className="bg-white p-4 sketch-border border-l-4 border-l-emerald-500">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h4 className="font-bold text-base text-emerald-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  3. 小飛俠夢幻島歷險記 (Peter Pan's Never Land Adventure)
                </h4>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">3D 沉浸飛行！視覺震撼首選</span>
              </div>
              <p className="text-xs md:text-sm text-gray-700 mb-2">
                戴上 3D 護目鏡搭乘飛行船，與小飛俠彼得潘和奇妙仙子一起飛向夜空，解救被虎克船長綁架的約翰！動態投影與重力模擬極具臨場感（容易暈車者可留意搖晃感）。
              </p>
              <div className="text-xs text-gray-500 flex gap-4">
                <span>⏱ 體驗時間：約 6 分鐘</span>
                <span>🎟 支援方式：DPA (2,000円) / Standby Pass (免費)</span>
                <span>💡 身高限制：102 公分以上</span>
              </div>
            </div>

            <div className="bg-white p-4 sketch-border border-l-4 border-l-purple-400">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h4 className="font-bold text-base text-purple-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-500" />
                  4. 奇妙仙子妙妙小車 (Fairy Tinker Bell's Busy Buggies)
                </h4>
                <span className="text-xs bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded">親子幼童首選！穿梭四季仙境</span>
              </div>
              <p className="text-xs md:text-sm text-gray-700 mb-2">
                縮小走進精靈谷！搭乘由奇妙仙子打造的忙碌甲蟲小車，在春夏秋冬四季花園中穿梭送貨。車程溫和不刺激，非常適合帶小小朋友的家庭同樂。
              </p>
              <div className="text-xs text-gray-500 flex gap-4">
                <span>⏱ 體驗時間：約 2 分鐘</span>
                <span>🎟 支援方式：<strong>僅支援免費 Standby Pass（無 DPA）</strong></span>
                <span>💡 搶票建議：家庭客進園後可直接抽取 Standby Pass。</span>
              </div>
            </div>
          </div>
        </section>

        {/* 當天搶票作戰 SOP */}
        <section className="bg-yellow-50/60 p-6 sketch-border relative border-l-4 border-l-yellow-600">
          <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5 text-yellow-700" />
            2026 最新入園當天「黃金作戰時間表」：實測手速不失誤秘訣
          </h3>
          <p className="text-sm text-gray-700 mb-4">
            想要搶到夢幻泉鄉名額，當天行動時間點以「分鐘」為單位計算法。請照著以下黃金節奏走：
          </p>

          <ol className="space-y-3 text-xs md:text-sm text-gray-800">
            <li className="flex gap-3">
              <span className="font-bold bg-yellow-200 text-yellow-900 rounded-full w-6 h-6 flex items-center justify-center shrink-0">1</span>
              <div>
                <strong>06:45 ～ 07:15 抵達東京迪士尼海洋大門安檢處：</strong>
                雖然官網寫 09:00 開園，但為了消化排隊人潮，現場通常會在 <strong>08:15 ～ 08:30 提早開放安檢與刷票入園！</strong>如果你 08:30 才到舞濱站，基本上 DPA 和 Standby Pass 都已經被排在前面的早鳥搶光了。
              </div>
            </li>
            <li className="flex gap-3">
              <span className="font-bold bg-yellow-200 text-yellow-900 rounded-full w-6 h-6 flex items-center justify-center shrink-0">2</span>
              <div>
                <strong>08:15 刷過驗票閘門第一秒（立刻打開 App）：</strong>
                進閘門逼卡後，立刻打開 Tokyo Disney Resort 官方 App。
                <strong>動作一：點選「DPA」買【冰雪奇緣】</strong>（每人 2,000 日圓，用 Apple Pay 秒付款免收簡訊 OTP）。
              </div>
            </li>
            <li className="flex gap-3">
              <span className="font-bold bg-yellow-200 text-yellow-900 rounded-full w-6 h-6 flex items-center justify-center shrink-0">3</span>
              <div>
                <strong>動作二：DPA 結帳完成後，立刻切換至「Standby Pass」免費抽第二個設施：</strong>
                建議抽【小飛俠】或【樂佩天燈】。抽到後，你今天就保證可以進出夢幻泉鄉園區至少兩次或在裡面盡情拍照打卡！
              </div>
            </li>
            <li className="flex gap-3">
              <span className="font-bold bg-yellow-200 text-yellow-900 rounded-full w-6 h-6 flex items-center justify-center shrink-0">4</span>
              <div>
                <strong>動作三：立刻抽取「40 週年優先通行卡 (Priority Pass)」：</strong>
                這個完全免費！可抽海洋經典設施如【印第安納瓊斯冒險旅程】、【忿怒雙神】或【海底巡遊艇：尼莫＆好友的海洋世界】。
              </div>
            </li>
            <li className="flex gap-3">
              <span className="font-bold bg-yellow-200 text-yellow-900 rounded-full w-6 h-6 flex items-center justify-center shrink-0">5</span>
              <div>
                <strong>下午 12:30 ～ 14:30「撿漏補票密技」：</strong>
                若早上沒搶到 Standby Pass，千萬不要放棄！中午過後許多遊客因行程異動取消預約，官方也會分批釋出名額。請在整點（如 13:00、13:30、14:00）連續下拉刷新 App，往往能在 30 秒內撿到釋出的 Standby Pass 幸運進場！
              </div>
            </li>
          </ol>
        </section>

        {/* 陸地 vs 海洋 比較表格 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Compass className="w-5 h-5 text-black" />
            東京迪士尼樂園 (Land) vs 東京迪士尼海洋 (Sea) 怎麼選？
          </h3>
          <p className="text-sm text-neutral-600">
            第一次去東京、或是只有一天時間，到底該買陸地還是海洋？以下是兩大園區特色與適合族群分析：
          </p>

          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">評比項目</th>
                  <th className="p-3 text-rose-700">東京迪士尼樂園 (Land)</th>
                  <th className="p-3 text-blue-700">東京迪士尼海洋 (Sea)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">核心風格</td>
                  <td className="p-3">經典童話世界、粉嫩城堡、老少咸宜</td>
                  <td className="p-3">浪漫異國港灣、探險神秘、唯美拍照</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">象徵地標</td>
                  <td className="p-3">灰姑娘城堡 (Cinderella Castle)</td>
                  <td className="p-3">普羅米修斯火山、S.S.哥倫比亞號大輪船</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">必玩王牌設施</td>
                  <td className="p-3">
                    ・美女與野獸「城堡奇緣」<br />
                    ・杯麵的歡樂之旅<br />
                    ・太空山 (全新改建中預計2027)<br />
                    ・巨雷山 / 飛濺山 / 幽靈公館
                  </td>
                  <td className="p-3">
                    ・<strong>Fantasy Springs 夢幻泉鄉 (新開幕)</strong><br />
                    ・翱翔：夢幻奇航 (Soaring)<br />
                    ・玩具總動員瘋狂遊戲屋<br />
                    ・驚魂古塔 (自由落體)
                  </td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">獨家亮點</td>
                  <td className="p-3">日間遊行「迪士尼眾彩交融」、夜間電子大遊行夢之光</td>
                  <td className="p-3">達菲熊與好朋友們（Duffy and Friends）限定周邊、地中海港灣水上秀</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">酒類販售</td>
                  <td className="p-3">部分特定餐廳限定</td>
                  <td className="p-3 font-bold text-emerald-700">全區多家酒館供應生啤酒、雞尾酒與葡萄酒</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">最推薦族群</td>
                  <td className="p-3 font-bold">第一次去、帶學齡前小孩、家庭長輩、喜歡經典角色遊行</td>
                  <td className="p-3 font-bold">情侶約會、年輕朋友、攝影愛好者、想衝 2026 最新夢幻泉鄉</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 門票購買與 4 大防呆提醒 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-black" />
            2026 迪士尼買票避雷與 4 大防呆重點
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 sketch-border">
              <div className="font-bold text-black mb-1 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                1. 門票採浮動計價，現場「不設售票處」
              </div>
              <p className="text-xs text-gray-600">
                東京迪士尼自 2023 年起就取消現場窗口售票！每日票價依照平假日浮動（大人一日票約 7,900 ～ 10,900 日圓）。建議出發前在 Klook 或 KKday 提前購票，取得電子 QR Code 保證入園，掃進手機後直接過閘門。
              </p>
            </div>

            <div className="p-4 bg-gray-50 sketch-border">
              <div className="font-bold text-black mb-1 flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-indigo-600" />
                2. 台灣信用卡 3D 驗證死穴：用 Apple Pay 秒過
              </div>
              <p className="text-xs text-gray-600">
                現場買 DPA 尊享卡常因台灣發卡行傳送 OTP 簡訊時延誤或海外收不到簡訊，導致搶票結帳失敗！最穩解法：<strong>出發前在 iPhone 綁定好 Apple Pay</strong>，App 內刷 DPA 只要按兩下電源鍵臉部辨識，0.5 秒直接刷過，手速快人一倍！
              </p>
            </div>

            <div className="p-4 bg-gray-50 sketch-border">
              <div className="font-bold text-black mb-1 flex items-center gap-2">
                <Wifi className="w-4 h-4 text-emerald-600" />
                3. 人潮眾多網路塞車：務必備妥高速上網
              </div>
              <p className="text-xs text-gray-600">
                迪士尼入園排隊區聚集數萬人，園內免費 Wi-Fi 訊號微弱甚至無法連線。抽票全靠手機網路，若網路轉圈圈將痛失資格。強烈建議出國前安裝高速吃到飽 eSIM 或 Docomo/Softbank 實體卡。
              </p>
            </div>

            <div className="p-4 bg-gray-50 sketch-border">
              <div className="font-bold text-black mb-1 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                4. 多人同行「綁定在同一隻手機」統一抽票
              </div>
              <p className="text-xs text-gray-600">
                如果是情侶或家人同行，進園後請一位代表開啟 App，將所有人的門票 QR Code 一次掃進同一個帳號建立群組。搶 DPA 或 Standby Pass 時就能勾選全員「同一個時段一起進場」，避免大家被拆散到不同時間！
              </p>
            </div>
          </div>
        </section>

        {/* 專屬 LINE 導流引導 */}
        <section className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 sketch-border border-l-4 border-l-emerald-500">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-lg font-black text-emerald-900 flex items-center gap-2">
                💬 準備去東京迪士尼？讓黑白飛 AI 替你規劃！
              </h4>
              <p className="text-xs md:text-sm text-emerald-800">
                在官方 LINE（ID：<strong>@349bnumb</strong>）輸入「<strong>迪士尼</strong>」，免費領取最新《2026 東京迪士尼設施排隊避坑指南 & 地鐵直達路線手繪地圖》！還能一鍵讓 AI 幫你排好東京 5 天 4 夜完美行程！
              </p>
            </div>
            <a
              href="https://line.me/R/ti/p/@349bnumb"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-lg shadow-sm text-sm transition-all sketch-border"
            >
              加入 LINE 領取地圖 ➔
            </a>
          </div>
        </section>

        {/* 推薦裝備與保險 */}
      </div>
    ),
  },

  {
    id: 'taiwan-2027-long-weekend-leave-flight-guide',
    category: '必讀攻略',
    title: '【2027 台灣連假請假攻略與搶機票行事曆】全年零補班！121 天放假、9 大連假一覽：春節請 2 休 11、清明請 3 休 9、跨年請 4 休 10，各檔期機票早鳥起跑時間表',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80',
    imageAlt: '2027年民國116年台灣行事曆9大連假請假攻略與日韓機票早鳥搶票規劃',
    excerpt: '上班族快存起來！行政院人事行政總處公布的民國 116 年（2027 年）辦公日曆表正式出爐：全年總放假高達 121 天、共有 9 個 3 天以上連續假期，最爽的是「全年零補班」！農曆春節請 2 休 11（或請 3 休 12~16）、兒童清明請 3 休 9 賞櫻黃金檔、端午與中秋請 2 休 5、年底行憲紀念日接 2028 元旦請 4 休 10！本篇搭配「廉航與傳統航空早鳥開賣時程表」，幫你提早卡位 2027 最低價機票！',
    badge: '2027行事曆',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-indigo-600">
          <div className="sketch-badge -top-3 left-4 bg-indigo-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            民國 116 年官方定案
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-indigo-600" />
            2027 全年 0 天補班！9 大連假配特休，最多一口氣爽休 16 天
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            規劃明年出國行程、搶廉航開賣第一波早鳥票，第一步就是把明年的國定假日摸透！根據行政院人事行政總處核定之<strong>民國 116 年（2027 年）政府行政機關辦公日曆表</strong>，全年總放假日數達 <strong>121 天</strong>，包含元旦、春節、228、清明、勞動節、國慶、台灣光復節、行憲紀念日與 2028 跨年共 <strong>9 大連續假期</strong>。
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            最讓台灣上班族振奮的是：<strong>2027 年全年沒有任何一天需要週六補班！</strong>而且 2027 年農曆春節落在 2 月初（2/4～2/10 放 7 天），清明 4 天連假剛好撞上日本東京、京都滿開櫻花季，只要提早 6～9 個月鎖定早鳥票，就能用平日價格飛旺季！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">全年總放假日</div>
              <div className="text-lg font-black text-emerald-600">121 天</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">3 天以上連假</div>
              <div className="text-lg font-black text-black">共 9 大檔期</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">全年補班天數</div>
              <div className="text-lg font-black text-emerald-600">0 天 (免補班)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">最強特休放大</div>
              <div className="text-lg font-black text-indigo-600">春節最長 16 天</div>
            </div>
          </div>
        </section>

        {/* 2027 9大連假與請假攻略總表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Plane className="w-5 h-5 text-black" />
            2027 年（116 年）9 大連假 + 週間國定假日最強請假對照表
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">假期名稱</th>
                  <th className="p-3">官方放假日期</th>
                  <th className="p-3">原天數</th>
                  <th className="p-3">神級請假放大法</th>
                  <th className="p-3">推薦出國目的地</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">2027 元旦</td>
                  <td className="p-3">1/1(五) ～ 1/3(日)</td>
                  <td className="p-3 font-bold">3 天</td>
                  <td className="p-3">免請假快閃；或請 12/28～31 休 9 天</td>
                  <td className="p-3">港澳、沖繩、福岡 3 日快閃</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-red-50/30">
                  <td className="p-3 font-bold text-red-900">農曆春節</td>
                  <td className="p-3">2/4(四) ～ 2/10(三)</td>
                  <td className="p-3 font-bold text-red-600">7 天</td>
                  <td className="p-3 font-bold text-emerald-700">請 2/11～12 ➔ 休 11 天！<br />加請 2/1～3 ➔ 狂休 16 天！</td>
                  <td className="p-3">北海道滑雪、歐洲長程、紐澳避冬</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">228 和平紀念日</td>
                  <td className="p-3">2/27(六) ～ 3/1(一)</td>
                  <td className="p-3 font-bold">3 天</td>
                  <td className="p-3">請 3/2～3/5 (4天) ➔ 休 9 天</td>
                  <td className="p-3">東京河津櫻、九州自駕、曼谷</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-pink-50/40">
                  <td className="p-3 font-bold text-pink-900">兒童節與清明節</td>
                  <td className="p-3">4/3(六) ～ 4/6(二)</td>
                  <td className="p-3 font-bold text-pink-700">4 天</td>
                  <td className="p-3 font-bold text-emerald-700">請 4/7～4/9 (3天) ➔ 爽休 9 天！</td>
                  <td className="p-3">日本東京/京阪賞櫻、韓國鎮海/首爾賞櫻</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">勞動節</td>
                  <td className="p-3">4/30(五) ～ 5/2(日)</td>
                  <td className="p-3 font-bold">3 天</td>
                  <td className="p-3">請 4/26～29 (4天) ➔ 休 9 天（避開日本黃金週）</td>
                  <td className="p-3">立山黑部開山、黑部峽谷、釜山</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-amber-50/30">
                  <td className="p-3 font-bold text-amber-900">端午節 (週三)</td>
                  <td className="p-3">6/9(三) 單日</td>
                  <td className="p-3">1 天</td>
                  <td className="p-3 font-bold text-indigo-700">請 6/7～8 或 6/10～11 (2天) ➔ 休 5 天</td>
                  <td className="p-3">沖繩玩水、北海道初夏花海、富國島</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-amber-50/30">
                  <td className="p-3 font-bold text-amber-900">中秋節 (週三)</td>
                  <td className="p-3">9/15(三) 單日</td>
                  <td className="p-3">1 天</td>
                  <td className="p-3 font-bold text-indigo-700">請 9/13～14 或 9/16～17 (2天) ➔ 休 5 天</td>
                  <td className="p-3">機票淡季！東京/大阪/首爾撿便宜</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">國慶日 / 光復節</td>
                  <td className="p-3">10/9～11、10/23～25</td>
                  <td className="p-3 font-bold">各 3 天</td>
                  <td className="p-3">各請 2 天即可輕鬆湊成 5 天小長假</td>
                  <td className="p-3">北海道/東北早楓、韓國楓葉季</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/40">
                  <td className="p-3 font-bold text-emerald-900">行憲紀念日 + 2028元旦</td>
                  <td className="p-3">12/24～26、12/31～1/2</td>
                  <td className="p-3 font-bold text-emerald-700">各 3 天</td>
                  <td className="p-3 font-bold text-emerald-700">請 12/27～30 (4天) ➔ 跨年狂休 10 天！</td>
                  <td className="p-3">東京聖誕點燈、日本跨年、歐洲聖誕市集</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 搶機票時間軸 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-600" />
            連假機票不買貴！2027 航空「開賣搶票黃金時間表」
          </h3>
          <p className="text-sm text-gray-600">
            連假機票越晚買越天價！掌握傳統航空與廉價航空的開票規律，才能第一時間搶到低艙等：
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
            <div className="bg-gray-50 p-4 border border-black space-y-2">
              <strong className="text-indigo-900 block text-base font-bold">1. 傳統航空 (華航/長榮/星宇/國泰)</strong>
              <p className="text-gray-600">
                大多在起飛前 <strong>330～360 天</strong>即開放訂位。針對 <strong>2027 農曆春節與 4 月賞櫻清明連假</strong>，現在已經進入中後段開票期，建議立刻鎖定票價；若目標是 2027 國慶與跨年，則可在 <strong>2026 年底～2027 年 1 月</strong>搶第一波早鳥！
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-2">
              <strong className="text-amber-900 block text-base font-bold">2. 廉價航空 (台灣虎航/樂桃/酷航)</strong>
              <p className="text-gray-600">
                採「夏冬季班表」分批開賣！<strong>夏季班表（3 月底～10 月底，含清明/端午/暑假）</strong>通常於前一年 <strong>11 月～1 月</strong>分波開賣；<strong>冬季班表（10 月底～隔年 3 月底，含楓葉/跨年/春節）</strong>通常於當年 <strong>5 月～7 月</strong>開賣！
              </p>
            </div>
          </div>
        </section>

        {/* 避坑提醒 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            黑白飛特派員：2027 買連假機票省錢 3 大秘技
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>錯開「首日去、末日回」魔咒</strong>：以 2027 清明連假（4/3～4/6）為例，4/3 出發票價最貴；若改 4/2 晚間紅眼出發或 4/4 出發並請假延後回台，來回含稅價差可高達 NT$ 5,000～8,000！</li>
            <li><strong>避開日本黃金週（4/29～5/5）</strong>：2027 勞動節連假（4/30～5/2）剛好與日本黃金週重疊，不僅飯店翻倍貴，景點也塞爆，該檔期建議改飛韓國、泰國或越南富國島 CP 值更高。</li>
            <li><strong>善用「週間單日假（端午 6/9、中秋 9/15）」</strong>：這兩天因未形成官方連假，出國人潮分散，請 2 天特休湊 5 天飛日韓，往往能買到接近淡季底價的便宜機票！</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'japan-jesta-eta-taiwan-scam-warning-guide',
    category: '最新消息',
    title: '【日本去玩要開始收簽證費了？2026-2027 日本 JESTA 電子旅行授權真相全解】現在去需要辦嗎？何時正式上路、台灣 90 天免簽是否取消、收費制度與「假官網代辦詐騙」防坑指南',
    author: '黑白飛特派團隊',
    readTime: '10 分鐘',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
    imageAlt: '日本東京淺草與機場入境制度解析，日本 JESTA 電子旅行授權最新實施時程與防詐騙指南',
    excerpt: '社群媒體瘋傳「以後台灣人去日本不能免簽了、要提前申請付費 JESTA」是真的嗎？別被標題黨嚇壞，更千萬別亂點 Google 廣告上的付費代辦網站！根據日本官方於 2026 年 6 月 5 日公布之《入管法》修正案：JESTA 法定最晚於 2029 年 3 月底前實施，目前政策目標為 2028 年度上路！也就是說「2026 與 2027 年赴日完全不用辦 JESTA」，台灣 90 天免簽待遇也未取消！本篇一次破除謠言、解析未來每次入境審核機制與防範假官網詐騙！',
    badge: '防詐必看',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            官方最新進度闢謠
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2 text-red-950">
            <ShieldAlert className="w-5 h-5 text-red-600" />
            先給結論：2026～2027 年飛日本「完全不用辦 JESTA」！千萬別被假網站騙錢
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            近期台灣各大旅遊社團與新聞不斷轉傳「日本將導入日版 ESTA——JESTA 電子旅行授權系統，免簽旅客未來出發前要先線上申請並付費」，讓許多準備今年底或明年衝日本的朋友陷入焦慮，甚至有人在搜尋引擎誤點高價代辦詐騙網站、白白外洩護照與信用卡個資！
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            事實查核：日本國會雖已於 <strong>2026 年 6 月 5 日</strong>公布包含 JESTA 機制的《出入國管理及難民認定法》修正案，但法案明定最晚實施期限為 <strong>2029 年 3 月 31 日前</strong>，日本出入國在留管理廳目前的實務推動目標則落在 <strong>2028 年度內</strong>。因此<strong>目前根本還沒有任何官方申請入口</strong>，2026～2027 年赴日只需照舊準備有效護照與免費的 Visit Japan Web 即可！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">2026~2027 現況</div>
              <div className="text-lg font-black text-emerald-600">尚未上路免申請</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">官方預計啟用</div>
              <div className="text-lg font-black text-black">2028 年度目標</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">台灣 90 天免簽</div>
              <div className="text-lg font-black text-emerald-600">資格完全不變</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">現有付費代辦網</div>
              <div className="text-lg font-black text-red-600">100% 非官方</div>
            </div>
          </div>
        </section>

        {/* JESTA vs VJW vs 簽證對照表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-black" />
            1 分鐘看懂：未來的 JESTA 與現在的 Visit Japan Web (VJW) 差在哪？
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">比較項目</th>
                  <th className="p-3 bg-emerald-50">Visit Japan Web (VJW)</th>
                  <th className="p-3 bg-indigo-50">日本 JESTA (未來新制)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">目前狀態</td>
                  <td className="p-3 font-bold text-emerald-700">✅ 現行使用中（建議出發前填妥）</td>
                  <td className="p-3 font-bold text-amber-700">⏳ 籌備建置中（預計 2028 年度實施）</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">核心用途</td>
                  <td className="p-3">入境卡、海關申報與 2026/11 新制退稅 QR Code</td>
                  <td className="p-3">出發登機前的「事前入境資格審查」，防堵非法滯留與黑名單</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">強制力</td>
                  <td className="p-3">非強制（可改填紙本），但用 VJW 通關與退稅快很多</td>
                  <td className="p-3 font-bold text-red-700">上路後屬強制！未取得授權航空公司依法不得讓旅客登機</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">申請費用</td>
                  <td className="p-3 font-bold text-emerald-600">完全免費 (NT$ 0)</td>
                  <td className="p-3">確定收費（確切金額待日本政令正式公告）</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">效期與頻率</td>
                  <td className="p-3">每次赴日行程登錄一次</td>
                  <td className="p-3">依目前立法架構，規劃為「每次赴日入境前皆須進行線上認證」</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 防詐騙指南 */}
        <section className="bg-red-50 p-6 sketch-border space-y-4 border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase">
            高度警戒防詐提醒
          </div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-red-950">
            <ShieldCheck className="w-5 h-5 text-red-600" />
            辨識「假日本入境／假 JESTA 申請網站」3 大特徵
          </h3>
          <p className="text-xs md:text-sm text-neutral-700">
            過去美國 ESTA、韓國 K-ETA、泰國電子入境與日本 VJW 都曾爆發大量「山寨釣魚代辦網站」買 Google 置頂廣告，誘騙旅客刷卡 US$50～100 不等。出發前請認明以下鐵則：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs md:text-sm">
            <div className="bg-white p-4 border border-black space-y-1">
              <strong className="text-red-700 block">特徵 1：網址不是 .go.jp 結尾</strong>
              <p className="text-gray-600">
                日本政府官方網站必然以 <strong>.go.jp</strong> 結尾（例如 VJW 官方為 <code>services.digital.go.jp</code>）。凡是 .com、.org、.net 結尾的「申請入口」一律高度可疑！
              </p>
            </div>
            <div className="bg-white p-4 border border-black space-y-1">
              <strong className="text-red-700 block">特徵 2：現在就叫你刷卡預約 JESTA</strong>
              <p className="text-gray-600">
                因為日本官方連確切上路日期與最終收費政令都尚未開放申請，任何聲稱「搶先預約 JESTA」、「代辦日本電子簽證」並要求輸入卡號的頁面都是陷阱。
              </p>
            </div>
            <div className="bg-white p-4 border border-black space-y-1">
              <strong className="text-red-700 block">特徵 3：假冒 VJW 收取手續費</strong>
              <p className="text-gray-600">
                <strong>Visit Japan Web 從頭到尾完全免費！</strong>如果在填寫日本入境資料的最後一步跳出「請刷卡繳納審查費」畫面，立刻關閉網頁，千萬不要付款！
              </p>
            </div>
          </div>
        </section>

        {/* 現階段行前標準動作 */}
        <section className="bg-white p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            2026～2027 赴日旅遊真正該準備的 3 件事
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>確認台灣護照效期</strong>：入境日本雖無硬性規定 6 個月效期（只要在預計停留期間內有效即可），但實務上為避免航空公司系統卡關或突發改票，仍強烈建議維持 <strong>6 個月以上效期</strong>。</li>
            <li><strong>免費填好 Visit Japan Web (VJW)</strong>：出發前線上登錄入境審查與海關申報 QR Code，下機領完上陸貼紙後還可直接啟用「2026/11 新制退稅免稅 QR Code」，一碼多用最省時。</li>
            <li><strong>留意官方正式公告</strong>：未來當日本入管廳確定 JESTA 上路日與官方申請網址時，黑白飛團隊也會第一時間為大家實測圖解教學！</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'japan-appliances-bring-back-taiwan-customs-guide-2026',
    category: '行李圖解',
    title: '【日本買電器回台灣必讀避坑】無線離子夾安檢當場沒收！吹風機/水波爐/電鍋手提 vs 託運規定、100V 電壓壽命實測與台灣海關 3.5 萬免稅額申報全圖解',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
    imageAlt: '日本 Bic Camera 與電器賣場家電採購，帶吹風機、水波爐、電鍋與美髮離子夾回台航空安檢與海關規定',
    excerpt: '飛日本扛 Dyson / Panasonic 吹風機、ReFa 無線離子夾、象印電子鍋或 Sharp 水波爐回台灣，價差動輒省下 3,000～10,000 元！但你買對、裝對了嗎？每年都有上千位台灣女生在成田、關西機場安檢口心碎落淚——因為「內建不可拆鋰電池的無線離子夾／電捲棒」，依日本民航法規「手提與託運雙雙全面禁止」，安檢一掃當場沒收丟垃圾桶！本篇一次整理熱門日本電器手提/託運表、日本 100V vs 台灣 110V 電壓實測，以及台灣海關每人 NT$ 35,000 免稅額紅綠線避罰攻略！',
    badge: '電器防雷',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            日本出境安檢沒收冠軍
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2 text-red-950">
            <BatteryCharging className="w-5 h-5 text-red-600" />
            別讓幾千塊直接進安檢垃圾桶！日本買電器回台 3 大死亡地雷
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            日圓匯率甜加上免稅退稅與家電折價券，去日本 Bic Camera、Yodobashi 扛一台吹風機、烤麵包機、電鍋甚至水波爐回台灣，幾乎是所有台灣人的標準行程。
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            但跨國扛電器有三大你絕不能忽視的關卡：<strong>① 日本機場對「不可拆鋰電池發熱電器（無線離子夾/電捲棒）」的絕對禁令</strong>（連隨身手提都不行！）、<strong>② 日本 100V 與台灣 110V 電壓差異</strong>、以及 <strong>③ 返抵桃園機場時的台灣海關每人 NT$ 35,000 免稅上限</strong>。買單前花 3 分鐘對照下表，幫你保住荷包零損失！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">不可拆電池無線離子夾</div>
              <div className="text-lg font-black text-red-600">手提/託運全禁</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">日本 vs 台灣電壓</div>
              <div className="text-lg font-black text-black">100V vs 110V</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">台灣入境免稅額</div>
              <div className="text-lg font-black text-emerald-600">每人 NT$ 35,000</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">超額未報走綠線</div>
              <div className="text-lg font-black text-red-600">補稅＋沒入風險</div>
            </div>
          </div>
        </section>

        {/* 熱門日本電器手提 vs 託運總表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Luggage className="w-5 h-5 text-black" />
            2026 日本必買 8 大熱門電器：手提 vs 託運航空安檢對照表
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">熱門電器品項</th>
                  <th className="p-3">隨身手提</th>
                  <th className="p-3">辦理託運</th>
                  <th className="p-3">必看關鍵規定與提醒</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50 bg-red-50/40">
                  <td className="p-3 font-bold text-red-900">無線離子夾 / 無線電捲棒<br /><span className="text-xs font-normal">(電池「不可拆卸」)</span></td>
                  <td className="p-3 font-bold text-red-600">🚫 禁止</td>
                  <td className="p-3 font-bold text-red-600">🚫 禁止</td>
                  <td className="p-3 text-red-800 font-bold">日本國土交通省嚴禁攜帶上機！安檢口直接沒收丟棄！</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-amber-50/30">
                  <td className="p-3 font-bold text-amber-900">無線離子夾 / 電捲棒<br /><span className="text-xs font-normal">(電池「可拆卸」)</span></td>
                  <td className="p-3 font-bold text-emerald-600">✅ 電池手提</td>
                  <td className="p-3 font-bold text-emerald-600">✅ 空機可託運</td>
                  <td className="p-3">務必把電池拔下放隨身包並絕緣保護，主機身才能放託運箱。</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">插電式吹風機 / 插電離子夾<br /><span className="text-xs font-normal">(Dyson / Panasonic NA系列)</span></td>
                  <td className="p-3 font-bold text-emerald-600">✅ 可以</td>
                  <td className="p-3 font-bold text-emerald-600">✅ 建議託運</td>
                  <td className="p-3">不含鋰電池，手提託運皆可（搭廉航手提限 7kg 建議放託運）。</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">電子鍋 / 水波爐 / 烤麵包機<br /><span className="text-xs font-normal">(象印 / 虎牌 / Balmuda / Sharp)</span></td>
                  <td className="p-3 text-gray-500">體積太大難手提</td>
                  <td className="p-3 font-bold text-emerald-600">✅ 整箱託運</td>
                  <td className="p-3">保留原廠外箱＋內部保麗龍即可直接整箱託運；注意廉航單件限重（20~30kg）。</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">掃地機器人 / 無線吸塵器</td>
                  <td className="p-3 font-bold text-amber-700">⚠️ 視電池容量</td>
                  <td className="p-3 font-bold text-amber-700">⚠️ 須確認 Wh</td>
                  <td className="p-3">內建大型鋰電池多為 100Wh 以內，須完整關機防誤觸或拆電池隨身帶。</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">藍牙耳機 / 電動牙刷 / 美容儀</td>
                  <td className="p-3 font-bold text-emerald-600">✅ 強烈建議手提</td>
                  <td className="p-3 text-red-600">❌ 含鋰電池勿託運</td>
                  <td className="p-3">凡含內建充電鋰電池之 3C／耳機充電盒，請一律放入隨身行李。</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 100V vs 110V 電壓真相 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-600" />
            日本 100V 電器插台灣 110V 插座會燒掉嗎？實測安全分級
          </h3>
          <p className="text-sm text-gray-600">
            日本家用電壓為 <strong>100V</strong>，台灣家用插座標準為 <strong>110V（實測常見落在 110V～115V）</strong>，電壓高出約 10%～15%，依電器功率可分為三類：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs md:text-sm">
            <div className="bg-emerald-50 p-4 border border-emerald-600 space-y-1">
              <strong className="text-emerald-900 block font-bold">🟢 國際寬電壓 (100V-240V)</strong>
              <p className="text-emerald-800">
                如手機、筆電、相機、刮鬍刀與部分國際版吹風機，機身標示 <code>100-240V</code>，回台直接插電 100% 安全無憂！
              </p>
            </div>
            <div className="bg-amber-50 p-4 border border-amber-500 space-y-1">
              <strong className="text-amber-900 block font-bold">🟡 中高功率發熱家電 (吹風機/快煮壺)</strong>
              <p className="text-amber-800">
                多為 <code>100V 專用</code>。雖能插台灣 110V 啟動，但長期承受較高電壓易導致溫度偏高、發熱絲老化加速（且日本水貨在台多無原廠保固），使用時勿開最高溫連續吹太久，且切勿插在老舊多孔延長線上。
              </p>
            </div>
            <div className="bg-red-50 p-4 border border-red-600 space-y-1">
              <strong className="text-red-900 block font-bold">🔴 高價精密廚電 (水波爐/IH電子鍋)</strong>
              <p className="text-red-800">
                動輒台幣 1.5～3 萬元的精密加熱主機，若家中插座實測偏高（超過 115V），極容易觸發過壓保護或縮短主機板壽命，強烈建議額外購買足瓦數（如 2000W 以上）的<strong>「110V 轉 100V 專用降壓器」</strong>保護愛機！
              </p>
            </div>
          </div>
        </section>

        {/* 台灣海關 3.5 萬免稅額 */}
        <section className="bg-yellow-50 p-6 sketch-border space-y-3 border-l-4 border-l-amber-500">
          <div className="sketch-badge -top-3 left-4 bg-amber-500 text-black text-xs px-2 py-0.5 font-bold uppercase">
            桃園機場入境防罰守則
          </div>
          <h4 className="font-bold text-black flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-700" />
            返台海關 NT$ 35,000 免稅額怎麼算？超額走紅線反而不虧！
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-2">
            <li><strong>每人免稅額為新台幣 35,000 元</strong>：凡於海外購買之自用家用物品（含電器、藥妝、服飾等，不含菸酒管制物）合計價值在 NT$ 35,000 以內免稅；若為一家四口同行，僅能就各自攜帶自用物品計算，單一件超過 3.5 萬的昂貴大電器無法拆成四人分攤！</li>
            <li><strong>超額請主動走「紅線（應申報）櫃檯」</strong>：超過免稅額的差額，主動申報只需依法補繳關稅與 5% 營業稅（多數家電關稅極低，補稅往往只要幾百元至一兩千元）；但若僥倖走綠線被 X 光機攔檢查獲，除了補稅還可能面臨<strong>沒入或數倍罰鍰</strong>！</li>
            <li><strong>務必保留所有日本購買收據／電子發票</strong>：主動申報時出示原始消費收據，海關會依實際購買金額折算台幣核稅；若沒收據，海關有權依台灣市場市價估價課稅，容易被高估！</li>
          </ul>
        </section>
      </div>
    ),
  },

  {
    id: 'korea-k-eta-e-arrival-smartpass-guide-2026',
    category: '必讀攻略',
    title: '【2026 韓國入境出境全破解】免申請 K-ETA 延長至年底！必填免費「電子入境卡 (e-Arrival Card)」72 小時教學、仁川機場 SmartPass 刷臉出境 30 秒過關與 SeS 入境自動通關差別',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&q=80',
    imageAlt: '韓國首爾仁川機場出入境自動通關與 SmartPass 人臉辨識快速通道教學',
    excerpt: '飛首爾、釜山、濟州島到底還要不要申請 K-ETA？韓國官方已將台灣旅客「免申請 K-ETA」延長至 2026 年 12 月 31 日，直接現省 1 萬韓元！但千萬別踩大雷：「免 K-ETA 不等於免填入境卡」！入境前 72 小時內務必免費線上填好「電子入境卡 (e-Arrival Card)」！此外，回程在仁川機場安檢常常排到天荒地老？手機先綁好「ICN SmartPass」走專屬人臉通道，30 秒極速出境！本篇完整區分 K-ETA、電子入境卡、SmartPass 與 SeS 自動通關的真正差別！',
    badge: '韓國必讀',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-indigo-600">
          <div className="sketch-badge -top-3 left-4 bg-indigo-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026 赴韓通關最新規範
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Plane className="w-5 h-5 text-indigo-600" />
            省下 1 萬韓元！但入境韓國前 72 小時沒填「這張卡」照樣排隊卡關
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            很多台灣旅客準備飛首爾、釜山或濟州島前，常常被網路上的舊文章搞混：「到底還要不要花錢申請 K-ETA（韓國電子旅行許可）？」根據最新官方公告，韓國政府已將台灣護照旅客的<strong>「K-ETA 暫時免申請優惠」延長至 2026 年 12 月 31 日</strong>，短期觀光免申請直接現省 10,000 韓元！
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            <strong>但最常踩的大地雷來了：</strong>「免 K-ETA 不等於什麼都不用填！」目前所有未辦理 K-ETA 的入境旅客，在抵達韓國前 <strong>72 小時內</strong>，必須至官方系統免費填寫<strong>「韓國電子入境卡 (e-Arrival Card)」</strong>（亦可使用紙本入境卡，但現場領筆排隊超耗時）。同時回程在仁川機場出境一定要綁定「SmartPass」，直接甩開長龍秒過安檢門！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">K-ETA 豁免期限</div>
              <div className="text-lg font-black text-emerald-600">2026/12/31 止</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">電子入境卡申報</div>
              <div className="text-lg font-black text-black">免費 (入境前72H)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">SmartPass 適用</div>
              <div className="text-lg font-black text-indigo-600">仁川機場「出境」</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">SeS 自動通關</div>
              <div className="text-lg font-black text-black">入境/出境自動門</div>
            </div>
          </div>
        </section>

        {/* 四大通關系統 10 秒對照表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <QrCode className="w-5 h-5 text-black" />
            別再搞混！K-ETA、電子入境卡、SmartPass 與 SeS 終極對照表
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">系統 / 證件名稱</th>
                  <th className="p-3">使用時機</th>
                  <th className="p-3">費用與效期</th>
                  <th className="p-3">目前對台灣旅客規定</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">K-ETA (電子旅行許可)</td>
                  <td className="p-3">飛往韓國「登機前」</td>
                  <td className="p-3">10,000 韓元 (3 年有效)</td>
                  <td className="p-3 text-emerald-700 font-bold">2026/12/31 前免申請（若自願付費辦理可免填入境卡）</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-amber-50/30">
                  <td className="p-3 font-bold text-amber-900">電子入境卡 (e-Arrival Card)</td>
                  <td className="p-3">韓國「入境查驗」</td>
                  <td className="p-3 font-bold text-emerald-600">完全免費 (單次有效)</td>
                  <td className="p-3 font-bold text-red-700">⚠️ 未辦 K-ETA 者，須於抵達前 72 小時內線上填寫！</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-900">ICN SmartPass (人臉通道)</td>
                  <td className="p-3">仁川機場「出境安檢前」</td>
                  <td className="p-3 font-bold text-emerald-600">免費 (效期 5 年)</td>
                  <td className="p-3">App 掃護照+自拍，回程綁登機證走橘色 Face ID 專屬通道</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">SeS 自動通關 (Smart Entry Service)</td>
                  <td className="p-3">韓國主要機場「入境/出境」</td>
                  <td className="p-3 font-bold text-emerald-600">免費 (至護照效期止)</td>
                  <td className="p-3">年滿 17 歲台灣護照持有人於機場櫃檯註冊指紋後，即享快速自動閘門</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SmartPass 實戰 4 步驟 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-indigo-600" />
            仁川機場回程救星：ICN SmartPass 30 秒刷臉過安檢 4 步驟
          </h3>
          <p className="text-sm text-gray-600">
            仁川機場第一與第二航廈出境安檢常需排隊 40~60 分鐘，先綁定 SmartPass 就能走獨立綠色／橘色快速門（不限航空公司皆可使用）：
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <div>
                <strong>在台灣先下載「ICN SMARTPASS」官方 App</strong>
                <p className="text-gray-600 text-xs mt-0.5">支援繁體中文介面，年滿 7 歲即可註冊（14 歲以下需監護人同意），註冊完成效期長達 5 年。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <div>
                <strong>掃描台灣晶片護照封面與內頁、感應 NFC 晶片並自拍建檔</strong>
                <p className="text-gray-600 text-xs mt-0.5">將手機貼在護照內頁塑膠片或背面感應 NFC，完成人臉活體偵測拍照。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <div>
                <strong>【最重要步驟】回程報到拿到「登機證」後，在 App 掃描登機證條碼綁定！</strong>
                <p className="text-gray-600 text-xs mt-0.5">每次離境都必須重新綁定當次航班的電子或紙本登機證，否則閘門刷臉會無法開門。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-emerald-50 border border-emerald-600">
              <span className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">4</span>
              <div>
                <strong className="text-emerald-900">走向出境大廳「SMARTPASS (Face ID Only)」專屬閘門！</strong>
                <p className="text-emerald-800 text-xs mt-0.5">不需掏出護照給保全看，直視鏡頭 2 秒開門直通隨身行李 X 光安檢台，省下至少 30 分鐘排隊時間！</p>
              </div>
            </div>
          </div>
        </section>

        {/* 避坑注意事項 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            韓國出入境最容易搞錯的 3 個現場迷思
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>SmartPass 不能用來過「證照查驗海關」</strong>：SmartPass 只涵蓋「進入出境安檢大廳前的那道閘門」，進安檢門後過韓國海關仍須走 SeS 自動通關或人工櫃檯，護照一定要隨身收好。</li>
            <li><strong>電子入境卡 (e-Arrival Card) 嚴格限制 72 小時內</strong>：太早一週前填系統不開放，建議在桃園機場候機或搭機前一天晚上用手機填完並截圖存證。</li>
            <li><strong>已經辦過 SeS 自動通關的人注意護照效期</strong>：若近年剛換發新護照，舊護照綁定的韓國 SeS 自動通關資料會失效，入境時記得順便去海關櫃檯旁重新壓一次指紋登記（僅需 2 分鐘）。</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'vietnam-phu-quoc-free-visa-travel-guide-2026',
    category: '必讀攻略',
    title: '【2026 越南富國島免簽自由行全攻略】台灣唯一 30 天免簽勝地！直飛星宇/越捷機票比價、越南本島轉機防踩雷（PAI 數位申報、跨海纜車與換匯 Grab 叫車避坑）',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80',
    imageAlt: '越南富國島珍珠島海灘與太陽世界跨海纜車，台灣人免簽直飛海島自由行攻略',
    excerpt: '想去東南亞海島避冬，卻不想花 NT$1,000~2,500 辦簽證？富國島 (Phu Quoc) 是全越南唯一給予台灣護照「30 天免簽證」的特區！台北、台中都有星宇與越捷直飛班機，3.5~4 小時就到！但千萬要注意免簽最大天條：「只限直飛進出富國島，絕不能順便跑去胡志明市、河內或峴港玩」，否則當場被拒登機！本篇完整拆解最新 PAI 電子入境申報系統、轉機簽證陷阱、世界最長跨海纜車、珍珠動物園門票與台幣換越南盾防坑指南！',
    badge: '免簽海島',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-emerald-600">
          <div className="sketch-badge -top-3 left-4 bg-emerald-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            全越南唯一免簽特區
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Plane className="w-5 h-5 text-emerald-600" />
            省下電子簽證費！直飛富國島享受 30 天免簽度假天花板
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            與前往胡志明市、河內或峴港不同，台灣旅客只要持有 6 個月以上效期的中華民國護照，<strong>搭乘直飛航班抵達富國島國際機場 (PQC) 並從富國島原機返台</strong>，即可享有最長 <strong>30 天完全免簽證</strong>待遇，直接省下至少 US$25（約 NT$800）的越南電子簽證費與漫長審核期！
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            加上星宇航空與越捷航空從台北桃園、台中清泉崗直飛富國島，航程只要 <strong>3.5 ~ 4 小時</strong>；當地五星級國際飯店價格往往只有峇里島或普吉島的一半，還有金氏世界紀錄最長跨海纜車與野生動物園，是台灣小資與親子族群冬季避寒的最強首選！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">免簽停留期限</div>
              <div className="text-lg font-black text-emerald-600">30 天 (免費)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">台灣直飛航程</div>
              <div className="text-lg font-black text-black">約 3.5 ~ 4 小時</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">淡季含稅直飛價</div>
              <div className="text-lg font-black text-emerald-600">NT$ 7,500 起</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">2026 入境新制</div>
              <div className="text-lg font-black text-black">需填 PAI 電子申報</div>
            </div>
          </div>
        </section>

        {/* 免簽最大天條：直飛 vs 轉機陷阱 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-600" />
            90% 新手會踩的簽證死亡陷阱：直飛 vs 轉機／本島行程判定
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">行程與飛法組合</th>
                  <th className="p-3">能否使用「富國島免簽」？</th>
                  <th className="p-3">真實規定解析</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-900">1. 台北/台中直飛富國島，玩完直接飛回台灣</td>
                  <td className="p-3 font-bold text-emerald-600">✅ 100% 適用免簽！</td>
                  <td className="p-3">完全免辦越南簽證，下機前備妥 PAI 入境申報與回程機票即可。</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-red-50/30">
                  <td className="p-3 font-bold text-red-900">2. 先去富國島玩 3 天，再搭國內線去胡志明市 / 河內</td>
                  <td className="p-3 font-bold text-red-600">🚫 絕對不行！</td>
                  <td className="p-3">免簽入境者不可離開富國島進入越南本島！必須在出發前先上網辦好「越南電子簽證 E-visa (US$25)」，且入境日填抵達富國島當天！</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-amber-50/30">
                  <td className="p-3 font-bold text-amber-900">3. 在胡志明 (SGN) 或河內 (HAN) 轉機去富國島</td>
                  <td className="p-3 font-bold text-red-600">⚠️ 極高風險！建議辦簽證</td>
                  <td className="p-3">國際轉國內線幾乎都必須先「入境越南本島」領行李再重掛國內線！若無 E-visa 在桃機報到就會被拒絕登機。</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 2026 PAI 與交通換匯攻略 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Coins className="w-5 h-5 text-indigo-600" />
            富國島必知 4 大實戰秘技：PAI 申報、Grab 叫車與高匯率換匯
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
            <div className="bg-gray-50 p-4 border border-black space-y-1.5">
              <strong className="text-indigo-900 block text-base font-bold">1. 2026 必填數位入境系統 (PAI)</strong>
              <p className="text-gray-600">
                富國機場已推動 Pre-Arrival Information (PAI) 電子入境申報。免簽旅客一樣要提前線上填妥個人與住宿飯店資料並儲存憑證，過海關查驗速度才會快。
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-1.5">
              <strong className="text-indigo-900 block text-base font-bold">2. 換錢別在台灣換越南盾！帶美金或台幣現場換</strong>
              <p className="text-gray-600">
                台灣銀行買越南盾匯率極差！正確做法是在台灣換「全新無摺痕百元美金鈔票」，或直接帶「台幣千元大鈔」到富國島陽東鎮市區金店、大型換匯所兌換，匯率好上 10% 以上！
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-1.5">
              <strong className="text-indigo-900 block text-base font-bold">3. 島上交通：全程用 Grab 叫車，別搭路邊喊價計程車</strong>
              <p className="text-gray-600">
                富國島非常狹長（南北車程約 1 小時），但島上沒有地鐵！出發前先下載並綁定信用卡註冊 <strong>Grab App</strong>，價格透明免議價，北島（動物園/大世界）與南島（太陽世界跨海纜車）串聯超方便！
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-1.5">
              <strong className="text-indigo-900 block text-base font-bold">4. 善用 VinBus「免費電動公車」串聯北島到機場</strong>
              <p className="text-gray-600">
                富國島珍珠集團（Vinpearl）營運的綠色電動公車 <strong>VinBus 17 號與 19 號</strong>，從富國機場一路開往陽東市區、Grand World 富國大世界與野生動物園，<strong>全部旅客免費搭乘 (NT$0)</strong>！
              </p>
            </div>
          </div>
        </section>

        {/* 景點避坑提醒 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            黑白飛特派員：富國島旅遊避坑 3 大提醒
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>越南盾鈔票「0 很多」小心看錯</strong>：500,000 越南盾（約 NT$640）與 20,000 越南盾（約 NT$26）同為藍色系極易混淆，付現金時務必數清楚後面的零，避免多付十倍價錢！</li>
            <li><strong>太陽世界跨海纜車維修時段</strong>：全球最長跨海三線纜車（Hon Thom Cable Car）中午常有約 1~1.5 小時的例行休息停駛時段（約 11:30~13:30），出發前務必先看官方當日營運時刻表以免白跑撲空。</li>
            <li><strong>腸胃保健與飲水</strong>：夜市海鮮雖便宜美味，但建議避免生食與路邊攤未經殺菌之冰塊，隨身攜帶腸胃常備藥並僅飲用瓶裝礦泉水。</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'japan-winter-self-drive-etc-translation-guide-2026',
    category: '必讀攻略',
    title: '【2026 日本冬天北海道自駕全指南】國際駕照日本不能用！監理站 NT$100 日文譯本效期與 3 證件檢查、4WD 雪胎選車、HEP 高速公路吃到飽與雪地防打滑保命 5 鐵則',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1489674267075-cee793167910?w=800&q=80',
    imageAlt: '日本北海道冬季雪地自駕公路與租車雪胎四輪驅動安全駕駛指南',
    excerpt: '冬天想去北海道看破冰船、美瑛青池或合掌村點燈自駕？注意：日本完全不承認台灣核發的「國際駕照 (IDP)」，帶錯直接被租車櫃檯拒租！出發前務必去台灣監理站花 NT$100 申請「台灣駕照日文譯本」並帶齊三證件！本篇更針對冬季雪駕安全，拆解 4WD 四輪驅動與雪胎（スタッドレスタイヤ）預約重點、北海道 HEP 高速公路吃到飽 Pass 是否划算試算、以及黑冰路面煞車距離 4 倍與止まれ(TOMARE) 停車保命 5 鐵則！',
    badge: '冬季自駕',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            日本租車最大烏龍警報
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2 text-red-950">
            <Car className="w-5 h-5 text-red-600" />
            帶「國際駕照」去日本不能開車！沒備齊這 3 樣證件當場無法取車
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            每年冬季都有大量台灣旅客興沖沖飛抵新千歲或那霸機場租車櫃檯，結果帥氣掏出「台灣國際駕照 (IDP)」後被日本店員一臉抱歉拒絕交車！原因很簡單：<strong>因為國際公約規範，日本政府完全不承認台灣核發的國際駕照</strong>，只承認基於台日雙方互惠協議的<strong>「台灣駕照官方日文譯本」</strong>！
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            更關鍵的是，到了冬天 11 月至隔年 4 月在北海道、東北（仙台/青森）或北陸（金澤/合掌村）自駕，與夏天開車難度截然不同！路面隨時存在肉眼看不出的<strong>「黑冰 (Black Ice)」</strong>，煞車距離可能拉長為乾燥路面的 4~8 倍，務必從證件、選車裝備到雪駕技術全面武裝！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">監理站日文譯本規費</div>
              <div className="text-lg font-black text-emerald-600">NT$ 100</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">譯本日本有效期限</div>
              <div className="text-lg font-black text-black">入境起 1 年內</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">冬季租車必備裝備</div>
              <div className="text-lg font-black text-red-600">4WD + 雪胎</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">雪地煞車安全距離</div>
              <div className="text-lg font-black text-black">一般 4 ~ 8 倍</div>
            </div>
          </div>
        </section>

        {/* 取車必帶 3 證件檢查表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <FileText className="w-5 h-5 text-black" />
            日本租車櫃檯鐵則：取車必須同時出示「缺一不可 3 證件」
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">必備證件 (全部須正本)</th>
                  <th className="p-3">如何辦理 / 注意細節</th>
                  <th className="p-3">常見失誤退件原因</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">1. 中華民國護照正本</td>
                  <td className="p-3">內頁需貼有當次入境之「日本上陸許可貼紙」</td>
                  <td className="p-3 text-red-600">只帶影本或照片檔一律拒租</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">2. 台灣駕照「正本」</td>
                  <td className="p-3">必須在有效期限內（舊式過期駕照須先去監理站換發新卡）</td>
                  <td className="p-3 text-red-600">忘記帶台灣駕照正本，只帶日文譯本無法核對身分！</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">3. 監理站核發「日文譯本正本」</td>
                  <td className="p-3">帶身分證與駕照去全國監理所臨櫃申辦，規費 NT$100 當場取件（也可監理服務網線上加郵資申請，約 7~12 工作天寄達）</td>
                  <td className="p-3 text-red-600">自己翻譯或找民間翻譯社翻的日文一律無效！</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 bg-gray-50 p-3 border border-gray-200">
            💡 <strong>譯本效期小知識</strong>：只要台灣駕照保持有效且未變更個人戶籍或姓名，這張 NT$100 的日文譯本沒有過期日，以後每次去日本都可重複使用；但在日本當地合法駕駛期限為「每次入境日起算 1 年內」。
          </p>
        </section>

        {/* HEP 與 ETC Pass */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            北海道高速公路吃到飽 HEP (Hokkaido Expressway Pass) 划算嗎？
          </h3>
          <p className="text-sm text-gray-600">
            日本高速公路過路費極其昂貴（札幌開到旭川單程就要約 3,500 日圓、開到函館單程破 6,000 日圓）。如果你會跨城市拉車，建議在預約租車時同步加購 <strong>HEP (Hokkaido Expressway Pass)</strong> 並租用專用 <strong>ETC 卡</strong>：
          </p>
          <div className="grid md:grid-cols-2 gap-3 text-xs md:text-sm">
            <div className="bg-emerald-50 p-4 border border-emerald-600">
              <strong className="text-emerald-900 block mb-1">✅ 推薦購買 HEP 的情境</strong>
              <p className="text-emerald-800">5 天以上會跑「新千歲 ➔ 登別/洞爺湖 ➔ 函館」或「札幌 ➔ 旭川/富良野 ➔ 帶廣/釧路」長途移動，直接吃到飽省下 30%~50% 過路費，還能直接走 ETC 專用閘道免找零！</p>
            </div>
            <div className="bg-gray-50 p-4 border border-black">
              <strong className="text-black block mb-1">❌ 不必買 HEP 的情境</strong>
              <p className="text-gray-600">僅在札幌市區、小樽、定山溪短距離移動，走一般平面道路（國道）為主，租單張 ETC 卡「實開實付」反而更省錢。</p>
            </div>
          </div>
        </section>

        {/* 冬季雪地駕駛保命 5 鐵則 */}
        <section className="bg-yellow-50 p-6 sketch-border space-y-3 border-l-4 border-l-amber-500">
          <div className="sketch-badge -top-3 left-4 bg-amber-500 text-black text-xs px-2 py-0.5 font-bold uppercase">
            雪地防打滑保命守則
          </div>
          <h4 className="font-bold text-black flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            日本冬季雪地開車 5 大保命鐵則（新手駕駛必讀）
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-2">
            <li><strong>1. 訂車必選「4WD 四輪驅動」＋確認已裝「雪胎 (スタッドレスタイヤ)」</strong>：北海道 11~4 月正規大型租車公司多數已標配雪胎，但建議下單時仍雙重確認 4WD 車款與雪刷除雪器，遇到積雪坡道才不會空轉卡死。</li>
            <li><strong>2. 嚴禁「急煞車、急加速、急轉彎」</strong>：看見前方紅燈或彎道，務必提前在 3 倍距離外就放開油門滑行並使用「點放煞車」或降檔引擎煞車。一旦急踩到底觸發 ABS，輪胎在冰面上照樣會失控甩尾。</li>
            <li><strong>3. 警惕最致命的透明陷阱「黑冰 (Black Ice)」</strong>：氣溫在 0°C 上下、路面看起來濕濕黑黑反光的地方（尤其橋面、隧道出入口與日照不到的陰影處），往往是一層透明薄冰！摩擦力近乎為零，過橋前請務必放慢至時速 40km 以下。</li>
            <li><strong>4. 看見紅色倒三角形「止まれ (TOMARE)」必須完全靜止 3 秒</strong>：日本交通警察對「一時停止」取締極為嚴格，車輪必須 100% 停頓確認左右來車再起步，違規罰單高達 7,000 日圓且扣點。</li>
            <li><strong>5. 一定要加購「CDW 免責補償 + NOC 營業損失賠償」全險</strong>：冬天雪地小擦撞或滑進路旁雪堆需要道路救援（拖吊）的機率極高，每天多花幾百元台幣買齊 NOC 安心險，才能避免事故後動輒數萬台幣的拖吊與營業賠償！</li>
          </ul>
        </section>
      </div>
    ),
  },

  {
    id: 'japan-tax-free-nov-2026-refund-guide',
    category: '必讀攻略',
    title: '【2026 日本退稅新制攻略】11/1 正式上路！「先付後退」機場 KIOSK 與 VJW 退稅全圖解：免密封袋取消消耗品上限、先檢查行李再託運 SOP 與信用卡/現金領取避坑指南',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=800&q=80',
    imageAlt: '2026年11月1日正式上路日本免稅退稅新制，機場先付後退 KIOSK 查驗與 Visit Japan Web 教學',
    excerpt: '2026 年 11 月 1 日起，日本免稅制度迎來數十年最大變革！全面終結「店內直接免稅」，改採「先付後退（リファンド方式）」！好消息是：最令人崩潰的「藥妝零食透明密封袋（特殊包裝）」與「消耗品 50 萬日圓上限」正式全面廢除，不再區分一般物品與消耗品！但出境時務必牢記核心天條：必須在「航空公司託運行李前」先透過機場 KIOSK 或 Visit Japan Web 完成海關確認（綠燈免驗、紅燈抽查實物）！本篇手把手拆解 5 步驟 SOP、7 大機場動線與信用卡/現金退款避坑懶人包！',
    badge: '11月新制',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026/11/01 正式實施
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2 text-red-950">
            <Receipt className="w-5 h-5 text-red-600" />
            告別店內現買現退！日本「先付後退」退稅新制全面啟動
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            為了徹底杜絕免稅商品在日本境內非法轉售與逃稅漏洞，日本政府自 <strong>2026 年 11 月 1 日</strong>起，正式將施行數十年的「結帳現場扣稅」改制為與歐洲同步的<strong>「先付後退（リファンド方式 / Refund 制）」</strong>。
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            現在無論你在唐吉訶德、Bic Camera、藥妝店或各大百貨公司血拼，結帳時一律須先支付<strong>「含稅全額」（一般商品含 10% 稅、食品飲料為 8% 輕減稅率）</strong>，待離境日本時於機場完成海關確認後，消費稅款才會自動退回你登記的信用卡或指定領取管道！不過好消息是：<strong>以往塞行李最麻煩的「防拆透明密封袋」終於廢除啦！</strong>
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">新制上路日期</div>
              <div className="text-lg font-black text-red-600">2026/11/01</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">同店同日門檻</div>
              <div className="text-lg font-black text-black">未稅 5,000 円+</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">密封袋與50萬上限</div>
              <div className="text-lg font-black text-emerald-600">全面廢除取消</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">商品出境期限</div>
              <div className="text-lg font-black text-black">購買翌日起 90 天</div>
            </div>
          </div>
        </section>

        {/* 新舊制對比表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            10 秒秒懂：2026 年 11 月日本退稅「新舊制差異」總整理
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">比較項目</th>
                  <th className="p-3 bg-gray-50">舊制 (2026/10/31 前)</th>
                  <th className="p-3 bg-emerald-50">全新制度 (2026/11/01 起)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">結帳付款金額</td>
                  <td className="p-3">店內直接以「未稅價」結帳</td>
                  <td className="p-3 font-bold text-red-700">店內先付「含稅全額」，離境確認後才退款</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">商品分類規則</td>
                  <td className="p-3">嚴格區分「一般物品」與「消耗品」</td>
                  <td className="p-3 font-bold text-emerald-700">✅ 取消分類！全部商品統一合併計算</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">藥妝零食密封袋</td>
                  <td className="p-3 text-red-600">強制裝入紅色防拆密封袋，塞箱極難打包</td>
                  <td className="p-3 font-bold text-emerald-700">✅ 全面廢除密封袋！可拆散自由塞入行李箱</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">消耗品購買上限</td>
                  <td className="p-3">同店同日上限 50 萬日圓</td>
                  <td className="p-3 font-bold text-emerald-700">✅ 取消 50 萬日圓上限，大戶爆買無阻</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">免稅最低門檻</td>
                  <td className="p-3">同日同店未稅滿 5,000 日圓</td>
                  <td className="p-3 font-bold text-black">維持不變：同日同店未稅 5,000 日圓以上</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">機場出境流程</td>
                  <td className="p-3">過安檢後僅掃描護照即離境</td>
                  <td className="p-3 font-bold text-red-700">⚠️ 必須「在託運行李前」先過 KIOSK / VJW 海關確認</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 完整 5 步驟實戰 SOP */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <QrCode className="w-5 h-5 text-indigo-600" />
            從入境買到機場退稅：2026 新制 Step-by-Step 5 步驟全流程
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <div>
                <strong>抵達日本領完貼紙後，在 Visit Japan Web 生成「免稅 QR Code」</strong>
                <p className="text-gray-600 text-xs mt-0.5">通過日本海關取得護照「上陸許可貼紙」後，登入 VJW 點選「準備免稅手續」掃描護照與貼紙，即可啟用專屬免稅 QR Code（亦可直接攜帶護照正本）。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <div>
                <strong>市區購物支付「含稅價」，並登記退款方式</strong>
                <p className="text-gray-600 text-xs mt-0.5">結帳時出示護照或<strong>即時聯網的 VJW 免稅 QR Code（嚴禁截圖！）</strong>，刷卡或現金支付含稅總額，並依店員或退稅平台指示綁定退稅信用卡或電子帳戶。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-600">
              <span className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <div>
                <strong className="text-red-950">【致命關鍵】回程抵達機場：務必「先辦海關確認、再去櫃檯託運行李」！</strong>
                <p className="text-red-900 text-xs mt-0.5">在出境大廳（安檢門外的一般區域），前往機場退稅自助機台 (KIOSK) 掃描護照；若在成田、羽田、關西、中部、新千歲、福岡、那霸等 <strong>7 大主要機場</strong>，也可直接連上海關專用 Wi-Fi 用 VJW 手機線上完成確認！</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">4</span>
              <div>
                <strong>依海關終端機判定燈號通關（綠燈放行 vs 紅燈抽驗）</strong>
                <p className="text-gray-600 text-xs mt-0.5">
                  <strong>🟢 綠燈 (Pass)</strong>：恭喜過關！手續已完成，直接帶著行李箱去航空櫃檯託運！<br />
                  <strong>🔴 紅燈 (Inspect)</strong>：被系統抽中查驗，須帶著護照、購買明細及<strong>「免稅商品實物」</strong>前往旁邊海關人工櫃檯核對無誤後，才能去託運！
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-emerald-50 border border-emerald-600">
              <span className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">5</span>
              <div>
                <strong className="text-emerald-900">等待退稅自動入帳（或管制區機台領現）</strong>
                <p className="text-emerald-800 text-xs mt-0.5">經海關確認出境後，綁定信用卡者稅款將自動刷退至卡片（依發卡行作業時間入帳）；若選擇現金退稅，請於通過安檢進入免稅管制區後的指定機台或櫃檯領取日圓現鈔。</p>
              </div>
            </div>
          </div>
        </section>

        {/* 退款方式比評 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-black" />
            退稅款怎麼領最划算？信用卡 vs 日圓現金 vs 海外匯款大評比
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">退稅接收管道</th>
                  <th className="p-3">操作便利度</th>
                  <th className="p-3">手續費 / 匯差風險</th>
                  <th className="p-3">黑白飛推薦評級</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-900">信用卡 / 簽帳金融卡刷退</td>
                  <td className="p-3">免排領錢櫃台，過海關確認即等入帳</td>
                  <td className="p-3">僅視銀行結算匯率浮動，幾乎零額外費用</td>
                  <td className="p-3 font-bold text-emerald-600">⭐⭐⭐⭐⭐ 最推薦首選</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">機場管制區領取日圓現金</td>
                  <td className="p-3">需於安檢後至指定機台或窗口排隊領現</td>
                  <td className="p-3">零匯差，100% 拿回日圓現鈔可繼續在機場免稅店買伴手禮</td>
                  <td className="p-3 font-bold text-indigo-600">⭐⭐⭐⭐ 適合現金控</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-red-50/30">
                  <td className="p-3 font-bold text-red-900">指定海外銀行帳戶電匯</td>
                  <td className="p-3">需輸入繁瑣英文銀行代碼與帳號</td>
                  <td className="p-3 font-bold text-red-600">跨國電匯費 + 台灣銀行解款費可能扣走 NT$400~800！</td>
                  <td className="p-3 font-bold text-red-600">⭐ 極不建議 (小額直接被扣光)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 大避坑警告 */}
        <section className="bg-yellow-50 p-6 sketch-border space-y-3 border-l-4 border-l-amber-500">
          <div className="sketch-badge -top-3 left-4 bg-amber-500 text-black text-xs px-2 py-0.5 font-bold uppercase">
            台灣旅客 4 大破財地雷
          </div>
          <h4 className="font-bold text-black flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            沒有密封袋別高興太早！這 4 個失誤會讓你退稅直接歸零
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-2">
            <li><strong>1. 先跑去託運行李，結果被海關抽到「紅燈驗貨」</strong>：新制最大殺手！一旦行李已經進了輸送帶，海關抽查時你拿不出免稅品實物，系統將直接判定該筆退稅失敗、稅金 100% 拿不回來！</li>
            <li><strong>2. 誤以為取消密封袋＝日本境內可以拆開吃／用</strong>：錯！雖然不再強制封入密封袋、打包衣服玩具可混放，但<strong>「食品、藥品、美妝等消耗品在出境日本前依然嚴禁食用或使用」</strong>。若抽檢發現少了一包糖果或化妝水已被開封，整張收據的所有商品將全數失去退稅資格！</li>
            <li><strong>3. 在店內出示「手機截圖」的 VJW 免稅 QR Code</strong>：為了防範截圖盜用，結帳出示 VJW 免稅碼必須即時聯網打開網頁顯示動態 QR Code，手機若沒網路會無法掃描建檔。</li>
            <li><strong>4. 機場預留時間不足 2.5 小時</strong>：旺季（如楓葉季、櫻花季、寒暑假）機場大廳退稅機台排隊人潮可能多出 30~40 分鐘，搭廉航尤其要嚴防錯過 50~60 分鐘前的關櫃死線！</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'japan-ski-snowboard-baggage-flights-guide-2026',
    category: '必讀攻略',
    title: '【2026 日本滑雪自由行機票與雪具行李全解】越後湯澤/白馬/野澤！虎航/樂桃/星宇「超長雪具袋（Snowboard）」託運尺寸與加價收費標準、新幹線直達滑雪場懶人包',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80',
    imageAlt: '日本冬季滑雪雪道與旅客攜帶單板 Snowboard 雙板 Ski 雪具袋搭乘新幹線前往越後湯澤',
    excerpt: '冬天衝日本滑雪季大爆發！去越後湯澤、白馬、野澤溫泉或北海道二世谷，想自備帥氣雪板裝備出國？很多滑雪新手不知道：長度超過 160 公分的單板/雙板雪具袋（Snowboard / Ski Bag）屬於「特殊運動器材行李」！台灣虎航、樂桃、酷航、星宇、長榮與華航各家收費大不同：有的直接計入免費託運，有的單程加收 $1,500 特殊行李費！本篇拆解各大航司雪具託運限制、防摔打包技巧、東京搭新幹線 75 分鐘直衝滑雪場與雪場租借裝備 CP 值全評比！',
    badge: '滑雪季必看',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-indigo-600">
          <div className="sketch-badge -top-3 left-4 bg-indigo-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026 冬季滑雪自由行首選
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Plane className="w-5 h-5 text-indigo-600" />
            扛自己的雪板衝日本！各大航空公司雪具託運收費與尺寸規定全解析
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            每年 12 月到隔年 3 月是台灣人衝日本滑雪的最高峰！擁有一套自己的單板（Snowboard）或雙板（Ski）與合腳的雪鞋（Boots），滑起來舒適度與操控性遠勝雪場公發租借裝備。但雪具袋長度通常長達 <strong>150 ~ 180 公分</strong>，三邊總和動輒突破 200 公分，早已大幅超過一般行李箱 158 公分的標準上限！
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            買機票時若沒搞清楚<strong>「運動裝備託運條款」</strong>，到了機場櫃檯往往被地勤要求補繳高額「超大/特殊行李附加費」，單程多噴台幣 <strong>$1,200 ~ $2,500</strong>，來回機票成本瞬間飆漲！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">一般行李三邊上限</div>
              <div className="text-lg font-black text-red-600">158 公分</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">雪具袋長度上限</div>
              <div className="text-lg font-black text-emerald-600">可達 200~203cm</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">新幹線最快直達</div>
              <div className="text-lg font-black text-black">東京 75 分抵達</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">雪場租借全套行情</div>
              <div className="text-lg font-black text-black">每日約 4,500円</div>
            </div>
          </div>
        </section>

        {/* 各大航空公司雪具託運規則比較表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Scale className="w-5 h-5 text-black" />
            2026 台日航線主要航司「雪具裝備袋」託運規則大對決
          </h3>
          <p className="text-sm text-gray-600">
            不同航司對於「雪板袋算不算一般行李件數」政策天差地遠，訂機票前務必仔細比對：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">航空公司</th>
                  <th className="p-3">雪具是否計入一般免費託運？</th>
                  <th className="p-3">單件重量與尺寸上限</th>
                  <th className="p-3">額外超大行李收費標準</th>
                  <th className="p-3">滑雪客評語</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-900">星宇航空 (STARLUX)</td>
                  <td className="p-3 font-bold text-emerald-600">✅ 計入免費件數！</td>
                  <td className="p-3">單件 23kg / 長度 203cm 內</td>
                  <td className="p-3 text-emerald-700">免費（只要在 23kg 內且在額度內，不收超大費）</td>
                  <td className="p-3 font-bold text-emerald-700">⭐⭐⭐⭐⭐ 滑雪最友善</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-900">長榮航空 (EVA Air)</td>
                  <td className="p-3 font-bold text-emerald-600">✅ 計入免費件數！</td>
                  <td className="p-3">單件 23kg / 單板雙板視為一件</td>
                  <td className="p-3 text-emerald-700">只要不超重，豁免三邊長度限制</td>
                  <td className="p-3 font-bold text-emerald-700">⭐⭐⭐⭐⭐ 傳統航司首選</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-sky-900">中華航空 (China Airlines)</td>
                  <td className="p-3 font-bold text-emerald-600">✅ 計入免費件數！</td>
                  <td className="p-3">單件 23kg / 需預先通報</td>
                  <td className="p-3 text-emerald-700">雪具一組（雪板+雪靴）視為 1 件託運行李</td>
                  <td className="p-3 font-bold text-sky-700">⭐⭐⭐⭐ 班次密集選擇多</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-amber-50/30">
                  <td className="p-3 font-bold text-amber-900">台灣虎航 (Tigerair)</td>
                  <td className="p-3 font-bold text-amber-600">⚠️ 需購買一般託運重量</td>
                  <td className="p-3">單件限 30kg / 長度限 203cm 內</td>
                  <td className="p-3 text-gray-700">買足公斤數即可，長度在 203cm 內免收特殊費</td>
                  <td className="p-3 font-bold text-amber-800">⭐⭐⭐⭐ 廉航高 CP 值首選</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-red-50/30">
                  <td className="p-3 font-bold text-pink-900">樂桃航空 (Peach)</td>
                  <td className="p-3 font-bold text-red-600">🚫 無法當一般行李！</td>
                  <td className="p-3">單件限 20kg / 長度限 203cm 內</td>
                  <td className="p-3 font-bold text-red-600">必須單獨加購「滑雪用品特殊行李託運費」（單程約 NT$ 1,500+）</td>
                  <td className="p-3 font-bold text-red-700">⭐⭐ 額外加收，成本較高</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 雪具打包與防摔 4 大技巧 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Luggage className="w-5 h-5 text-indigo-600" />
            老雪友私房傳授：雪板袋打包防撞 4 大鐵則
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
            <div className="bg-gray-50 p-4 border border-black space-y-1">
              <strong className="text-black block text-base font-bold">1. 鋼邊與板頭板尾加裝防撞泡棉護套</strong>
              <p className="text-gray-600">
                地勤在輸送帶搬運時，最容易讓板頭（Nose）與板尾（Tail）撞擊地面導致板芯裂開。務必加裝橡膠邊刃保護套或用厚毛巾緊密包覆固定。
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-1">
              <strong className="text-black block text-base font-bold">2. 雪衣、雪褲、防摔褲充當天然緩衝填充物</strong>
              <p className="text-gray-600">
                把厚重的雪服、防摔護臀、護膝與毛襪，均勻鋪塞在雪具袋空隙中，既能達到 360 度防震吸衝擊效果，又能徹底省下一般行李箱的寶貴空間！
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-1">
              <strong className="text-black block text-base font-bold">3. 雪鞋（Boots）放中間，固定器（Bindings）拆卸或調平</strong>
              <p className="text-gray-600">
                單板固定器若直立容易被外力壓斷螺絲或塑膠扣帶。建議將固定器拆下平放，或用緩衝泡棉包裹；重達 2~3kg 的雪鞋放置在輪軸上方以平衡重心。
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-1">
              <strong className="text-black block text-base font-bold">4. 善用「輪式雙板/單板輪行袋」</strong>
              <p className="text-gray-600">
                全套裝備加上衣物重量往往高達 15~20kg，強烈建議購買附有大型越野靜音輪的滑雪袋，在東京地鐵或雪地拖行省力 80%！
              </p>
            </div>
          </div>
        </section>

        {/* 東京直奔滑雪場交通推薦 */}
        <section className="bg-yellow-50 p-6 sketch-border space-y-3">
          <div className="sketch-badge -top-3 left-4 bg-yellow-500 text-black text-xs px-2 py-0.5 font-bold uppercase">
            交通神速指南
          </div>
          <h4 className="font-bold text-black flex items-center gap-2">
            <Train className="w-5 h-5 text-indigo-600" />
            東京出發最快滑雪場推薦：JR 東京廣域周遊券 75 分鐘直衝 GALA 湯澤
          </h4>
          <p className="text-xs md:text-sm text-neutral-700 leading-relaxed">
            不想舟車勞頓？<strong>新潟縣「越後湯澤 (Echigo Yuzawa)」</strong>是全日本交通最極致便利的滑雪勝地！搭乘上越新幹線從東京站出發，<strong>只要 74~77 分鐘</strong>。其中「GALA 湯澤滑雪場」的新幹線車站更直接與滑雪中心（纜車售票口、裝備租借站）連為一體，刷卡出改札口立刻能換裝上纜車滑雪！
          </p>
          <div className="grid md:grid-cols-2 gap-3 text-xs md:text-sm mt-2">
            <div className="bg-white p-3 border border-black">
              <strong className="text-indigo-900 block mb-1">GALA 湯澤（車站直結）</strong>
              <p className="text-gray-600">適合當日往返快閃或新手，JR 東京廣域周遊券完全涵蓋，出站即是滑雪場！</p>
            </div>
            <div className="bg-white p-3 border border-black">
              <strong className="text-indigo-900 block mb-1">神樂 (Kagura) / 苗場 (Naeba)</strong>
              <p className="text-gray-600">從越後湯澤站搭接駁公車 20~35 分鐘，以粉雪天堂聞名，適合中進階滑雪玩家！</p>
            </div>
          </div>
        </section>
      </div>
    ),
  },
  {
    id: 'airline-lost-damaged-baggage-pir-claim-guide-2026',
    category: '必讀攻略',
    title: '【出國行李箱被摔破、延誤沒到怎麼辦？】2026 機場行李理賠自救全圖解：在行李轉盤拍照保留 PIR 報告單、航空公司現場賠償新箱 vs 信用卡/旅遊不便險實測申請 5 步驟',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&q=80',
    imageAlt: '國際機場行李轉盤行李箱破裂受損與地勤開立行李事故報告單 PIR 現場理賠',
    excerpt: '滿心歡喜抵達日本或歐洲，站在行李轉盤前等到所有人走光，行李竟然沒出來？或者一拿起來發現名牌行李箱外殼裂開大洞、輪子噴飛斷裂？很多人犯了最致命的錯誤：走出海關大門後才聯絡客服，航空公司一律不認帳拒賠！本篇教你落地遇到行李損壞或延誤的黃金 30 分鐘自救指南：如何在轉盤拍照、向航司地勤索取「PIR 行李事故報告單」、現場要求換新行李箱或維修、以及啟動信用卡與旅遊不便險請領上萬元補償的 5 大實測步驟！',
    badge: '機場自救',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            機場行李意外血淚指南
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2 text-red-950">
            <ShieldAlert className="w-5 h-5 text-red-600" />
            行李箱破大洞或行李失蹤？「離開海關大門前」沒拿這張單子直接沒得賠！
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            「在關西機場轉盤領到行李，發現新買的胖胖箱側邊裂了一條 20 公分的大裂痕，拉桿也卡死！心急之下想說先回飯店再打電話給航空公司，結果航司回覆：<strong>『旅客已離開管制區海關，無法判定損壞是否發生於飛行途中，恕無法受理賠償！』</strong>」
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            根據國際航空《蒙特婁公約 (Montreal Convention)》，航空公司對託運行李在運送途中的毀損或延誤負有法定賠償責任。但核心天條是：<strong>發現行李異常時，必須「立刻停在行李轉盤旁」，走向航司行李服務櫃檯開立「行李事故報告單 (PIR, Property Irregularity Report)」！</strong>一旦走出出口大門，責任判定難如登天！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">法定黃金申報時機</div>
              <div className="text-lg font-black text-red-600">走出海關大門前</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">必備核心憑證</div>
              <div className="text-lg font-black text-emerald-600">PIR 事故申告單</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">行李延誤判定標準</div>
              <div className="text-lg font-black text-black">多為落地超過 6H</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">不便險理賠上限</div>
              <div className="text-lg font-black text-emerald-600">NT$ 1萬~3萬元</div>
            </div>
          </div>
        </section>

        {/* 現場處置 5 步驟實測流程 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            轉盤現場 5 步驟黃金自救 SOP
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <div>
                <strong>保留現場全貌：拿出手機拍照與錄影</strong>
                <p className="text-gray-600 text-xs mt-0.5">拍下行李箱受損部位特寫、整體外觀、黏在箱子上的「行李條碼牌 (Baggage Tag)」以及轉盤號碼背景作為鐵證。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <div>
                <strong>走向行李提領大廳「Baggage Service」航司地勤服務櫃台</strong>
                <p className="text-gray-600 text-xs mt-0.5">出示登機證、護照、行李票收據存根（貼在登機證背面的小白單）以及損壞的行李箱。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <div>
                <strong>要求填寫並領取「行李事故報告單 (PIR)」正本</strong>
                <p className="text-gray-600 text-xs mt-0.5">確認單據上載明損壞部位、行李品牌型號、事故編號（如 TPEBR12345）與地勤人員簽名。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">4</span>
              <div>
                <strong>現場協商賠償方案（維修 / 現金 / 換新行李箱）</strong>
                <p className="text-gray-600 text-xs mt-0.5">
                  <strong>箱體破裂無法使用</strong>：多數航司現場庫存有全新備用行李箱（多為合作合約品牌），可當場挑選替換直接把舊箱交給航司。<br />
                  <strong>回台後維修</strong>：航司指派特約維修商到府收送免費修復輪子或拉桿，若無法修復則按年限折舊給予現金賠償。
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-emerald-50 border border-emerald-600">
              <span className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">5</span>
              <div>
                <strong className="text-emerald-900">若是「行李延誤 (Delay)」：索取應急包並啟動不便險採購日常用品！</strong>
                <p className="text-emerald-800 text-xs mt-0.5">填寫日本飯店地址，地勤找到後會免費黑貓宅急便送到飯店；延誤期間購買換洗衣物、內衣褲、洗面乳等日用品收據務必全數保留請領保險！</p>
              </div>
            </div>
          </div>
        </section>

        {/* 航司 vs 不便險理賠對照表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Coins className="w-5 h-5 text-black" />
            行李受損與延誤：航空公司賠償 vs 旅遊不便險雙軌請領
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">事故類型</th>
                  <th className="p-3">航空公司責任與處置</th>
                  <th className="p-3">信用卡 / 產險旅遊不便險保障</th>
                  <th className="p-3">必備申請文件</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-red-900">行李箱本體破裂/輪斷</td>
                  <td className="p-3 text-gray-700">現場換全新行李箱 或 免費送修判定折舊現金補償</td>
                  <td className="p-3 text-emerald-700 font-bold">行李損失保險（通常每次上限 NT$ 5,000~10,000，扣除折舊）</td>
                  <td className="p-3 text-xs">PIR 報告單、損壞照片、原購買發票或估價單</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">行李延誤 (超過 6 小時未到)</td>
                  <td className="p-3 text-gray-700">提供基本過夜盥洗包，尋獲後免費宅配至入住飯店</td>
                  <td className="p-3 text-emerald-700 font-bold">實支實付請領「必要換洗衣物與衛生用品」費用（NT$ 10,000~30,000）</td>
                  <td className="p-3 text-xs">PIR 單據、簽收單（載明送達時間）、購買衣服收據明細</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-gray-50">
                  <td className="p-3 font-bold text-gray-700">行李內部脆弱貴重品破碎</td>
                  <td className="p-3 text-red-600 font-bold">❌ 航司免責不賠！（陶瓷、相機、電腦嚴禁託運）</td>
                  <td className="p-3 text-red-600 font-bold">❌ 易碎品、珠寶現金屬於不保事項</td>
                  <td className="p-3 text-xs text-red-600">無（貴重物品與相機鏡頭請務必隨身手提攜帶）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 避坑三大注意事項 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            黑白飛特派員：防踩雷 3 大關鍵提醒
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>出發前先替行李箱全身拍照</strong>：在家出發前或在桃機櫃檯託運前，拍下行李箱四面與拉桿無損原狀，遇到爭議時能 100% 證明「並非出發前就有的舊傷」。</li>
            <li><strong>不便險購買衣物原則為「合理必要支出」</strong>：行李延誤期間購買 Uniqlo、無印良品等基本保暖換洗衣物均能核退；但若藉機購買高單價名牌精品名牌大衣，保險公司理賠員將會剔除過度支出！</li>
            <li><strong>廉航也有賠償責任</strong>：虎航、樂桃、酷航等廉價航空同樣簽署國際公約，託運摔破行李照樣必須賠償或維修，千萬別因搭乘廉航就摸摸鼻子自認倒楣！</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'macau-weekend-travel-free-shuttle-bus-guide-2026',
    category: '必讀攻略',
    title: '【2026 澳門自由行新手省錢攻略】台灣人免簽證！澳門輕軌橫琴延伸線、免費賭場發財車 (接駁巴) 實測路線圖、蛋撻名店排隊秘訣與港珠澳金巴雙城連玩',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
    imageAlt: '澳門大三巴牌坊與路氹城豪華度假村酒店免費穿梭發財車交通攻略',
    excerpt: '航程只要 90 分鐘！小資族週休二日快閃避冬、吃葡式蛋撻與水蟹粥的最佳首選就是澳門！台灣護照免簽直接入境停留 30 天，台北、台中、高雄天天多班直飛！去澳門旅遊最神奇的是「交通費幾乎可以是 0 元」！各大五星級奢華酒店（威尼斯人、倫敦人、巴黎人、永利皇宮、美高梅）提供綿密的「免費穿梭巴士（發財車）」接駁機場、碼頭與各大景點！本篇整理最新免費發財車路線地圖、澳門輕軌橫琴線搭乘指南、安德魯蛋撻排隊避坑與港珠澳大橋雙城自由行！',
    badge: '快閃首選',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-emerald-600">
          <div className="sketch-badge -top-3 left-4 bg-emerald-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            90 分鐘直飛度假天堂
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Plane className="w-5 h-5 text-emerald-600" />
            免台胞證免簽證！澳門自由行「交通費近乎 0 元」的神奇快閃玩法
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            想利用週末放鬆住五星級飯店享受米其林美食，航程只需 1 小時 30 分鐘的澳門是台灣人的熱門避冬選擇。星宇航空、台灣虎航、長榮航空與澳門航空從<strong>台北桃園、台中清泉崗、高雄小港</strong>三大機場天天直飛，促銷含稅來回機票只要 <strong>NT$ 4,200 ~ 6,000</strong>！
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            台灣旅客持有 6 個月以上效期之有效護照，<strong>免簽證、免台胞證直接免簽入境停留 30 天</strong>！而且在澳門觀光，善用各大頂級度假村提供的「免費穿梭巴士（俗稱發財車）」，從機場出關到各大打卡景點，交通費幾乎不用花半毛錢！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">台灣護照入境簽證</div>
              <div className="text-lg font-black text-emerald-600">免簽停留 30 天</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">單程直飛飛行時間</div>
              <div className="text-lg font-black text-black">僅 90 分鐘</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">賭場接駁發財車</div>
              <div className="text-lg font-black text-emerald-600">完全免費 (NT$0)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">港澳金巴單程車程</div>
              <div className="text-lg font-black text-black">約 40 分鐘</div>
            </div>
          </div>
        </section>

        {/* 免費穿梭發財車四大核心搭乘路線 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Bus className="w-5 h-5 text-black" />
            2026 最新「免費賭場穿梭發財車」實測路線與搭乘訣竅
          </h3>
          <p className="text-sm text-gray-600">
            出澳門機場入境大廳後右轉步行 2 分鐘即是「酒店專車候車區」，不需要看房卡或博彩會員證，任何人均可免費搭乘：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">代表度假村酒店</th>
                  <th className="p-3">發財車主要營運路線</th>
                  <th className="p-3">發車頻率</th>
                  <th className="p-3">推薦周邊免費亮點</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-amber-900">永利皇宮 (Wynn Palace)</td>
                  <td className="p-3">澳門機場 ↔ 永利皇宮 ↔ 關閘 / 外港碼頭</td>
                  <td className="p-3">約 10~15 分一班</td>
                  <td className="p-3 font-bold text-emerald-700">免費搭乘觀光空中纜車、欣賞水舞燈光秀</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">威尼斯人 / 倫敦人 / 巴黎人</td>
                  <td className="p-3">澳門機場 ↔ 金沙度假區 ↔ 氹仔碼頭 / 港珠澳大橋邊檢大樓</td>
                  <td className="p-3">約 8~12 分一班</td>
                  <td className="p-3 font-bold text-indigo-700">大笨鐘、巴黎鐵塔合照，室內人造運河貢多拉</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-yellow-900">美高梅 (MGM 澳門/美獅)</td>
                  <td className="p-3">澳門機場 ↔ 美獅美高梅 ↔ 澳門美高梅 (本島半島)</td>
                  <td className="p-3">約 15 分一班</td>
                  <td className="p-3 font-bold text-amber-700">大廳免費排隊領取現做珍奶黑糖波霸與精美法式甜點</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-purple-900">新濠影滙 (Studio City)</td>
                  <td className="p-3">澳門機場 ↔ 新濠影滙 ↔ 氹仔市區（官也街旁）</td>
                  <td className="p-3">約 15 分一班</td>
                  <td className="p-3 font-bold text-purple-700">搭乘接駁車直達官也街步行街吃小吃、8字形摩天輪</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 澳門輕軌與官也街蛋撻攻略 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Utensils className="w-5 h-5 text-indigo-600" />
            官也街必吃美食與澳門輕軌橫琴延伸線體驗
          </h3>
          <div className="grid md:grid-cols-3 gap-3 text-xs md:text-sm">
            <div className="bg-gray-50 p-4 border border-black space-y-2">
              <strong className="text-amber-900 block text-base font-bold">1. 安德魯 vs 瑪嘉烈葡式蛋撻</strong>
              <p className="text-gray-600">
                官也街的「安德魯餅店」剛出爐的千層焦糖蛋撻酥脆濃郁！排隊避坑招：在官也街尾端外帶點餐速度通常比內用快 20 分鐘；或前往威尼斯人分店避開烈日！
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-2">
              <strong className="text-indigo-900 block text-base font-bold">2. 澳門輕軌 (LRT) 沿線景點</strong>
              <p className="text-gray-600">
                最新橫琴線通車！搭乘澳門輕軌串聯「機場站」、「路氹東站（美高梅/永利）」、「排角站（官也街出口步行 3 分鐘）」與「媽閣站（本島媽閣廟）」，刷澳門通或支付寶只要 MOP 6~10 元！
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-2">
              <strong className="text-emerald-900 block text-base font-bold">3. 港珠澳大橋金巴 40 分鐘雙城遊</strong>
              <p className="text-gray-600">
                想順便玩香港？從澳門口岸搭乘「港珠澳大橋穿梭巴士（金巴）」，24小時隨到隨開，單程只要 HK$65（約台幣 260 元），40 分鐘跨海極速直達香港機場與市區！
              </p>
            </div>
          </div>
        </section>

        {/* 貨幣與消費避坑提醒 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <Coins className="w-5 h-5 text-emerald-600" />
            黑白飛特派員：澳門幣消費 3 大避雷法則
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>不用特地在台灣換澳門幣 (MOP)</strong>：澳門全境通用「港幣 (HKD)」！港幣與澳門幣匯率約 1:1.03，店家一般採 1:1 收受（不補水／不退匯差）。出國只要帶港幣或台幣在當地兌換即可。</li>
            <li><strong>澳門幣離開澳門無法在台灣兌換</strong>：找零找回的澳門幣銅板或紙鈔，離開澳門後台灣銀行不予收兌，記得在機場免稅店全部花光！</li>
            <li><strong>電子支付普及率極高</strong>：街口支付、全支付、玉山 Wallet、Apple Pay 在澳門威尼斯人、各大商場及超商均可直接掃碼付款，匯率優異且省去找零麻煩！</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'japan-customs-inbound-prohibited-items-guide-2026',
    category: '必讀攻略',
    title: '【2026 帶什麼去日本會被沒收罰百萬？】日本入境海關禁帶物品全實測：肉鬆蛋捲、含肉泡麵被檢疫犬查獲！戴金項鍊沒申報被扣押？常備藥品上限與動植物檢疫 5 大雷區',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&q=80',
    imageAlt: '日本海關入境違禁品行李開箱查驗與動植物檢疫犬米格魯巡查實況',
    excerpt: '要去日本探親送禮，行李箱塞了台灣名產肉鬆蛋捲、統一肉燥麵、鳳梨酥和隨身常備藥，下飛機竟然在行李轉盤被米格魯檢疫犬直接坐下標定！日本動植物檢疫與海關法規極其嚴厲：違規攜帶豬肉製品、新鮮水果未申報，最高重罰 300 萬日圓（約合台幣 65 萬元）或處 3 年以下有期徒刑！身上戴超過一定重量的黃金項鍊若未走申報通道甚至會被扣押罰款！本篇完整盤點台灣人最常誤帶的 10 大違禁品、常備藥品數量上限與合法通關技巧！',
    badge: '入境避坑',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            日本海關邊檢震撼防雷
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2 text-red-950">
            <ShieldAlert className="w-5 h-5 text-red-600" />
            好心送禮卻吃官司？日本海關動植物檢疫嚴打，最高罰 300 萬日圓！
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            台灣旅客赴日旅遊人數屢創新高，許多人喜歡帶家鄉零食、泡麵或伴手禮送給日本友人。但你知道嗎？日本為了防堵非洲豬瘟與植物病蟲害，成田、關西、羽田、福岡等各大機場全面部署「檢疫偵測犬（米格魯）」，在提領行李大廳來回穿梭巡檢！
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            只要行李箱內含有任何<strong>未附官方檢驗證明書的肉製品（含真空包裝豬肉、雞肉、牛肉）、新鮮水果蔬菜</strong>，一經查獲不僅全數沒收銷毀，日本《家畜傳染病預防法》最高可處 <strong>300 萬日圓罰金（法人最高 5,000 萬日圓）或 3 年有期徒刑</strong>，情節重大者直接遣返並列入黑名單拒絕入境！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">動植物違規最高罰金</div>
              <div className="text-lg font-black text-red-600">300 萬日圓</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">肉製品攜帶規定</div>
              <div className="text-lg font-black text-red-600">一律全面禁止</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">個人常備西藥上限</div>
              <div className="text-lg font-black text-emerald-600">最多 2 個月用量</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">黃金免申報門檻</div>
              <div className="text-lg font-black text-black">純度90%以下/1kg內</div>
            </div>
          </div>
        </section>

        {/* 台灣人最常誤帶 10 大地雷清單對照表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            2026 台灣旅客最常誤踩的「赴日禁帶物品」真實現況大檢驗
          </h3>
          <p className="text-sm text-gray-600">
            許多我們在台灣超商隨手買的國民零食，跨過日本海關立刻變成違禁品：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">物品名稱 / 伴手禮品項</th>
                  <th className="p-3">能否入境日本？</th>
                  <th className="p-3">海關與檢疫判定標準</th>
                  <th className="p-3">替換方案或處置方式</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50 bg-red-50/30">
                  <td className="p-3 font-bold text-red-900">肉鬆蛋捲、肉鬆餅（海邊走走等）</td>
                  <td className="p-3 font-bold text-red-600">🚫 嚴禁攜帶！</td>
                  <td className="p-3">含豬肉肉鬆成分，即便烘烤過或真空包裝依然禁止！</td>
                  <td className="p-3 text-gray-600">改送花生蛋捲、芝麻蛋捲、茶葉蛋捲</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-red-50/30">
                  <td className="p-3 font-bold text-red-900">含肉塊泡麵（滿漢大餐、一度贊）</td>
                  <td className="p-3 font-bold text-red-600">🚫 嚴禁攜帶！</td>
                  <td className="p-3">調理包內含實體牛肉/豬肉固體塊，檢疫犬一聞必中！</td>
                  <td className="p-3 text-gray-600">改帶海鮮口味、純素食泡麵或不含肉塊之乾麵</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">純粉包泡麵（統一肉燥麵、科學麵）</td>
                  <td className="p-3 text-amber-700 font-bold">⚠️ 爭議邊緣（建議勿帶）</td>
                  <td className="p-3">若調味油包提煉自動物油，部分檢疫官會從嚴認定</td>
                  <td className="p-3 text-gray-600">避免自找麻煩，建議至日本當地唐吉訶德購買進口版</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-900">鳳梨酥（純土鳳梨 / 冬瓜餡）</td>
                  <td className="p-3 font-bold text-emerald-600">✅ 可以攜帶！</td>
                  <td className="p-3">純烘焙糕餅無生鮮肉類成分，可正常過關</td>
                  <td className="p-3 text-gray-600">注意：若內餡包有「肉鬆」則絕對禁止！</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-red-50/30">
                  <td className="p-3 font-bold text-red-900">台灣新鮮水果（芒果、芭樂、蓮霧）</td>
                  <td className="p-3 font-bold text-red-600">🚫 嚴禁攜帶！</td>
                  <td className="p-3">防止東方果實蠅等害蟲侵入，生鮮水果全面扣押</td>
                  <td className="p-3 text-gray-600">改帶合格乾燥水果乾（芒果乾）或果醬</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-red-50/30">
                  <td className="p-3 font-bold text-red-900">粗大金項鍊、金手鐲、未申報黃金</td>
                  <td className="p-3 font-bold text-red-600">⚠️ 必須申報！</td>
                  <td className="p-3">日本嚴打黃金走私逃稅，純度90%以上或超值金飾未報直接扣押</td>
                  <td className="p-3 text-gray-600">出關走紅色「應申報通道」，填寫攜帶品申報單</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 台灣人出國常備藥與管制藥品規範 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Pill className="w-5 h-5 text-indigo-600" />
            帶常備藥進日本會被當毒品？日本厚生勞動省藥品限量準則
          </h3>
          <p className="text-sm text-gray-600">
            許多台灣人出國會自備感冒藥、腸胃藥、安眠藥或止痛藥。日本對旅客自用醫藥品有明確數量管制：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs md:text-sm">
            <div className="bg-gray-50 p-4 border border-black space-y-2">
              <strong className="text-black block text-base font-bold">1. 一般非處方常備成藥 (OTC)</strong>
              <p className="text-gray-600">
                如普拿疼、伏冒熱飲、正露丸、大正百保能等，每種藥品以<strong>不超過 2 個月標準用量</strong>為限（維他命等保健食品不超過 4 個月用量），外包裝須完整標示成分。
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-2">
              <strong className="text-black block text-base font-bold">2. 個人慢性病處方用藥</strong>
              <p className="text-gray-600">
                高血壓、糖尿病等慢性病藥品，上限為 <strong>1 個月以內劑量</strong>。若需攜帶超過 1 個月以上的用量，務必隨身備妥<strong>醫院開立之「英文診斷證明書」與「英文處方箋」</strong>以供海關備查。
              </p>
            </div>
            <div className="bg-gray-50 p-4 border border-black space-y-2">
              <strong className="text-red-700 block text-base font-bold">3. 絕對嚴禁成分：偽麻黃鹼與可待因</strong>
              <p className="text-gray-600">
                某些台灣的鼻塞過敏噴劑或強效止痛膠囊，若含有特定高劑量之 <strong>Pseudoephedrine（偽麻黃鹼超過 10%）</strong> 在日本等同於興奮劑原料，攜帶入境可能涉嫌走私毒品重罪！
              </p>
            </div>
          </div>
        </section>

        {/* 海關申報與行李轉盤自救 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            行李轉盤被檢疫犬盯上怎麼辦？3 大應變保平安法則
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>如果不小心誤帶，請在「海關查驗前主動丟入棄置箱」</strong>：在行李轉盤旁或通過稅關前，設有動植物檢疫專用垃圾桶。只要在被官員開箱攔截前主動丟棄，絕不會受罰！</li>
            <li><strong>不確定能不能帶？走「動植物檢疫諮詢櫃檯」主動詢問</strong>：若伴手禮成分複雜無法確定，提領行李後主動走向檢疫官窗口出示檢視。主動誠實受檢就算不合格頂多沒收，不會開立任何罰單！</li>
            <li><strong>Visit Japan Web 誠實申報</strong>：在填寫 VJW 電子攜帶品申報時，若有攜帶金飾或可能受檢物品，勾選「有」，主動走申報檢查通道，省去被懷疑走私的心理壓力。</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'korea-tax-refund-kiosk-city-airport-guide-2026',
    category: '票券攻略',
    title: '【2026 韓國自由行退稅新制與流程全圖解】單筆滿 1.5 萬韓元當場退！市區即時退稅 vs 機場退稅機 (Kiosk) 實測：免稅門檻放寬、手提檢查蓋章避坑與仁川/金浦 5 分鐘領現金教學',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=800&q=80',
    imageAlt: '韓國首爾仁川國際機場自助退稅機 Kiosk 掃描護照退稅單與退還現金流程',
    excerpt: '在韓國 Olive Young、東大門、弘大爆買彩妝衣服，結帳到底退了多少錢？2026 韓國退稅重大革新：單筆退稅門檻下修至 15,000 韓元，現場即時折抵（Tax Refund）上限更一口氣翻倍放寬！但在市區沒能即時折抵的收據，到了仁川 (ICN) 或金浦 (GMP) 機場該怎麼退？很多人犯了致命錯誤：大行李託運後海關才說要「開箱驗貨」，導致上萬元退稅直接泡湯！手把手圖解市區退稅機、機場 Kiosk 自助機台與管制區領現金 5 步驟！',
    badge: '退稅必讀',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-emerald-600">
          <div className="sketch-badge -top-3 left-4 bg-emerald-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            韓國購物退稅重大升級
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2 text-emerald-950">
            <Receipt className="w-5 h-5 text-emerald-600" />
            買彩妝衣服現省 5%~8%！2026 韓國退稅新制與門檻全圖解
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            台灣旅客去韓國最愛掃貨保養品、球鞋與潮流服飾。韓國政府為了刺激觀光消費，正式推行全新退稅規範：單筆最低退稅門檻由早期的 30,000 韓元大幅下修至 <strong>15,000 韓元（約台幣 350 元即可退稅）</strong>！
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            更棒的是，現在大部分連鎖藥妝店（如 Olive Young）、大型超市（樂天超市、EMart）與百貨公司均支援<strong>「現場即時折抵（免稅結帳）」</strong>，只要出示外國護照，結帳時直接扣除 10% 增值稅！若是拿到一般退稅單，抵達仁川或金浦機場只要用自助機台掃描，出關後立刻能提領韓幣或美金現鈔！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">單筆退稅最低門檻</div>
              <div className="text-lg font-black text-emerald-600">15,000 韓元</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">現場即時折抵上限</div>
              <div className="text-lg font-black text-black">單筆 100 萬韓元</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">單趟總免稅額度</div>
              <div className="text-lg font-black text-emerald-600">最高 500 萬韓元</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">海關抽驗免開箱線</div>
              <div className="text-lg font-black text-black">單張退稅額 &lt; 7.5萬</div>
            </div>
          </div>
        </section>

        {/* 韓國三大退稅模式對照表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Coins className="w-5 h-5 text-black" />
            韓國三大退稅管道：即時免稅 vs 市區退稅機 vs 機場退稅
          </h3>
          <p className="text-sm text-gray-600">
            結帳前先看店家門口張貼的標誌（Tax Free / Global Blue / Easy Tax），不同管道流程完全不同：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">退稅方式</th>
                  <th className="p-3">代表店家地點</th>
                  <th className="p-3">操作方式與流程</th>
                  <th className="p-3">是否需要跑機場？</th>
                  <th className="p-3">推薦指數</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-900">1. 現場即時退稅 (Immediate Refund)</td>
                  <td className="p-3">Olive Young、大創、樂天超市、弘大連鎖服飾店</td>
                  <td className="p-3">結帳時直接出示護照，收銀機直接扣除稅金，付純未稅金額</td>
                  <td className="p-3 font-bold text-emerald-600">❌ 完全不用跑機場！</td>
                  <td className="p-3 font-bold text-emerald-600">⭐⭐⭐⭐⭐ 最推薦</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">2. 市區自助退稅機 (City Refund Kiosk)</td>
                  <td className="p-3">明洞街頭機台、現代百貨、樂天百貨退稅服務台</td>
                  <td className="p-3">拿單據到機台掃描護照並過刷信用卡作為擔保，當場退韓幣現鈔</td>
                  <td className="p-3 text-amber-700">⚠️ 出境時務必在機場刷出境確認</td>
                  <td className="p-3 font-bold text-indigo-600">⭐⭐⭐⭐ 方便好用</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">3. 機場出境退稅 (Airport Kiosk)</td>
                  <td className="p-3">仁川 (ICN) T1/T2、金浦 (GMP)、釜山金海 (PUS)</td>
                  <td className="p-3">拿所有事後退稅單，在機場非管制區 Kiosk 登錄，出境後於 28 號登機門旁領現金</td>
                  <td className="p-3 font-bold text-red-600">✅ 必須於機場完成</td>
                  <td className="p-3 font-bold text-gray-600">⭐⭐⭐ 傳統做法</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 仁川機場 Kiosk 5 步驟領錢流程 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Building className="w-5 h-5 text-indigo-600" />
            仁川機場 (ICN) Step-by-Step 實測：如何 5 分鐘光速領到退稅現金
          </h3>
          <p className="text-sm text-gray-600">
            如果你的退稅單沒有在市區折抵，到仁川機場只要依照「先刷單、再出境、後領錢」三口訣：
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <div>
                <strong>抵達出境大廳（非管制區），找到自助退稅機台 (Tax Refund Kiosk)</strong>
                <p className="text-gray-600 text-xs mt-0.5">仁川 T1 位於 3 樓 D、J 報到櫃檯旁；T2 位於 3 樓 D、E 區，機台有完整中文介面與專人協助。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <div>
                <strong>掃描護照晶片，逐一掃描所有退稅單上的條碼 (Barcode)</strong>
                <p className="text-gray-600 text-xs mt-0.5">系統會顯示總退稅金額。若單筆退稅金額在 <strong>75,000 韓元以下（商品約 100 萬韓元內）</strong>，螢幕會直接打勾核准，免海關開箱驗貨！</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <div>
                <strong>若單筆退稅超過 7.5 萬韓元或被標示抽驗：前往海關蓋章台驗貨</strong>
                <p className="text-gray-600 text-xs mt-0.5">這時退稅物品「千萬別先託運」！帶著商品與單據到海關蓋章櫃檯出示未拆封商品，海關確認後在旁邊「大件行李專用輸送帶」託運。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">4</span>
              <div>
                <strong>通過安全檢查與出境證照查驗，進入免稅管制區</strong>
                <p className="text-gray-600 text-xs mt-0.5">通過安檢後，直接前往管制區內的「退稅提領櫃台（Refund Cashier）」或專用兌換自動機。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-emerald-50 border border-emerald-600">
              <span className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">5</span>
              <div>
                <strong className="text-emerald-900">抵達仁川 T1 28號登機門 / T2 249號登機門旁領取現金！</strong>
                <p className="text-emerald-800 text-xs mt-0.5">出示護照，即可選擇退還韓幣 (KRW) 現金、美金 (USD) 現金，或退刷回原信用卡（約 3~5 工作天入帳）！</p>
              </div>
            </div>
          </div>
        </section>

        {/* 避坑三大注意事項 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            韓國退稅最常發生的 3 大致命失誤
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>市區退稅拿了現金，卻忘了在機場過閘刷條碼</strong>：在市區機台退韓幣會預刷信用卡擔保。如果出境時忘了在機場 Kiosk 刷出境確認，擔保信用卡會被強制追扣 110% 罰金！</li>
            <li><strong>高單價精品名牌包直接託運送走</strong>：Chanel、Louis Vuitton 或單價破百萬韓元的精品，海關 99% 會要求現場出示實物。若已被地勤託運送入機艙，海關拒絕蓋章，退稅直接泡湯！</li>
            <li><strong>護照必須正本實體</strong>：翻拍護照照片或影本無法感應退稅機台，購物當天出門務必隨身攜帶護照正本以享即時免稅。</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'hong-kong-pre-arrival-registration-octopus-guide-2026',
    category: '必讀攻略',
    title: '【2026 香港快閃自由行新手全攻略】不用台胞證！台灣護照免費「台灣居民預辦入境登記 (免簽網簽)」3 分鐘搞定、手機八達通無腦嗶、港鐵與叮叮車交通省錢指南',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1506970845246-18f21d533b20?w=800&q=80',
    imageAlt: '香港維多利亞港夜景與中環摩天大樓，台灣旅客入境香港預辦登記與手機八達通教學',
    excerpt: '週末想來一趟 2~3 天吃港點、看維港夜景的極速小旅行，航程只要 80 分鐘的香港是台灣人的快閃天堂！很多人以為去香港一定要花上千元辦台胞證？完全不用！只要持中華民國護照，在官網免費線上填寫「台灣居民預辦入境登記」，3 分鐘核准列印出來立刻免費入境香港！本篇手把手拆解香港入境登記防雷細節、Apple Wallet 手機八達通免押金即時加值、機場快線團體票省 40%、以及叮叮車與天星小輪小資省錢玩法！',
    badge: '快閃首選',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative border-l-4 border-l-indigo-600">
          <div className="sketch-badge -top-3 left-4 bg-indigo-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            台灣旅客超速入境港澳
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Plane className="w-5 h-5 text-indigo-600" />
            台北直飛只要 80 分鐘！不用台胞證，線上免費登記 3 分鐘出發
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            台灣飛香港只要 1 小時 20 分鐘，班次密集到像在搭高鐵，是小資族週五下班說走就走、週日晚上回台上班的快閃首選。國泰航空、中華航空、長榮航空、香港快運與大灣區航空天天多班對飛，淡季含稅促銷機票往往只要 <strong>NT$ 4,500 ~ 6,500</strong>！
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            最棒的是：入境香港<strong>「完全不需要花錢辦台胞證」</strong>！香港入境事務處提供台灣居民專屬的「免費預辦入境登記 (PAR)」，只需在電腦或手機填入護照資料，系統即時核准，列印在 A4 白紙上隨身攜帶，即可享有 <strong>2 個月內免費入境 2 次、每次停留 30 天</strong>的極大便利！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">預辦入境登記費用</div>
              <div className="text-lg font-black text-emerald-600">完全免費 (NT$0)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">單程飛行時間</div>
              <div className="text-lg font-black text-black">約 80 ~ 90 分鐘</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">每次入境停留天數</div>
              <div className="text-lg font-black text-emerald-600">長達 30 天</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">手機八達通押金</div>
              <div className="text-lg font-black text-black">HK$50 (可全退)</div>
            </div>
          </div>
        </section>

        {/* 台灣居民預辦入境登記 3 步驟實測 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            3 分鐘線上申請：台灣居民預辦入境登記 Step-by-Step
          </h3>
          <p className="text-sm text-gray-600">
            請於出發前 1~2 週至「香港特區政府一站通」官方網站免費辦理：
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <div>
                <strong>核對護照效期：必須具有 6 個月以上效期之有效台灣護照</strong>
                <p className="text-gray-600 text-xs mt-0.5">出生地必須載明為「台灣」，若出生地為外國或大陸地區，請改持有效台胞證入境。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <div>
                <strong>輸入中英文姓名、身分證字號、護照號碼與「回台旅行證件號碼」</strong>
                <p className="text-gray-600 text-xs mt-0.5">注意：「回台旅行證件號碼」就是你的<strong>中華民國護照號碼</strong>！英文姓名拼音與大小寫必須與護照內頁完全一致。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-emerald-50 border border-emerald-600">
              <span className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <div>
                <strong className="text-emerald-900">系統即時審核通過，使用雷射印表機以 A4 白紙列印出來！</strong>
                <p className="text-emerald-800 text-xs mt-0.5">重點天條：<strong>必須印出紙本！</strong>不可存放在手機出示電子檔，桃園機場地勤與香港海關皆必須在紙本上蓋章驗證。</p>
              </div>
            </div>
          </div>
        </section>

        {/* 手機八達通與交通攻略 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-black" />
            香港交通神器：手機八達通 (Apple Pay / 華為) 無腦嗶全港
          </h3>
          <p className="text-sm text-gray-600">
            不用再到機場排隊買實體塑膠卡！iPhone 使用者只要在 Apple 錢包就能直接開卡加值：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs md:text-sm">
            <div className="bg-white p-4 border border-black sketch-border space-y-2">
              <strong className="text-indigo-900 block text-base font-bold">1. Apple 錢包即刻新增</strong>
              <p className="text-gray-600">
                打開 iPhone「錢包」App ➔ 點右上角「+」➔ 選擇「交通卡」➔ 搜尋「八達通 Octopus」➔ 綁定台灣信用卡（如富邦 J 卡、國泰 CUBE 卡）即可加值開卡，免解鎖手機感應秒過閘！
              </p>
            </div>
            <div className="bg-white p-4 border border-black sketch-border space-y-2">
              <strong className="text-indigo-900 block text-base font-bold">2. 機場進市區交通選擇</strong>
              <p className="text-gray-600">
                <strong>追求速度</strong>：搭機場快線 (AEL) 24 分鐘直達中環香港站，KKday/Klook 買 2~4 人團體票只要 6 折！<br />
                <strong>追求省錢</strong>：搭城巴 A21 / A11，直達旺角、尖沙咀與銅鑼灣只要 HK$33，沿途還能欣賞青馬大橋海景！
              </p>
            </div>
            <div className="bg-white p-4 border border-black sketch-border space-y-2">
              <strong className="text-indigo-900 block text-base font-bold">3. 銅板價浪漫體驗</strong>
              <p className="text-gray-600">
                <strong>港島雙層叮叮車</strong>：單趟不限距離只要 HK$3.0（約台幣 12 元），吹著涼風穿梭中環與上環老街；<strong>天星小輪</strong>往返尖沙咀與中環只要 HK$5.0，坐擁世界級維港夜景！
              </p>
            </div>
          </div>
        </section>

        {/* 必吃與避雷提醒 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            黑白飛特派員：香港快閃避坑 3 大溫馨叮嚀
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>港式茶餐廳自備面紙與茶水規矩</strong>：香港傳統冰室與酒樓桌上的紙巾往往需要額外收費（HK$3~5），入座前建議隨身攜帶隨身包面紙；桌上第一壺熱水通常是用來燙洗餐具碗筷（洗杯洗筷），非飲用水。</li>
            <li><strong>插座規格為英規三腳厚扁插 (Type G)</strong>：香港電壓為 220V，插頭為英國標準三角厚型插頭，出發前務必自備萬用轉接頭。</li>
            <li><strong>港幣現鈔少量準備即可</strong>：目前香港計程車、路邊攤與老字號餅店雖仍偏好現金，但八達通已覆蓋 95% 超商、超市、快餐店與地鐵，兩天一人準備 HK$300~500 現鈔已極為充裕。</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'overseas-credit-card-declined-otp-sms-vowifi-guide-2026',
    category: '必讀攻略',
    title: '【出國刷卡一直被擋？國外收不到 OTP 簡訊救星】2026 海外刷卡被拒原因全破解！免漫遊費 VoWiFi 收驗證碼設定、銀行 App 開通海外刷卡、防盜刷額度設定與緊急聯絡清單',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=800&q=80',
    imageAlt: '出國刷卡交易失敗與換 eSIM 收不到台灣銀行 OTP 驗證碼簡訊解決教學',
    excerpt: '在國外飯店 Check-in 或藥妝店結帳刷卡一直顯示「交易失敗 (Declined)」？更崩潰的是換了日韓當地 eSIM 或上網卡，線上訂新幹線車票或迪士尼門票時，台灣銀行的 3D 驗證簡訊 (OTP) 根本收不到！本篇完整拆解海外刷卡失敗 5 大主因：如何用免國際漫遊費的「VoWiFi」在國外免費秒收台灣簡訊、銀行 App 一鍵開啟「國外實體/線上交易權限」、防盜刷單日額度調整，以及各大銀行 24H 海外免費客服聯繫秘訣！',
    badge: '出國自救',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            海外刷卡血淚自救
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-red-600" />
            在國外結帳卡刷不過、收不到驗證碼？出國前沒做這一步超崩潰！
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            「在東京精品店排隊排半小時，店員刷卡三次都顯示交易失敗，換別張卡也不給過，後面排隊客人狂盯著我超尷尬⋯⋯」「在飯店想臨時訂明天的大阪環球影城快速通關，結果換了日本 eSIM，根本收不到台灣富邦/國泰/玉山的 3D 驗證碼簡訊，眼睜睜看著票券被搶光！」
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            這是每週在 Dcard 和 PTT 旅遊板上最常見的慘痛案例。現代銀行為了防範跨國盜刷，對「異常時區、突然大額、非居住地」的交易監控極度嚴格；加上自由行旅客幾乎都改用<strong>上網 eSIM</strong>，台灣原本的 SIM 卡被拔掉或關閉漫遊，直接導致<strong>驗證碼斷聯</strong>！只要在出發前做好 3 項核心設定，就能 100% 杜絕這些窘境。
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">免漫遊費收簡訊</div>
              <div className="text-lg font-black text-emerald-600">啟用 VoWiFi</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">海外交易權限</div>
              <div className="text-lg font-black text-black">銀行 App 一鍵開</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">出國必備卡片數</div>
              <div className="text-lg font-black text-emerald-600">至少 2~3 張</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">被擋刷解鎖耗時</div>
              <div className="text-lg font-black text-black">約 3~5 分鐘</div>
            </div>
          </div>
        </section>

        {/* 換 eSIM 收不到簡訊解法 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <div className="sketch-badge -top-3 left-4 bg-indigo-600 text-white text-xs px-2 py-0.5 font-bold uppercase">
            核心技術破局
          </div>
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-indigo-600" />
            換了國外 eSIM，如何「免付昂貴漫遊費」收到台灣銀行 OTP 驗證碼？
          </h3>
          <p className="text-sm text-gray-600">
            很多人以為收簡訊要開國際漫遊會產生高額漫遊費，或者直接關閉台灣門號導致收不到驗證碼。其實只要善用 <strong>VoWiFi（Wi-Fi 通話）</strong> 與雙卡雙待功能：
          </p>
          <div className="space-y-3 text-xs md:text-sm">
            <div className="p-4 bg-gray-50 border border-black">
              <strong className="text-indigo-900 block text-base mb-1">技巧 1：保留台灣門號開啟「VoWiFi Wi-Fi 通話」（免漫遊費）</strong>
              <p className="text-gray-600 leading-relaxed">
                在台灣出發前向中華電信、遠傳、台灣大哥大確認已開通免費的「VoWiFi」功能。在手機設定中將台灣門號的<strong>「數據漫遊關閉」</strong>（確保不吃海外流量），但<strong>「Wi-Fi 通話開啟」</strong>。到了國外飯店只要連上 Wi-Fi，手機訊號欄會顯示「中華電信 Wi-Fi」，此時<strong>接收任何台灣銀行的 OTP 簡訊完全免費</strong>，且能正常撥打或接聽台灣電話！
              </p>
            </div>
            <div className="p-4 bg-gray-50 border border-black">
              <strong className="text-indigo-900 block text-base mb-1">技巧 2：iPhone 雙卡黑科技「行動數據切換 + Wi-Fi 通話」</strong>
              <p className="text-gray-600 leading-relaxed">
                若使用的是 iPhone，將上網 eSIM 設為主要「行動數據」，台灣 SIM 卡設為主要「語音與簡訊」。當在外沒有 Wi-Fi 時，部分電信支援讓台灣門號借用國外 eSIM 的網路訊號進行 IMS 註冊（顯示為「中華電信使用行動數據」），在外逛街也能無縫秒收 OTP 驗證碼！
              </p>
            </div>
            <div className="p-4 bg-gray-50 border border-black">
              <strong className="text-indigo-900 block text-base mb-1">技巧 3：綁定銀行 App「推播驗證 / Email 驗證」替代簡訊</strong>
              <p className="text-gray-600 leading-relaxed">
                目前國泰世華 CUBE、台新 Richart、玉山 Wallet、富邦等主流銀行 App，均支援「點選 App 推播一鍵放行」或「將 OTP 密碼同步寄到電子信箱 (Email)」。出國前在銀行 App 內開啟「推播驗證」，就算完全沒有電信訊號，只要手機有網路就能秒速授權！
              </p>
            </div>
          </div>
        </section>

        {/* 刷卡失敗原因與自救 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            實體店面結帳被拒（Declined）5 大原因與即時解鎖
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">被拒原因</th>
                  <th className="p-3">常見情境</th>
                  <th className="p-3">現場 1 分鐘自救解法</th>
                  <th className="p-3">出發前預防措施</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-red-900">未開通國外實體刷卡</td>
                  <td className="p-3">銀行為防盜預設關閉海外實體交易</td>
                  <td className="p-3 font-bold text-emerald-700">打開網銀 App ➔ 信用卡管理 ➔ 開啟「國外實體交易」</td>
                  <td className="p-3 text-gray-500">出國前三天先將權限逐一打開</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-red-900">觸發銀行風控鎖卡</td>
                  <td className="p-3">第一筆在免稅店刷數萬高單價包包/相機</td>
                  <td className="p-3 font-bold text-emerald-700">回覆銀行防盜確認簡訊（按 1 確認）或進網銀智能客服解鎖</td>
                  <td className="p-3 text-gray-500">若有大額採購預算，可致電告知預計旅遊日期</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-red-900">信用額度臨時不足</td>
                  <td className="p-3">入住飯店預授權（Hold 押金）佔據額度</td>
                  <td className="p-3 font-bold text-emerald-700">在網銀 App 點選「溢繳卡費」或申請「臨時調高額度」即刻生效</td>
                  <td className="p-3 text-gray-500">出國前先向銀行申請臨時調額 2~3 倍</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-red-900">機台不支援感應刷卡</td>
                  <td className="p-3">日本部分舊型刷卡機 Apple Pay 感應失敗</td>
                  <td className="p-3 font-bold text-emerald-700">改出示「實體晶片信用卡」進行插卡並輸入 PIN 碼 (或直接按綠色確定鍵)</td>
                  <td className="p-3 text-gray-500">出國務必攜帶 2 張實體卡片，勿只靠手機感應</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-red-900">國際發卡組織通道故障</td>
                  <td className="p-3">Visa 或 Mastercard 全球單一通道壅塞</td>
                  <td className="p-3 font-bold text-emerald-700">換用另一種發卡組織（如改用 JCB 或 Mastercard）</td>
                  <td className="p-3 text-gray-500">皮夾配置：1 張 Visa + 1 張 Mastercard + 1 張 JCB</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 緊急聯繫工具 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            黑白飛特派員：海外免付費緊急聯繫備忘錄
          </h4>
          <p className="text-xs md:text-sm text-gray-700">
            若卡片被鎖且智能客服無法排除，可使用網路電話撥打銀行海外專線：
          </p>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1">
            <li><strong>Skype 撥打 0800 免費電話</strong>：手機下載 Skype 只要有 Wi-Fi，直接撥打台灣各大銀行的「0800-xxx-xxx」市話免付費專線是完全免費的！</li>
            <li><strong>銀行 App 網路電話客服</strong>：如國泰世華、玉山、中信 App 內建「網路電話客服」，點擊後直接透過網路連線專人客服，完全不吃國際通話費。</li>
            <li><strong>記下「海外受話方付費電話 (Collect Call)」</strong>：卡片背面的國際電話號碼，請在飯店櫃台透過外線告知總機撥打受話方付費電話。</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'taipei-main-station-in-town-check-in-guide-2026',
    category: '必讀攻略',
    title: '【2026 台北車站預辦登機完全指南】空手逛街到最後一刻！機捷 A1/A3 預辦登機時間、適用航司（華航/長榮/星宇/國泰/廉航支援度）、大行李託運流程與 4 大地雷避坑',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=800&q=80',
    imageAlt: '桃園機場捷運 A1 台北車站市區預辦登機與自助行李託運機台流程教學',
    excerpt: '搭傍晚或晚上的班機飛日韓歐美，退房後整天都要扛著 28 吋大行李逛街？很多人不知道：搭乘機場捷運在「A1 台北車站」或「A3 新北產業園區」就能提前完成報到與行李託運！實測早上 8 點先把行李送去機場，兩手空空在台北吃牛肉麵、喝咖啡，時間到了直接搭機捷去桃機過安檢登機！哪些航空公司適用？廉航（虎航/樂桃/酷航）可以嗎？起飛前幾小時截止？不能託運的 4 大違禁品避雷實測！',
    badge: '空手神技',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-emerald-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            北台灣超省力出國神技
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Luggage className="w-5 h-5 text-emerald-600" />
            不用扛大箱去機場！早上在台北車站先託運，優雅空手逛街到起飛
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            你是否也遇過這種窘境：下午 18:00 的飛機，飯店早上 11:00 就要 Check-out。拖著沉重的 28 吋大行李箱，不管去西門町、中山商圈還是信義區，都找不到空的置物櫃，扛著箱子爬捷運樓梯累到滿身大汗？
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            善用<strong>「桃園機場捷運市區預辦登機 (In-town Check-in)」</strong>就能徹底解放雙手！只要在 <strong>A1 台北車站（B1 預辦登機大廳）</strong> 或 <strong>A3 新北產業園區站</strong>，就能提早印出登機證並把大件行李送進地下行李分揀輸送帶，行李會直接直送桃園機場送上飛機！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">服務使用費用</div>
              <div className="text-lg font-black text-emerald-600">完全免費 (NT$0)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">服務開放時間</div>
              <div className="text-lg font-black text-black">06:00 ~ 21:30</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">最晚辦理時限</div>
              <div className="text-lg font-black text-red-600">起飛前 3 小時前</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">直達桃機車程</div>
              <div className="text-lg font-black text-black">紫色直達車 36 分</div>
            </div>
          </div>
        </section>

        {/* 航司適用清單表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Plane className="w-5 h-5 text-black" />
            2026 機捷預辦登機「適用航空公司與限制」大對決
          </h3>
          <p className="text-sm text-gray-600">
            並非所有航空公司都支援市區預辦登機！以下為目前官方最新合作執飛航司與限制條件：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">航空公司</th>
                  <th className="p-3">A1 台北車站</th>
                  <th className="p-3">A3 新北產業園區</th>
                  <th className="p-3">當日航班起飛時間限制</th>
                  <th className="p-3">注意事項</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-sky-900">中華航空 (CI) / 華信 (AE)</td>
                  <td className="p-3 text-emerald-600 font-bold">✅ 支援 (人工/自助)</td>
                  <td className="p-3 text-emerald-600 font-bold">✅ 支援 (自助行李)</td>
                  <td className="p-3">當天 09:00 以後起飛之班機</td>
                  <td className="p-3">起飛前 180 分鐘（3小時）截止</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-emerald-900">長榮航空 (BR) / 立榮 (B7)</td>
                  <td className="p-3 text-emerald-600 font-bold">✅ 支援 (人工/自助)</td>
                  <td className="p-3 text-emerald-600 font-bold">✅ 支援 (自助行李)</td>
                  <td className="p-3">當天 09:00 以後起飛之班機</td>
                  <td className="p-3">起飛前 180 分鐘（3小時）截止</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-amber-900">星宇航空 (JX)</td>
                  <td className="p-3 text-emerald-600 font-bold">✅ 支援 (自助機台)</td>
                  <td className="p-3 text-emerald-600 font-bold">✅ 支援 (自助行李)</td>
                  <td className="p-3">當天 09:00 以後起飛之班機</td>
                  <td className="p-3">支援自助行李託運機 (BAG DROP)</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-teal-900">國泰航空 (CX)</td>
                  <td className="p-3 text-emerald-600 font-bold">✅ 支援 (專屬櫃檯)</td>
                  <td className="p-3 text-gray-400">❌ 暫無</td>
                  <td className="p-3">當天 09:00 以後起飛之班機</td>
                  <td className="p-3">飛香港與轉機長程旅客愛用</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-red-50/50">
                  <td className="p-3 font-bold text-red-900">台灣虎航 / 樂桃 / 酷航 (廉航)</td>
                  <td className="p-3 text-red-600 font-bold">❌ 不支援</td>
                  <td className="p-3 text-red-600 font-bold">❌ 不支援</td>
                  <td className="p-3 text-red-500">無法於市區預辦</td>
                  <td className="p-3 text-red-700">廉航旅客必須前往桃園機場航廈櫃檯報到！</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 步驟流程 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Train className="w-5 h-5 text-indigo-600" />
            A1 台北車站現場託運 Step-by-Step 實測流程
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <div>
                <strong>抵達機捷 A1 台北車站地下 1 樓（B1 預辦登機區）</strong>
                <p className="text-gray-600 text-xs mt-0.5">從台鐵/高鐵或台北捷運沿「桃園機場捷運」指標步行至 A1 站體，還不需要刷卡進站，預辦登機區設於非管制大廳。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <div>
                <strong>操作自助報到機 (Kiosk) 列印登機證與行李條</strong>
                <p className="text-gray-600 text-xs mt-0.5">掃描護照或輸入機票代碼，確認航班與選位後，機台會印出登機證與黏貼於行李上的專用行李條碼。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <div>
                <strong>前往自助行李託運機 (Self-bag Drop)，行李放上輸送帶</strong>
                <p className="text-gray-600 text-xs mt-0.5">依照螢幕指示掃描登機證條碼，貼好行李條，閘門關閉後自動過磅並進入 X 光安檢通道。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-emerald-50 border border-emerald-600">
              <span className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">4</span>
              <div>
                <strong className="text-emerald-900">務必在「行李安檢螢幕」前確認行李通過 X 光機（約 2 分鐘）</strong>
                <p className="text-emerald-800 text-xs mt-0.5">看到螢幕上自己的行李條碼打勾顯示「安檢合格」後再行離開！若有未取出的行動電源或違禁品，地勤會立刻廣播開箱複檢。</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4 大地雷避坑 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            預辦登機 4 大常見退件地雷！千萬別踩
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>起飛前 3 小時「分秒不差截止」</strong>：例如 16:00 起飛的班機，13:00 系統就準時鎖死無法辦理。強烈建議在起飛前 4~5 小時抵達辦理最保險。</li>
            <li><strong>行動電源與鋰電池切勿託運</strong>：一旦隨身電源被放進託運行李，X 光機一照立刻退件卡關，人若已離開還必須折返開箱。</li>
            <li><strong>紙箱與軟質行李袋無法走自助機台</strong>：紙箱、不規則形狀行李、過長雪具高爾夫球袋、或超重行李，機台感應器無法判讀，必須改走人工櫃檯或直接前往桃機辦理。</li>
            <li><strong>未滿 12 歲單獨旅行與攜帶寵物者不適用</strong>：特殊服務旅客（如輪椅、嬰兒推車直接推到登機門者）建議直接至機場航廈報到。</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'lcc-seat-selection-emergency-exit-rules-guide-2026',
    category: '行李圖解',
    title: '【廉航加價選位值得嗎？2026 虎航/樂桃/酷航座位大評比】伸腳空間差了 15 公分！逃生門座席 4 大嚴格限制（不能放包包/英文能力）、第一排秒下機優缺點與不加價挑好位秘訣',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1540339832862-474599807836?w=800&q=80',
    imageAlt: '廉價航空飛機客艙座椅間距與緊急逃生出口逃生門座位選位評比',
    excerpt: '買廉航機票到底要不要加價選位？加價 $300~$1,500 真的有差嗎？台灣虎航（虎舒適）、樂桃（巧選座位）、酷航（酷吉/伸展座位）全實測：一般標準位椅距僅 28 吋，身高超過 175cm 膝蓋直接頂到前座！加價升級「逃生門出口座位」腿部空間暴增 15 公分，但你必須符合：具備英文或日文溝通能力、起降時腳下全面淨空嚴禁放包包、孕婦與未滿 15 歲不得乘坐！本篇傳授不花錢選連號座位的神奇報到時機！',
    badge: '選位攻略',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-indigo-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            客艙空間真相對決
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Ticket className="w-5 h-5 text-indigo-600" />
            航程 3~4 小時膝蓋頂前座？廉航加價選位 CP 值全拆解
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            搭乘廉價航空（A320 / A321 單走道窄體客機），為了塞進更多座位，標準座椅間距（Seat Pitch）通常只有 <strong>28 ~ 29 吋（約 71 ~ 74 公分）</strong>。身高超過 175 公分的成人坐進去，膝蓋往往直接頂到前排椅背，前座稍微一往後傾斜，整個航程就像被夾在沙丁魚罐頭裡動彈不得！
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            但加價選位從幾百元到破千元都有，到底哪一種最值得加價？加了錢選「逃生門出口席（Exit Row）」以為很爽，結果被空服員要求換位是怎麼回事？本篇實測台灣虎航、樂桃與酷航各區座位，教你把每一分錢花在刀口上！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">廉航標準座席椅距</div>
              <div className="text-lg font-black text-red-600">約 28~29 吋 (極窄)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">逃生門伸腿空間</div>
              <div className="text-lg font-black text-emerald-600">加長 15~20 公分</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">第 1 排快速下機</div>
              <div className="text-lg font-black text-black">省 15 分鐘排隊</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">單程加價行情</div>
              <div className="text-lg font-black text-emerald-600">NT$ 250 ~ 950</div>
            </div>
          </div>
        </section>

        {/* 三大廉航選位等級表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Scale className="w-5 h-5 text-black" />
            2026 台灣三大廉航「選位等級、價格與空間」大比評
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">航空公司</th>
                  <th className="p-3">座席級別名稱</th>
                  <th className="p-3">座椅位置</th>
                  <th className="p-3">單程加價參考</th>
                  <th className="p-3">實際舒適度評語</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-amber-900" rowSpan={3}>台灣虎航 (Tigerair Taiwan)</td>
                  <td className="p-3 font-bold text-indigo-700">虎舒適 (Tigercomfort)</td>
                  <td className="p-3">第 1、12、13 排 (逃生口/第一排)</td>
                  <td className="p-3 font-bold text-red-600">約 NT$ 650 ~ 750</td>
                  <td className="p-3">腿部伸展天花板，大長腿必選</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-700">虎快客 (Tigerquicker)</td>
                  <td className="p-3">第 2 ~ 4 排 (前段座位)</td>
                  <td className="p-3 text-amber-700">約 NT$ 350 ~ 450</td>
                  <td className="p-3">空間與一般相同，但下機極快搶先過海關</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-700">虎厝邊 (Tigerbuddy)</td>
                  <td className="p-3">第 5 ~ 11 排、14 ~ 30 排</td>
                  <td className="p-3 text-gray-600">約 NT$ 220 ~ 290</td>
                  <td className="p-3">標準標準間距，同行友人選在一起用</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-pink-50/30">
                  <td className="p-3 font-bold text-pink-900" rowSpan={3}>樂桃航空 (Peach Aviation)</td>
                  <td className="p-3 font-bold text-indigo-700">先行座位 (Fast Seat)</td>
                  <td className="p-3">第 1 排</td>
                  <td className="p-3 font-bold text-red-600">約 NT$ 600 ~ 850</td>
                  <td className="p-3">附託運行李優先送達標籤，下機第一名</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-pink-50/30">
                  <td className="p-3 font-bold text-indigo-700">巧選座位 (Smart Seat)</td>
                  <td className="p-3">第 2 ~ 5 排、12/13 排逃生口</td>
                  <td className="p-3 text-amber-700">約 NT$ 350 ~ 550</td>
                  <td className="p-3">逃生門腿部空間大，第 2~5 排下機迅速</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-pink-50/30">
                  <td className="p-3 font-bold text-gray-700">樂享/標準座位</td>
                  <td className="p-3">其餘走道/靠窗/中間位</td>
                  <td className="p-3 text-gray-600">約 NT$ 200 ~ 300</td>
                  <td className="p-3">若不加價，系統會在 Check-in 時隨機分配</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-yellow-50/30">
                  <td className="p-3 font-bold text-yellow-900" rowSpan={2}>酷航 (Scoot)</td>
                  <td className="p-3 font-bold text-indigo-700">伸展座位 (Stretch) / 酷吉</td>
                  <td className="p-3">第 1 排及緊急出口排</td>
                  <td className="p-3 font-bold text-red-600">約 NT$ 800 ~ 1,200</td>
                  <td className="p-3">B787 雙走道寬體客機空間極寬敞，極為舒適</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-yellow-50/30">
                  <td className="p-3 font-bold text-indigo-700">超級座位 (Super)</td>
                  <td className="p-3">椅距 34 吋之升級位</td>
                  <td className="p-3 text-amber-700">約 NT$ 500 ~ 750</td>
                  <td className="p-3">比一般多 30% 伸腿空間，高 CP 首選</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 逃生口座席 4 大天條 */}
        <section className="bg-red-50 p-6 sketch-border space-y-4 border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase">
            國際民航法定安全天條
          </div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-red-950">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            買了逃生門座位卻被空服員換掉？必須符合這 4 大法定條件
          </h3>
          <p className="text-xs md:text-sm text-neutral-700 leading-relaxed">
            緊急逃生出口旁的座位依民航法規肩負「協助緊急撤離」的義務，航空公司絕不是收了錢就能隨便坐！若登機後經空服員評估不符資格，<strong>將會被強制調換至後排一般空位，且選位費用原則上不予退還</strong>：
          </p>
          <div className="grid md:grid-cols-2 gap-3 text-xs md:text-sm">
            <div className="bg-white p-3 border border-black space-y-1">
              <strong className="text-red-700 block">條件 1：具備基本英文或目的地語言溝通能力</strong>
              <p className="text-gray-600">
                空服員起飛前會向逃生口乘客進行口頭說明與任務徵詢。若完全聽不懂空服員指令（例如樂桃需會日語或英語，酷航需英語），會被判定無法協助撤離而換位。
              </p>
            </div>
            <div className="bg-white p-3 border border-black space-y-1">
              <strong className="text-red-700 block">條件 2：起飛降落時「腳下完全淨空」，不得放任何包包</strong>
              <p className="text-gray-600">
                一般座位可以把小包包或相機袋塞在前座下方；<strong>逃生口排前座下方嚴禁擺放任何物品</strong>！所有隨身行李（哪怕只是腰包、免稅店小提袋）都必須放入頭頂行李架。
              </p>
            </div>
            <div className="bg-white p-3 border border-black space-y-1">
              <strong className="text-red-700 block">條件 3：年齡與身心條件嚴格受限</strong>
              <p className="text-gray-600">
                未滿 15 歲兒童、孕婦、長輩行動不便需輔助者、或攜帶嬰幼兒同行的旅客，法規明文禁止坐在緊急逃生出口排。
              </p>
            </div>
            <div className="bg-white p-3 border border-black space-y-1">
              <strong className="text-red-700 block">條件 4：椅背可能無法往後傾斜（Recline）</strong>
              <p className="text-gray-600">
                部分機型的第 11 排或第 12 排因為緊鄰後方的逃生門通道，為了避免阻礙後排逃生，其椅背是<strong>固定直立無法傾斜</strong>的，選位時務必看清標籤！
              </p>
            </div>
          </div>
        </section>

        {/* 免費選連號小秘訣 */}
        <section className="bg-white p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            不想花錢買位？情侶朋友如何「免費坐在一起」的報到技巧
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>起飛前 24~48 小時「準時線上報到 (Web Check-in)」</strong>：系統隨機劃位通常是依照同一筆訂單的姓名連號自動排入未售出的空位，開放報到第一分鐘登入，被分在一起的機率高達 80%！</li>
            <li><strong>提早 2.5 小時至機場實體櫃檯，有禮貌詢問地勤</strong>：兩人在同一張訂位代號下，櫃檯地勤在剩餘空位允許的情況下，多數會善意將同行旅客安排在相鄰座位。</li>
            <li><strong>避開前後分散的「中間位 (B/E)」</strong>：若單人出行不介意加價，多花 $200 買走道位 (C/D) 進出上廁所極其自由，是長途小資的最聰明投資！</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'japan-shinkansen-oversized-baggage-rules-2026',
    category: '必讀攻略',
    title: '【2026 日本新幹線特大行李預約全解】28/30吋胖胖箱沒預約罰 1,000 日幣！JR 特大荷物座席 SmartEX 線上預約教學、尺寸算法與京都巴士禁帶行李避坑指南',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80',
    imageAlt: '日本新幹線特大行李專用座席與大型行李尺寸測量規範，JR SmartEX 預約教學',
    excerpt: '去日本自由行愛扛 28~32 吋大行李箱或胖胖箱？搭新幹線千萬別直接拖上車！JR 東海道、山陽、九州新幹線嚴格實施「特大荷物（長寬高大於 160 公分）預約新制」：未預約上車直接被車長加收 1,000 日圓手續費並強制移置！胖胖箱到底算不算特大行李？SmartEX 免手續費線上劃位步驟、無預約時的緊急自救法，以及 2026 京都觀光巴士全面禁帶大行李的市區移動解方全圖解！',
    badge: '鐵道必讀',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-black text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            JR 新幹線行李鐵則
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Train className="w-5 h-5 text-indigo-600" />
            扛 28 吋以上大箱搭新幹線？沒預約當場罰 1,000 日圓！
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            台灣旅客去日本旅遊最愛購物爆買，人手一個 28 吋、30 吋行李箱或是近年超夯的「四六分胖胖箱（Trunk Case）」。但你知道嗎？從東京搭新幹線去京都、大阪、名古屋或博多，只要行李<strong>「三邊長度合計超過 160 公分」</strong>，沒有提前預訂「特大荷物座席」，被車長查獲一律當場加收 <strong>1,000 日圓（約 NT$ 220）</strong>懲罰性手續費，並強制移置到指定車廂！
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            更痛苦的是：如果該班列車的特大行李置放區已經客滿，車長甚至有權<strong>「要求你在下一站下車改搭其他班次」</strong>！本篇完整拆解行李尺寸算法、免費預約方式與京都巴士最新禁帶行李規定，讓你輕鬆過關不踩雷！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">特大行李門檻</div>
              <div className="text-lg font-black text-red-600">三邊合計 &gt; 160cm</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">預約手續費</div>
              <div className="text-lg font-black text-emerald-600">免費 (NT$0)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">現場違規罰金</div>
              <div className="text-lg font-black text-red-600">1,000 日圓</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">嚴格管制路線</div>
              <div className="text-lg font-black text-black">東海道/山陽/九州</div>
            </div>
          </div>
        </section>

        {/* 尺寸計算與判定標準 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Scale className="w-5 h-5 text-black" />
            你的行李箱算特大嗎？三邊尺寸計算與胖胖箱實測
          </h3>
          <p className="text-sm text-gray-600">
            JR 官方規定計算方式為：<strong>行李的「長 + 寬 + 高（含輪子與把手全部突起處）」</strong>。以下為常見行李箱規格對照：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">行李箱常見尺寸</th>
                  <th className="p-3">三邊長度合計 (概估)</th>
                  <th className="p-3">是否需要預約？</th>
                  <th className="p-3">車廂建議放置位置</th>
                  <th className="p-3">注意事項</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">20~24 吋登機/中型箱</td>
                  <td className="p-3 text-emerald-600 font-bold">115 ~ 140 公分</td>
                  <td className="p-3 font-bold text-emerald-600">❌ 不需要</td>
                  <td className="p-3">座位上方行李架或個人腳前</td>
                  <td className="p-3 text-gray-500">直接帶上車，免預約</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">26~27 吋標準行李箱</td>
                  <td className="p-3 text-emerald-600 font-bold">145 ~ 158 公分</td>
                  <td className="p-3 font-bold text-emerald-600">❌ 不需要 (臨界值)</td>
                  <td className="p-3">座位上方行李架 (需有力氣抬起)</td>
                  <td className="p-3 text-gray-500">若有加厚拉鍊展開，可能超標</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-amber-50/50">
                  <td className="p-3 font-bold text-amber-900">28~29 吋胖胖箱 (深度35cm+)</td>
                  <td className="p-3 text-red-600 font-bold">158 ~ 168 公分</td>
                  <td className="p-3 font-bold text-red-600">⚠️ 強烈建議預約！</td>
                  <td className="p-3">特大行李座位後方空間</td>
                  <td className="p-3 text-amber-800">胖胖箱太厚，塞不進座位上方架！</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-red-50/50">
                  <td className="p-3 font-bold text-red-900">30~32 吋巨型行李箱</td>
                  <td className="p-3 text-red-600 font-bold">165 ~ 180 公分</td>
                  <td className="p-3 font-bold text-red-600">🔴 強制必須預約！</td>
                  <td className="p-3">指定車廂特大荷物置場</td>
                  <td className="p-3 text-red-800">未預約罰 1,000 日圓，且無法上架</td>
                </tr>
                <tr className="hover:bg-yellow-50/50 bg-gray-100">
                  <td className="p-3 font-bold text-gray-700">三邊合計大於 250 公分</td>
                  <td className="p-3 font-bold text-red-600">&gt; 250 公分</td>
                  <td className="p-3 font-bold text-red-600">🚫 嚴禁攜帶上車</td>
                  <td className="p-3">無（無法承運）</td>
                  <td className="p-3 text-red-700">超出鐵道限制，請改用宅急便託運</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SmartEX 與 JR 綠色窗口預約步驟 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Ticket className="w-5 h-5 text-indigo-600" />
            如何免費預訂特大行李席？SmartEX 線上 3 步驟搞定
          </h3>
          <p className="text-sm text-gray-600">
            預約「特大荷物附帶座席」<strong>不需要額外多花一毛錢</strong>（票價與普通指定席完全一樣），差別只在於選位時勾選指定座席：
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <div>
                <strong>開啟 SmartEX App 或 JR 售票機選票</strong>
                <p className="text-gray-600 text-xs mt-0.5">選擇搭乘的新幹線車次（如 Nozomi、Hikari、Kodama）與日期時段。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <div>
                <strong>座席種類勾選「特大荷物スペースつき座席」（附置放空間席）</strong>
                <p className="text-gray-600 text-xs mt-0.5">系統會自動過濾出車廂最後一排的特殊座位，你的座位正後方就是專屬放置區；或選擇「特大荷物コーナー」（車廂走道旁的專屬密碼鎖行李櫃）。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-emerald-50 border border-emerald-600">
              <span className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <div>
                <strong className="text-emerald-900">完成付款綁定 IC 卡，刷手機 Apple Wallet Suica 輕鬆進站</strong>
                <p className="text-emerald-800 text-xs mt-0.5">將預約的指定席綁定手機西瓜卡或實體車票，上車後行李直接推到自己座位身後的空間，安穩享受旅程！</p>
              </div>
            </div>
          </div>
        </section>

        {/* 京都巴士禁帶大行李警報 */}
        <section className="bg-red-50 p-6 sketch-border space-y-3 border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase">
            京都觀光客必讀震撼新規
          </div>
          <h4 className="font-bold text-red-950 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            2026 京都公車「全面禁帶大型行李」上車！被司機拒載解法
          </h4>
          <p className="text-xs md:text-sm text-red-900 leading-relaxed">
            為了解決嚴重的「過度觀光（Overtourism）」與車廂推擠，京都交通局全面公告：<strong>市營公車原則上禁止攜帶大型行李箱搭乘！</strong>若你拖著 28 吋大箱排隊搭 206 號公車去清水寺或祇園，司機將會嚴正拒絕讓你上車。
          </p>
          <div className="grid md:grid-cols-2 gap-3 text-xs md:text-sm mt-3">
            <div className="bg-white p-3 border border-black">
              <strong className="text-black block mb-1">替代方案 1：善用「Hands-Free 空手觀光」行李當日配送</strong>
              <p className="text-gray-600">在京都車站地下中央口 Crosta 或黑貓宅急便櫃台，早上 10:00 前寄件，下午直接送到京都各大飯店，一件僅約 1,000~1,500 日圓。</p>
            </div>
            <div className="bg-white p-3 border border-black">
              <strong className="text-black block mb-1">替代方案 2：改搭地鐵 (烏丸線/東西線) 或 JR 轉計程車</strong>
              <p className="text-gray-600">地鐵車廂寬敞不受大行李限制；若住山坡或傳統町家，建議在車站搭乘計程車（MK Taxi / GO App 叫車），車資平分一人才幾百日圓。</p>
            </div>
          </div>
        </section>
      </div>
    ),
  },
  {
    id: 'transit-flight-through-check-in-baggage-guide-2026',
    category: '必讀攻略',
    title: '【2026 出國轉機行李直掛全攻略】分段買廉航行李沒直掛慘遭放鳥？國籍航空 vs 廉航聯程機票判斷、外站轉機提行李入境流程與防漏接 4 大法則',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    imageAlt: '國際機場轉機長廊與行李直掛轉運標示，廉航分段買機票自救指南',
    excerpt: '為了省幾千塊機票錢買轉機航班，結果在香港、新加坡或吉隆坡被擋在登機門，眼睜睜看著後段飛機飛走？很多自由行新手不知道：廉航（酷航、亞航、樂桃）與不同航空公司分開開票，行李「100% 不會自動直掛」！你必須在轉機國先辦入境、排隊過海關、提領行李、再重新到出境大廳排隊報到！轉機時間抓 2 小時根本是自殺行為！本篇教你秒懂「聯程機票 (Single Ticket)」與「自行轉機 (Self-transfer)」差別、過境簽證 (TWOV) 與防漏接行李的 4 大保命密技！',
    badge: '轉機防坑',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            血淚轉機避坑指南
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Plane className="w-5 h-5 text-red-600" />
            以為行李會自動直掛？分段買廉航「直接被放鳥」真實慘案
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            「在 OTA 訂票網看到台北飛倫敦只要 14,000 元，轉機吉隆坡 2 小時 15 分，以為很划算；結果在吉隆坡下機要轉機時，地勤說我的行李沒直掛，必須先入境馬來西亞提領行李再重新 Check-in！光排入境移民官就花了 80 分鐘，衝到出境櫃檯時早已關櫃，後段機票直接作廢，重買一張花了快三萬元！」
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            出國轉機最常見的悲劇就是<strong>「誤把自行轉機（分段買票）當成聯程機票」</strong>。只要航空公司之間沒有簽署「行李聯運協議（Interline Baggage Agreement）」，你的大行李就無法直掛目的地，必須全套重新跑一次通關流程！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">聯程機票行李</div>
              <div className="text-lg font-black text-emerald-600">自動直掛終點</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">分段廉航轉機</div>
              <div className="text-lg font-black text-red-600">需入境重新託運</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">自轉建議安全時間</div>
              <div className="text-lg font-black text-black">至少 3.5 ~ 4 小時</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">錯過航班責任</div>
              <div className="text-lg font-black text-red-600">旅客自行承擔</div>
            </div>
          </div>
        </section>

        {/* 聯程機票 vs 分段訂票對比表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Ticket className="w-5 h-5 text-black" />
            10 秒看懂：「真聯程 (Single Ticket)」vs「假轉機 (自行轉機)」
          </h3>
          <p className="text-sm text-gray-600">
            訂票時看清楚這 5 大關鍵指標，一眼看穿你的機票到底有沒有包含行李直掛與失接保障：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">評比項目</th>
                  <th className="p-3 bg-emerald-50">正規聯程機票 (Single Ticket)</th>
                  <th className="p-3 bg-red-50">自行轉機 / 分段開票 (Self-transfer)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">訂位代號 (PNR)</td>
                  <td className="p-3 text-emerald-700 font-bold">全程只有 1 個 6 碼訂位代號</td>
                  <td className="p-3 text-red-700 font-bold">會有 2 個以上不同訂位代號</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">行李是否直掛 (Through Check-in)</td>
                  <td className="p-3 text-emerald-700 font-bold">✅ 台灣出發直接掛到最終目的地</td>
                  <td className="p-3 text-red-700 font-bold">❌ 轉機機場必須領行李重掛</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">前段班機延誤導致失接</td>
                  <td className="p-3 text-emerald-700 font-bold">航司免費改簽下一班 + 提供食宿</td>
                  <td className="p-3 text-red-700 font-bold">後段直接作廢判定 No-show，需自費重買</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">轉機流程</td>
                  <td className="p-3">直接走管制區「Transfer 轉機通道」</td>
                  <td className="p-3 text-red-700 font-bold">必須辦理入境 ➔ 領行李 ➔ 赴大廳重新辦報到</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-gray-900">簽證要求</td>
                  <td className="p-3">免入境，多數情況免辦轉機國簽證</td>
                  <td className="p-3 text-red-700">若轉機國無免簽，必須備妥有效簽證方可入境</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 外站自轉提行李 5 大標準步驟 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-600" />
            買了分段廉航機票？外站自轉「保命防漏接」5 步驟
          </h3>
          <p className="text-sm text-gray-600">
            如果你已經買了分段機票，轉機時請務必按照以下步驟分秒必爭：
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <div>
                <strong>在台灣出發報到時，雙重確認行李吊牌 (Baggage Tag)</strong>
                <p className="text-gray-600 text-xs mt-0.5">查看行李吊牌上的最終機場三字代碼（如 LHR 還是 KUL），若只印到轉機機場，代表 100% 必須在外站領回。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <div>
                <strong>下機後無視「Transfer」指標，快步走向「Arrival / Baggage」入境大廳</strong>
                <p className="text-gray-600 text-xs mt-0.5">千千萬萬不要走管制區轉機通道！必須排外國人入境通道過關，因此務必先填妥轉機國的入境申報表（如馬來西亞 MDAC 或新加坡電子入境卡 SGAC）。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <div>
                <strong>行李轉盤提領大行李，確認輪子與鎖扣完好</strong>
                <p className="text-gray-600 text-xs mt-0.5">外站行李轉盤往往需等候 20~40 分鐘，拿到行李後立刻穿過海關申報台走向非管制接機大廳。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">4</span>
              <div>
                <strong>搭電梯直奔「出境報到大廳 (Departures)」，找到後段航司櫃檯</strong>
                <p className="text-gray-600 text-xs mt-0.5">很多廉航在起飛前 60 分鐘「分秒不差準時關櫃」，務必提前排隊完成行李過磅與託運。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-emerald-50 border border-emerald-600">
              <span className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">5</span>
              <div>
                <strong className="text-emerald-900">重新通過安全檢查，飛奔至指定登機門</strong>
                <p className="text-emerald-800 text-xs mt-0.5">外站大型機場（如吉隆坡 KLIA2、曼谷廊曼、仁川）登機門步行可能長達 20 分鐘，千萬別在免稅店逗留，直衝登機口！</p>
              </div>
            </div>
          </div>
        </section>

        {/* 轉機時間安全守則 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            黑白飛特派員：轉機時間安全邊際建議
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>真聯程機票（行李直掛）</strong>：同一航廈轉機建議至少 <strong>1.5 ~ 2 小時</strong>；跨航廈轉機（如成田 T1 轉 T2、仁川 T1 轉 T2）建議至少 <strong>2.5 小時</strong>。</li>
            <li><strong>自行轉機（需出入境領行李）</strong>：建議絕對要抓 <strong>3.5 ~ 4.5 小時</strong>！只要前段飛機延誤 40 分鐘，加上排隊領行李，2 小時的自轉機票 99% 必定失接。</li>
            <li><strong>不便險理賠盲點</strong>：多數旅遊不便險針對「分段自買機票的前段延誤導致後段失接」<strong>是不予理賠的</strong>！除非前段班機延誤超過規定時數（通常為 4 小時以上），否則後段作廢的機票差額必須由個人自行吸收。</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'flight-dynamic-pricing-dcc-avoid-trap-guide-2026',
    category: '必讀攻略',
    title: '【機票越查越貴被演算法鎖定？】2026 廉航動態定價 5 大破解真相：無痕清 Cookie 到底有用嗎？機票結帳選「台幣」遭收 4% DCC 匯差避坑實測',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&q=80',
    imageAlt: '廉價航空機票比價動態定價演算法與信用卡結帳外幣匯率防坑教學',
    excerpt: '剛看機票明明只要 5,800 元，重整網頁三次突然飆漲到 7,200 元？大家都在傳的「被演算法鎖定追蹤、開無痕視窗、清瀏覽器 Cookie」到底有沒有用？本篇揭秘航空公司機位艙等（Fare Bucket）真實控位機制！更有 90% 台灣人都踩過的結帳暗黑陷阱——在國外航空官網刷卡看到「以新台幣 (TWD) 結帳」按下去，直接被扒皮 3%~5% DCC 動態貨幣轉換手續費！手把手教你如何避開匯差剝皮、掌握最佳搶票時段！',
    badge: '搶票省錢',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-indigo-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            機票比價真相破解
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-indigo-600" />
            機票越查越貴真的是演算法在搞鬼？揭開艙等庫存的真正秘密
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            「昨天看台北飛東京 6,200 元，今天早上打開同一班機看竟然變成 8,500 元！我是不是被 Cookie 追蹤了？趕快開無痕模式！」幾乎所有在網路上買過機票的台灣網友都有過這個疑問。
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            但真實的航空票務運作跟都市傳說完全不同！機票價格跳動的核心不是「你的 IP 被針對」，而是航空公司的<strong>「收益管理系統（Revenue Management System）」與「機位艙等代碼（Fare Bucket）」自動鎖位釋放機制</strong>。了解這個原理，你就能在票價飆漲時精準自救，甚至等它降回原價！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">無痕清 Cookie</div>
              <div className="text-lg font-black text-gray-800">心理安慰 &gt; 實質</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">漲價核心真相</div>
              <div className="text-lg font-black text-red-600">低價子艙等配額售完</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">結帳 DCC 陷阱剝皮</div>
              <div className="text-lg font-black text-red-600">手續費額外暴增 4%</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">最佳結帳策略</div>
              <div className="text-lg font-black text-emerald-600">選出發地當地貨幣</div>
            </div>
          </div>
        </section>

        {/* 破解三大迷思 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-black" />
            機票價格跳漲三大都市傳說實測破解
          </h3>
          <div className="grid md:grid-cols-3 gap-3 text-xs md:text-sm">
            <div className="bg-white p-4 border border-black sketch-border space-y-2">
              <span className="font-bold text-indigo-900 block text-base">迷思 1：開無痕模式真的會變便宜？</span>
              <p className="text-gray-600">
                <strong>真相：大多是巧合。</strong>航空公司系統查價是連動全球分銷系統 (GDS/CRS)，票價由同一筆庫存資料庫決定。開無痕不會讓系統憑空生出廉價艙等。但無痕確實能<strong>清除暫存的過期錯誤報價快取</strong>，避免瀏覽器顯示舊資料。
              </p>
            </div>
            <div className="bg-white p-4 border border-black sketch-border space-y-2">
              <span className="font-bold text-red-900 block text-base">迷思 2：為什麼查幾次票價突然飆高？</span>
              <p className="text-gray-600">
                <strong>真相：有人正在結帳或「臨時保留座位 (Hold)」！</strong>低價艙等（如特價票只剩最後 2 張）被其他旅客點進結帳頁面時，系統會暫扣 15~20 分鐘。若該名旅客未付款超時退出，<strong>15 分鐘後重新整理，原先的便宜票價就會釋放復活！</strong>
              </p>
            </div>
            <div className="bg-white p-4 border border-black sketch-border space-y-2">
              <span className="font-bold text-emerald-900 block text-base">迷思 3：多人一起買機票反而更貴？</span>
              <p className="text-gray-600">
                <strong>真相：100% 是真的！</strong>若便宜艙等剩 2 張（$5,000），次高艙等有 5 張（$6,500）。若你一次搜尋「4 位成人」，系統無法分拆計價，會將 4 張<strong>全部以 $6,500 計費</strong>！正確買法是先拆開買 2 張，再買另外 2 張。
              </p>
            </div>
          </div>
        </section>

        {/* DCC 結帳陷阱與真實試算對比 */}
        <section className="bg-red-50 p-6 sketch-border space-y-4 border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase">
            最大隱形破財漏洞
          </div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-red-950">
            <CreditCard className="w-5 h-5 text-red-600" />
            90% 台灣人都中招！國外航空刷卡「選台幣結帳」被雙重扒皮 5%
          </h3>
          <p className="text-xs md:text-sm text-neutral-700 leading-relaxed">
            當你在購買外籍航空（如樂桃、酷航、亞航、越捷）或是國外 OTA 訂票網時，結帳畫面常常「貼心」問你：<strong>「是否要以新台幣 (TWD) 付款？」</strong>
          </p>
          
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">結帳選擇</th>
                  <th className="p-3">計價方式與匯率</th>
                  <th className="p-3">海外手續費</th>
                  <th className="p-3">信用卡回饋</th>
                  <th className="p-3">以 NT$ 10,000 機票實測實付</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-red-50/50 bg-red-50/30">
                  <td className="p-3 font-bold text-red-800">誤選新台幣 (DCC 陷阱)</td>
                  <td className="p-3 text-red-700">店家加水 4% 爛匯率</td>
                  <td className="p-3 text-red-700">依然收 1.5%</td>
                  <td className="p-3 text-gray-500">多數銀行判定台幣無海外回饋 (0.5%)</td>
                  <td className="p-3 font-bold text-red-600">NT$ 10,500 (多噴 $500!)</td>
                </tr>
                <tr className="hover:bg-emerald-50/50 bg-emerald-50/30">
                  <td className="p-3 font-bold text-emerald-800">正確選擇外幣 (JPY/KRW/USD)</td>
                  <td className="p-3 text-emerald-700">國際發卡組織即時清算匯率</td>
                  <td className="p-3">法定 1.5%</td>
                  <td className="p-3 text-emerald-700 font-bold">爽拿海外刷卡回饋 3% ~ 5%</td>
                  <td className="p-3 font-bold text-emerald-600">NT$ 9,850 (現省 $650!)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-emerald-50 p-4 border border-emerald-600 text-xs md:text-sm space-y-1">
            <strong className="text-emerald-900 block font-bold">正確結帳黃金口訣：</strong>
            <p className="text-emerald-800">
              結帳幣別一律選擇<strong>「出發地當地貨幣」或「外幣（如日圓 JPY、韓元 KRW、美金 USD）」</strong>，並搭配一張<strong>「海外刷卡回饋 3% 以上」</strong>的信用卡（如玉山熊本熊卡、富邦 J 卡、聯邦吉鶴卡、台新玫瑰 Giving 卡），直接現賺匯差與回饋！
            </p>
          </div>
        </section>

        {/* 撿便宜最佳時間點 */}
        <section className="bg-white p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-600" />
            航空公司控位規律：何時下手最便宜？
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>起飛前 45 ~ 60 天</strong>：一般而言非連假淡季此時會釋出促銷子艙等，是小資族入手甜蜜點。</li>
            <li><strong>每週二深夜至週三凌晨</strong>：多家航空公司的清票系統會在週二半夜自動取消未付款的過期保留位，週三清晨往往能撈到降價票。</li>
            <li><strong>利用「黑白飛」即時價格觀測儀</strong>：隨時關注全額含稅走勢，只要票價低於歷史均價綠色區間，就是可以直接下手的保證底價！</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'taichung-rmq-direct-flights-guide-2026',
    category: '必讀攻略',
    title: '【2026 台中清泉崗直飛懶人包】中部人免衝桃機！RMQ 直飛日本高松/成田/沖繩、韓國仁川/釜山、富國島航班時刻、機票比價與小資停車全攻略',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    imageAlt: '台中清泉崗機場直飛日本與韓國航線，中部出發直飛高松、成田、沖繩、首爾與釜山',
    excerpt: '中彰投苗雲朋友注意！出國何必扛大行李搭高鐵衝桃機？台中清泉崗機場 (RMQ) 2026 國際航線全面爆發！星宇航空、德威航空、大韓航空、香港快運最新航點解析：直飛日本高松、成田、沖繩、韓國仁川/釜山與越南富國島免簽航線；航班時刻表、含稅機票行情（NT$5,800~9,200）、停車每日只要 150 元與市區公車/自駕接駁避雷指南！',
    badge: '中部救星',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-black text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            中部國際機場大崛起
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Plane className="w-5 h-5 text-indigo-600" />
            告別桃機排隊地獄！台中清泉崗 (RMQ) 出發省時又省錢
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            住在台中、彰化、南投、苗栗與雲林的朋友，過去出國常常要清晨 4 點爬起來，拖著大行李趕統聯、和欣或花大錢搭高鐵北上桃園機場。算一算高鐵標準車廂來回高達 <strong>NT$ 1,400 ~ 2,960</strong>，再加上轉乘機場捷運、提早 3 小時抵達排安檢人龍，人還沒飛到日本就已經精疲力竭！
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            2026 年台中清泉崗機場 (RMQ) 迎來航線大爆發！星宇航空 (STARLUX) 重兵進駐設立第二基地，加上德威、大韓、香港快運與越捷齊聚，直飛日本<strong>高松、成田、沖繩</strong>、韓國<strong>仁川、釜山</strong>以及免簽熱點<strong>富國島</strong>。航廈精緻小巧、安檢通關平均只要 <strong>10~15 分鐘</strong>，真正實現「優雅出國」！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">免衝桃機省下</div>
              <div className="text-lg font-black text-emerald-600">NT$ 2,960</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">平均通關過檢</div>
              <div className="text-lg font-black text-black">約 10~15 分</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">特約停車場一日</div>
              <div className="text-lg font-black text-black">NT$ 150 起</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">含稅促銷參考價</div>
              <div className="text-lg font-black text-emerald-600">NT$ 5,800 起</div>
            </div>
          </div>
        </section>

        {/* 航線時刻與比價表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Ticket className="w-5 h-5 text-black" />
            2026 台中清泉崗 (RMQ) 國際定期航線全盤點
          </h3>
          <p className="text-sm text-gray-600">
            以下為目前台中清泉崗機場主要執飛的國際航線、執飛航空公司、行李額度與市場實測含稅參考價：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">目的地 / 機場</th>
                  <th className="p-3">航空公司</th>
                  <th className="p-3">每週班次</th>
                  <th className="p-3">手提 / 託運行李</th>
                  <th className="p-3">促銷含稅參考價</th>
                  <th className="p-3">優勢特色</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">日本高松 (TAK)</td>
                  <td className="p-3">星宇航空 (JX)</td>
                  <td className="p-3">每週 3~4 班</td>
                  <td className="p-3">手提 7kg / 託運 23kg</td>
                  <td className="p-3 font-bold text-emerald-600">NT$ 9,800 起</td>
                  <td className="p-3">四國直達、米其林栗林公園</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">日本沖繩 (OKA)</td>
                  <td className="p-3">台灣虎航 / 星宇包機</td>
                  <td className="p-3">每週 4 班</td>
                  <td className="p-3">手提 7kg / 視專案加購</td>
                  <td className="p-3 font-bold text-emerald-600">NT$ 5,800 起</td>
                  <td className="p-3">航程僅 1.5 小時，度假海島首選</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">韓國首爾仁川 (ICN)</td>
                  <td className="p-3">德威 (TW) / 大韓 (KE)</td>
                  <td className="p-3">天天直飛 (每日 1~2 班)</td>
                  <td className="p-3">手提 10kg / 託運 15~23kg</td>
                  <td className="p-3 font-bold text-emerald-600">NT$ 6,500 起</td>
                  <td className="p-3">午去傍晚回，時間帶極佳</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">韓國釜山金海 (PUS)</td>
                  <td className="p-3">德威航空 (TW)</td>
                  <td className="p-3">每週 3 班</td>
                  <td className="p-3">手提 10kg / 託運 15kg</td>
                  <td className="p-3 font-bold text-emerald-600">NT$ 5,900 起</td>
                  <td className="p-3">下機 20 分鐘進市區海雲台</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">越南富國島 (PQC)</td>
                  <td className="p-3">星宇航空 / 越捷</td>
                  <td className="p-3">每週 3 班</td>
                  <td className="p-3">依航司標準 (星宇含23kg)</td>
                  <td className="p-3 font-bold text-emerald-600">NT$ 8,800 起</td>
                  <td className="p-3">免簽證！海島度假大熱門</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">香港 (HKG) / 澳門 (MFM)</td>
                  <td className="p-3">香港快運 / 星宇航空</td>
                  <td className="p-3">天天多班</td>
                  <td className="p-3">手提 7kg / 可加購</td>
                  <td className="p-3 font-bold text-emerald-600">NT$ 4,200 起</td>
                  <td className="p-3">週末說走就走極速快閃</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 自駕停車與交通指南 */}
        <section className="bg-yellow-50 p-6 sketch-border space-y-4">
          <div className="sketch-badge -top-3 left-4 bg-yellow-500 text-black text-xs px-2 py-0.5 font-bold uppercase">
            自駕與大眾接駁
          </div>
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Car className="w-5 h-5 text-black" />
            清泉崗周邊停車一天只要 150 元？自駕與公車接駁攻略
          </h3>
          <p className="text-sm text-neutral-700">
            中部旅客出發清泉崗，最大優勢就是<strong>「自駕超近、停車極度便宜」</strong>！比起桃機一天動輒 300~500 元的停車費，清泉崗周邊有大量高 CP 值選擇：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs md:text-sm">
            <div className="bg-white p-3 border border-black sketch-border">
              <span className="font-bold text-indigo-800 block mb-1">1. 機場地下公有停車場</span>
              <p className="text-gray-600">
                每小時 NT$30，當日最高上限 NT$300。直通國內外航廈電梯，雨天不淋雨，適合短天數（2~3天）商務出差客。
              </p>
            </div>
            <div className="bg-white p-3 border border-black sketch-border">
              <span className="font-bold text-indigo-800 block mb-1">2. 中清路周邊特約停車場</span>
              <p className="text-gray-600">
                每日約 <strong>NT$ 120 ~ 150</strong>，多數附設專屬冷氣接駁車，車程 3 分鐘直接送達出境大廳門口，5 天省下上千元！
              </p>
            </div>
            <div className="bg-white p-3 border border-black sketch-border">
              <span className="font-bold text-indigo-800 block mb-1">3. 市區公車與幹線快捷</span>
              <p className="text-gray-600">
                搭乘 <strong>公車 302 號</strong> 從台中車站直達機場；或由台中高鐵站搭乘 <strong>156 號公車</strong>（約 40 分鐘直達），刷悠遊卡超方便。
              </p>
            </div>
          </div>
        </section>

        {/* 編輯避雷提醒 */}
        <section className="bg-white p-5 sketch-border border-l-4 border-l-amber-500 space-y-2">
          <div className="font-bold text-amber-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            黑白飛特派員出發前 3 大叮嚀
          </div>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li><strong>餐飲選擇較少</strong>：清泉崗國際航廈過管制區後的餐廳與餐飲店家不如桃機豐富，建議出發前在沙鹿或大雅市區先吃飽再前往。</li>
            <li><strong>外幣兌換與 SIM 卡</strong>：航廈設有台灣銀行提領外幣與電信櫃檯，但營業時間可能配合航班起降，深夜航班建議出發前備妥 eSIM 與外幣。</li>
            <li><strong>留意冬季側風</strong>：清泉崗地處大肚山台地，冬季東北季風偶有強風，起飛前可留意航空公司即時推播動態。</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'japan-preclearance-taiwan-airport-guide-2026',
    category: '必讀攻略',
    title: '【2026 日本入境事前審查全解】在桃機先按指紋！下機 5 分鐘絲滑入境免排隊：適用機場(仙台/高松/函館等)、預審櫃檯實測與免排隊秘技',
    author: '黑白飛特派團隊',
    readTime: '10 分鐘',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80',
    imageAlt: '台日入境事前審查制度，在台灣機場預先完成日本海關指紋與拍照，落地日本快速出關',
    excerpt: '落地日本不再枯等 2 小時！台日最新「入境事前審查 (Pre-clearance)」機制正式擴大實施，在台灣桃園機場登機前就能先行採集臉部生物特徵與指紋！實測抵達函館、仙台、高松、旭川等地方機場後，直接走專屬綠色通道「5 分鐘絲滑通關」！哪些航空公司與航線適用？桃機二航廈審查櫃檯走法、VJW 電子申報如何配合，與不能漏掉的 4 大注意要點！',
    badge: '2026新制',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-emerald-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            台日邊境通關重大革新
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-emerald-600" />
            在桃機先審查！下機 5 分鐘絲滑入境不再排隊排到哭
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            台灣旅客去日本旅遊最怕什麼？絕對是<strong>「落地日本後大排長龍 1~2 小時過海關」</strong>！尤其地方機場如果同時有兩班國際航班抵達，狹小的入國審查大廳往往被塞爆，推著嬰兒車或帶著長輩的家庭旅客更是苦不堪言。
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            為了解決通關瓶頸，台日兩國於 2026 年正式擴大<strong>「入境事前審查 (Pre-clearance)」</strong>！由日本出入國在留管理局派遣入境審查官常駐台灣桃園機場。旅客在台灣候機室等待登機時，就可以預先完成護照掃描、人臉拍照與指紋建檔。飛機一降落日本，立刻享有<strong>專屬綠色快速通道</strong>，實測 5 分鐘直達行李轉盤！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">落地通關時間</div>
              <div className="text-lg font-black text-emerald-600">縮短至 5 分鐘</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">桃機預審耗時</div>
              <div className="text-lg font-black text-black">僅約 2~3 分鐘</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">合作航點機場</div>
              <div className="text-lg font-black text-black">函館/仙台/高松等</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">手續手續費</div>
              <div className="text-lg font-black text-emerald-600">完全免費 (NT$0)</div>
            </div>
          </div>
        </section>

        {/* 適用航點與航班 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Plane className="w-5 h-5 text-black" />
            2026 最新適用日本機場與指定直飛航班
          </h3>
          <p className="text-sm text-gray-600">
            目前「台日入境事前審查」優先於日本各地方熱門觀光機場推行（成田與羽田等大型樞紐因旅客流量龐大另有專門自動通關系統，未列入此專案）：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">日本目的地機場</th>
                  <th className="p-3">執飛航空公司</th>
                  <th className="p-3">代表航班號</th>
                  <th className="p-3">桃機候機航廈</th>
                  <th className="p-3">落地入境省時效果</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">北海道 函館 (HKD)</td>
                  <td className="p-3">台灣虎航 / 長榮航空</td>
                  <td className="p-3">IT236 / BR138</td>
                  <td className="p-3">第一 / 第二航廈</td>
                  <td className="p-3 text-emerald-600 font-bold">省下約 50~70 分鐘</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">東北 仙台 (SDJ)</td>
                  <td className="p-3">星宇航空 / 長榮 / 虎航</td>
                  <td className="p-3">JX862 / BR118 / IT254</td>
                  <td className="p-3">第一 / 第二航廈</td>
                  <td className="p-3 text-emerald-600 font-bold">省下約 60~80 分鐘</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">四國 高松 (TAK)</td>
                  <td className="p-3">中華航空 / 星宇航空</td>
                  <td className="p-3">CI178 / JX包機</td>
                  <td className="p-3">第二航廈</td>
                  <td className="p-3 text-emerald-600 font-bold">省下約 45~60 分鐘</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">北海道 旭川 (AKJ)</td>
                  <td className="p-3">台灣虎航 (IT)</td>
                  <td className="p-3">IT238</td>
                  <td className="p-3">第一航廈</td>
                  <td className="p-3 text-emerald-600 font-bold">省下約 50 分鐘</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-indigo-900">東北 福島 (FKS) / 秋田 (AXT)</td>
                  <td className="p-3">台灣虎航包機 / 定期加班</td>
                  <td className="p-3">IT 包機專班</td>
                  <td className="p-3">第一航廈</td>
                  <td className="p-3 text-emerald-600 font-bold">省下約 40 分鐘</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 桃機 5 步驟流程 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <QrCode className="w-5 h-5 text-indigo-600" />
            桃機現場 Step-by-Step 操作流程實測
          </h3>
          <p className="text-sm text-gray-600">
            不用額外填寫繁雜申請書，只要跟著以下 5 個步驟，在台灣登機門就能輕鬆搞定：
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <div>
                <strong>正常辦理航空公司報到與行李託運</strong>
                <p className="text-gray-600 text-xs mt-0.5">前往桃機航空公司櫃檯領取登機證並交運大件行李，此步驟與平時出國完全相同。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <div>
                <strong>通過台灣安全檢查與出境證照查驗 (e-Gate)</strong>
                <p className="text-gray-600 text-xs mt-0.5">進入管制區後，走第三代 e-Gate 快速通關出境。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <div>
                <strong>抵達指定登機門，找到「日本入境事前審查專用櫃檯」</strong>
                <p className="text-gray-600 text-xs mt-0.5">在登機前約 1 小時，登機口附近會設立專屬審查機台與日方審查人員。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 border border-black">
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">4</span>
              <div>
                <strong>核驗護照、面部拍照與按壓雙手指紋（耗時 2 分鐘）</strong>
                <p className="text-gray-600 text-xs mt-0.5">出示護照與登機證，完成生物特徵採集，審查官會在登機證上加蓋確認章或黏貼專用識別標籤貼紙。</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-emerald-50 border border-emerald-600">
              <span className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0">5</span>
              <div>
                <strong className="text-emerald-900">抵達日本：走專屬綠色快速通道，秒速出關！</strong>
                <p className="text-emerald-800 text-xs mt-0.5">下機後不需排入一般外國人長龍，持標籤直接走「事前審查通道」，日本審查官僅需 10 秒核對面部即放行，直奔提領行李！</p>
              </div>
            </div>
          </div>
        </section>

        {/* 避坑注意事項 */}
        <section className="bg-yellow-50 p-5 sketch-border space-y-3">
          <h4 className="font-bold text-black flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            出發前必知 4 大常見疑問與注意事項
          </h4>
          <ul className="list-disc pl-5 text-xs md:text-sm text-neutral-700 space-y-1.5">
            <li><strong>未滿 12 歲兒童可以走事前審查嗎？</strong>：依日本入管法規，未滿 12 歲兒童免採集指紋，同行孩童可由已完成事前審查的家長陪同，走專屬通道快速確認護照後一同通關。</li>
            <li><strong>還需要填寫 Visit Japan Web (VJW) 嗎？</strong>：<strong>務必照常填寫！</strong>日本稅關申報（攜帶物品電子申報）與健康申報仍以 VJW 的 QR Code 為主，審查官核對時亦能加速確認住宿地點。</li>
            <li><strong>適用簽證身分限制</strong>：僅適用持有台灣有效護照、且赴日從事「短期滯在（90天以內觀光、商務訪問、探親）」的免簽旅客；若是工作簽、打工度假簽或留學簽證者，仍須至日本境內一般審查櫃檯開卡建檔。</li>
            <li><strong>登機門前截止時間</strong>：日方審查官於起飛前 30 分鐘通常會結束預審作業以進行資料封包傳輸，建議旅客抵達登機門後「先辦預審、再逛免稅店或裝水」。</li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'lcc-gate-baggage-duty-free-penalty-guide-2026',
    category: '行李圖解',
    title: '【2026 廉航登機門突襲秤重避雷】免稅店伴手禮算一件？台灣虎航/樂桃/酷航 Gate 抓超重罰 $2,000！免稅提袋合併秤重魔鬼細節與安全過關 4 大對策',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1553531384-cc64ac80f931?w=800&q=80',
    imageAlt: '機場候機室免稅店提袋與隨身行李登機門秤重查驗，廉航超重罰款避雷實測',
    excerpt: '以為過安檢就安全了？回程在成田、關西、仁川登機門前買爆免稅店，結果在登機口（Boarding Gate）被地勤地毯式攔查！台灣虎航、樂桃、酷航、越捷最新抓超重規定：免稅品提袋一律計入「隨身行李件數（限 2 件）」且「總重合併不得超過 7kg」！超重當場刷卡繳納 NT$1,800~2,500 登機門託運罰款。資深背包客傳授摺疊收納法、重物上身術與免稅分袋避坑指南！',
    badge: '防罰必讀',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        {/* 頂部速報 */}
        <section className="bg-red-50 p-6 sketch-border relative border-l-4 border-l-red-600">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            登機門突擊血淚慘劇
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2 text-red-950">
            <ShieldAlert className="w-5 h-5 text-red-600" />
            買完免稅店在登機口被罰兩千？2026 廉航登機門抓超重真相大公開
          </h2>
          <p className="text-sm text-neutral-700 mb-4">
            「在關西機場免稅店買了生巧克力、東京芭娜娜跟幾盒餅乾，地勤在登機門前拿出磅秤，把我的後背包跟兩袋免稅店提袋放上去——<strong>總重 8.2 公斤，當場被罰 NT$ 1,850 補託運！</strong>」這不是都市傳說，而是每週都在日本成田、關西、沖繩與韓國仁川機場上演的真實慘劇！
          </p>
          <p className="text-sm text-neutral-700 mb-4">
            很多旅客誤以為「只要通過安檢，候機室免稅店買的東西就不算行李」。錯！各大廉價航空在國際運送條款中寫得清清楚楚：<strong>「進入機艙的所有隨身物品（包括機場免稅店提袋）合計不得超過 2 件，總重量上限為 7 公斤（酷航為 10 公斤）」</strong>。只要超出，登機門地勤絕對嚴格開罰！
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">隨身件數嚴格限制</div>
              <div className="text-lg font-black text-red-600">最多 2 件 (含免稅)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">手提總重量上限</div>
              <div className="text-lg font-black text-black">嚴格 7.0 公斤</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">登機門現場罰款</div>
              <div className="text-lg font-black text-red-600">NT$ 1,800 ~ 2,500</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">最常突襲機場</div>
              <div className="text-lg font-black text-black">成田T3 / 關西T2 / 仁川</div>
            </div>
          </div>
        </section>

        {/* 航司登機門檢驗尺度比評表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Scale className="w-5 h-5 text-black" />
            2026 主要廉航「登機口 (Gate) 稽查嚴格度」大評比
          </h3>
          <p className="text-sm text-gray-600">
            地勤人員在登機口撕登機證前，會以目測件數、手提秤抽驗或設置鐵架進行攔檢。以下為各大廉航實測取締強度：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">航空公司</th>
                  <th className="p-3">免費隨身限制</th>
                  <th className="p-3">免稅袋計算規則</th>
                  <th className="p-3">登機門稽查手段</th>
                  <th className="p-3">超重罰款標準 (現場刷卡)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-amber-900">台灣虎航 (Tigerair Taiwan)</td>
                  <td className="p-3 font-bold text-red-600">2 件合計 7kg</td>
                  <td className="p-3">計入件數與總重量</td>
                  <td className="p-3">逐一檢視隨身行李標籤，無標籤或超過 2 袋直接秤重</td>
                  <td className="p-3 font-bold text-red-600">每件加收 NT$ 1,800 ~ 2,000</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-pink-900">樂桃航空 (Peach Aviation)</td>
                  <td className="p-3 font-bold text-red-600">2 件合計 7kg</td>
                  <td className="p-3">嚴格計入總重</td>
                  <td className="p-3">關西 T2 登機長廊必設電子地磅，7.1kg 即被擋下</td>
                  <td className="p-3 font-bold text-red-600">現場收託運費約 JPY 4,500 起</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-yellow-900">酷航 (Scoot)</td>
                  <td className="p-3 font-bold text-emerald-600">2 件合計 10kg</td>
                  <td className="p-3">計入件數</td>
                  <td className="p-3">主要抓行李體積過大塞不進鐵架者，件數第 3 件攔截</td>
                  <td className="p-3 font-bold text-red-600">現場收 SGD 70 ~ 80 (約 NT$ 1,700+)</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold text-red-900">越捷航空 (VietJet)</td>
                  <td className="p-3 font-bold text-red-600">1 件大(7kg)+1 件小</td>
                  <td className="p-3">嚴格計入</td>
                  <td className="p-3">越南返台登機門前常設手提秤突襲，超重即扣留補收</td>
                  <td className="p-3 font-bold text-red-600">現場收費約 USD 45 ~ 60</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 大隱形增重地雷 */}
        <section className="bg-yellow-50 p-6 sketch-border space-y-4">
          <div className="sketch-badge -top-3 left-4 bg-yellow-500 text-black text-xs px-2 py-0.5 font-bold uppercase">
            免稅店隱形增重陷阱
          </div>
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Luggage className="w-5 h-5 text-black" />
            買得很開心？這 4 樣免稅伴手禮是讓你「瞬間超重」的元凶
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
            <div className="bg-white p-4 border border-black sketch-border space-y-1">
              <span className="font-bold text-red-700 block text-base">地雷 1：日本酒、梅酒、獺祭清酒</span>
              <p className="text-gray-600">
                一瓶 720ml 的清酒，液體重量 720g，加上厚重的<strong>玻璃酒瓶與木盒/紙盒包裝，單瓶重量直逼 1.4 ~ 1.6 公斤</strong>！買個兩瓶就佔掉手提額度的一半！
              </p>
            </div>
            <div className="bg-white p-4 border border-black sketch-border space-y-1">
              <span className="font-bold text-red-700 block text-base">地雷 2：鐵盒裝餅乾與大型保冷袋</span>
              <p className="text-gray-600">
                很多人愛買白色戀人鐵盒、Royce 生巧克力（附保冷袋與凝膠保冷劑）。金屬外盒與凝膠重量極重，兩三盒下肚磅秤指針瞬間飆高 1 公斤。
              </p>
            </div>
            <div className="bg-white p-4 border border-black sketch-border space-y-1">
              <span className="font-bold text-red-700 block text-base">地雷 3：化妝水、大容量洗面乳與洗髮精</span>
              <p className="text-gray-600">
                過海關後在免稅店補貨專櫃保養品，500ml 健水或精華液成箱掃貨，液體 1ml = 1g，加上厚玻璃瓶，提在手裡輕飄飄、放到磅秤上直接爆表。
              </p>
            </div>
            <div className="bg-white p-4 border border-black sketch-border space-y-1">
              <span className="font-bold text-red-700 block text-base">地雷 4：手上提著「第三個、第四個提袋」</span>
              <p className="text-gray-600">
                「隨身後背包 1 個 + 隨身小斜背包 1 個 + 免稅店大紙袋 1 個 + 伴手禮小塑膠袋 1 個」= <strong>總共 4 件！</strong>在登機口立刻被地勤鎖定要求整併或罰款。
              </p>
            </div>
          </div>
        </section>

        {/* 4 大安全脫困技巧 */}
        <section className="bg-white p-6 sketch-border space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            老背包客傳授：登機門 4 大安全過關防罰技巧
          </h3>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-gray-50 border border-black">
              <strong className="text-black">技巧 1：備妥「超輕量折疊尼龍旅行大袋（托特包）」進行整併</strong>
              <p className="text-gray-600 text-xs mt-1">
                隨身折疊在背包裡。在免稅店結帳後，將隨身斜背包與所有免稅店提袋<strong>「通通塞進同一個托特包」</strong>！這樣全身上下就只有「後背包 1 件 + 托特包 1 件」，外觀完全符合 2 件標準，絕不引起地勤注意。
              </p>
            </div>
            <div className="p-3 bg-gray-50 border border-black">
              <strong className="text-black">技巧 2：重物上身穿戴法（身上穿的衣物不算重量！）</strong>
              <p className="text-gray-600 text-xs mt-1">
                國際航空規定「穿在旅客身上的衣服不計入隨身行李重量」。若在登機門前自測稍微超重（例如 7.4kg），立刻把最厚的羽絨外套、長大衣穿在身上，將相機、厚重行動電源放進外套大口袋，或把大型全罩式耳機掛在脖子上，瞬間減輕 1~1.5kg！
              </p>
            </div>
            <div className="p-3 bg-gray-50 border border-black">
              <strong className="text-black">技巧 3：登機前 15 分鐘拿出「便攜手提電子秤」自檢</strong>
              <p className="text-gray-600 text-xs mt-1">
                出國隨身放一個僅 80g 的電子行李秤，在免稅店購物結帳前先量測背包殘餘重量；結帳後再提秤量一次。若總重落在 6.8kg 即可安心登機，若達 7.5kg 馬上啟動衣物轉移，絕不抱持僥倖心理！
              </p>
            </div>
            <div className="p-3 bg-gray-50 border border-black">
              <strong className="text-black">技巧 4：如果真買太多超重，能在登機門臨時加購託運嗎？</strong>
              <p className="text-gray-600 text-xs mt-1">
                在登機門（Gate）補託運是<strong>「罰款價格（NT$1,800~2,500）」</strong>，且行李直接送機艙底層。若你在辦理登機報到（Check-in）前就發現行李超重，透過官網/App 加購託運行李只要幾百元台幣，成本足足省下 70%！
              </p>
            </div>
          </div>
        </section>
      </div>
    ),
  },
  {
    id: 'kaohsiung-khh-seoul-direct-flights-guide-2026',
    category: '必讀攻略',
    title: '【2026 高雄飛首爾直飛指南】小港出發仁川/金浦直飛航班時刻表、廉航與傳統航空機票比價與小資省錢避坑',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=800&q=80',
    imageAlt: '韓國首爾東大門與市區夜景，小港出發直飛首爾仁川與金浦機場',
    excerpt: '住南部何必專程北上跑桃園？高雄小港機場 (KHH) 直飛首爾仁川 (ICN) 與金浦 (GMP) 航班大爆發！德威航空、濟州航空、華航與長榮最新直飛航班時刻表、票價淡旺季波段（NT,500~7,500）、金浦 15 分鐘進弘大優勢、高捷末班車接駁與免稅行李避坑實測！',
    badge: '南部首選',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-black text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            南部旅客直飛首爾大崛起
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Plane className="w-5 h-5 text-indigo-600" />
            不用再跑桃園！小港出發首爾省錢又省時
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            南台灣朋友過去常常為了飛韓國，必須先搭高鐵北上桃園機場。但你知道嗎？從左營搭高鐵到桃園來回標準車廂要花 <strong>NT,660</strong>，再加上機場捷運來回 <strong>NT00</strong>，人還沒出國就先噴掉近三千元，外加單程 2 小時車程與扛行李轉乘的疲憊！
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            2026 年起，高雄小港機場 (KHH) 飛首爾的航班班次大幅加密，除了飛仁川 (ICN) 之外，還有極受自由行老手喜愛的<strong>金浦機場 (GMP) 直飛航線</strong>，下機搭地鐵 15 分鐘直達弘大商圈，連跨國交通時間都徹底壓縮！
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">省下高鐵機捷</div>
              <div className="text-lg font-black text-emerald-600">NT$ 2,960</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">小港直飛航程</div>
              <div className="text-lg font-black text-black">約 2 小時 55 分</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">金浦進弘大車程</div>
              <div className="text-lg font-black text-black">約 15 分鐘</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">淡季促銷搶票價</div>
              <div className="text-lg font-black text-emerald-600">NT$ 4,500 起</div>
            </div>
          </div>
        </section>

        {/* 航司與航班時刻比價表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Ticket className="w-5 h-5 text-black" />
            2026 高雄 (KHH) 直飛首爾執飛航司全盤點
          </h3>
          <p className="text-sm text-gray-600">
            目前執飛高雄-首爾航線的主要有兩家韓國廉航（德威航空、濟州航空）與兩家台灣國籍傳統航空（華航、長榮）。下表為目前班次特性與免費行李額度對照：
          </p>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">航空公司</th>
                  <th className="p-3">抵達機場</th>
                  <th className="p-3">平均班次時段</th>
                  <th className="p-3">手提行李</th>
                  <th className="p-3">免費託運行李</th>
                  <th className="p-3">淡季促銷參考價</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">德威航空 (T'way)</td>
                  <td className="p-3">金浦 (GMP) / 仁川 (ICN)</td>
                  <td className="p-3">午去午回 / 午去晚回</td>
                  <td className="p-3">10 kg (嚴格)</td>
                  <td className="p-3">促銷票無 / 一般票 15 kg</td>
                  <td className="p-3 font-bold text-emerald-700">NT$ 4,600 ~ 6,500</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">濟州航空 (Jeju Air)</td>
                  <td className="p-3">金浦 (GMP) / 仁川 (ICN)</td>
                  <td className="p-3">下午去傍晚回</td>
                  <td className="p-3">10 kg (件數限制)</td>
                  <td className="p-3">促銷票無 / 標配 15 kg</td>
                  <td className="p-3 font-bold text-emerald-700">NT$ 4,800 ~ 6,800</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">中華航空 (CI)</td>
                  <td className="p-3">仁川 (ICN)</td>
                  <td className="p-3">早去午回 (早鳥時段)</td>
                  <td className="p-3">7 kg</td>
                  <td className="p-3">含 1 件 23 kg + 供餐</td>
                  <td className="p-3 font-bold text-gray-800">NT$ 8,800 ~ 11,500</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">長榮航空 (BR)</td>
                  <td className="p-3">仁川 (ICN)</td>
                  <td className="p-3">早去午回</td>
                  <td className="p-3">7 kg</td>
                  <td className="p-3">含 1 件 23 kg + 供餐</td>
                  <td className="p-3 font-bold text-gray-800">NT$ 9,200 ~ 12,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 仁川 vs 金浦機場分析 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Building className="w-5 h-5 text-indigo-600" />
            仁川 (ICN) vs 金浦 (GMP)：南部人該選哪一個？
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="sketch-border p-5 bg-white border-2 border-black space-y-2">
              <div className="inline-block bg-yellow-300 text-black text-xs font-bold px-2 py-0.5 sketch-border">
                首爾老手激推
              </div>
              <h4 className="text-lg font-black">金浦機場 (GMP)：地鐵 15 分鐘直達弘大</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                金浦是首爾舊機場，距離市中心極近！搭乘機場鐵路普通列車，僅需 3 站約 15 分鐘就能抵達年輕人最愛的弘大入口站；若前往明洞或東大門搭 5 號線地鐵也僅需 30~40 分鐘。免去仁川進市區動輒 1 小時車程與高昂車資，回程當天退房還能多逛 2 個小時！
              </p>
            </div>

            <div className="sketch-border p-5 bg-white border-2 border-black space-y-2">
              <div className="inline-block bg-gray-200 text-black text-xs font-bold px-2 py-0.5 sketch-border">
                免稅購物大本營
              </div>
              <h4 className="text-lg font-black">仁川機場 (ICN)：航班多、免稅店最好逛</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                仁川機場是世界頂級樞紐機場，華航與長榮均降落於此。優點是免稅店規模巨大、韓際新世界與樂天免稅取貨中心齊全、且 AREX 直達車 43 分鐘直達首爾站。如果你出發日是旺季且需要大量退稅提貨，仁川依然是極具穩定度的選擇。
              </p>
            </div>
          </div>
        </section>

        {/* 小港出發交通與通關避坑 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Train className="w-5 h-5 text-emerald-600" />
            高雄小港機場出發：實務報到與捷運末班車避坑
          </h3>
          <div className="bg-yellow-50 p-5 sketch-border border border-amber-300 space-y-3 text-sm text-gray-800">
            <div className="font-bold text-amber-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-700" />
              避雷提醒 1：高捷小港站首末班車銜接時間
            </div>
            <p>
              高雄捷運紅線小港站首班車為清晨 <strong>05:55</strong>，末班車抵達小港站約為夜間 <strong>00:30</strong>。若搭乘回程較晚降落的航班，務必注意出關行李提領時間，若超過半夜 12 點半，需預留計程車接駁預算。
            </p>
            <div className="font-bold text-amber-900 flex items-center gap-2 pt-2 border-t border-amber-200">
              <Sparkles className="w-5 h-5 text-amber-700" />
              避雷提醒 2：德威航空與濟州航空的手提行李規範
            </div>
            <p>
              韓系廉航手提行李上限通常為 <strong>10 公斤</strong>（比台日系廉航的 7kg 寬鬆），但尺寸規定嚴格為 <strong>55 x 40 x 20 公分</strong> 內（含輪子與把手），且每人僅限攜帶 1 件登機箱 ＋ 1 件個人小型隨身包。回程在首爾機場若手提泡麵、彩妝過多，會被地勤強制要求在登機門加購託運！
            </p>
          </div>
        </section>

        {/* 常見問題 FAQ */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-black" />
            常見問答（FAQ）
          </h3>
          <div className="space-y-3 text-sm">
            <details className="bg-white p-4 sketch-border border border-black cursor-pointer group">
              <summary className="font-bold flex items-center justify-between text-base">
                <span>Q1：高雄飛首爾機票何時買最便宜？有推薦的搶票日嗎？</span>
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">
                最佳購票黃金期為<strong>出發前 35 到 60 天</strong>。德威航空與濟州航空常於每個月的第二週或每週二下午釋放早鳥折扣代碼；淡季（3月、5月、9月、11月）容易搶到 NT,000 以內的含稅價，但暑假、過年與清明連假則需至少提早 3 個月鎖定。
              </p>
            </details>

            <details className="bg-white p-4 sketch-border border border-black cursor-pointer group">
              <summary className="font-bold flex items-center justify-between text-base">
                <span>Q2：德威航空高雄飛金浦需要填寫 Q-Code 或入境卡嗎？</span>
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">
                台灣護照入境韓國享 90 天免簽（目前持台灣護照入境免申請 K-ETA 延長實施中），機上空服員會發放黃色「入境申報卡」與「海關申報卡」，持黑筆填妥即可。Q-Code（健康申報）目前若無特殊症狀已非強制填寫，下機通關通常 15~25 分鐘極為迅速。
              </p>
            </details>
          </div>
        </section>
      </div>
    )
  },
  {
    id: 'redeye-flights-baggage-rules-comparison-2026',
    category: '行李圖解',
    title: '【2026 廉價航空紅眼班機行李限制與比價】半夜搭機地勤抓更嚴？台灣虎航/樂桃/酷航/濟州紅眼航班行李鐵架秤重、超重罰款與免稅品袋避雷實測',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=800&q=80',
    imageAlt: '機場停機坪與凌晨紅眼航班廉航登機門手提行李秤重排隊人潮',
    excerpt: '買了半夜 02:00 起飛的廉航紅眼機票省下 NT,000，卻在登機門被抓手提超重罰 NT,800？實測揭露深夜地勤執勤嚴格度、手提 7kg 鐵架規格量測（輪子把手算不算）、免稅店大紙袋合併計算潛規則、四大廉航紅眼行李費率對比與深夜通關自救指南！',
    badge: '避坑必讀',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-red-600 text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026 廉航紅眼實測魔鬼細節
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Scale className="w-5 h-5 text-red-600" />
            半夜地勤抓更嚴？紅眼班機手提行李的殘酷真相
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            許多旅人為了多玩一整天、省一晚日韓飯店錢，專門挑選半夜 <strong>01:00 ~ 04:30</strong> 起飛的紅眼班機（如台灣虎航飛羽田 IT216、樂桃飛羽田 MM860、酷航飛成田 TR898）。但很多人不知道：<strong>半夜的廉航登機門，地勤攔查行李秤重的頻率往往比白天還要嚴格！</strong>
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            原因很簡單：深夜時段航廈其他航班少，候機室安檢與地勤人手相對集中，加上紅眼航班幾乎全機客滿、機上行李架空間極為緊繃。地勤為了防止頭頂行李架過載延誤起飛，會在登機門前推著移動式磅秤與測量鐵架，逐一抽查乘客的登機箱與免稅店紙袋！
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">登機門現場罰金</div>
              <div className="text-lg font-black text-red-600">NT$ 1,500 ~ 2,200</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">虎航/樂桃手提限制</div>
              <div className="text-lg font-black text-black">7 kg (限 2 件)</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">免稅店紙袋規則</div>
              <div className="text-lg font-black text-amber-600">合併計算重量</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">輪子凸出算超標</div>
              <div className="text-lg font-black text-red-600">塞不進鐵架即罰</div>
            </div>
          </div>
        </section>

        {/* 四大廉航紅眼行李規則與費率比較表 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Luggage className="w-5 h-5 text-black" />
            四大熱門紅眼廉航行李限制與罰款標準對照
          </h3>
          <div className="overflow-x-auto sketch-border bg-white p-1">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-100 border-b-2 border-black font-bold">
                <tr>
                  <th className="p-3">廉價航空</th>
                  <th className="p-3">代表性紅眼航班</th>
                  <th className="p-3">免費手提上限</th>
                  <th className="p-3">尺寸限制 (含輪把)</th>
                  <th className="p-3">預購託運 20kg</th>
                  <th className="p-3">登機門超重現場罰款</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">台灣虎航 (Tigerair)</td>
                  <td className="p-3">TPE-HND (00:10)<br/>TPE-KIX (02:30)</td>
                  <td className="p-3 text-red-600 font-bold">7 kg（合計2件）</td>
                  <td className="p-3">54 x 38 x 23 cm</td>
                  <td className="p-3">約 NT$ 950 ~ 1,200</td>
                  <td className="p-3 font-bold text-red-600">NT$ 1,800 / 件</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">樂桃航空 (Peach)</td>
                  <td className="p-3">TPE-HND (02:15)<br/>TPE-KIX (03:00)</td>
                  <td className="p-3 text-red-600 font-bold">7 kg（合計2件）</td>
                  <td className="p-3">三邊合計 115 cm 內</td>
                  <td className="p-3">約 NT$ 1,000 / 20kg</td>
                  <td className="p-3 font-bold text-red-600">約 NT$ 1,500 ~ 1,800</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">酷航 (Scoot)</td>
                  <td className="p-3">TPE-NRT (06:40 清晨)</td>
                  <td className="p-3 text-emerald-700 font-bold">10 kg（合計2件）</td>
                  <td className="p-3">54 x 38 x 23 cm</td>
                  <td className="p-3">約 NT$ 1,150 ~ 1,400</td>
                  <td className="p-3 font-bold text-red-600">NT$ 1,900 起</td>
                </tr>
                <tr className="hover:bg-yellow-50/50">
                  <td className="p-3 font-bold">濟州航空 (Jeju Air)</td>
                  <td className="p-3">TPE-ICN (02:50)</td>
                  <td className="p-3 text-emerald-700 font-bold">10 kg（限1件+1小包）</td>
                  <td className="p-3">三邊合計 115 cm 內</td>
                  <td className="p-3">約 NT$ 1,100 / 15kg</td>
                  <td className="p-3 font-bold text-red-600">約 NT$ 2,000 / 100,000韓元</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 三大登機門被罰雷區 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            紅眼班機乘客最常被開罰的三大「致命雷區」
          </h3>
          <div className="space-y-3">
            <div className="p-4 bg-white sketch-border border-2 border-black space-y-1.5">
              <div className="font-bold text-black flex items-center gap-2">
                <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">雷區 1</span>
                登機箱輪子或把手凸出鐵架外 1 公分
              </div>
              <p className="text-xs md:text-sm text-gray-600">
                很多旅人買的「20 吋登機箱」，如果輪子是不可拆卸的外凸雙輪或側面有加厚防撞腳釘，塞進地勤的鐵架量具時會卡住。<strong>在廉航規定中：塞不平就算超標！</strong>一旦被判定超出尺寸，必須當場強制託運並繳納登機門手續費。
              </p>
            </div>

            <div className="p-4 bg-white sketch-border border-2 border-black space-y-1.5">
              <div className="font-bold text-black flex items-center gap-2">
                <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">雷區 2</span>
                出境後在免稅店買的超大紙袋，算不算一件手提？
              </div>
              <p className="text-xs md:text-sm text-gray-600">
                <strong>答案是：百分之百算進件數與總重量！</strong>很多人以為過了海關安檢後，在機場免稅店買的白色戀人、Royce生巧克力、化妝品紙袋可以隨便拿。但廉航登機門地勤會要求「登機箱 ＋ 隨身後背包 ＋ 免稅紙袋」總共只能有 2 件且總重必須在 7kg 內。若變成 3 件，地勤會直接要求塞入登機箱，塞不下就開罰！
              </p>
            </div>

            <div className="p-4 bg-white sketch-border border-2 border-black space-y-1.5">
              <div className="font-bold text-black flex items-center gap-2">
                <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">雷區 3</span>
                深夜同行友人行李「無法互補平均計算」
              </div>
              <p className="text-xs md:text-sm text-gray-600">
                在手提行李部分，廉航是「嚴格認人頭計算」，無法像托運行李那樣併件合併重量！若你的登機箱 8.2 kg、朋友的只有 4 kg，你的登機箱依然算超重 1.2 kg，必須當場開箱移轉物品，否則無法上機。
              </p>
            </div>
          </div>
        </section>

        {/* 紅眼自救省錢黃金技巧 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            紅眼航班手提過關自救技巧：小資聰明 3 招
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-xs md:text-sm">
            <div className="sketch-border p-4 bg-white border border-black space-y-2">
              <div className="font-bold text-black flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                1. 洋蔥穿法穿在身上
              </div>
              <p className="text-gray-600">
                重磅外套、厚針織衫、大圍巾與厚球鞋直接穿戴在身上走過登機門，過關後上機再脫下放置腿上，輕鬆省下 1.5~2 公斤重量！
              </p>
            </div>

            <div className="sketch-border p-4 bg-white border border-black space-y-2">
              <div className="font-bold text-black flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                2. 行李秤隨身自備防突襲
              </div>
              <p className="text-gray-600">
                千萬不要賭運氣！在旅館出發前或出境免稅店買完當下，花 3 秒用便攜手提行李秤秤一下，只要維持在 6.7 kg 以下就能坦蕩通關。
              </p>
            </div>

            <div className="sketch-border p-4 bg-white border border-black space-y-2">
              <div className="font-bold text-black flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                3. 出發前 48 小時提早加購
              </div>
              <p className="text-gray-600">
                如果估算會買很多液體（化妝水、清酒、布丁），千萬不要拖到登機門被罰 ,800，出發前 48 小時上官網加購託運通常只要半價約 50。
              </p>
            </div>
          </div>
        </section>
      </div>
    )
  },
  {
    id: 'how-to-buy-cheapest-tokyo-flights-guide-2026',
    category: '必讀攻略',
    title: '【2026 東京自由行機票怎麼買最便宜】避開天價機票！出發前幾天買最省？週二放票規律、成田 vs 羽田交通隱形成本與傳統航空超值買法全解析',
    author: '黑白飛特派團隊',
    readTime: '14 分鐘',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80',
    imageAlt: '日本東京鐵塔與繁華市景，2026 自由行購買便宜機票全攻略',
    excerpt: '飛東京機票價格天天像雲霄飛車？揭開航空定價演算法！實測出發前 54 天至 70 天搶票黃金定律、週二週三下午放票黑客時段、成田 (NRT) vs 羽田 (HND) 隱形交通成本（NT,100 機場快線車資精算），以及廉航加上 20kg 行李後為何可能比華航/長榮促銷票更貴的殘酷真相！',
    badge: '機票黑客',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-black text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026 航司定價演算法大拆解
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            買東京機票不能只看表面標價：精準買在黃金低點
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            東京是台灣旅客出國首選，但機票價格從淡季的 <strong>NT$ 6,500</strong> 到旺季動輒飆破 <strong>NT$ 22,000</strong>，價差高達三倍以上！很多人以為「越早訂越便宜」，於是一年前就衝動下單，結果出發前兩個月航司大促銷直接被當盤子；也有人等到出發前兩週才買，結果只剩天價票可選。
          </p>
          <p className="text-sm text-neutral-600 mb-4">
            根據航司收益管理系統（Yield Management）與過去 3 年大數據，飛東京機票有極為嚴格的「放票波段」與「放庫存規律」。只要掌握黃金時間點與降落機場的真實總成本，每張機票至少能省下 NT,000 以上！
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mt-4">
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">黃金搶票時機</div>
              <div className="text-lg font-black text-emerald-600">出發前 54~70 天</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">每週放票低價日</div>
              <div className="text-lg font-black text-black">週二下午 ~ 週三</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">成田進市區隱形成本</div>
              <div className="text-lg font-black text-amber-600">來回約 NT$ 1,150</div>
            </div>
            <div className="bg-white p-3 sketch-border border border-black">
              <div className="text-xs text-gray-500 font-bold">合理入手目標價</div>
              <div className="text-lg font-black text-emerald-600">NT$ 6,800 ~ 8,500</div>
            </div>
          </div>
        </section>

        {/* 買東京便宜機票的五大黃金鐵律 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Coins className="w-5 h-5 text-black" />
            買東京便宜機票的 5 大「黑客法則」
          </h3>
          <div className="space-y-3">
            <div className="p-4 bg-white sketch-border border-2 border-black space-y-1.5">
              <div className="font-bold text-black text-base flex items-center gap-2">
                <span className="bg-black text-white text-xs px-2 py-0.5 rounded-xs">法則 1</span>
                「黃金 54 天至 70 天」定律：不要過早也不要過晚
              </div>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                航空公司通常在起飛前 2~3 個月開始檢視全機訂位率。若訂位未達 65%，收益管理系統會自動解鎖較低艙等（如廉航的促銷 Fare Bucket 或傳統航空的 V/K 艙）。因此，非寒暑假與春節連假的常態旅遊，<strong>出發前約 7 週至 10 週</strong>是平均票價最划算的甜蜜點。
              </p>
            </div>

            <div className="p-4 bg-white sketch-border border-2 border-black space-y-1.5">
              <div className="font-bold text-black text-base flex items-center gap-2">
                <span className="bg-black text-white text-xs px-2 py-0.5 rounded-xs">法則 2</span>
                週二下午、週三上午搶票，避開週五與週末天價
              </div>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                台灣虎航、樂桃、酷航與日系航司的促銷活動通常在<strong>週二至週四之間開跑</strong>（例如台灣虎航常見的 Payday 促銷與週四樂桃促銷）。此外，許多旅客在週五下班後或週末才開電腦搜尋機票，演算法偵測到搜尋流量激增會自動調高價格！若想比價，請挑平日白天上班時間查詢。
              </p>
            </div>

            <div className="p-4 bg-white sketch-border border-2 border-black space-y-1.5">
              <div className="font-bold text-black text-base flex items-center gap-2">
                <span className="bg-black text-white text-xs px-2 py-0.5 rounded-xs">法則 3</span>
                算準成田 (NRT) vs 羽田 (HND) 的「真實隱形開銷」
              </div>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                買機票不能只比票面數字！從成田機場進東京市區（如上野、新宿），搭乘 Skyliner 或成田特快 N'EX 來回車票約需 <strong>NT$ 1,100 ~ 1,300</strong>，單程耗時 50~70 分鐘；而羽田機場搭京急線或單軌電車進品川/濱松町僅需 15 分鐘，來回車資只要 <strong>NT$ 250</strong>！若羽田機票只比成田貴 NT,000 左右，選羽田實際上更省錢、更省時！
              </p>
            </div>

            <div className="p-4 bg-white sketch-border border-2 border-black space-y-1.5">
              <div className="font-bold text-black text-base flex items-center gap-2">
                <span className="bg-black text-white text-xs px-2 py-0.5 rounded-xs">法則 4</span>
                廉航加滿行李，真的一定比傳統航空便宜嗎？
              </div>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                請務必算「全包總價」：廉航裸票 NT,000 + 來回 20kg 託運行李 NT,200 + 指定座位 NT00 + 信用卡手續費 NT40 = <strong>NT$ 10,240</strong>（且無餐點、無個人電視、不可免費改期）。如果此時長榮或華航特惠機票為 NT1,800，含 23kg 行李與餐點，搭乘傳統航空的舒適度與保障性絕對完勝廉航！
              </p>
            </div>

            <div className="p-4 bg-white sketch-border border-2 border-black space-y-1.5">
              <div className="font-bold text-black text-base flex items-center gap-2">
                <span className="bg-black text-white text-xs px-2 py-0.5 rounded-xs">法則 5</span>
                「去回程分開買」不同航司，混搭出完美時間與價格
              </div>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                搭廉航最大優勢就是「單程計價」！你可以去程買台灣虎航清晨 06:30 早班機出發，回程買樂桃航空夜間 20:30 晚班機，甚至去程飛成田、回程從羽田出發。不要被「同一家航司買來回」綁架，分開比價往往能組出「最省錢又玩滿整整 5 天」的神級組合！
              </p>
            </div>
          </div>
        </section>

        {/* 東京四季票價行情速查 */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-indigo-600" />
            2026 東京機票四季淡旺季價格分佈
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-xs md:text-sm">
            <div className="sketch-border p-4 bg-emerald-50 border border-emerald-400 space-y-1.5">
              <div className="font-bold text-emerald-900 flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-emerald-700" />
                激省淡季（撿便宜最佳期）
              </div>
              <div className="text-lg font-black text-emerald-800">NT$ 6,500 ~ 7,800</div>
              <p className="text-gray-600">
                <strong>推薦月份：</strong>5月中旬至6月（避開黃金週梅雨季）、9月開學後、11月上旬初冬。觀光客人潮少，住宿機票雙雙跳水。
              </p>
            </div>

            <div className="sketch-border p-4 bg-yellow-50 border border-amber-400 space-y-1.5">
              <div className="font-bold text-amber-900 flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-amber-700" />
                常態平季（氣候宜人合理價）
              </div>
              <div className="text-lg font-black text-amber-800">NT$ 8,000 ~ 9,800</div>
              <p className="text-gray-600">
                <strong>推薦月份：</strong>3月上旬、10月秋高氣爽、12月上旬聖誕點燈前夕。只要避開連假平日出發，價格非常平實。
              </p>
            </div>

            <div className="sketch-border p-4 bg-red-50 border border-red-400 space-y-1.5">
              <div className="font-bold text-red-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-red-700" />
                超級天價旺季（務必提早三個月）
              </div>
              <div className="text-lg font-black text-red-800">NT$ 13,000 ~ 22,000+</div>
              <p className="text-gray-600">
                <strong>高峰時段：</strong>農曆過年春節、3月底至4月初東京櫻花滿開、暑假7~8月、11月下旬明治神宮銀杏楓紅季。
              </p>
            </div>
          </div>
        </section>
      </div>
    )
  },
  {
    id: 'japan-usj-nintendo-entry-ticket-express-pass-2026',
    category: '票券攻略',
    title: '【2026 日本環球影城 USJ 攻略】沒買快速通關也能進瑪利歐？超級任天堂世界「整理券 vs 抽籤券」搶票秘技、提早入園與大金剛園區實測避雷',
    author: '黑白飛特派團隊',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=800&q=80',
    imageAlt: '日本大阪環球影城超級任天堂世界瑪利歐園區與大金剛園區現場排隊人潮',
    excerpt: '2026 日本大阪環球影城（USJ）超級任天堂世界與全新「大金剛咚奇剛國度」天天擠爆！一張快速通關比門票貴兩倍還秒殺，沒買 Express 怎麼玩？本篇整理官方 APP 搶整理券秘技、入園開門提早 60 分鐘偷跑潛規則與單人騎士 4 大零花費進場攻略！',
    badge: '熱門話題',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-black text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026 USJ 現場震撼快訊
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            任天堂世界太熱門：沒買 Express 真的進得去嗎？
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            隨著「咚奇剛國度（Donkey Kong Country）」大金剛瘋狂礦車引爆全球玩家狂潮，大阪 USJ 的超級任天堂世界目前依舊實施**「分流人潮入場管制」**。許多台灣旅客訂完機票才發現**快速通關（Express Pass）早已售罄，或是加購價高達 $4,500~$7,000 元台幣**令人卻步。
          </p>
          <div className="bg-white p-4 sketch-border border-dashed text-sm space-y-2">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>實測結論：</strong>只要掌握<strong>「開園時間潛規則」</strong>與<strong>「官方 APP 整理券光速搶票手速」</strong>，<strong>不花一毛錢買 Express 也保證能暢玩瑪利歐與大金剛！</strong></span>
            </div>
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>最慘地雷：</strong>早上悠哉 9 點到現場才排隊過安檢，進園時整理券發光，只能賭機率極低的「抽籤券」，高機率全天無緣進園！</span>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black mb-4 flex items-center gap-2 border-b-2 border-black pb-2">
            <Ticket className="w-6 h-6" />
            進入任天堂世界的 4 種途徑成本效益對照
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            想踏入綠色水管進入蘑菇王國，目前官方一共提供 4 種合法途徑，難易度與花費天差地遠：
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse sketch-border bg-white">
              <thead>
                <tr className="bg-neutral-100 border-b-2 border-black">
                  <th className="p-3 font-black">方式途徑</th>
                  <th className="p-3 font-black">費用成本</th>
                  <th className="p-3 font-black">取得方式與時機</th>
                  <th className="p-3 font-black">優缺點實戰評價</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-xs sm:text-sm">
                <tr>
                  <td className="p-3 font-bold text-black">① 買 Express Pass (含任天堂保證券)</td>
                  <td className="p-3 text-red-600 font-bold">極高 (約 NT$3,500~7,500)</td>
                  <td className="p-3">出發前 2 個月官網/Klook/KKday 搶購</td>
                  <td className="p-3">最輕鬆省力，指定時間直接走快速道進場；但預算翻倍，熱門時段常秒殺。</td>
                </tr>
                <tr className="bg-emerald-50/50">
                  <td className="p-3 font-bold text-emerald-800">② 提早 75 分鐘排隊開園第一波衝刺 (免券)</td>
                  <td className="p-3 text-emerald-700 font-bold">NT$ 0 (完全免費)</td>
                  <td className="p-3">官方表定開園前 75~90 分鐘抵達大門過安檢</td>
                  <td className="p-3 font-semibold text-emerald-800">
                    最推薦！剛開園前 15~30 分鐘通常「免整理券自由入場」，直奔水管直衝大金剛！
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-black">③ 官方 APP 搶免費「整理券」(E-Area Timed Entry)</td>
                  <td className="p-3 text-emerald-700 font-bold">NT$ 0 (完全免費)</td>
                  <td className="p-3">掃門票進入 USJ 閘門瞬間，立即在 APP 搶時段</td>
                  <td className="p-3">先搶先贏，可自由自選進場時段（如 13:00~14:00），上午入園幾乎 100% 搶得到。</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-neutral-500">④ 下午整理券發完後的「抽籤券」(Lottery)</td>
                  <td className="p-3 text-neutral-600 font-bold">NT$ 0</td>
                  <td className="p-3">整理券發罄後 APP 開放登記，於指定時間公佈</td>
                  <td className="p-3 text-neutral-500">
                    純賭運氣，中籤率通常低於 15%，絕不可作為主要遊玩策略！
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black mb-4 flex items-center gap-2 border-b-2 border-black pb-2">
            <Clock className="w-6 h-6 text-amber-600" />
            官方開園「隱藏偷跑」潛規則解密
          </h2>
          <div className="bg-amber-50 p-5 sketch-border border-amber-400 space-y-3 text-sm">
            <h3 className="font-bold text-base text-amber-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              別相信官網公布的開園時間！
            </h3>
            <p>
              USJ 官方網站表定寫「09:00 開園」，但<strong>實際上為了消化廣場排隊安檢人潮，官方每天必定提早「45 ~ 75 分鐘」開放入園</strong>！
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-neutral-700">
              <li><strong>平日（週一至週四）：</strong>表定 09:00 開園，現場實際多在 <strong>08:15 ~ 08:30</strong> 正式開閘門。</li>
              <li><strong>週末與連假旺季：</strong>表定 08:30 開園，現場實際常在 <strong>07:30 ~ 07:45</strong> 就全面開放入園！</li>
              <li><strong>黃金守則：</strong>搭乘 JR 夢咲線（櫻島線）至「環球城站（Universal-City）」，請務必在<strong>「表定開園前 75 ~ 90 分鐘」</strong>抵達大門開始排安檢。</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black mb-4 flex items-center gap-2 border-b-2 border-black pb-2">
            <Smartphone className="w-6 h-6" />
            行前 3 步驟：USJ 官方 APP 登錄與搶票密技
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 sketch-border bg-white flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-neutral-400 block mb-1">STEP 01</span>
                <h4 className="font-bold text-base mb-2">台灣出發前先載好 APP</h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  下載「Universal Studios Japan」官方 APP，將同行所有家人、朋友的門票 QR Code 一次掃入同一支手機，集中操作領取。
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-dashed border-neutral-300 text-xs font-semibold text-neutral-700">
                關鍵：由手速最快的代表單機統籌領取
              </div>
            </div>

            <div className="p-4 sketch-border bg-white flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-neutral-400 block mb-1">STEP 02</span>
                <h4 className="font-bold text-base mb-2">一過驗票閘門瞬間點選</h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  只有在門票被現場驗票機逼卡刷過後，系統才會解鎖「領取整理券」權限。剛過閘門走到大樹旁，立即點開 APP「區域入場保證券／整理券」。
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-dashed border-neutral-300 text-xs font-semibold text-neutral-700">
                避免邊跑步邊按造成連線斷訊
              </div>
            </div>

            <div className="p-4 sketch-border bg-white flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-neutral-400 block mb-1">STEP 03</span>
                <h4 className="font-bold text-base mb-2">選時段立刻截圖存檔</h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  勾選全員門票，選擇想要進入的時間帶（建議選下午 13:00~15:00，早上先衝其他免券設施），成功領取後務必立即將 QR Code 截圖備份！
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-dashed border-neutral-300 text-xs font-semibold text-neutral-700">
                園區網路塞車時離線截圖照樣可刷進
              </div>
            </div>
          </div>
        </section>

        <section className="bg-neutral-900 text-white p-6 sketch-border">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-yellow-400">
            <Flame className="w-5 h-5" />
            2026 現場省時秘招：單人騎士（Single Rider）玩爆大金剛
          </h2>
          <p className="text-sm text-neutral-300 mb-4 leading-relaxed">
            進入任天堂世界後，「庫巴的挑戰書（瑪利歐賽車）」與「咚奇剛瘋狂礦車」動輒排隊 120~180 分鐘。若是不介意與同行朋友分開坐車，請直接大膽走**「Single Rider（單人騎士）走道」**！
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-neutral-800 p-3 rounded border border-neutral-700">
              <span className="text-amber-400 font-bold block mb-1">瑪利歐賽車：一般排隊 110 分鐘</span>
              <span className="text-emerald-400 font-bold text-sm">單人騎士實測：僅需 35 分鐘</span>
              <p className="text-neutral-400 mt-1">走專用樓梯直達上車點補空位，省下超過一小時！</p>
            </div>
            <div className="bg-neutral-800 p-3 rounded border border-neutral-700">
              <span className="text-amber-400 font-bold block mb-1">大金剛瘋狂礦車：一般排隊 160 分鐘</span>
              <span className="text-emerald-400 font-bold text-sm">單人騎士實測：約 50 分鐘</span>
              <p className="text-neutral-400 mt-1">軌道飛躍斷軌特效超震撼，單人乘坐一樣能累積能量手環分數！</p>
            </div>
          </div>
        </section>
      </div>
    )
  },
  {
    id: 'tokyo-fuji-excursion-fujisan-kawaguchiko-transport-2026',
    category: '票券攻略',
    title: '【2026 東京到富士山河口湖全交通攻略】富士回遊號直達車搶票教學、特急全車指定席防罰秘技、高速巴士塞車避坑與 JR 廣域周遊券劃位全實測',
    author: '黑白飛特派團隊',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800&q=80',
    imageAlt: '東京直達富士山河口湖JR特急富士回遊列車與富士山雪景',
    excerpt: '從新宿出發直達不轉車的「JR 特急富士回遊」只需 1 小時 53 分，但因為全車指定席秒殺率高達 90%！買不到怎麼辦？大月站轉車、高速巴士塞車痛點解析與 JR 東京廣域周遊券免費劃位全拆解！',
    badge: '富士山首選',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-black text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026 東京近郊人氣第一
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <Train className="w-5 h-5 text-indigo-600" />
            富士回遊號：新宿 113 分鐘直達河口湖的神級列車
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            以往去河口湖要在「大月站」轉乘富士急行線，或是搭高速巴士常遇上中央自動車道週末動輒 2 小時的大塞車。<strong>「JR 特急富士回遊」</strong>直接串聯 JR 中央線與富士急行線，新宿站出發<strong>免下車直達河口湖站</strong>，成為台灣旅客出遊首選！
          </p>
          <div className="bg-white p-4 sketch-border border-dashed text-sm space-y-2">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>班次現況：</strong>每日新宿出發固定 4~5 班（早晨 07:30、08:30、09:30 最熱門），回程 15:00~17:30 最難搶。</span>
            </div>
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span><strong>注意：全車皆為「指定席」（無自由席）！</strong>若無預約劃位強行上車，被查票會被加收特急料金甚至無位可坐。</span>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black mb-4 flex items-center gap-2 border-b-2 border-black pb-2">
            <Compass className="w-6 h-6" />
            東京前往河口湖 3 大交通方式大對決
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse sketch-border bg-white">
              <thead>
                <tr className="bg-neutral-100 border-b-2 border-black">
                  <th className="p-3 font-black">交通方式</th>
                  <th className="p-3 font-black">單程耗時</th>
                  <th className="p-3 font-black">單程票價</th>
                  <th className="p-3 font-black">適合對象與優缺點評比</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-xs sm:text-sm">
                <tr className="bg-indigo-50/40">
                  <td className="p-3 font-bold text-indigo-900">① JR 特急富士回遊 (直達車)</td>
                  <td className="p-3 font-bold text-emerald-700">約 1 小時 53 分 (最準時)</td>
                  <td className="p-3">約 4,130 日圓 (全指定席)</td>
                  <td className="p-3">
                    <strong>舒適首選！</strong>中途不換車、不受塞車影響、車上有洗手間與插座；缺點是車票必須提前 30 天搶。
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-black">② JR 中央線特急（梓號/甲斐路號）+ 大月站轉車</td>
                  <td className="p-3">約 2 小時 15 分</td>
                  <td className="p-3">約 3,800~4,000 日圓</td>
                  <td className="p-3">
                    <strong>搶不到富士回遊的最佳備案！</strong>班次極多（每 30 分一班特急到大月），在大月站月台跨步換富士急行線即可。
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-black">③ 高速巴士 (新宿/東京站/澀谷出發)</td>
                  <td className="p-3 text-amber-700">表定 1 小時 45 分 (塞車時恐達 3.5 小時)</td>
                  <td className="p-3 text-emerald-700 font-bold">約 2,200~2,400 日圓 (最平價)</td>
                  <td className="p-3">
                    票價最省、班次密集；但<strong>週末假日與日本連假極容易在中央道嚴重回堵塞車</strong>，趕飛機或行程緊湊者切勿嘗試！
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black mb-4 flex items-center gap-2 border-b-2 border-black pb-2">
            <Ticket className="w-6 h-6 text-amber-600" />
            富士回遊搶票教學：掌握「乘車日前 30 天早上 9 點」
          </h2>
          <div className="space-y-4">
            <p className="text-sm text-neutral-600">
              JR 系統固定在<strong>「乘車日 1 個月前的同日日本時間 10:00（台灣時間 09:00）」</strong>準時開放訂票。
            </p>
            <div className="grid md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 sketch-border bg-white">
                <span className="font-bold text-neutral-400 block mb-1">搶票步驟 1</span>
                <h4 className="font-bold text-sm mb-1 text-black">註冊 JR 東日本訂票系統 (JR-EAST Train Reservation)</h4>
                <p className="text-neutral-600">
                  行前先註冊好繁體中文會員帳號並綁定信用卡，確認手機簡訊 OTP 能正常收取。
                </p>
              </div>
              <div className="p-4 sketch-border bg-white">
                <span className="font-bold text-neutral-400 block mb-1">搶票步驟 2</span>
                <h4 className="font-bold text-sm mb-1 text-black">持「JR 東京廣域周遊券」者免費劃位</h4>
                <p className="text-neutral-600">
                  若手上有這張神券（15,000日圓），富士回遊全程包含在免費搭乘範圍內！在訂票系統選「使用周遊券劃位」，無須額外付一毛錢。
                </p>
              </div>
              <div className="p-4 sketch-border bg-white">
                <span className="font-bold text-neutral-400 block mb-1">搶票步驟 3</span>
                <h4 className="font-bold text-sm mb-1 text-black">座位車窗燈號指南</h4>
                <p className="text-neutral-600">
                  頭頂上紅燈代表「該座位無人預約，持座席未指定券者可暫坐」；黃燈代表「即將到站有人」；綠燈代表「已有乘客預約」。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-neutral-50 p-6 sketch-border">
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-rose-500" />
            富士山拍攝視野：去程、回程劃位選哪一側？
          </h2>
          <div className="bg-white p-4 sketch-border text-sm space-y-2">
            <div className="flex items-start gap-2">
              <Flame className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span><strong>去程（新宿 ➔ 河口湖）：</strong>建議劃位<strong>「D 側（右側靠窗）」</strong>，列車接近河口湖時即可遠眺富士山雄偉山景。</span>
            </div>
            <div className="flex items-start gap-2">
              <Flame className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span><strong>回程（河口湖 ➔ 新宿）：</strong>建議劃位<strong>「A 側（左側靠窗）」</strong>，夕陽落日時分能目送富士山晚霞。</span>
            </div>
          </div>
        </section>
      </div>
    )
  },
  {
    id: 'korea-olive-young-duty-free-shopping-hacks-2026',
    category: '必讀攻略',
    title: '【2026 韓國 Olive Young 掃貨退稅全攻略】明洞江南聖水洞逛哪家？現場立即退稅門檻、會員折扣季、台灣人必買 Top 10 清單與行李超重避雷指南',
    author: '黑白飛特派團隊',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80',
    imageAlt: '韓國首爾Olive Young明洞與聖水洞美妝藥妝店現場購物退稅實測',
    excerpt: '去首爾釜山如果沒去 Olive Young，就像沒去過韓國！本篇整理現場即時退稅 15,000 韓元最新門檻、避開明洞長龍的聖水洞旗艦店地圖、熱門企劃組清單與液體安檢防沒收技巧！',
    badge: '韓國必買',
    content: (
      <div className="space-y-8 text-neutral-800 leading-relaxed">
        <section className="bg-neutral-50 p-6 sketch-border relative">
          <div className="sketch-badge -top-3 left-4 bg-black text-white text-xs px-2 py-0.5 font-bold uppercase rotate-[-1deg]">
            2026 韓國必逛第一名
          </div>
          <h2 className="text-xl font-black mb-3 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-emerald-600" />
            走進去出不來！Olive Young 為什麼讓全台灣旅客失心瘋？
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            Olive Young 在韓國就如同屈臣氏加上寶雅的合體，集結了超過 1,000 個韓國本土美妝、保養護膚、健康保健與低卡零食品牌。最吸引人的是**「1+1 組合包（企劃組）」**頻率極高，換算下來經常只要台灣售價的 5 折到 6 折！
          </p>
          <div className="bg-white p-4 sketch-border border-dashed text-sm space-y-2">
            <div className="flex items-start gap-2">
              <Coins className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>現場退稅利多：</strong>單筆消費滿 <strong>15,000 韓元（約台幣 360 元）</strong>，結帳出示台灣護照就能<strong>直接扣除稅額</strong>，現場付「免稅價」，回仁川機場不用再去退稅機排隊！</span>
            </div>
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span><strong>行李雷區：</strong>面膜與化妝水精華液「整盒加起來液體極重」，且<strong>單瓶容量超過 100ml 絕對不能手提上機</strong>，必須全數放進託運行李！</span>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black mb-4 flex items-center gap-2 border-b-2 border-black pb-2">
            <Building className="w-6 h-6" />
            首爾分店怎麼選？明洞 vs 聖水洞 vs 江南旗艦店評比
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 sketch-border bg-white flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-rose-500 block mb-1">人潮炸裂</span>
                <h4 className="font-bold text-base mb-2">明洞 Town 旗艦店</h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  觀光客最多、有中文店員支援；但缺點是排隊結帳動輒 30 分鐘以上，且最熱門的企劃組常早早缺貨。
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-dashed border-neutral-300 text-xs text-neutral-500">
                建議：早晨 10 點剛開門去免排隊
              </div>
            </div>

            <div className="p-4 sketch-border bg-emerald-50/50 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-700 block mb-1">文青潮人最愛 ★ 強推</span>
                <h4 className="font-bold text-base mb-2">聖水洞 Seongsu 概念店</h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  空間寬敞動線極佳，許多新銳小眾香氛、純素護膚品牌最齊全，店內還設有專屬試妝區與沉浸式互動裝置。
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-dashed border-neutral-300 text-xs font-bold text-emerald-800">
                好逛度最高、拍照打卡超美
              </div>
            </div>

            <div className="p-4 sketch-border bg-white flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-indigo-500 block mb-1">科技感大型旗艦</span>
                <h4 className="font-bold text-base mb-2">江南旗艦店 (Gangnam)</h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  整整三層樓大空間，男士護理保養、美容儀器、高級沙龍髮品最齊全，在地韓妞上班族下班採購主力。
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-dashed border-neutral-300 text-xs text-neutral-500">
                庫存充裕，冷門小眾品都能找到
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black mb-4 flex items-center gap-2 border-b-2 border-black pb-2">
            <Tag className="w-6 h-6 text-amber-600" />
            2026 韓國 Olive Young 必敗爆款清單 Top 6
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse sketch-border bg-white">
              <thead>
                <tr className="bg-neutral-100 border-b-2 border-black">
                  <th className="p-3 font-black">產品品類</th>
                  <th className="p-3 font-black">熱門代表品牌</th>
                  <th className="p-3 font-black">台灣旅客必買理由</th>
                  <th className="p-3 font-black">購買與託運注意事項</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-xs sm:text-sm">
                <tr>
                  <td className="p-3 font-bold text-black">超人氣保濕精華</td>
                  <td className="p-3 font-semibold text-emerald-700">Torriden 潛水艇玻尿酸</td>
                  <td className="p-3">長期霸榜化妝水/精華冠軍，1+1 雙入組換算台幣只要幾百元。</td>
                  <td className="p-3 text-red-600 font-bold">精華液瓶身多超過 50ml，務必放託運行李</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-black">舒緩鎮定化妝水/棉片</td>
                  <td className="p-3 font-semibold text-emerald-700">Anua 魚腥草 77% / Medicube</td>
                  <td className="p-3">爽膚棉片附小夾子，快速濕敷早晨消水腫神器，台灣代購翻倍賣。</td>
                  <td className="p-3">棉片內含大量液體，安檢視同液體，不可手提</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-black">防曬精華乳</td>
                  <td className="p-3 font-semibold text-emerald-700">Round Lab 白樺樹水感防曬</td>
                  <td className="p-3">質地像乳液般清爽不泛白，日韓代購回購率第一名。</td>
                  <td className="p-3">50ml 軟管如未開拆可手提（裝透明夾鏈袋內）</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-black">低卡零食與貝果餅乾</td>
                  <td className="p-3 font-semibold text-emerald-700">Delight Project 烤貝果脆片</td>
                  <td className="p-3">大蒜奶油、玉米濃湯口味香脆停不下來，熱量僅 200 多大卡。</td>
                  <td className="p-3 text-emerald-700 font-bold">完全無肉成分，可放心帶回台灣免檢疫</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-neutral-900 text-white p-6 sketch-border">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-yellow-400">
            <Receipt className="w-5 h-5" />
            結帳退稅口訣：「Passport, Tax Free, Please」
          </h2>
          <div className="space-y-3 text-sm text-neutral-300">
            <p>
              結帳輪到你時，在店員掃描第一件商品前，<strong>主動拿出實體護照</strong>並說出退稅關鍵字。店員會在專用機台上刷護照晶片條碼，螢幕上金額會直接扣掉 5%~8% 的附加稅（VAT）。
            </p>
            <div className="bg-neutral-800 p-3 rounded border border-neutral-700 text-xs">
              <span className="text-amber-400 font-bold">限額規定：</span>
              單筆退稅消費上限為 100 萬韓元，單趟旅程即時退稅總額最高 500 萬韓元。超過上限部分才需要到機場海關退稅機辦理。
            </div>
          </div>
        </section>
      </div>
    )
  },
  {
    id: 'japan-paypay-taiwan-cross-border-payment-guide-2026',
    category: '必讀攻略',
    title: '【2026 日本 PayPay 跨境電子支付全攻略】不換日幣現鈔也能爽買！街口／全支付／玉山 Wallet 掃碼實測對決：免 1.5% 海外手續費、匯率陷阱與小店避雷教學',
    author: '黑白飛省錢精算組',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&q=80',
    imageAlt: '日本超商與居酒屋使用台灣電子支付掃碼PayPay付款實測',
    excerpt: '去日本旅遊還在帶厚重零錢包數 1 日圓銅板？2026 台灣人遊日最夯支付革命！只要用台灣手機裡的「街口支付」、「全支付」或「玉山 Wallet」，就能直接掃日本市佔第一的「PayPay」QR Code。不僅免收 1.5% 國際信用卡交易手續費，還享超甜即期匯率與現金回饋！本篇全面實測綁定帳戶教學、居酒屋路邊攤「主掃 vs 被掃」成功率、點數折抵省錢法與三大踩雷禁忌。',
    badge: '2026旅日神級支付',
    content: (
      <>
        <div className="bg-yellow-50 border-2 border-black sketch-border p-6 mb-8 text-black">
          <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-600" /> 日本零錢地獄解脫！台灣三大支付直接掃 PayPay，免 1.5% 手續費還倒賺回饋
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            以前在京都老店、淺草路邊攤或路邊居酒屋，最怕看到「現金 Only」，常常結帳時手忙腳亂找 1 円、5 円銅板；現在日本全國超過數百萬家貼有 <strong>PayPay</strong> 標誌的店家，台灣旅客只要打開大家手機裡早有的 <strong>街口支付、全支付、玉山 Wallet</strong>，就能直接掏出手機掃碼付款！最猛的是：<strong>走跨境清算機制，完全不收一般海外信用卡常見的 1.5% 交易手續費</strong>，換算下來的即時匯率往往比銀行臨櫃換現鈔還要甜！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CreditCard className="w-6 h-6 text-indigo-600" /> 1. 台灣三大支付掃 PayPay 核心規格大對決
        </h3>
        <p className="mb-4 text-gray-700">
          台灣目前有三大電子支付體系與 PayPay 官方系統介接（由日本 HIVEX 跨國清算網路串接），各自的扣款方式、手續費與回饋優勢各有巧妙：
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-2 border-black sketch-border bg-white text-sm text-left">
            <thead className="bg-gray-100 border-b-2 border-black">
              <tr>
                <th className="p-3 font-bold border-r border-black">評比項目</th>
                <th className="p-3 font-bold border-r border-black">街口支付 (JKOPAY)</th>
                <th className="p-3 font-bold border-r border-black">全支付 (PXPay Plus)</th>
                <th className="p-3 font-bold">玉山 Wallet</th>
              </tr>
            </thead>
            <tbody className="divide-y border-black">
              <tr className="hover:bg-gray-50">
                <td className="p-3 font-bold bg-gray-50 border-r border-black">扣款來源</td>
                <td className="p-3 border-r border-black">街口帳戶 / 綁定台灣各銀行帳戶（不支援一般信用卡海外刷）</td>
                <td className="p-3 border-r border-black">全支付帳戶 / 綁定銀行帳戶 / 指定國泰與玉山信用卡</td>
                <td className="p-3">玉山銀行存款帳戶 / 玉山信用卡 / 玉山 Wallet 電支餘額</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3 font-bold bg-gray-50 border-r border-black">海外交易手續費</td>
                <td className="p-3 border-r border-black text-emerald-700 font-bold">0% 免收手續費！</td>
                <td className="p-3 border-r border-black text-emerald-700 font-bold">0% 免收手續費！</td>
                <td className="p-3 text-emerald-700 font-bold">0% 免收手續費！</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3 font-bold bg-gray-50 border-r border-black">即期結匯匯率</td>
                <td className="p-3 border-r border-black">台新銀行當日營業牌告即期賣出價（優於現鈔賣出）</td>
                <td className="p-3 border-r border-black">華泰商業銀行合作即時匯率，每筆交易螢幕即時試算</td>
                <td className="p-3">玉山銀行當日即期牌告價，玉山網銀優惠匯率同步適用</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3 font-bold bg-gray-50 border-r border-black">主掃 / 被掃支援度</td>
                <td className="p-3 border-r border-black">支援「正掃條碼（用戶掃店家）」＋「被掃條碼（超商刷你）」</td>
                <td className="p-3 border-r border-black">主掃條碼＋被掃條碼全面開通</td>
                <td className="p-3">主掃條碼全面支援，大型連鎖支援出示條碼被掃</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3 font-bold bg-gray-50 border-r border-black">回饋福利亮點</td>
                <td className="p-3 border-r border-black">街口幣直接折抵下一筆消費，指定銀行帳戶加碼 2%~5% 回饋</td>
                <td className="p-3 border-r border-black">全點 1 點折抵 1 元，搭配國泰/玉山活動常有破 8% 限時回饋</td>
                <td className="p-3">熊本熊卡 / 雙幣卡額外加碼，綁玉山帳戶扣款筆筆回饋</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <QrCode className="w-6 h-6 text-emerald-600" /> 2. 實戰結帳兩大情境：看懂「正掃」與「被掃」
        </h3>
        <p className="mb-4 text-gray-700">
          日本店家使用 PayPay 有兩種典型型態，在櫃台結帳時一定要留意口訣，才不會跟店員大眼瞪小眼：
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-indigo-700">
              <Smartphone className="w-5 h-5" /> 情境 A：用戶正掃（店家擺立牌 QR Code）
            </h4>
            <p className="text-sm text-gray-700 mb-2">
              <strong>常見場合</strong>：個人居酒屋、拉麵小店、計程車司機、神社御守販售處、築地/錦市場攤商。
            </p>
            <ol className="text-xs text-gray-600 space-y-1.5 list-decimal pl-4">
              <li>結帳時跟店員說：<code className="bg-gray-100 px-1 py-0.5 rounded font-bold">PayPay（發音：佩佩）</code>。</li>
              <li>打開台灣的街口或全支付，點選首頁右上角的<strong>「掃描條碼」</strong>。</li>
              <li>鏡頭對準桌上的 PayPay 壓克力立牌 QR Code。</li>
              <li>手機螢幕會出現輸入金額畫面，<strong>請依照收銀機日幣總金額自行輸入數字（日圓）</strong>。</li>
              <li>App 會自動換算為新台幣扣款金額，確認後按下「確認付款」。</li>
              <li>將跳出「付款成功」的畫面與日幣金額<strong>展示給店員看</strong>，聽到音效即完成！</li>
            </ol>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-emerald-700">
              <QrCode className="w-5 h-5" /> 情境 B：被掃條碼（收銀台槍刷你手機）
            </h4>
            <p className="text-sm text-gray-700 mb-2">
              <strong>常見場合</strong>：Bic Camera、驚安殿堂唐吉訶德、松本清、7-11、全家超商、LOFT。
            </p>
            <ol className="text-xs text-gray-600 space-y-1.5 list-decimal pl-4">
              <li>結帳前將 App 所在地區<strong>手動切換至「日本」</strong>（通常會依 GPS 自動提醒切換）。</li>
              <li>點選<strong>「出示付款條碼」</strong>，確認條碼上方有出現 PayPay 或 HIVEX 跨境標籤。</li>
              <li>店員拿起掃描槍「嗶」一聲，直接精確扣款，無需手動輸入金額。</li>
              <li>付款收據直接留存於 App 交易明細中，每一筆都標註精確台幣扣款與即時匯率。</li>
            </ol>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-amber-600" /> 3. 台灣旅客旅日掃 PayPay 實測四大避雷守則
        </h3>
        <div className="space-y-4 mb-8">
          <div className="sketch-border p-4 bg-amber-50 border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-700" /> 避雷點 1：必須在台灣先完成「實名認證」與「銀行帳戶綁定」！
            </h4>
            <p className="text-sm text-gray-700">
              跨國電子支付受金融法規監管，<strong>絕不能到了日本成田機場才臨時下載 App 註冊</strong>！因為綁定台灣銀行帳戶需要收台灣手機簡訊 OTP 認證碼，人在海外如果用的是純上網 eSIM 卡（沒有台灣門號漫遊簡訊），就會卡死在驗證畫面。強烈建議在出國前一週就先在台灣完成升級至最高權限會員。
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <Coins className="w-5 h-5 text-indigo-700" /> 避雷點 2：部分極偏遠老店若使用 LINE Pay 轉入之舊條碼可能無法辨識
            </h4>
            <p className="text-sm text-gray-700">
              雖然目前日本 95% 以上店家已全面整併為標準版 PayPay QR Code，但少數偏遠山區或溫泉鄉老舖若立牌是十年前未更換的「純舊版店家碼」，少數會出現「條碼無法辨識」的錯誤。出發時皮夾內仍建議常備 1~2 萬日圓現鈔作為最後防線備用。
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <Scale className="w-5 h-5 text-emerald-700" /> 避雷點 3：大額電器免稅消費，請算清楚「刷高回饋信用卡」vs「PayPay」
            </h4>
            <p className="text-sm text-gray-700">
              PayPay 主打的是免 1.5% 手續費與免帶零錢，最適合在<strong>超商、咖啡店、小吃攤、拉麵店、計程車等小額日常消費</strong>。但如果你是在 Bic Camera 買 15 萬日圓的 Dyson 或單眼相機，由於部分台灣海外消費信用卡（如富邦 J 卡、吉鶴卡、玉山熊本熊）常有 8%~10% 的高額專屬活動登錄回饋，刷專屬卡可能比 PayPay 回饋上限更香，建議大額購物前精算對比！
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <Wifi className="w-5 h-5 text-purple-700" /> 避雷點 4：手機網路斷線無法顯示動態條碼
            </h4>
            <p className="text-sm text-gray-700">
              台灣電支生成海外付款條碼需即時連線認證（安全防盜刷機制每 60 秒刷新一次），<strong>不支援離線付款</strong>。地下鐵深處或偏僻地下室居酒屋若網路收訊不良，請務必先連上店家 Wi-Fi 或出地面後再完成付款。
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'korea-travel-pass-climate-card-namane-wowpass-2026',
    category: '票券攻略',
    title: '【2026 韓國自由行交通卡大亂鬥】氣候同行卡 vs WOWPASS vs NAMANE vs T-Money！首爾釜山怎麼搭地鐵公車最省錢？購買地點、地鐵退押金與退稅機實測指南',
    author: '黑白飛雙城特派員',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&q=80',
    imageAlt: '首爾地鐵與韓國氣候同行卡WOWPASS實戰評測指南',
    excerpt: '2026 去首爾、釜山旅遊還在無腦買 T-Money？首爾市政府引爆狂潮的「氣候同行卡 (Climate Card)」觀光短期券推出後，只要 5,000 韓元起即可無限次搭乘首爾地鐵與公車！究竟該買氣候同行卡、能刷卡換匯的 WOWPASS、可印客製偶像照片的 NAMANE 卡，還是傳統 T-Money？本篇全面拆解適用交通工具範圍、仁川機場領卡、現金加值陷阱與划算搭乘次數門檻！',
    badge: '韓國交通神卡實測',
    content: (
      <>
        <div className="bg-yellow-50 border-2 border-black sketch-border p-6 mb-8 text-black">
          <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-600" /> 韓國交通卡改朝換代！首爾地鐵吃到飽神券「氣候同行卡」顛覆出國預算
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            過去台灣旅客去韓國首爾幾乎人手一張傳統 <strong>T-Money</strong>，但自從首爾市政府全面推廣 <strong>「氣候同行卡 (기후동행카드 / Climate Card)」觀光客專用定期券（1日/2日/3日/5日/7日券）</strong> 以來，首爾市內地鐵與市區公車進入<strong>「無限次搭乘吃到飽」</strong>新時代！再加上能當預付簽帳卡、在自助機直接把新台幣現鈔換成韓元儲值的 <strong>WOWPASS</strong>，以及韓星迷妹必備可印客製自選照片的 <strong>NAMANE 卡</strong>，到底怎麼搭配買最划算？這篇 2026 終極比較直接為你解惑！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Train className="w-6 h-6 text-emerald-600" /> 1. 2026 韓國四大熱門交通卡功能規格總評比
        </h3>
        <p className="mb-4 text-gray-700">
          這四張卡在韓國的定位完全不同，請先看一眼核心定位，避免買錯卡花冤枉錢：
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-2 border-black sketch-border bg-white text-sm text-left">
            <thead className="bg-gray-100 border-b-2 border-black">
              <tr>
                <th className="p-3 font-bold border-r border-black">比較項目</th>
                <th className="p-3 font-bold border-r border-black">首爾氣候同行卡</th>
                <th className="p-3 font-bold border-r border-black">WOWPASS 機場卡</th>
                <th className="p-3 font-bold border-r border-black">NAMANE 客製卡</th>
                <th className="p-3 font-bold">傳統 T-Money 卡</th>
              </tr>
            </thead>
            <tbody className="divide-y border-black">
              <tr className="hover:bg-gray-50">
                <td className="p-3 font-bold bg-gray-50 border-r border-black">計費本質</td>
                <td className="p-3 border-r border-black text-emerald-700 font-bold">定額日票（無限次搭到飽）</td>
                <td className="p-3 border-r border-black">計次扣款（內建 T-Money 晶片）</td>
                <td className="p-3 border-r border-black">計次扣款（交通＋消費雙錢包）</td>
                <td className="p-3">純計次扣款交通電子票證</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3 font-bold bg-gray-50 border-r border-black">卡片售價</td>
                <td className="p-3 border-r border-black">空卡 3,000 韓元（可重複加值）</td>
                <td className="p-3 border-r border-black">發卡費 5,000 韓元（常有套票優惠）</td>
                <td className="p-3 border-r border-black">自印客製卡約 7,000 韓元</td>
                <td className="p-3">空卡約 3,000~4,000 韓元</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3 font-bold bg-gray-50 border-r border-black">觀光票價方案</td>
                <td className="p-3 border-r border-black">1日 5,000W / 2日 8,000W / 3日 10,000W / 5日 15,000W</td>
                <td className="p-3 border-r border-black">依每次搭乘實際金額自交通錢包扣款</td>
                <td className="p-3 border-r border-black">依每次搭乘實際金額自交通錢包扣款</td>
                <td className="p-3">每趟單程約 1,400 韓元起</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3 font-bold bg-gray-50 border-r border-black">適用範圍</td>
                <td className="p-3 border-r border-black text-rose-700 font-bold">僅限「首爾市管轄」地鐵、市區公車（不含新盆唐線）</td>
                <td className="p-3 border-r border-black text-emerald-700 font-bold">全韓國皆可搭（含首爾、釜山、大邱、濟州島）</td>
                <td className="p-3 border-r border-black text-emerald-700 font-bold">全韓國皆可搭（首爾/釜山地鐵公車通吃）</td>
                <td className="p-3 text-emerald-700 font-bold">全韓國皆可搭乘交通工具</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3 font-bold bg-gray-50 border-r border-black">消費支付功能</td>
                <td className="p-3 border-r border-black">無商店消費扣款功能（純交通）</td>
                <td className="p-3 border-r border-black text-emerald-700 font-bold">超強！可當韓國一般簽帳卡刷遍各大店家</td>
                <td className="p-3 border-r border-black">可作為一般預付卡在韓國實體店刷卡</td>
                <td className="p-3">僅支援超商及少數特定合作門市小額扣款</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <BadgePercent className="w-6 h-6 text-indigo-600" /> 2. 算給你看：首爾氣候同行卡到底幾趟才回本？
        </h3>
        <p className="mb-4 text-gray-700">
          目前首爾地鐵使用一般 T-Money 單趟基本車資為 <strong>1,400 韓元</strong>。我們來做個簡單的數學題：
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base mb-1 text-indigo-800">1 日券（5,000 韓元）</h4>
            <p className="text-xs text-gray-600 mb-2">平均需搭乘 <strong>3.6 趟地鐵</strong></p>
            <p className="text-xs text-gray-700">
              一天內只要「飯店出發 ➔ 景點A ➔ 午餐B ➔ 景點C ➔ 回飯店」共 4 趟，當天車資就立刻倒賺！非常適合安排高密度景點踩點的自由行旅客。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base mb-1 text-emerald-800">3 日券（10,000 韓元）</h4>
            <p className="text-xs text-gray-600 mb-2">平均每天僅需 <strong>2.4 趟地鐵</strong></p>
            <p className="text-xs text-gray-700">
              性價比最高天花板！三天只要搭滿 8 趟就回本。在首爾逛弘大、聖水洞、明洞、東大門，一天隨便轉乘都超過 3 趟，無腦首選！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base mb-1 text-purple-800">5 日券（15,000 韓元）</h4>
            <p className="text-xs text-gray-600 mb-2">平均每天僅需 <strong>2.1 趟地鐵</strong></p>
            <p className="text-xs text-gray-700">
              首爾 5 天 4 夜經典自由行最省神器。搭錯方向出站再刷進站完全不用心痛補扣款，路痴與新手必備保險！
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-rose-600" /> 3. 氣候同行卡必知的「四大踩雷地雷」
        </h3>
        <div className="space-y-4 mb-8">
          <div className="sketch-border p-4 bg-rose-50 border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-rose-600" /> 地雷 1：機場鐵路 (AREX)「不能」在仁川機場出站！
            </h4>
            <p className="text-sm text-gray-700">
              這是台灣旅客最常被罰款的痛點！<strong>仁川機場位於仁川廣域市，不屬於首爾市管轄範圍！</strong>雖然你可以在首爾站使用氣候同行卡刷進 AREX 一般列車，但到了仁川機場第一/二航廈時<strong>閘門會亮紅燈無法出站</strong>，站務員會依規定要求補繳整段單程票價！正確做法是：機場到首爾市區這段搭乘 AREX 請用一般信用卡/T-Money 購票，進了首爾市區再開始用氣候同行卡。
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" /> 地雷 2：新盆唐線 (Shinbundang Line) 完全不適用
            </h4>
            <p className="text-sm text-gray-700">
              新盆唐線（如江南站通往板橋的路線）為私人營運高鐵路網，全線不適用氣候同行卡。若行程中包含這段，需自備備用交通卡。
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <Coins className="w-5 h-5 text-indigo-600" /> 地雷 3：實體卡儲值機「只能吃韓元現金」
            </h4>
            <p className="text-sm text-gray-700">
              目前外國旅客無韓國電話號碼無法使用手機版 App，必須在地鐵站購買實體空卡（3,000 韓元）。<strong>地鐵站內的定期券加值機目前只收韓元紙鈔，不能刷海外信用卡！</strong>因此抵達首爾市區後，身上務必先準備好韓幣現金紙鈔加值。
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'taiwan-airport-egate-speed-customs-pass-2026',
    category: '必讀攻略',
    title: '【2026 台灣出國出入境通關全圖解】桃機塞爆不怕！第四代 e-Gate 自動查驗通關註冊、同行兒童規定、登機報到與行李安檢 10 分鐘通關秘笈',
    author: '黑白飛飛行守護團',
    readTime: '10 分鐘',
    image: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=800&q=80',
    imageAlt: '桃園國際機場最新第四代eGate自動通關閘門與出境安檢排隊實測',
    excerpt: '連假假期桃園機場第一、第二航廈出境安檢總是大排長龍，出境隨便排都要 40 分鐘起跳？2026 最新啟用「第四代 e-Gate 自動查驗通關系統」閘門全面升級，免事前預約、直接「閘門內臉部即時辨識＋晶片護照」3 秒鐘絲滑出境！帶未滿 12 歲兒童該怎麼走？外國籍配偶如何註冊？本篇奉上桃機 10 分鐘通關動線、托運行李安檢避雷與快速過關終極攻略。',
    badge: '桃機快速通關秘笈',
    content: (
      <>
        <div className="bg-yellow-50 border-2 border-black sketch-border p-6 mb-8 text-black">
          <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-600" /> 桃機出境不用再乾等！最新第四代 e-Gate 3 秒完成臉部感應絲滑通關
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            每逢暑假、春節連假、中秋雙十假期，桃園機場第一航廈（廉航大本營）與第二航廈的出境大廳總是擠滿人潮。許多人以為自動通關一定要先去移民署櫃檯排隊壓指紋，其實內政部移民署全面上線的 <strong>第四代 e-Gate 自動查驗通關系統</strong>，結合高解析度鏡頭與多功能護照讀卡機，年滿 12 歲且持有晶片護照的台灣旅客，<strong>直接走到閘門前刷護照＋拍照，不用任何事前人工註冊手續，3 秒鐘直接過關！</strong>
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 1. 第四代 e-Gate 全新功能升級亮點與適用對象
        </h3>
        <p className="mb-4 text-gray-700">
          第四代 e-Gate 相比舊款二代/三代閘門有大幅技術革新，通關速度提升超過 40%：
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base mb-1 text-indigo-700 flex items-center gap-1">
              <Zap className="w-5 h-5" /> 閘道內即時註冊
            </h4>
            <p className="text-xs text-gray-600 mb-2">不再需要人工預先排隊採集生物特徵</p>
            <p className="text-xs text-gray-700">
              第一次使用自動通關的新手，直接在閘門刷晶片護照，螢幕按下同意註冊，鏡頭同時拍照比對，通關同時「註冊與驗證一次搞定」！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base mb-1 text-emerald-700 flex items-center gap-1">
              <Sparkles className="w-5 h-5" /> 動態臉部光感辨識
            </h4>
            <p className="text-xs text-gray-600 mb-2">化妝、戴一般眼鏡也能精確對焦</p>
            <p className="text-xs text-gray-700">
              升級 AI 3D 面部活體偵測，只要脫下口罩與遮陽帽，不用把眼鏡刻意拿下（非粗框或反光墨鏡），鏡頭 1~2 秒精確掃描放行。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base mb-1 text-purple-700 flex items-center gap-1">
              <Scale className="w-5 h-5" /> 閘門空間加大
            </h4>
            <p className="text-xs text-gray-600 mb-2">手提登機箱推車推入更寬敞</p>
            <p className="text-xs text-gray-700">
              舊代閘門常常卡住 20 吋登機箱或嬰兒推車，新式閘門加寬並改善感應光幕，拉登機箱通關不再動不動觸發防夾逼逼警報。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Clock className="w-6 h-6 text-indigo-600" /> 2. 桃機從抵達大廳到登機門：10 分鐘極速通關 4 步走
        </h3>
        <p className="mb-4 text-gray-700">
          遇到桃機人潮高峰時，只要按照以下黃金動線，就能大幅節省 30~50 分鐘的排隊時間：
        </p>

        <div className="space-y-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-black text-white inline-flex items-center justify-center text-xs font-bold">1</span>
              提前 24~48 小時完成「線上預辦登機 (Online Check-in)」＋手機電子登機證
            </h4>
            <p className="text-sm text-gray-700">
              不管是搭長榮、華航，還是台灣虎航、樂桃、酷航，出發前 24~48 小時先在官網或 App 完成 Check-in。如果只有手提行李，<strong>抵達機場直接跳過實體報到櫃檯，直奔 3 樓出境安檢入口</strong>；如果有託運行李，走「自助託運 (Self Bag Drop)」或「已辦登機專用行李托運通道」，排隊時間直接減少一半。
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-black text-white inline-flex items-center justify-center text-xs font-bold">2</span>
              出境隨身安檢排隊時：提前「脫外套、掏筆電、清空口袋」
            </h4>
            <p className="text-sm text-gray-700">
              安檢隊伍前進慢，80% 是因為有人在輸送帶前才開始手忙腳亂找電腦。在排隊等待的最後 2 分鐘，請先將<strong>外套脫下、行動電源與筆記型電腦/平板從後背包拿出來</strong>，身上的硬幣與鑰匙全部丟進隨身包內。輪到你時只需 5 秒鐘放好兩個塑膠籃，快速通過金屬探測門。
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-black text-white inline-flex items-center justify-center text-xs font-bold">3</span>
              證照查驗區：避開人工排隊海，勇敢走向綠燈 e-Gate 閘道
            </h4>
            <p className="text-sm text-gray-700">
              許多長輩或新手看到人工櫃檯排隊就跟著排，只要年滿 12 歲、身高 140 公分以上且持有中華民國晶片護照，直接走到旁邊一整排空蕩蕩的 e-Gate。護照照片頁朝下平貼於感應區，抬頭看鏡頭微笑，第一道門開、走進去第二道門開，耗時僅 3~5 秒！
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-black text-white inline-flex items-center justify-center text-xs font-bold">4</span>
              親子家庭必讀：帶未滿 12 歲小朋友怎麼走？
            </h4>
            <p className="text-sm text-gray-700">
              依現行法規，<strong>未滿 12 歲兒童無法使用 e-Gate 自動通關</strong>。若全家人一起出國，同行父母請勿走 e-Gate 將孩子落單，而是直接走<strong>「親子友善 / 愛心通道（公務或人工櫃檯最外側專用道）」</strong>。地勤與移民署官員會優先引導家庭旅客快速查驗，同樣不必跟著大部隊人擠人！
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <HelpCircle className="w-6 h-6 text-purple-600" /> 3. 常見疑問：護照沒蓋「出境章」回國有差嗎？
        </h3>
        <p className="mb-4 text-gray-700">
          許多第一次走自動通關的人會問：「護照上沒蓋出境戳章，會不會影響回國或申請外國簽證？」答案是：<strong>完全不影響！</strong>移民署系統已全面電子化登錄入出境紀錄。如果個人因為報帳、收集紀念或特定需求一定要蓋章，走過 e-Gate 閘門後旁邊均設有「公務戳章補蓋處」，向執勤移民署警員出示護照即可免費當場補蓋當日出入境日期戳章。
        </p>
      </>
    ),
  },
  {
    id: 'budget-airline-ticket-change-refund-rules-2026',
    category: '必讀攻略',
    title: '【2026 廉航改票改名與取消退款全攻略】姓名拼音打錯能改嗎？虎航、樂桃、酷航「手續費＋差價」大對決！生病取消、颱風警報免費改退實測避坑手冊',
    author: '黑白飛機票精算師',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    imageAlt: '廉價航空登機證與機票改票手續費防坑指南',
    excerpt: '搶到千元廉航促銷機票，結果手滑姓名拼錯、姓跟名打反，到底會不會直接變成廢票？臨時生病、家中有事不能去，或是遇到颱風停飛該如何求償自救？本篇實測台灣三大熱門廉航（台灣虎航、樂桃航空、酷航）改名改票手續費、護照號碼0元修正秘訣、生病取消代金券申請與颱風警報免手續費改退全SOP！',
    badge: '廉航退改防坑秘技',
    content: (
      <>
        <div className="bg-yellow-50 border-2 border-black sketch-border p-6 mb-8 text-black">
          <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-600" /> 搶到促銷票手滑打錯字？先別慌，搞清楚「更正拼音」與「換人轉讓」是兩碼子事！
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            廉航特價大促搶票時，大家往往手速如飛，心跳加速，結果結帳後定睛一看——<strong>姓和名顛倒了、護照英文拼音少了一個字母、甚至護照號碼填到舊護照</strong>！許多網友第一時間慌張上網求助：「這張機票是不是直接報廢了？」先告訴你結論：<strong>護照號碼填錯可以 0 元免費改；姓名小拼錯通常能免費或低價更正；但「整張機票換另一個人搭」在多數廉航是完全禁止或代價極高的！</strong>
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <UserCheck className="w-6 h-6 text-blue-600" /> 1. 姓名拼音打錯／顛倒拯救 SOP：三大情況判定
        </h3>
        <p className="mb-4 text-gray-700">
          廉航機票上的旅客姓名必須與「有效護照」上的英文拼音一模一樣。若有出入，地勤依規定有權拒絕登機發放登機證。但打錯時依情況處理方式天差地別：
        </p>

        <div className="space-y-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" /> 情況一：姓 (Last / Family Name) 與 名 (First / Given Name) 填顛倒
            </h4>
            <p className="text-sm text-gray-700">
              例如護照是 <code>CHEN / DA-MING</code>，你買票時系統填成 <code>DA-MING / CHEN</code>。只要英文拼字完全正確僅僅是欄位反了，在<strong>台灣虎航、樂桃航空、酷航</strong>只要出發前致電客服或聯繫在線文字客服，都能<strong>免費調換更正</strong>，地勤報到時系統即可正常印出正確登機證。
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" /> 情況二：英文字母輕微拼錯（1～3 個字母以內）
            </h4>
            <p className="text-sm text-gray-700">
              例如 <code>HSIAO</code> 打成 <code>SIAO</code>、<code>WANG</code> 打成 <code>WANGG</code>。若讀音相近且顯然是手誤輸入錯誤（Typo），在起飛前向客服出示護照影本，多數航司允許一次免費或收取少額行政工本費更正。<strong>切記：千萬不要直接在機場櫃檯才反應，現場可能會面臨無權限處理或被加收昂貴臨櫃手續費！</strong>
            </p>
          </div>

          <div className="sketch-border p-4 bg-rose-50 border-2 border-black">
            <h4 className="font-bold text-base text-red-800 mb-1 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" /> 情況三：想把機票轉讓給朋友（完全換人）
            </h4>
            <p className="text-sm text-red-900">
              這是大家最常誤解的！<strong>廉航機票基本上禁止直接轉讓改名</strong>：
              <br />• <strong>樂桃航空 (Peach)：</strong>嚴格禁止更換乘客姓名！機票不可轉給他人。
              <br />• <strong>台灣虎航 (Tigerair)：</strong>部分票種允許改名，但需收取每人每單程 NT$1,200～1,500 改名手續費，並補足目前當下機票浮動差額，加起來往往比重買一張新機票還貴！
              <br />• <strong>酷航 (Scoot)：</strong>允許改名，但手續費約 NT$1,500～2,100 起＋當前機票差額。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Ticket className="w-6 h-6 text-purple-600" /> 2. 護照號碼、出生日期、效期填錯？別花冤枉錢！
        </h3>
        <p className="mb-4 text-gray-700">
          很多旅客在搶促銷票時，新護照還沒辦好，先拿舊護照號碼頂替，或是效期隨便猜一個日期。下訂後非常緊張：「天啊，改護照號碼要不要收幾千元手續費？」
        </p>
        <div className="sketch-border p-4 bg-emerald-50 border-2 border-black mb-6">
          <p className="text-sm text-emerald-950 leading-relaxed font-medium">
            💡 <strong>安心定心丸：</strong>機票合約認證的核心是「旅客英文姓名」與「性別」，<strong>護照號碼、發照國家、護照到期日</strong>在國際航空系統中屬於「行程資訊 (APIS)」，在起飛前 24 小時~48 小時內登入航司官網「管理訂單 (Manage Booking)」都能<strong>0 元免費自行編輯更新</strong>！即使忘記改，出發當天在台灣機場地勤臨櫃刷護照時也會自動刷入正確晶片資料。完全不需要付任何手續費！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Scale className="w-6 h-6 text-amber-600" /> 3. 台灣三大熱門廉航「改期／改票／退款」收費大對決
        </h3>
        <p className="mb-4 text-gray-700">
          臨時想要改去別天，或是提早／延後回台？廉航改期究竟要花多少錢？請看 2026 最新官方規定與成本試算對照：
        </p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full text-left border-collapse border-2 border-black sketch-border text-sm bg-white">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-bold">航空公司</th>
                <th className="p-3 border-r-2 border-black font-bold">一般特價票改期手續費</th>
                <th className="p-3 border-r-2 border-black font-bold">票價差額規定</th>
                <th className="p-3 font-bold">自願取消能否退款？</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black">
                <td className="p-3 border-r-2 border-black font-bold text-yellow-800">台灣虎航<br/><span className="text-xs font-normal text-gray-500">(tigerlight 票種)</span></td>
                <td className="p-3 border-r-2 border-black">每人每單程 NT$1,200 起</td>
                <td className="p-3 border-r-2 border-black">新舊航班若有票價差需全額補齊（若新票價較低恕不退差額）</td>
                <td className="p-3 text-red-600 font-semibold">不可退機票款（僅可申請退回未使用之機場服務稅）</td>
              </tr>
              <tr className="border-b border-black bg-purple-50">
                <td className="p-3 border-r-2 border-black font-bold text-purple-900">樂桃航空<br/><span className="text-xs font-normal text-gray-500">(Simple Peach)</span></td>
                <td className="p-3 border-r-2 border-black">每航段 NT$1,080 (官網手續費)</td>
                <td className="p-3 border-r-2 border-black">新航班票價較高需補差價；票價較便宜恕不退款</td>
                <td className="p-3 text-red-600 font-semibold">完全不可取消退款（若是 Prime 票種則可扣除手續費退 Peach Points）</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-3 border-r-2 border-black font-bold text-amber-700">酷航 (Scoot)<br/><span className="text-xs font-normal text-gray-500">(Fly 促銷票種)</span></td>
                <td className="p-3 border-r-2 border-black">每航段約 NT$1,500 ~ 2,100</td>
                <td className="p-3 border-r-2 border-black">需補票價差額（未補足無法完成改票）</td>
                <td className="p-3 text-red-600 font-semibold">不可退票（除非購票時加購安心取消保證）</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="sketch-border p-4 bg-amber-50 border-2 border-black mb-8">
          <h4 className="font-bold text-base text-amber-900 mb-2 flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-700" /> 精算師試算：為什麼有時候「重新買一張新機票」反而更省？
          </h4>
          <p className="text-xs text-amber-950 leading-relaxed">
            假設你原本買了台北飛東京單程特價票 <strong>NT$2,200</strong>。現在想要改到後天出發，而後天當前官網即時票價是 <strong>NT$4,500</strong>。<br />
            • <strong>改票支出：</strong>改票手續費 NT$1,200 + 補票價差額 NT$2,300 (4,500 - 2,200) = <strong>NT$3,500</strong>！<br />
            • <strong>重新買一張：</strong>如果你直接重買另一家廉航晚班特價機票可能只要 <strong>NT$2,800</strong>，原本舊票還能申請退還機場稅 NT$500。因此遇到改期，務必先計算「手續費 + 浮動差額」是否真的划算！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <HeartPulse className="w-6 h-6 text-red-600" /> 4. 生病住院／近親喪事：廉航特殊不可抗力退票秘訣
        </h3>
        <p className="mb-4 text-gray-700">
          廉航雖然標榜不退票，但多數航空公司具有人道考量機制。若因<strong>突發嚴重傷病無法搭機（有醫師診斷證明載明不宜搭乘飛機）</strong>，或<strong>二等親以內親屬不幸身故</strong>，可在起飛前申請專案審核：
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-700">
          <li><strong>檢附文件：</strong>區域醫院或醫學中心開立之中文／英文診斷證明書（正本或清晰掃描檔，需有醫師戳章與醫院印信），且就診日期需涵蓋航程出發期間。</li>
          <li><strong>退款形式：</strong>核准後通常不會直接退現金到信用卡，而是退為<strong>「航空公司會員帳戶代金券 (Credit Voucher)」或「樂桃點數」</strong>，效期通常為 180 天至 1 年，供下次購票折抵使用。</li>
          <li><strong>同行者規定：</strong>部分航司允許同一訂單內之直系親屬（需附戶籍謄本或身分證佐證）一併申請退代金券。</li>
        </ul>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CloudRain className="w-6 h-6 text-blue-600" /> 5. 颱風來襲／航班停飛延誤：記住 3 步驟別被坑！
        </h3>
        <p className="mb-4 text-gray-700">
          台灣夏季秋季常有颱風警報。只要航空公司發出官方<strong>「航班異動公告（豁免公告）」</strong>，遊戲規則瞬間逆轉：
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs">1</span> 絕對不要自己按改票
            </div>
            <p className="text-xs text-gray-600">
              在航司尚未正式宣布取消或允許免費改票前，千萬別衝動自行上網按改期，會被扣一般手續費！務必靜待官網發布「特別應變代碼」。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs">2</span> 免手續費改期／換航點
            </div>
            <p className="text-xs text-gray-600">
              一旦啟動豁免，通常允許在 7～14 天內免費更改同航線航班（甚至有些航司允許改大阪飛福岡等鄰近航點），且免收任何手續費與票價差。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs">3</span> 全額退款至原信用卡
            </div>
            <p className="text-xs text-gray-600">
              若假期泡湯不想去了，只要航班被取消或大幅變更時間（多為超過 4 小時以上），可要求原路退回 100% 票款至信用卡，包含託運行李與選位費！
            </p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'taoyuan-airport-free-showers-lounge-sleep-zones-2026',
    category: '必讀攻略',
    title: '【2026 桃園機場免費設施全圖解】搭廉航紅眼沒貴賓室也能躺平洗澡！一二航廈 24H 免費淋浴間、隱藏睡眠區、景觀台與按摩椅全攻略',
    author: '黑白飛紅眼生存特派員',
    readTime: '11 分鐘',
    image: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=800&q=80',
    imageAlt: '桃園國際機場免費休息體驗區與過境設施',
    excerpt: '搭乘清晨 6 點起飛的日韓廉航，半夜 2 點就得抵達桃機，不想花幾千元訂機場飯店或買貴賓室門票？其實桃園機場藏著超多五星級「完全免費隱藏福利」！本篇實測整理第一航廈與第二航廈 24 小時免費熱水淋浴間位置、隱藏版舒壓睡眠躺椅、免消費免費領代幣爽按 15 分鐘電動按摩椅、飲水機泡麵補給與高速充電樁地圖！',
    badge: '桃機免費爽睡指南',
    content: (
      <>
        <div className="bg-yellow-50 border-2 border-black sketch-border p-6 mb-8 text-black">
          <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-600" /> 半夜抵達桃機只能坐硬鐵椅發呆？出國小資族必學的桃機「免費白嫖大法」！
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            搭乘清晨 6:00 起飛的沖繩、東京、釜山廉航航班，或是深夜 11:00 抵達台北的紅眼班機，常常陷入「回家睡不到三小時，住過境旅館又噴幾千元」的尷尬處境。其實桃園機場（T1 / T2）曾被評選為全球前十大好睡機場，正是因為它擁有許多<strong>「不限搭乘艙等、不需信用卡資格、完全 0 元免費開放」</strong>的隱藏設施！洗個舒服的熱水澡、躺平補眠、甚至爽按按摩椅，一篇帶你全掌握！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShowerHead className="w-6 h-6 text-cyan-600" /> 1. 桃機 24 小時免費淋浴間完全地圖（含水壓與吹風機實測）
        </h3>
        <p className="mb-4 text-gray-700">
          夏天下班直奔機場全身汗流浹背？或是冬天搭長程過境想洗去一身疲憊？桃機在第一航廈與第二航廈均設有乾淨明亮的「免費淋浴間 (Free Showers)」：
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <Plane className="w-5 h-5 text-blue-600" /> 第一航廈 (T1) 免費淋浴點
            </h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>• <strong>出境管制區 4 樓：</strong>位於華航與國泰貴賓室長廊旁（過安檢後上 4F），共有多間獨立淋浴間，乾濕分離、水壓充足，開放時間為 24 小時！</li>
              <li>• <strong>入境大廳 1 樓南側／2 樓轉機區：</strong>回台灣領完行李後或轉機時，也有提供淋浴設施。</li>
              <li>• <strong>設備備品：</strong>內附洗髮乳、沐浴乳及吹風機，但<strong>需自備毛巾</strong>（或在免稅商店投幣機購買隨身毛巾組）。每人建議使用時間 15~20 分鐘。</li>
            </ul>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <Plane className="w-5 h-5 text-indigo-600" /> 第二航廈 (T2) 免費淋浴點
            </h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>• <strong>出境管制區 4 樓過境貴賓區：</strong>緊鄰環亞貴賓室 (Plaza Premium Lounge) 旁！許多人以為整層都要收費，其實中間走道旁設有<strong>機場官方提供的免費淋浴間</strong>，環境媲美飯店。</li>
              <li>• <strong>入境 1 樓大廳南側：</strong>回國入境後若需立即梳洗前往上班，這裡也是熱門秘密據點。</li>
              <li>• <strong>無障礙友善：</strong>配有寬敞的無障礙淋浴間與嬰兒更衣台，帶小朋友旅行也超方便。</li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Moon className="w-6 h-6 text-purple-600" /> 2. 隱藏版「免費平躺睡眠休息區」：三大神仙級位置
        </h3>
        <p className="mb-4 text-gray-700">
          候機室的椅子中間有把手無法躺平？別傻傻坐在地板上，快走去這三個經過官方認證的免費補眠天堂：
        </p>

        <div className="space-y-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-purple-600" /> ① 第一航廈 4 樓「機場免費體驗區 (Airport Experience Zone)」
            </h4>
            <p className="text-sm text-gray-700">
              過安檢後搭手扶梯上 4 樓貴賓室長廊，在環亞貴賓室隔壁有一大片「無人驗票」的開放木質休閒空間。這裡配備了<strong>人體工學軟墊長躺椅、低照度溫馨黃光閱讀燈、獨立充電插座（含 USB/Type-C）</strong>。深夜環境非常安靜，完全不輸收費貴賓室！
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-purple-600" /> ② 第二航廈 3 樓 D 區候機長廊底「躺椅候機區」
            </h4>
            <p className="text-sm text-gray-700">
              沿著 D 區登機門往最末端走，靠近 D7-D10 區域設有一整排面向停機坪的大型斜躺皮椅。白天可以看飛機起降滑行，深夜則是視野極佳又少有人走動的靜音補眠區。
            </p>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-purple-600" /> ③ 第二航廈 5 樓「南北側戶外觀景台」室內休憩區
            </h4>
            <p className="text-sm text-gray-700">
              搭乘 3 樓出境大廳電梯可直達 5 樓。除了戶外看飛機景觀平台（開放到晚上 22:30），室內區域設有大面積沙發與木質座椅，且有便利商店（7-11 / 全家）進駐，半夜覓食補給極度便利。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Zap className="w-6 h-6 text-amber-600" /> 3. 隱藏福利：免稅店「免費領代幣爽按 15 分鐘電動按摩椅」
        </h3>
        <p className="mb-4 text-gray-700">
          逛免稅店逛到腳酸？許多人不知道桃機候機區的 Tokuyo 或 OSIM 高階電動按摩椅是可以<strong>完全免費使用</strong>的！
        </p>

        <div className="sketch-border p-4 bg-amber-50 border-2 border-black mb-6">
          <h4 className="font-bold text-base text-amber-900 mb-2 flex items-center gap-2">
            <Tag className="w-5 h-5 text-amber-700" /> 領取代幣 3 步驟密技：
          </h4>
          <ol className="text-sm text-amber-950 space-y-1.5 list-decimal pl-5">
            <li><strong>步驟 1：</strong>找到按摩椅專區（一航廈 A/B 區候機室旁，或二航廈 C/D 區候機長廊）。</li>
            <li><strong>步驟 2：</strong>走進旁邊的<strong>昇恆昌 (Everrich) 或采盟 (Tasa Meng) 免稅店服務台</strong>。</li>
            <li><strong>步驟 3：</strong>親切向店員說：「您好，我想索取按摩椅代幣。」店員就會<strong>直接免費贈送專用代幣 1 枚</strong>（不需任何消費證明或登機證檢查）！投幣即可享受 15 分鐘全身氣壓舒壓按摩。</li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Coffee className="w-6 h-6 text-emerald-600" /> 4. 24H 補給站：熱水泡麵、萬國充電孔與高速 Wi-Fi
        </h3>
        <p className="mb-4 text-gray-700">
          紅眼候機三寶：充電、泡麵、滑手機。以下細節請先筆記：
        </p>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-950 mb-1 flex items-center gap-1.5">
              <Utensils className="w-4 h-4 text-emerald-600" /> 溫熱飲水機泡麵
            </h4>
            <p className="text-xs text-gray-600">
              桃機所有洗手間外均設有冷熱飲水機，熱水水溫高達 90~95°C，泡一碗台灣泡麵綽綽有餘！自備泡麵出境安檢（乾泡麵粉包可過安檢，禁止帶含水液體布丁）。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-950 mb-1 flex items-center gap-1.5">
              <BatteryCharging className="w-4 h-4 text-blue-600" /> 充電插座隨處充
            </h4>
            <p className="text-xs text-gray-600">
              各登機門座椅旁、4 樓體驗區長桌均設有 110V 台灣標準三孔插座與 USB 充電孔，筆電與手機隨插隨充，無需轉接頭。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-sm text-gray-950 mb-1 flex items-center gap-1.5">
              <Wifi className="w-4 h-4 text-purple-600" /> 免密碼高速 Wi-Fi
            </h4>
            <p className="text-xs text-gray-600">
              搜尋 <code>Airport Free WiFi</code>，點擊「同意使用條款」即可連線，無時間限制，看 4K YouTube 影片順暢無比。
            </p>
          </div>
        </div>

        <div className="sketch-border p-4 bg-rose-50 border-2 border-black mb-8">
          <h4 className="font-bold text-base text-red-900 mb-1 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-600" /> 桃機過夜生存 3 大安全心法
          </h4>
          <p className="text-xs text-red-950 leading-relaxed">
            ① <strong>冷氣超強務必帶外套：</strong>桃機半夜室溫多維持在 20~22°C 甚至更冷，請隨身攜帶輕薄羽絨或厚外套防感冒。<br />
            ② <strong>行李鎖上隨身背帶：</strong>睡覺時將背包背帶套在手腕或腳踝上，或將行李箱輪子用外套遮擋鎖定，防範宵小。<br />
            ③ <strong>設定至少 3 個手機鬧鐘：</strong>舒服躺椅太好睡，不少旅客睡過頭錯過登機門廣播！建議設定起飛前 60 分鐘鬧鈴。
          </p>
        </div>
      </>
    )
  },
  {
    id: 'japan-hands-free-travel-luggage-delivery-storage-2026',
    category: '行李圖解',
    title: '【2026 日本空手觀光全攻略】車站置物櫃爆滿救星！超商跨縣市寄行李飯店、機場黑貓宅急便 Yamato、Ecbo Cloak 預約與新幹線大行李防罰指南',
    author: '黑白飛日本流浪狂',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80',
    imageAlt: '日本京都東京車站旅行行李宅配與空手觀光',
    excerpt: '2026 日本觀光人潮大爆發，新宿、東京、京都與大阪梅田車站的投幣置物櫃常常上午 10 點前就全數秒殺！拖著 28 吋大行李箱逛景點、擠地鐵、爬樓梯簡直是體力地獄。本篇完整傳授日本超夯「空手觀光 (Hands-Free Travel)」神技：日本超商寄行李到下一間飯店填單教學、機場黑貓宅急便當日送達實測、Ecbo Cloak 預約置物免排隊，以及搭新幹線大件行李未預約罰 1,000 日圓防雷規範！',
    badge: '日本空手觀光神技',
    content: (
      <>
        <div className="bg-yellow-50 border-2 border-black sketch-border p-6 mb-8 text-black">
          <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-600" /> 拖著 28 吋大箱在京都石板路爬坡？別再折磨自己的手臂與腰椎！
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            很多台灣旅客去日本玩時都有過這場惡夢：退房後拖著兩個裝滿戰利品的沉重行李箱來到車站，發現<strong>所有能塞進 28 吋以上的大型置物櫃（Coin Locker）全部亮紅燈</strong>！轉乘找不到電梯只能硬扛爬樓梯，到了餐廳沒地方放箱子被店員白眼，整天行程全被行李綁架。其實日本擁有全世界最成熟的「空手觀光」服務，一件行李花約 400~500 元台幣，就能直接空手搭車，行李比你更早抵達下一間飯店！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Truck className="w-6 h-6 text-amber-600" /> 1. 日本超商（Lawson / 7-11 / 全家）寄行李到下一間飯店保姆級教學
        </h3>
        <p className="mb-4 text-gray-700">
          只要日本街頭的便利商店門口貼有「黑貓 Yamato (ヤマト運輸)」或「佐川急便」標誌，就具備行李代收寄件功能：
        </p>

        <div className="sketch-border p-6 bg-white border-2 border-black mb-6">
          <h4 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" /> 寄件 4 步驟實戰流程：
          </h4>
          <ol className="space-y-3 text-sm text-gray-700 list-decimal pl-5">
            <li>
              <strong>步驟 1：向店員領取宅配單</strong>
              <br />走到超商櫃檯，向店員出示行李箱並說：<code>「宅急便をお願いします (Takkyubin o-negai-shimasu)」</code>，店員會拿出一張<strong>粉紅色的「元払 (Motobarai，寄件人先付款)」單據</strong>。
            </li>
            <li>
              <strong>步驟 2：填寫宅配單核心欄位（最關鍵！）</strong>
              <br />• <strong>お届け先（收件地址）：</strong>寫下一間飯店的完整日文或英文地址、飯店電話、飯店完整名稱。
              <br />• <strong>ご依頼主（寄件人）：</strong>寫你自己的英文護照姓名、台灣手機號碼（加國碼 +886）。
              <br />• <strong>品名（物品名稱）：</strong>寫 <code>Clothes / Luggage (衣類・旅行用品)</code>，請勿寫貴重物品或鋰電池。
              <br />• <strong>【極重要必填備註】：</strong>在品名欄下方加註 <code>宿泊者：[護照英文姓名] / Check-in Date: [入住日期] / Booking ID: [訂房編號]</code>。若沒填寫入住人姓名與日期，飯店櫃檯查不到訂單可能直接拒收退回！
            </li>
            <li>
              <strong>步驟 3：店員丈量尺寸與秤重</strong>
              <br />店員會用皮尺測量行李箱的「長 + 寬 + 高」三邊總和。一般 24~26 吋行李箱約為 140 規格，28~30 吋大行李箱約為 160 規格。
            </li>
            <li>
              <strong>步驟 4：現場結帳付款（現金／Suica／信用卡均可）</strong>
              <br />店員刷條碼結帳後會給你「收執聯（傳票控え）」，上面有 12 碼追蹤號碼，可隨時在黑貓官網查詢行李即時物流狀態。
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <DollarSign className="w-6 h-6 text-emerald-600" /> 2. 超商與黑貓寄行李費用與配送天數一覽
        </h3>
        <p className="mb-4 text-gray-700">
          究竟要花多少錢？會不會幾天後才送到？請看 2026 日本本州常規配送行情：
        </p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full text-left border-collapse border-2 border-black sketch-border text-sm bg-white">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-bold">寄送路線</th>
                <th className="p-3 border-r-2 border-black font-bold">行李尺寸規格</th>
                <th className="p-3 border-r-2 border-black font-bold">費用 (日圓/台幣約)</th>
                <th className="p-3 font-bold">抵達天數與建議</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black">
                <td className="p-3 border-r-2 border-black font-bold">東京市區 ⇋ 東京市區 (同城)</td>
                <td className="p-3 border-r-2 border-black">160 規格 (約 28-30 吋)</td>
                <td className="p-3 border-r-2 border-black">約 2,100~2,300 円<br/><span className="text-xs text-gray-500">(約 NT$ 440~480)</span></td>
                <td className="p-3">上午交件隔日抵達（部分服務可當日送達）</td>
              </tr>
              <tr className="border-b border-black bg-blue-50">
                <td className="p-3 border-r-2 border-black font-bold">東京 ⇋ 京都／大阪 (跨縣市)</td>
                <td className="p-3 border-r-2 border-black">160 規格 (大行李箱，重量 25kg 內)</td>
                <td className="p-3 border-r-2 border-black">約 2,500~2,700 円<br/><span className="text-xs text-gray-500">(約 NT$ 520~570)</span></td>
                <td className="p-3 font-semibold text-blue-900">通常為「隔天送達」！建議隨身背包留一套過夜換洗衣物</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-3 border-r-2 border-black font-bold">本州 ⇋ 北海道／沖繩</td>
                <td className="p-3 border-r-2 border-black">160 規格</td>
                <td className="p-3 border-r-2 border-black">約 3,200~4,200 円<br/><span className="text-xs text-gray-500">(約 NT$ 670~880)</span></td>
                <td className="p-3">需 2~3 天（經由航空或海運配送）</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Smartphone className="w-6 h-6 text-purple-600" /> 3. 置物櫃全滿神救星：Ecbo Cloak 手機 App 預約置物
        </h3>
        <p className="mb-4 text-gray-700">
          如果你只是當天在市區觀光幾個小時，下午就要搭車離開，不需要過夜寄到下一間飯店，那麼這款<strong>日本最大的民間行李寄存平台「Ecbo Cloak」</strong>絕對是手機必裝神器：
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600" /> 合作據點無所不在
            </h4>
            <p className="text-xs text-gray-600">
              車站附近的特色咖啡館、居酒屋、腳踏車租借店、旅行社、商務飯店都是合作置物點，打破傳統置物櫃容量限制。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600" /> 提前在手機上預約保留
            </h4>
            <p className="text-xs text-gray-600">
              不必賭運氣搶置物櫃！出發前或在電車上就能透過 App 查看周邊空位並直接預約，保留專屬存放空間。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600" /> 價格透明線上扣款
            </h4>
            <p className="text-xs text-gray-600">
              背包規格約 500 円/天，大行李箱約 800~900 円/天，與大型置物櫃同價，支援 Apple Pay 與台灣信用卡直接結帳。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Train className="w-6 h-6 text-red-600" /> 4. 搭新幹線注意：特大行李未提前預約「現場重罰 1,000 日圓」！
        </h3>
        <p className="mb-4 text-gray-700">
          若選擇自己帶著大行李搭乘新幹線（如東京往返京都、大阪、名古屋、博多），JR 官方有一條嚴格硬規定：
        </p>

        <div className="sketch-border p-5 bg-rose-50 border-2 border-black mb-8">
          <h4 className="font-bold text-base text-red-950 mb-2 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" /> JR「特大荷物」規範三大重點：
          </h4>
          <ul className="text-xs text-red-900 space-y-2 list-disc pl-5">
            <li>
              <strong>尺寸標準：</strong>行李「長 + 寬 + 高」三邊合計<strong>超過 160 公分、250 公分以下</strong>（通常約 28 吋~32 吋以上大型行李箱），屬於「特大荷物」。
            </li>
            <li>
              <strong>預約免費，未預約強徵手續費：</strong>搭乘東海道、山陽、九州、西九州新幹線時，買票/劃位時<strong>「指定預約特大荷物座位」是不需要加收任何額外費用的</strong>。但若未預約就直接扛上車，車長巡檢時將<strong>強制收取 1,000 日圓手續費</strong>，並由車長安排移置指定車廂存放！
            </li>
            <li>
              <strong>座位數量有限：</strong>每節車廂只有最後一排椅背後方的空間供特大行李存放，黃金週、櫻花季與楓葉季極易滿座，建議提前在 Smart EX 官網或 JR 綠色窗口完成劃位。
            </li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'thailand-bangkok-free-visa-travel-guide-2026',
    category: '必讀攻略',
    title: '【2026 泰國免簽自由行新手全攻略】曼谷入境免簽規定實測！BKK與DMK兩大機場交通、Grab與Bolt叫車防坑、SuperRich換泰銖與小費避雷指南',
    author: '黑白飛泰國特派員',
    readTime: '14 分鐘',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80',
    imageAlt: '曼谷大皇宮與昭披耶河水上交通',
    excerpt: '2026 台灣人飛泰國免簽證大省 2,000 元！但下機後怎麼不被敲竹槓？本篇針對台灣旅客痛點，實測 BKK 素萬那普機場快線 vs DMK 廊曼機場巴士、Grab / Bolt 叫車避雷技巧、水門市場 SuperRich 新台幣現鈔換泰銖最高匯率秘訣，以及飯店與泰式按摩小費給法、大麻商品防誤食回台重罰紅線完全圖解！',
    badge: '泰國免簽狂省千元',
    content: (
      <>
        <div className="bg-yellow-50 border-2 border-black sketch-border p-6 mb-8 text-black">
          <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-600" /> 泰國免簽狂歡！小資族說走就走，但「細節沒注意照樣花冤枉錢」
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            泰國官方給予台灣旅客<strong>免簽證待遇（停留最長 60 天）</strong>，直接省下每人約 2,000 元台幣的觀光簽證規費！但是，曼谷的高溫、地獄級尖峰塞車、路邊隨意喊價的嘟嘟車、神秘的跳錶計程車、以及換匯點的巨大匯差，常常讓第一次去泰國的台灣朋友繳納不少學費。這篇黑白飛實戰攻略，幫你一次把「交通、換錢、叫車、小費、防雷」全搞定！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldCheck className="w-6 h-6 text-emerald-600" /> 1. 2026 泰國免簽最新規定與入境必備清單
        </h3>
        <p className="mb-4 text-gray-700">
          飛泰國前，請務必先在台灣檢查以下項目，缺一不可：
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 護照效期超過 6 個月
            </div>
            <p className="text-xs text-gray-600">
              從入境泰國當天算起，護照必須具備 6 個月以上有效效期，空白頁需有 2 頁以上供蓋章。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 免簽證停留天數 60 天
            </div>
            <p className="text-xs text-gray-600">
              入境時海關章會蓋 60 天停留效期；若有需要，可在曼谷當地移民局申請延長一次 30 天（規費 1,900 泰銖）。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 回程電子機票購票證明
            </div>
            <p className="text-xs text-gray-600">
              泰國海關或台灣地勤在 check-in 時可能抽查「60 天內出境泰國的回程或前往第三國的機票確認單」，請先存好 PDF。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 現金抽查規定真相
            </div>
            <p className="text-xs text-gray-600">
              泰國移民法規規定個人需備等值 20,000 泰銖（家庭 40,000 泰銖）之現金或旅行支票。實測台灣旅客抽查率低於 1%，但建議隨身攜帶台幣現鈔 1.5 萬~2 萬元或等值美金備查兼換匯。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Plane className="w-6 h-6 text-sky-600" /> 2. 曼谷兩大機場進市區終極對決：BKK vs DMK
        </h3>
        <p className="mb-4 text-gray-700">
          訂機票時務必看清機場代碼！曼谷有兩個主要國際機場，交通策略截然不同：
        </p>

        <div className="space-y-4 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="flex items-center justify-between mb-3 border-b pb-2">
              <span className="font-bold text-lg text-sky-800 flex items-center gap-2">
                <Plane className="w-5 h-5 text-sky-600" /> BKK 素萬那普機場 (Suvarnabhumi Airport)
              </span>
              <span className="text-xs font-bold px-2 py-0.5 bg-sky-100 text-sky-800 rounded">長榮 / 華航 / 星宇 / 泰航 / 越捷</span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              <strong>最佳進市區方式：機場快線 ARL (Airport Rail Link)</strong><br />
              位於 BKK 地下 B 樓層。單程票價僅 <strong>15 ~ 45 泰銖</strong>，班距約 10~15 分鐘。搭到終點站 <strong>Phaya Thai (A8)</strong> 只要 26 分鐘，可無縫轉乘 BTS 淺綠色蘇坤蔚線進暹羅 (Siam)、阿索克 (Asok)；或在 Makkasan (A6) 站轉乘 MRT 藍線去是隆 (Silom)、拉差達火車夜市。
            </p>
            <div className="bg-sky-50 p-2 text-xs text-sky-900 sketch-border">
              💡 <strong>黑白飛血淚提醒：</strong>尖峰時段（17:00~20:00）千萬不要搭計程車進市區！曼谷高速公路動輒塞 1.5~2 小時，搭 ARL 捷運準時又省錢！
            </div>
          </div>

          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="flex items-center justify-between mb-3 border-b pb-2">
              <span className="font-bold text-lg text-orange-800 flex items-center gap-2">
                <Plane className="w-5 h-5 text-orange-600" /> DMK 廊曼機場 (Don Mueang Airport)
              </span>
              <span className="text-xs font-bold px-2 py-0.5 bg-orange-100 text-orange-800 rounded">台灣虎航 / 亞洲航空 / 酷航 / 獅航</span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              <strong>最佳進市區方式：冷氣機場公車 A1 / A2 或 SRT 暗紅線火車</strong><br />
              1. <strong>A1 / A2 機場巴士</strong>：一航廈 6 號門出門即搭，票價 <strong>30 泰銖</strong>，走高速公路直達 BTS Mo Chit 站（恰圖恰市集旁），約 20~25 分鐘，轉空鐵超方便。<br />
              2. <strong>SRT 暗紅線 (Dark Red Line)</strong>：走空橋至廊曼火車站，搭至 Bang Sue 站 (阿皮瓦中央車站)，再轉 MRT 藍線進入市區。
            </p>
            <div className="bg-orange-50 p-2 text-xs text-orange-900 sketch-border">
              🚕 <strong>DMK 計程車防坑指南：</strong>走到第一航廈 8 號門外的「Public Taxi」官方排班櫃檯抽號碼牌，依跳錶計費（Metered Taxi），抵達時額外支付 50 泰銖機場調度費及過路費，切勿搭乘航廈大廳主動拉客的私家包車！
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Car className="w-6 h-6 text-indigo-600" /> 3. 曼谷市區交通實戰：叫車 App 評比與防詐口訣
        </h3>
        <p className="mb-4 text-gray-700">
          曼谷計程車是出了名喜歡對外國人「開天價、不跳錶」。善用手機叫車 App，免講泰文、價格透明：
        </p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full text-left text-sm border-2 border-black sketch-border bg-white">
            <thead className="bg-gray-100 border-b-2 border-black">
              <tr>
                <th className="p-3">叫車工具</th>
                <th className="p-3">優點</th>
                <th className="p-3">缺點</th>
                <th className="p-3">推薦情境</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="p-3 font-bold text-emerald-700">Grab</td>
                <td className="p-3">車輛最多、司機素質高、可綁台灣信用卡、有即時中英翻譯</td>
                <td className="p-3">價格略高（約一般跳錶 1.3~1.5 倍）</td>
                <td className="p-3">帶著長輩小孩、不想等待、深夜叫車首選</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-sky-700">Bolt</td>
                <td className="p-3">費用比 Grab 便宜 20%~30%，小資族最愛！</td>
                <td className="p-3">尖峰時段叫車較難匹配、部分司機只收泰銖現鈔</td>
                <td className="p-3">非尖峰時段移動、白天短程換點</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-yellow-700">GrabBike / 機車快遞</td>
                <td className="p-3">無懼大塞車！像泥鰍一樣鑽車陣，速度最快、極便宜</td>
                <td className="p-3">無冷氣、需戴安全帽、僅限單人搭乘且行李不能過大</td>
                <td className="p-3">尖峰時段趕火車、趕飛機或單人快閃景點</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-rose-700">路邊嘟嘟車 (Tuk Tuk)</td>
                <td className="p-3">吹泰國微風、打卡拍照很有泰國風情</td>
                <td className="p-3">99% 對外國人隨意開天價（一趟 300~500 銖）、常伴隨珠寶店詐騙</td>
                <td className="p-3">體驗一次即可，上車前必須砍價對半並確認為兩人總價</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-rose-50 border-2 border-black sketch-border mb-8">
          <p className="font-bold text-rose-900 flex items-center gap-1.5 mb-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> 路上攔黃綠/粉紅計程車防坑口訣：
          </p>
          <p className="text-sm text-rose-950 leading-relaxed">
            開車門前先問司機：<strong>「By Meter, Please?」（請按跳錶算嗎？）</strong><br />
            司機點頭按錶才上車；如果司機開口喊「200 Bath! 300 Bath!」，直接關上車門瀟灑走人換下一台，曼谷滿街都是計程車，千萬不要被宰！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <DollarSign className="w-6 h-6 text-amber-600" /> 4. 泰幣換匯最高匯率秘術：別在台灣銀行換大錢！
        </h3>
        <p className="mb-4 text-gray-700">
          換泰銖是台灣旅客最容易吃悶虧的環節！台灣銀行的泰銖現鈔賣出價通常非常差（台幣 10,000 元可能少換 800 ~ 1,200 泰銖）：
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-white border-2 border-black sketch-border">
            <h4 className="font-bold text-base mb-2 text-rose-800">❌ 錯誤換匯法：</h4>
            <ul className="text-sm space-y-2 text-gray-700 list-disc pl-5">
              <li>在台灣各銀行臨櫃把幾萬台幣全部換成泰銖（匯率超差）。</li>
              <li>在曼谷機場入境大廳管制區內的匯兌櫃檯換大錢（匯率差 10% 以上）。</li>
              <li>拿舊版、髒污、摺痕嚴重或有破損的新台幣紙鈔去換（會被拒收）。</li>
            </ul>
          </div>
          <div className="p-4 bg-emerald-50 border-2 border-black sketch-border">
            <h4 className="font-bold text-base mb-2 text-emerald-800">✅ 聰明旅人省錢法：</h4>
            <ul className="text-sm space-y-2 text-gray-800 list-disc pl-5">
              <li><strong>在台灣先換 1,500 ~ 2,000 泰銖</strong>：足夠下機買網卡、搭機場捷運/公車與吃第一餐即可。</li>
              <li><strong>帶新台幣「千元新鈔」到曼谷當地 SuperRich 換匯</strong>：匯率全泰國最高！在水門市場總店（綠標/橘標）或 BTS Asok、Chit Lom 捷運站門市，拿新台幣千元大鈔直接兌換泰銖。</li>
              <li>刷海外高回饋信用卡（如 3% 以上現金回饋），扣除 1.5% 海外手續費還倒賺！</li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-amber-600" /> 5. 台灣旅客入境泰國防踩雷 3 大紅線（必讀保命）
        </h3>
        <div className="space-y-4 mb-8">
          <div className="p-4 bg-white border-2 border-black sketch-border">
            <h4 className="font-bold text-base text-gray-900 mb-1 flex items-center gap-2">
              <Coins className="w-4 h-4 text-amber-600" /> ① 泰式按摩與飯店小費給法規矩
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed">
              泰國有小費文化，但<strong>小費絕對不能給硬幣！</strong>在泰國文化中，硬幣是施捨給路邊行乞者的，給服務人員硬幣非常不禮貌。<br />
              • <strong>街頭平價按摩 (1~2小時)</strong>：給 50 ~ 100 泰銖紙鈔。<br />
              • <strong>中高檔精油 SPA (2小時)</strong>：給 100 ~ 200 泰銖紙鈔。<br />
              • <strong>飯店床頭清潔費</strong>：每晚放 20 ~ 50 泰銖紙鈔於枕頭上。
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-black sketch-border">
            <h4 className="font-bold text-base text-rose-900 mb-1 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600" /> ② 大麻產品零容忍！誤帶回台涉及走私二級毒品重罪
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed">
              雖然泰國部分大麻製品在當地銷售，但<strong>台灣毒品危害防制條例將大麻列為第二級毒品！</strong><br />
              在泰國超市、夜市買伴手禮時，務必避開印有<strong>綠色大麻葉圖樣</strong>，或標註「Cannabis」、「THC」、「CBD」、「Ganja」的零食、軟糖、茶包、飲料、精油與貼布。攜帶回台被海關查獲，移送法辦最高面臨無期徒刑或重刑，回國前行李務必徹底清查！
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-black sketch-border">
            <h4 className="font-bold text-base text-indigo-900 mb-1 flex items-center gap-2">
              <Building className="w-4 h-4 text-indigo-600" /> ③ 參觀大皇宮、鄭王廟服裝嚴格禁忌
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed">
              進入泰國神聖佛寺（如大皇宮、玉佛寺、鄭王廟 Wat Arun、臥佛寺）：<br />
              • <strong>嚴禁</strong>：無袖背心、細肩帶、露肚臍、膝蓋以上的短褲或短裙、破洞牛仔褲、拖鞋。<br />
              • <strong>正確穿法</strong>：穿著遮住肩膀的有袖上衣，搭配過膝長褲或長裙；也可在寺廟門口購買一條 100~150 泰銖的泰式大象圖騰薄長褲或沙龍圍裹。
            </p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'taiwan-foreign-currency-exchange-atm-hacks-2026',
    category: '必讀攻略',
    title: '【2026 換日幣外幣現鈔 4 大管道全評比】出國現鈔怎麼換最省？桃機外幣 ATM 24小時免手續費、台銀與兆豐線上結匯機場提領、日本當地 ATM 拒絕 DCC 陷阱實測',
    author: '黑白飛理財特派員',
    readTime: '13 分鐘',
    image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=800&q=80',
    imageAlt: '日幣現鈔與台灣外幣提款機',
    excerpt: '日幣跌破甜蜜點，出國玩到底怎麼換外幣最划算？銀行臨櫃要收 100 元手續費還排到天荒地老！本篇實測台灣旅客最愛的 4 大換匯管道：桃機 24 小時外幣 ATM 隨插隨領免手續費、台灣銀行 Easy購/兆豐線上結匯機場免手續費提領、外幣帳戶即期匯率分批低接，以及出國在日本 7-11 ATM 跨國提款時「拒絕 DCC 動態貨幣轉換」的防坑保命訣竅！',
    badge: '換日幣神操作',
    content: (
      <>
        <div className="bg-emerald-50 border-2 border-black sketch-border p-6 mb-8 text-black">
          <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
            <Coins className="w-6 h-6 text-emerald-700" /> 出國前別再請假跑銀行臨櫃！換匯省錢有技巧
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            很多台灣朋友每次出國前，總是為了換日幣、美金特地跟公司請假一小時去銀行排隊，結果不但要付 100 元手續費，還用最貴的「現金賣出價」結算。其實現在有免手續費的<strong>「桃機 24 小時外幣 ATM」</strong>、<strong>「銀行線上結匯機場提領」</strong>，甚至只要掌握 ATM 螢幕上的關鍵英文，在日本當地 7-11 領現鈔都不會被多賺匯差！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Scale className="w-6 h-6 text-indigo-600" /> 1. 換外幣 4 大管道手續費與便利度超級比一比
        </h3>

        <div className="overflow-x-auto mb-6">
          <table className="w-full text-left text-sm border-2 border-black sketch-border bg-white">
            <thead className="bg-gray-100 border-b-2 border-black">
              <tr>
                <th className="p-3">換匯管道</th>
                <th className="p-3">適用匯率</th>
                <th className="p-3">手續費</th>
                <th className="p-3">便利程度</th>
                <th className="p-3">綜合評價</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="p-3 font-bold text-rose-700">1. 銀行臨櫃換現鈔</td>
                <td className="p-3">現金賣出價（最貴）</td>
                <td className="p-3">多數銀行收 100 元手續費</td>
                <td className="p-3 text-rose-600 font-bold">極差（需配合銀行營業時間並排隊）</td>
                <td className="p-3 text-xs text-rose-600">❌ 最不推薦，冤大頭首選</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-emerald-700">2. 線上結匯機場領取</td>
                <td className="p-3">現金賣出價（享 0.1%~0.15% 匯率折讓）</td>
                <td className="p-3 text-emerald-700 font-bold">完全 0 元免手續費！</td>
                <td className="p-3 font-bold text-emerald-700">優秀（出國當天機場櫃檯領鈔）</td>
                <td className="p-3 text-xs text-emerald-700">⭐⭐⭐⭐⭐ 高預算/大額換匯首選（台銀Easy購/兆豐）</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-sky-700">3. 桃機外幣 ATM 提款</td>
                <td className="p-3">現金賣出價（折讓約千分之 1 ~ 2）</td>
                <td className="p-3 text-sky-700 font-bold">本行 0 元 / 跨行僅 5 元！</td>
                <td className="p-3 font-bold text-sky-700">極佳（24 小時隨插隨領，紅眼班機救星）</td>
                <td className="p-3 text-xs text-sky-700">⭐⭐⭐⭐⭐ 出國當天最無腦快速</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-700">4. 外幣帳戶線上低接 + ATM 提現</td>
                <td className="p-3">即期賣出價（匯率最便宜）</td>
                <td className="p-3">ATM 提領補收「即期與現金微量差額」（約每萬日圓 10~20 元）</td>
                <td className="p-3">中等（需開立外幣帳戶並事先逢低換匯）</td>
                <td className="p-3 text-xs text-amber-700">⭐⭐⭐⭐ 投資理財老手、出國頻繁常客首選</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Plane className="w-6 h-6 text-sky-600" /> 2. 桃園機場外幣 ATM 24小時位置地圖與提領密技
        </h3>
        <p className="mb-4 text-gray-700">
          搭乘深夜或清晨紅眼班機，機場銀行櫃檯沒開怎麼辦？<strong>桃園機場航廈內設有多座 24 小時運作的外幣 ATM！</strong>只要拿任何一家台灣的普通台幣提款卡（無論郵局、國泰、玉山、中信），就能直接吐出日幣或美金現鈔！
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <Building className="w-5 h-5 text-indigo-600" /> 第一航廈 (T1) 外幣提款機分布
            </h4>
            <ul className="text-xs text-gray-700 space-y-2 list-disc pl-5">
              <li><strong>出境大廳 1 樓（管制區外）</strong>：台灣銀行、兆豐銀行櫃檯旁皆設有外幣提款機。</li>
              <li><strong>出境 3 樓管制區內（過安檢後）</strong>：台灣銀行登機長廊提款機（忘記在外面領的人在此還能最後補救！）。</li>
              <li><strong>地下 1 樓機捷連通道</strong>：備有台幣與外幣提款機。</li>
            </ul>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <Building className="w-5 h-5 text-sky-600" /> 第二航廈 (T2) 外幣提款機分布
            </h4>
            <ul className="text-xs text-gray-700 space-y-2 list-disc pl-5">
              <li><strong>出境大廳 3 樓（管制區外）</strong>：報到櫃檯中央（近 10/11 號櫃檯）設有兆豐銀行與台灣銀行外幣機。</li>
              <li><strong>地下 2 樓機捷票閘口旁</strong>：玉山銀行、台灣銀行 ATM 支援外幣提款。</li>
              <li><strong>出境 3 樓管制區內（過證照查驗後）</strong>：中央免稅店兩側設有台灣銀行提款機。</li>
            </ul>
          </div>
        </div>

        <div className="bg-sky-50 p-4 border-2 border-black sketch-border mb-8 text-sm text-sky-950">
          <p className="font-bold mb-1 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-sky-700" /> 提款機面額與提領額度防呆提醒：
          </p>
          <p className="text-xs leading-relaxed">
            • <strong>面額</strong>：日幣現鈔通常僅提供 <strong>10,000 日圓</strong> 面額大鈔；美金通常為 100 美元。若需要零錢，抵達日本後在機場買瓶飲料或儲值西瓜卡就能找開。<br />
            • <strong>提領上限</strong>：受限於跨行提款單筆上限（通常為新台幣 2 萬元）與單日累計上限（通常為新台幣 10 萬~15 萬元）。若要換大額，請分多筆提領。
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <MousePointer className="w-6 h-6 text-emerald-600" /> 3. 台灣銀行「Easy購」線上結匯 3 分鐘設定教學
        </h3>
        <p className="mb-4 text-gray-700">
          不需要開立台銀戶頭！只要上網點幾下，出國當天在機場登機前領現鈔，優雅免排隊：
        </p>
        <div className="space-y-3 mb-8">
          <div className="flex gap-3 items-start p-3 bg-white sketch-border border-2 border-black">
            <span className="font-black text-sm text-white bg-black px-2 py-0.5 sketch-border">Step 1</span>
            <p className="text-xs text-gray-700">
              搜尋進入「台灣銀行 Easy購外幣結匯」官網，選擇欲兌換幣別（如日圓 JPY、韓元 KRW、泰銖 THB）與提領金額。
            </p>
          </div>
          <div className="flex gap-3 items-start p-3 bg-white sketch-border border-2 border-black">
            <span className="font-black text-sm text-white bg-black px-2 py-0.5 sketch-border">Step 2</span>
            <p className="text-xs text-gray-700">
              選擇「提領日期」與「提領地點」（如：桃園國際機場第一航廈或第二航廈出境台銀櫃檯），並填寫護照身分資料。
            </p>
          </div>
          <div className="flex gap-3 items-start p-3 bg-white sketch-border border-2 border-black">
            <span className="font-black text-sm text-white bg-black px-2 py-0.5 sketch-border">Step 3</span>
            <p className="text-xs text-gray-700">
              在繳費期限內（通常為 2 小時內），使用任何一家台灣銀行的手機網銀轉帳付款，免收手續費！
            </p>
          </div>
          <div className="flex gap-3 items-start p-3 bg-white sketch-border border-2 border-black">
            <span className="font-black text-sm text-white bg-black px-2 py-0.5 sketch-border">Step 4</span>
            <p className="text-xs text-gray-700">
              出國當天攜帶<strong>身分證正本與交易通知書</strong>，直接到機場指定台銀櫃檯，不用抽號碼牌即刻領取全新現鈔。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-rose-600" /> 4. 日本/韓國當地 ATM 跨國領現：保命拒絕「DCC 陷阱」！
        </h3>
        <div className="p-5 bg-rose-50 border-2 border-black sketch-border mb-8 text-sm text-rose-950 space-y-3">
          <p className="font-bold text-rose-900 text-base flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-600" /> 在日本 7-11 (Seven Bank) 提款，螢幕二選一選錯直接多噴 10%！
          </p>
          <p className="leading-relaxed text-xs">
            出國在日本或韓國如果日幣現金不夠，拿開通「海外跨國提款功能」的台灣金融卡（如國泰、玉山、中信金融卡）在 7-11 或 Lawson 提款機領錢時，螢幕常常會出現讓你二選一的貨幣轉換畫面：
          </p>
          <div className="grid md:grid-cols-2 gap-3 my-2 text-xs">
            <div className="p-3 bg-white border border-rose-300 rounded">
              <span className="font-bold text-rose-600 block mb-1">❌ 陷阱選項：以新台幣 (TWD) 扣款</span>
              <p className="text-gray-600">
                這是惡名昭彰的 <strong>DCC（動態貨幣轉換）</strong>！當地收單銀行會自行設定極差的匯率，並加收 4% ~ 10% 的高額手續費，提領 5 萬日圓可能莫名多虧上千元台幣！
              </p>
            </div>
            <div className="p-3 bg-white border border-emerald-400 rounded">
              <span className="font-bold text-emerald-700 block mb-1">✅ 正確選項：以日圓 (JPY) 扣款</span>
              <p className="text-gray-700">
                務必選擇<strong>「以當地貨幣（JPY/KRW）結算」</strong>！匯率將交由國際發卡組織（Visa / Mastercard）以當日公定國際清算匯率計算，僅收取國際組織清算費與發卡行手續費，成本遠遠低於 DCC！
              </p>
            </div>
          </div>
          <p className="text-xs font-bold text-gray-800">
            💡 刷卡結帳同理：店員問你「Charge in TWD or JPY?」，100% 堅定回答「JPY Please!」，拒當被匯差剝削的肥羊！
          </p>
        </div>
      </>
    )
  },
  {
    id: 'souvenir-packing-carry-on-vs-checked-baggage-rules-2026',
    category: '行李圖解',
    title: '【2026 出國伴手禮打包防雷全圖解】布丁果凍隨身手提直接被丟！日韓泰伴手禮「手提 vs 託運」避沒收大對決：100ml液體陷阱、泡麵肉品檢疫與自拍棒腳架新規',
    author: '黑白飛地勤教官',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=800&q=80',
    imageAlt: '行李箱打包伴手禮與機場安檢',
    excerpt: '在日本買了名產布丁、烤布蕾在安檢門被海關勒令當場吃掉或丟掉？回台灣帶了含肉泡麵被農檢犬聞出來直接開罰 20 萬？2026 最新出國血拚打包避坑圖解：哪些伴手禮「看起來像固體其實是液體」必須託運？哪些含鋰電池/高壓噴霧絕對不能託運？自拍棒、摺疊傘、半熟溫泉蛋、犬貓零食防踩雷清單全整理！',
    badge: '伴手禮打包避沒收',
    content: (
      <>
        <div className="bg-rose-50 border-2 border-black sketch-border p-6 mb-8 text-black">
          <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
            <Luggage className="w-6 h-6 text-rose-600" /> 機場垃圾桶裡全是名產！別讓買好的伴手禮變成海關戰利品
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            每次在成田機場、關西機場或首爾仁川機場安檢門口，總能看到一堆台灣遊客蹲在垃圾桶旁邊狂吞布丁、整盒草莓奶酪，或者眼睜睜看著價值幾千元的名牌保養品、味噌醬、果醬被地勤整袋丟棄。更有甚者，回台灣機場提領行李走綠線時，被超萌的米格魯檢疫犬一屁股坐下，直接收到 20 萬元重罰罰單！這篇圖解教你分清「隨身手提」與「行李託運」的生與死！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-rose-600" /> 1. 痛哭現場！「看似固體實為液體」的隨身手提安檢死穴
        </h3>
        <p className="mb-4 text-gray-700">
          民航局國際標準：<strong>凡隨身手提攜帶之液體、膠狀及噴霧類物品 (LAGs)，單一容器容積不得超過 100 毫升 (ml)，且必須全部裝入 1 公升透明夾鏈袋內</strong>。而許多大家以為是「固體」的美味伴手禮，安檢通通認定為「膠狀/液體」：
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-white border-2 border-black sketch-border">
            <h4 className="font-bold text-sm mb-2 text-rose-700 flex items-center gap-1.5">
              <XCircle className="w-4 h-4 text-rose-600" /> 手提必被沒收（一律必須放託運行李）
            </h4>
            <ul className="text-xs space-y-1.5 text-gray-700 list-disc pl-5">
              <li><strong>超商布丁 / 烤布蕾 / 奶酪 / 豆花</strong>（含水量過高，100% 認定為膠狀液體！）</li>
              <li><strong>吸吸果凍 / 蒟蒻果凍袋裝</strong>（超過 100ml 整包當場丟棄）</li>
              <li><strong>生巧克力 / 抹茶生巧克力磚</strong>（部分機場安檢認定生巧克力含水量偏高需託運）</li>
              <li><strong>蜂蜜 / 楓糖漿 / 果醬 / 巧克力醬 / 花生醬</strong></li>
              <li><strong>明太子醬 / 韓式辣醬 / 泡菜（含湯汁）</strong></li>
              <li><strong>溫泉味噌 / 豆腐乳 / 芥末醬膏</strong></li>
              <li><strong>罐頭類（水果罐頭、鮪魚罐頭、鰻魚罐頭，因含湯汁皆算液體）</strong></li>
              <li><strong>雪花球 / 水晶球紀念品</strong>（球體內的水超過 100ml 一律沒收！）</li>
            </ul>
          </div>

          <div className="p-4 bg-emerald-50 border-2 border-black sketch-border">
            <h4 className="font-bold text-sm mb-2 text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 手提完全合法（可帶上飛機慢慢吃）
            </h4>
            <ul className="text-xs space-y-1.5 text-gray-800 list-disc pl-5">
              <li><strong>常溫乾式餅乾糕點</strong>（如白色戀人、東京芭娜娜、薯條三兄弟、NY起司餅）</li>
              <li><strong>乾燥巧克力、硬糖、雷神巧克力</strong></li>
              <li><strong>仙貝、米果、洋芋片</strong></li>
              <li><strong>單顆一口吃獨立包裝硬蒟蒻果凍</strong>（如一口吃小果凍，但仍建議託運防爭議）</li>
              <li><strong>茶葉乾茶包、即溶咖啡粉包</strong></li>
              <li><strong>過安檢後在機場免稅店內購買的所有液體/酒類/保養品</strong>（免稅店會用專用透明防拆密封袋包裝，且轉機前不得拆封）。</li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Scale className="w-6 h-6 text-indigo-600" /> 2. 隨身手提 vs 託運：伴手禮與生活物品「紅白大對決」
        </h3>

        <div className="overflow-x-auto mb-6">
          <table className="w-full text-left text-sm border-2 border-black sketch-border bg-white">
            <thead className="bg-gray-100 border-b-2 border-black">
              <tr>
                <th className="p-3">隨身物品 / 伴手禮品項</th>
                <th className="p-3">隨身手提帶上機</th>
                <th className="p-3">大行李箱託運</th>
                <th className="p-3">官方規定與避坑重點</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-xs">
              <tr>
                <td className="p-3 font-bold text-gray-900">行動電源 / 鋰電池</td>
                <td className="p-3 text-emerald-600 font-bold">⭕ 只能手提隨身</td>
                <td className="p-3 text-rose-600 font-bold">❌ 嚴禁託運（重罰）</td>
                <td className="p-3">必須標示額定容量，小於 100Wh 免報備；100~160Wh 限帶 2 顆。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-gray-900">自拍棒 / 相機腳架</td>
                <td className="p-3 text-amber-600 font-bold">⚠️ 有條件手提</td>
                <td className="p-3 text-emerald-600 font-bold">⭕ 建議一律託運</td>
                <td className="p-3">管徑未滿 1 公分且收合後<strong>長度小於 60 公分</strong>才可手提；超過 60cm 安檢直接沒收！</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-gray-900">剪刀 / 修眉刀 / 指甲剪</td>
                <td className="p-3 text-rose-600 font-bold">❌ 嚴禁隨身手提</td>
                <td className="p-3 text-emerald-600 font-bold">⭕ 必須放託運</td>
                <td className="p-3">任何具攻擊性刃件、利器（水果刀、美工刀、修眉刀、剪刀）手提必丟。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-gray-900">無線充電式離子夾/電捲棒</td>
                <td className="p-3 text-rose-600 font-bold">❌ 日本出境手提禁用</td>
                <td className="p-3 text-rose-600 font-bold">❌ 託運也嚴禁！</td>
                <td className="p-3">日本國土交通省嚴格規定：含不可拆卸鋰電池之美髮離子夾，手提託運皆不能出境！插座插電款則皆可。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-gray-900">清酒 / 威士忌 / 梅酒</td>
                <td className="p-3 text-rose-600 font-bold">❌ 安檢前手提禁帶</td>
                <td className="p-3 text-emerald-600 font-bold">⭕ 託運每人限 5 公升</td>
                <td className="p-3">酒精度 24%~70% 託運合計上限 5 公升；入境台灣年滿 18 歲每人享 1 公升免稅額度。</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-gray-900">拋棄式暖暖包</td>
                <td className="p-3 text-emerald-600 font-bold">⭕ 未開封少數可手提</td>
                <td className="p-3 text-emerald-600 font-bold">⭕ 可託運</td>
                <td className="p-3">鐵粉拋棄式暖暖包少量可帶；若為「充電式發熱暖暖包」（含鋰電池）則只能手提！</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldAlert className="w-6 h-6 text-rose-600" /> 3. 回台灣海關動植物防檢疫：帶錯一包重罰 20 萬台幣！
        </h3>
        <p className="mb-4 text-gray-700">
          這是最多台灣遊客不小心傾家蕩產的終極地雷！為防範非洲豬瘟與動植物疫病，農業部動植物防疫檢疫署法規極度嚴格：
        </p>

        <div className="space-y-4 mb-8">
          <div className="p-4 bg-rose-50 border-2 border-black sketch-border">
            <h4 className="font-bold text-rose-900 mb-2 flex items-center gap-1.5">
              <Bomb className="w-5 h-5 text-rose-700" /> 絕對禁止帶回台灣之肉品生鮮（首次違規直接罰 20 萬元）：
            </h4>
            <div className="grid md:grid-cols-2 gap-2 text-xs text-rose-950">
              <div>
                • <strong>豬肉製品（肉乾、香腸、火腿、臘肉、肉鬆蛋捲、肉包）</strong><br />
                • <strong>生鮮蔬菜水果</strong>（日本水蜜桃、草莓、葡萄、哈密瓜等一律不能帶回國）<br />
                • <strong>半熟蛋、溫泉蛋、生雞蛋</strong>（半熟液體蛋黃具傳染禽流感風險，嚴禁攜帶；完全熟透之真空包裝鐵蛋除外）
              </div>
              <div>
                • <strong>含有禽畜肉成分之寵物飼料與零食</strong>（日本買的貓肉泥、狗肉條、雞肉乾零食）<br />
                • <strong>植物生種子、帶土植物、新鮮人參</strong><br />
                • <strong>生肉、未完全熟化禽肉製品（如鴨翅、鴨舌、雞腳）</strong>
              </div>
            </div>
          </div>

          <div className="p-4 bg-amber-50 border-2 border-black sketch-border">
            <h4 className="font-bold text-amber-900 mb-2 flex items-center gap-1.5">
              <Pill className="w-5 h-5 text-amber-700" /> 泡麵究竟能不能帶回台灣？防檢署判斷標準一次看：
            </h4>
            <p className="text-xs text-amber-950 leading-relaxed">
              • <strong>可以帶</strong>：經過高溫高壓滅菌之「軟式罐頭料理包」泡麵（如滿漢大餐、台灣/日本牛肉麵料理包）；海鮮風味、純素泡麵。<br />
              • <strong>具爭議風險</strong>：含乾燥豬肉塊/肉燥乾燥肉粒之泡麵（如部分日清乾燥肉塊杯麵）。雖然乾燥處理泡麵原則放寬，但若肉塊體積較大或含偶蹄類成分，仍可能被檢驗官攔下銷毀。<br />
              • <strong>金牌保命神招：主動走「紅線申報櫃檯」！</strong>抵達台灣機場領好託運行李後，如果你的行李內有任何「不確定能不能帶的食品/泡麵」，<strong>千萬不要走免申報綠線！</strong>直接推行李走到海關動植物檢疫申報紅線櫃檯，拿給防疫官檢查。<strong>只要主動申報，就算判定不能帶，也只是當場丟棄銷毀，罰金 0 元完全免罰！</strong>如果心存僥倖走綠線被檢疫犬聞出，那就是現開 20 萬元罰單，毫無寬限餘地！
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Package className="w-6 h-6 text-indigo-600" /> 4. 名產防碎防爆打包 3 大訣竅
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-sm text-gray-900 mb-1">1. 夾心餅乾放行李正中心</div>
            <p className="text-xs text-gray-600 leading-relaxed">
              易碎的餅乾禮盒千萬別貼著行李箱外殼放置。用厚毛衣、羽絨外套包裹在外層形成緩衝層，即使地勤摔行李箱也能完好無缺。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-sm text-gray-900 mb-1">2. 玻璃瓶酒類雙層防水密封</div>
            <p className="text-xs text-gray-600 leading-relaxed">
              高空貨艙氣壓會使液體瓶蓋承受壓力。先套氣泡袋，再裝進防水厚夾鏈袋封口，萬一不幸破裂也不會染髒整箱衣服。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-sm text-gray-900 mb-1">3. 留足 1.5kg 緩衝重量</div>
            <p className="text-xs text-gray-600 leading-relaxed">
              伴手禮的紙盒、手提袋與防撞包材往往比想像更重！在飯店用手提行李秤預留 1.5 公斤餘裕，避免到機場櫃檯開箱狼狽移物的慘劇。
            </p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'okinawa-family-churaumi-dino',
    category: '必讀攻略',
    title: '小孩電力放光光！沖繩親子景點首選：水族館＋恐龍樂園半日遊攻略',
    author: '黑白飛超人爸媽',
    readTime: '15 分鐘',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    imageAlt: '美麗海水族館與恐龍樂園',
    excerpt: '帶小孩去沖繩，除了玩水跟溜滑梯公園，還有什麼景點能讓孩子為之瘋狂，甚至回頭率100%？這篇分享我們實際走訪北部「美麗海水族館」加上隱藏版神級景點「DINO恐龍PARK 山原亞熱帶之森」的超完美順路半日遊攻略，真實心得、避雷指南一次看。保證小孩電力放光光，上車秒睡！',
    badge: '👶 親子神路線',
    content: (
      <>
        <div className="space-y-6">
          <p className="text-xl leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-2">
            帶小孩出國，到底是在放鬆還是換個地方修行？相信這是很多父母訂下沖繩機票那一刻，心中最大的問號。
            在歷經了數次小孩滿場飛奔、夫妻差點在街頭吵架的洗禮後，我終於領悟到了親子旅遊的真諦：「只要能把小孩電力放光光，而且大人不用跟著狂奔，那就是好行程！」
          </p>

          <p>
            這次沖繩行，我們決定把一整個上午的時間留給北部的名護與本部町。說到沖繩北部，大家的第一直覺絕對是「美麗海水族館」。
            但如果大老遠開車一個多小時只去水族館，小孩大概下午一點就會在車上「睡太飽」，導致晚上回飯店繼續生龍活虎。
            所以，我們在水族館的行程前，安插了一個超級神級的順路景點——位於名護的<strong>「DINO恐龍PARK 山原亞熱帶之森」</strong>。
            這兩個景點搭配起來，不僅車程超順，而且「一動一靜」，保證讓家裡的小怪獸們在中午吃完飯後，上車直接昏睡到南部！
          </p>

          <div className="my-8">
            <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80" alt="沖繩恐龍公園" className="grayscale w-full h-auto rounded-lg shadow-lg border-4 border-black" />
            <p className="text-center text-sm text-gray-500 mt-2">完全隱藏在真實亞熱帶雨林中的恐龍公園，臨場感十足。</p>
          </div>

          <h3 className="flex items-center gap-2 text-2xl font-bold mt-12 mb-6 sketch-border p-3 bg-green-50 inline-block">
            <CheckCircle2 className="w-6 h-6 text-green-600" /> 超完美半日遊時間軸推薦
          </h3>

          <div className="bg-white p-6 sketch-border border-dashed shadow-md mb-8">
            <ul className="space-y-4">
              <li className="flex gap-4">
                <span className="font-bold text-green-700 min-w-[70px]">09:00</span>
                <span>抵達 <strong>DINO恐龍PARK 山原亞熱帶之森</strong> (預計停留 1.5 小時)</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-green-700 min-w-[70px]">10:30</span>
                <span>前往美麗海水族館 (車程約 20 分鐘)</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-green-700 min-w-[70px]">11:00</span>
                <span>抵達 <strong>美麗海水族館</strong> (預計停留 3 小時)</span>
              </li>
              <li className="flex gap-4">
                <span className="font-bold text-green-700 min-w-[70px]">14:00</span>
                <span>海洋博公園周邊午餐、準備南返 (此時小孩通常已陣亡在安全座椅上👶💤)</span>
              </li>
            </ul>
          </div>

          <h3 className="flex items-center gap-2 text-2xl font-bold mt-12 mb-6 sketch-border p-3 bg-yellow-50 inline-block">
            <Leaf className="w-6 h-6 text-yellow-600" /> 第一站：DINO恐龍PARK 山原亞熱帶之森
          </h3>

          <p>
            「走，我們去森林裡看真的老爺爺恐龍！」這是我在車上對兒子說的話。
            DINO 恐龍 PARK 並不是那種有著巨大遊樂設施的現代化樂園，它其實是附屬在「御菓子御殿 (名護店)」旁邊的一個亞熱帶雨林步道。
            一開始我對它的期望值並不高，心想大概就是幾個塑膠恐龍擺在路邊吧？但我徹底錯了！
          </p>

          <h4 className="text-xl font-bold mt-6 mb-3">📍 真實度破表的「侏儸紀公園」體驗</h4>
          <p>
            一走進去，迎面而來的是高聳入雲的筆筒樹 (據說是日本唯一的筆筒樹原生林)，交錯的蕨類植物把天空遮蔽了一大半，濕潤的空氣和蟲鳴鳥叫，瞬間讓人有種走入電影《侏羅紀公園》片場的錯覺。
          </p>
          <p className="mt-4">
            重點來了！這裡的恐龍是<strong>「會動且會發出聲音的」</strong>！全園區大概有 80 幾隻恐龍，隱藏在樹叢間、草叢裡，甚至是你的頭頂上。
            當你走近時，感應器會捕捉到物體移動，恐龍就會突然擺頭、張開血盆大口，並配上超級逼真的吼叫聲。
            我兒子（5歲）一開始嚇得緊緊抱住我的大腿，但過了 10 分鐘習慣後，他開始滿場飛奔，到處尋找下一個目標：「爸爸你看！那裡有三角龍！」「媽媽！迅猛龍在看我們！」
            光是在這條上上下下佈滿階梯的森林步道裡尋寶，就足足耗掉了他極大的體力。
          </p>

          <h4 className="text-xl font-bold mt-6 mb-3">⚠️ 給父母的真實避雷與建議</h4>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li><strong>絕對不能推嬰兒車：</strong> 步道幾乎都是階梯、石板路和爬坡，帶小嬰兒請務必準備背巾！推車只會讓你懷疑人生。</li>
            <li><strong>防蚊液噴好噴滿：</strong> 這裡是真正的亞熱帶雨林，蚊蟲非常毒。請在身上和衣服上狂噴防蚊液，尤其小孩的腿部。</li>
            <li><strong>夏天非常悶熱：</strong> 林間風吹不進來，夏天來會爆汗，建議攜帶手持電風扇和毛巾，並隨時補充水分。</li>
            <li><strong>太小或太膽小的孩子可能崩潰：</strong> 如果你的孩子極度害怕大型會動的怪獸，這裡可能會讓他們從頭哭到尾。建議行前先給他們看一點影片做心理建設。</li>
            <li><strong>紀念品店是終極大魔王：</strong> 出口會直接連接御菓子御殿的賣場與一整區的恐龍紀念品，請看緊荷包！(而且賣場冷氣超強，剛剛流了一身汗走進來真的超爽快)</li>
          </ul>

          <h3 className="flex items-center gap-2 text-2xl font-bold mt-12 mb-6 sketch-border p-3 bg-blue-50 inline-block">
            <Ship className="w-6 h-6 text-blue-600" /> 第二站：沖繩美麗海水族館 (Churaumi Aquarium)
          </h3>

          <p>
            離開恐龍公園，小孩在車上冷氣一吹，眼皮已經開始微微下垂。但只要跟他們說：「我們要去看超大的鯨鯊和海豚囉！」電池又會瞬間充回 50%。
            從名護開車到本部町的美麗海水族館（海洋博公園）大概只要 20 幾分鐘，非常順暢。
          </p>

          <div className="my-8">
            <img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80" alt="沖繩美麗海水族館" className="grayscale w-full h-auto rounded-lg shadow-lg border-4 border-black" />
            <p className="text-center text-sm text-gray-500 mt-2">黑潮之海的震撼，是照片永遠無法完全傳遞的。</p>
          </div>

          <p>
            水族館的攻略網路上已經太多了，這裡我只分享<strong>「父母視角」</strong>的真實作戰心得。
          </p>

          <h4 className="text-xl font-bold mt-6 mb-3">📍 停車請直攻「P7 立體停車場」</h4>
          <p>
            海洋博公園超級巨大，如果停錯停車場，你可能要推著推車走 15 分鐘才會到水族館入口。
            <strong>強烈建議導航請設定「P7 立體停車場」</strong>，這裡是距離水族館入口最近的停車場，而且因為是立體的，車子不會被沖繩的烈日曬成烤箱。
          </p>

          <h4 className="text-xl font-bold mt-6 mb-3">📍 觸摸池與黑潮之海：小孩的驚嘆號時刻</h4>
          <p>
            一進門的「觸摸池」絕對是小孩第一個瘋狂的地方。可以親手摸到海星和海參，觸感非常奇妙（雖然媽媽我本人覺得很像在摸粗糙的小黃瓜）。旁邊設有洗手台，記得帶條小毛巾擦手。
          </p>
          <p className="mt-4">
            整個水族館的動線是一路往下走的，對於推嬰兒車的家庭非常友善（這點跟恐龍公園完全相反，令人感動的無障礙設施）。
            沿途各種色彩鮮豔的熱帶魚、巨大的龍蝦，都讓小孩看得目不轉睛。
            最後重頭戲來到「黑潮之海」。幾層樓高的巨大水槽，鯨鯊與鬼蝠魟在眼前緩緩游過。
            那種震撼力，即便是失控的小孩也會瞬間安靜下來（大概能維持 3 分鐘的神奇安靜時光）。我們就坐在水槽前的階梯上，看著兩隻鯨鯊優雅地轉彎，那一刻真的覺得這趟旅行值了。
          </p>

          <h4 className="text-xl font-bold mt-6 mb-3">📍 戶外區的海豚表演（Okichan 劇場）</h4>
          <p>
            水族館館內的活動結束後，千萬別急著走。戶外的海豚劇場目前是<strong>完全免費</strong>的！
            （註：因為原劇場維修，目前改在旁邊較小的海豚潟湖表演，但依然精彩）。
            海豚跳躍、唱歌、水花四濺，加上背景是一望無際的東海，小孩看得又叫又跳。
            看完海豚表演，如果小孩還有最後一絲電力，海洋博公園內還有免費的「兒童樂園（攀爬網）」，但通常在看完海豚後，小孩的電力欄位已經呈現紅色閃爍狀態了。
          </p>

          <h3 className="flex items-center gap-2 text-2xl font-bold mt-12 mb-6 sketch-border p-3 bg-red-50 inline-block">
            <Ticket className="w-6 h-6 text-red-600" /> 購票小建議與總結
          </h3>

          <ul className="list-disc pl-6 space-y-2 mb-8">
            <li>
              <strong>套票最划算：</strong> 如果你確定這兩個點都會去，非常建議購買像「沖繩 Fun Pass」或是旅行社的景點套票，不僅比現場買便宜，還能省去排隊購票的時間（帶小孩最怕的就是排隊！）。
            </li>
            <li>
              <strong>備用衣物不可少：</strong> 小孩在恐龍公園會流汗，在水族館吃冰可能會弄髒，看海豚可能會被些微水花濺到，車上隨時準備一套乾淨衣物。
            </li>
            <li>
              <strong>推車的取捨：</strong> 恐龍公園請用背巾，水族館強烈建議帶推車（因為海洋博公園腹地很大，小孩走出來一定會討抱）。
            </li>
          </ul>

          <p className="text-lg font-bold text-center mb-10">
            跑完這兩個行程，坐上安全座椅不到十分鐘，後座就傳來了均勻的呼吸聲。
            看著他們熟睡的臉龐，我跟老公在駕駛座上相視一笑：「太棒了！接下來的 1.5 小時回程，是屬於我們大人的安靜時光啦！」
            這條北部放電路線，誠摯推薦給所有準備到沖繩修行的爸爸媽媽們！
          </p>

          <div className="text-center bg-yellow-50 p-8 sketch-border border-yellow-200 mt-8 mb-4">
            <h4 className="text-2xl font-bold text-yellow-900 mb-4 flex items-center justify-center gap-2">
              <Ticket className="w-6 h-6 text-yellow-600" />
              免排隊！省錢套票這裡買
            </h4>
            <p className="text-gray-700 mb-6">聰明的爸媽都不現場買票！提前線上買好 Okinawa Fun Pass 或電子門票，直接掃 QR Code 入園，省去小孩排隊崩潰的風險！</p>
            <a 
              href="https://onelink.one/s/j7GYr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black hover:bg-yellow-500 hover:text-black text-white font-bold py-4 px-8 sketch-border transition-all duration-300 transform hover:-translate-y-1 text-lg group"
            >
              🎉 查看所有早鳥優惠與必買套票
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </a>
            <p className="mt-4 text-xs text-gray-500">建議選擇包含美麗海水族館與恐龍公園的自選景點套票，買越多省越多喔！</p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'article-okinawa-blue-cave',
    category: '必讀攻略',
    title: '深入沖繩絕美秘境：青之洞窟（藍洞）浮潛與水肺潛水 100% 真實體驗全攻略',
    author: '黑白飛潛水客',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=800&q=80',
    imageAlt: '沖繩青之洞窟潛水體驗',
    excerpt: '很多人到沖繩的第一個願望清單就是「青之洞窟（藍洞）」！但不會游泳真的可以去嗎？浮潛跟水肺潛水到底差在哪？這篇完整記錄我兩次前往沖繩藍洞，分別體驗浮潛與水肺的 100% 真實心得以及防雷建議。',
    badge: '🤿 沖繩必玩',
    content: (
      <>
        <div className="prose prose-lg max-w-none">
          <p className="lead text-xl text-gray-700 leading-relaxed mb-6 font-medium">
            如果你問我，沖繩最推薦的水上活動是什麼？那絕對是位於恩納村真榮田岬的「青之洞窟」（又稱藍洞）。全世界只有少數幾個地方擁有這種獨特的藍色洞窟地形（像是義大利卡布里島），而距離台灣只要一小時半航程的沖繩，就能讓你親眼目睹這如夢似幻的寶石藍光芒！
          </p>
          <p className="mb-8">
            但網路上的宣傳照都很美，實際體驗究竟如何？不會游泳的「旱鴨子」真的能下水嗎？人會不會多到像下水餃？這篇文章將毫無保留地分享我兩次前往沖繩藍洞——一次體驗浮潛、一次挑戰水肺潛水的最真實心得。不賣弄專業術語，只告訴你最真實的感受，還有那些旅行社不會告訴你的防雷小撇步！
          </p>

          <h3 className="flex items-center gap-2 text-2xl font-bold mt-12 mb-6 sketch-border p-3 bg-blue-50 inline-block">
            <ShieldCheck className="w-6 h-6 text-blue-600" /> 一、旱鴨子的終極大哉問：浮潛 vs. 水肺潛水，到底怎麼選？
          </h3>
          <p className="mb-4">這是所有人在預約前最掙扎的問題。這裡幫你直接破題比較：</p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="sketch-border p-6 bg-white shrink-0">
              <h4 className="text-xl font-bold mb-3 flex items-center gap-2"><Map className="w-5 h-5 text-teal-600" /> 1. 浮潛 (Snorkeling)</h4>
              <p className="mb-2 text-gray-700"><strong>真實感受：</strong> 穿著防寒衣（本身就有巨大浮力）加上救生衣，你基本上就是一塊「會呼吸的保麗龍」，想沉下去都很難。教練會拉著一個大型浮板，你只需要把手抓住浮板的邊緣，把臉埋進水裡，教練會像拖車一樣把你拖進洞窟裡。</p>
              <ul className="list-disc pl-5 mt-3 space-y-1 text-gray-700">
                <li className="text-green-700"><strong>優點：</strong>心理壓力極小，幾乎不需要任何學習。適合帶著小孩（通常5歲以上）或極度怕水的長輩。</li>
                <li className="text-red-700"><strong>缺點：</strong>你是浮在水面上的，往下看會跟魚群有一段距離。人多的時候水面上會擠滿其他店家的浮板，有時會踢到別人的腳。</li>
              </ul>
            </div>
            <div className="sketch-border p-6 bg-white shrink-0">
              <h4 className="text-xl font-bold mb-3 flex items-center gap-2"><Ship className="w-5 h-5 text-indigo-600" /> 2. 水肺潛水 (Scuba Diving)</h4>
              <p className="mb-2 text-gray-700"><strong>真實感受：</strong> 這是我目前覺得最值回票價的體驗。背著氧氣瓶下潛到大概 5-8 公尺深的地方。在水底，你可以真正跟魚群平視，感受零重力的飛行體驗。</p>
              <ul className="list-disc pl-5 mt-3 space-y-1 text-gray-700">
                <li className="text-green-700"><strong>優點：</strong>視角完全不同！你是在魚群裡面，而不是從上面看動物。從水底抬頭往上看藍洞的洞口時，陽光折射穿透水面的漸層藍，美得讓人忘記呼吸！</li>
                <li className="text-red-700"><strong>缺點：</strong>裝備超級重！需要背著它走一段路（除非選船潛），且需要克服心理障礙與學會耳壓平衡。</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-yellow-50 p-4 sketch-border border-yellow-400 mb-10 text-gray-800">
            <strong>💡 黑白飛的誠心建議：</strong> 如果你完全不怕水，強烈建議直接報名<strong>體驗潛水（水肺）</strong>！即使沒有潛水執照也可以參加，教練會全程拎著你的氣瓶，你甚至連游泳都不用會，只要會呼吸跟耳壓平衡就好了。
          </div>

          <h3 className="flex items-center gap-2 text-2xl font-bold mt-12 mb-6 sketch-border p-3 bg-blue-50 inline-block">
            <CalendarDays className="w-6 h-6 text-blue-600" /> 二、預約與報到：事前準備與停車場的血淚史
          </h3>
          <p className="mb-4">我這次是在出發前一個月，透過線上平台預訂了當地的潛水店。選擇潛水店有兩個黃金標準：</p>
          <ul className="list-decimal pl-6 mb-6 space-y-2 text-gray-700">
            <li><strong>這關乎生命安全—語言溝通：</strong> 一定要有中文教練或英文流利的教練。水下溝通直接影響安全與體驗感，如果聽不懂日文，千萬不要隨便報名純日語的潛店。</li>
            <li><strong>登島方式—包船 / 步行：</strong> 青洞下水有兩種方式，「搭船」或是「從真榮田岬走階梯下水」。搭船較輕鬆，不用背重裝備走長台階；步行下水則充滿挑戰但也省下一筆小費用。</li>
          </ul>
          <p className="font-bold text-red-600 mb-6">⚠️ 交通血淚史：真榮田岬的排隊地獄</p>
          <p className="mb-8 text-gray-700">
            我們是租車自駕前往真榮田岬。強烈提醒大家，<strong>千萬要提早抵達！</strong> 真榮田岬的停車場位置有限，遇到夏天旺季（尤其是早上 9 點到中午），停車場外會大排長龍，有時候光排隊等車位就要花上 40 分鐘。如果遲到被取消行程通常是不能退費的！我們當天提早了快一小時到，才勉強在報到時間前停好車。
          </p>

          <h3 className="flex items-center gap-2 text-2xl font-bold mt-12 mb-6 sketch-border p-3 bg-blue-50 inline-block">
            <BedDouble className="w-6 h-6 text-blue-600" /> 三、換裝與下水前：像企鵝一樣的陸上考驗
          </h3>
          <p className="mb-4">
            到潛水店集合後，第一件事就是填寫健康狀況聲明書，接著領取防寒衣、面鏡和蛙鞋。
            防寒衣非常緊，需要把自己硬「塞」進去。教練會用流利的中文進行岸上大特訓：
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
            <li><strong>用嘴巴呼吸：</strong> 咬住二級頭，只用嘴巴吸氣、吐氣，絕對不能用鼻子（面鏡已經把鼻子罩住了，用鼻子吐氣面鏡會進水或起霧）。</li>
            <li><strong>面鏡排水：</strong> 萬一面鏡真的進水了怎麼辦？按住面鏡上方邊緣，用力用「鼻子」哼氣，水就會從下方排出。</li>
            <li><strong>耳壓平衡：</strong> 這最重要！捏住鼻子，用力像擤鼻涕一樣把氣往耳朵送，直到聽到耳朵發出「啵」的一聲。</li>
          </ul>
          <p className="mb-8 text-gray-700">
            教學完畢後重頭戲來了：<strong>背氣瓶</strong>。一個氣瓶大約有 15-20 公斤重，加上身上的配重鉛塊。教練幫我背上去的那一瞬間，我不誇張，整個人差點往後倒。你只能像一隻笨重的企鵝，彎著腰，碎步跟著教練走到海邊。走那段大約一百多階的長階梯時，真的是滿身大汗。但請相信我，<strong>只要一泡進海裡，所有重量就會瞬間被浮力抵消！</strong> 辛苦只在陸地上。
          </p>

          <h3 className="flex items-center gap-2 text-2xl font-bold mt-12 mb-6 sketch-border p-3 bg-blue-50 inline-block">
            <Sparkles className="w-6 h-6 text-blue-600" /> 四、水下的重頭戲：潛入發光的藍色幻境
          </h3>
          <h4 className="text-xl font-bold mb-2 text-gray-800">1. 被熱帶魚包圍的震撼</h4>
          <p className="mb-4 text-gray-700">
            下潛到大約 3 公尺深時，眼前的景象瞬間豁然開朗。沖繩的海水清澈度極高，能見度隨便都有 20 公尺以上。成群的燕魚、雀鯛就在面前游來游去。教練拿出事先準備好的麵包讓我們餵魚。你只要把麵包在水裡輕輕搓揉，魚群就會像見到偶像一樣蜂擁而至，直接在你手邊啄食，甚至會感覺到小魚輕輕啄到手指，那種零距離接觸真的太讓人感動了。
          </p>

          <h4 className="text-xl font-bold mb-2 text-gray-800 mt-6">2. 難以忘懷的青之洞窟寶石藍</h4>
          <p className="mb-8 text-gray-700">
            教練從背後抓著我們氣瓶上的閥門，像拎小雞一樣控制我們的方向，慢慢牽我們游進青之洞窟的洞口。
            <br/><br/>
            洞窟深處其實暗暗的，頭頂上的岩壁偶爾有蝙蝠拍動翅膀的身影。當我們游到洞窟最深處，教練要我們轉身往洞口的方向看——那是一幅我這輩子都不會忘記的畫面。
            <br/><br/>
            外面的陽光穿透海水，經過海底白色石灰岩沙地的反射，從洞口底層透射進來。整個水底散發著一種極度不真實的、螢光般的寶石藍色！那種藍色不是任何人工顏料可以調出來的，它清澈透明且似乎自帶光源。水面上浮潛的遊客變成一個個黑色的剪影，搭配著發光的立體藍色背景，有一種置身外太空艙看著宇宙發光的感覺。
          </p>

          <div className="my-8">
             <img src="https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=800&q=80" alt="沖繩潛水" className="grayscale w-full h-auto rounded-lg shadow-lg border-4 border-black" />
             <p className="text-center text-sm text-gray-500 mt-2">如同寶石般閃耀的海水，完全不需濾鏡。</p>
          </div>

          <h3 className="flex items-center gap-2 text-2xl font-bold mt-12 mb-6 sketch-border p-3 bg-blue-50 inline-block">
            <AlertTriangle className="w-6 h-6 text-blue-600" /> 五、真實的缺點與防雷建議（必讀！）
          </h3>
          <p className="mb-4 text-gray-700">網路上大家都在激推藍洞，但身為真實體驗者，我必須用過來人的血淚告訴你幾個需要注意的地雷：</p>
          
          <ul className="space-y-6 text-gray-700 mb-8">
            <li className="bg-white p-4 sketch-border border-red-200">
              <strong className="text-red-600 block text-lg mb-2">雷點 1：人有時候真的太多了！</strong>
              青之洞窟空間有限。在暑假旺季的早上 10 點到下午 2 點，洞窟裡面的人會多到像信義區的跨年晚會。水面浮潛的人會擠成一團，教練們甚至要在面上互相大喊借過。
              <div className="mt-2 text-blue-800 bg-blue-50 p-2 text-sm rounded"><strong>💡 防雷破解：</strong> 如果想要寧靜的體驗，強烈建議報名「早上清晨第一梯次」（通常是早上 7:00 或 7:30）。雖然要極度早起，但這時候光線最美、人煙稀少，你才能獨享藍洞甚至拍出沒有路人的完美空景！</div>
            </li>
            <li className="bg-white p-4 sketch-border border-red-200">
              <strong className="text-red-600 block text-lg mb-2">雷點 2：海況不佳會「禁游」或「改地點」</strong>
              真榮田岬的青之洞窟非常「吃天氣」。如果風浪太大，岸邊會掛起紅旗禁止所有下水活動。潛店通常會提供兩個方案：A.取消退費 / B.改去旁邊浪小的「裏真榮田」海灘。替代海灘雖然沒有藍洞，但其實沖繩水質好，外海的珊瑚跟熱帶魚依然多到爆炸，如果不想敗興而歸，去替代潛點餵魚也是很棒的選擇。
            </li>
            <li className="bg-white p-4 sketch-border border-red-200">
              <strong className="text-red-600 block text-lg mb-2">雷點 3：暈浪問題絕對不能輕視</strong>
              不管是浮潛還是水肺潛水，在海面上漂浮時，波浪不斷上下晃動很容易誘發暈浪。我同團的朋友就是在水面等待下潛時，因為看著水面晃動，直接在海裡暈吐了（吐出來的瞬間魚群全部衝過來開狂歡派對…畫面太美我不敢看）。
              <div className="mt-2 text-blue-800 bg-blue-50 p-2 text-sm rounded"><strong>💡 防雷破解：</strong> 容易暈車、暈船的人，一定要在下水前 30 分鐘吃暈船藥！另外，前一晚請睡飽，千萬不要宿醉去潛水。</div>
            </li>
          </ul>

          <h3 className="flex items-center gap-2 text-2xl font-bold mt-12 mb-6 sketch-border p-3 bg-blue-50 inline-block">
            <CheckCircle2 className="w-6 h-6 text-blue-600" /> 六、結語總結
          </h3>
          <p className="mb-6 text-gray-700">
            花了將近三個小時在真榮田岬完成這次體驗，上岸沖洗完畢、喝著潛店準備的熱茶時，真的有一種「解鎖人生新成就」的強烈感動。不用自己買超貴的防水相機或 GoPro，因為行程通常都包含了教練專業水下攝影，當天下午就能拿到上百張畫質清晰的照片跟影片，可以直接發 IG 炫耀一波。
          </p>
          <div className="bg-gray-50 p-6 sketch-border mb-10 text-center">
            <p className="text-xl font-bold mb-2">評分表：青之洞窟潛水體驗</p>
            <p className="text-lg">刺激度：⭐⭐⭐⭐ (水肺剛下水那瞬間會緊張)</p>
            <p className="text-lg">勞累度：⭐⭐⭐⭐ (氣瓶超重！強烈建議選搭船)</p>
            <p className="text-lg">推薦度：⭐⭐⭐⭐⭐ (沒去過別說你來過沖繩玩水)</p>
          </div>

          <p className="text-lg font-bold text-center mb-10">
            只要找到專業的中文潛水店，放下對海水的恐懼，把這輩子的命交給教練（笑），你絕對會愛上沖繩的這片蔚藍！
          </p>

          <div className="text-center bg-blue-50 p-8 sketch-border border-blue-200 mt-8 mb-4">
            <h4 className="text-2xl font-bold text-blue-900 mb-4 flex items-center justify-center gap-2">
              <Ticket className="w-6 h-6 text-blue-600" />
              準備好跳入藍洞了嗎？
            </h4>
            <p className="text-gray-700 mb-6">現在預約享專屬折扣，中文教練帶你安全看見最美海景！</p>
            <a 
              href="https://afflink.one/s/u4DaH" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black hover:bg-blue-600 text-white font-bold py-4 px-8 sketch-border transition-all duration-300 transform hover:-translate-y-1 text-lg group"
            >
              🌊 立即查看青之洞窟體驗＆早鳥優惠
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </a>
            <p className="mt-4 text-xs text-gray-500">此為本站專屬優惠連結，數量有限，售完為止。手刀預約以免向隅！</p>
          </div>

        </div>
      </>
    )
  },

  {
    id: 'article-tigerair-shareholder-2026',
    category: '最新消息',
    title: '2026 虎航股東回饋金 800 元領取教學：3 分鐘完成登錄',
    author: '黑白飛金算盤',
    readTime: '3 分鐘',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    imageAlt: '台灣虎航股東回饋金登錄教學',
    excerpt: '手上持有虎航（6757）股票的股民請注意！今年的股東機票回饋金已經正式開放登錄了。千萬別讓你的權益睡著了，到底怎麼登錄？有什麼限制？這篇手把手教你拿到 800 元的機票折抵金！',
    badge: '💰 股民必看',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed">
          呼叫所有「虎粉」與持有虎航（6757）的股民們！一年一度的<strong>台灣虎航股東回饋金</strong>正式開放登錄啦！如果你手邊有虎航的股票，千萬不要讓這個好康從指縫中溜走。
        </p>
        <p className="mb-8 leading-relaxed">
          今年的回饋金機制非常誘人，只要完成登錄就能領取 800 元折抵！但條款同樣也藏著不少「魔鬼細節」。這篇大補帖幫你把冗長的官方公告濃縮成白話文，包含怎麼登錄、注意事項，看完立刻去登錄，年底飛日韓就靠這筆折抵金了！
        </p>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <Coins className="w-6 h-6 text-yellow-600" /> 我能拿多少？股東回饋大公開
        </h4>
        <p className="mb-4 leading-relaxed">
          今年的股東回饋非常阿莎力！只要你在「停止過戶日」（通常是股東會前兩個月）帳戶裡持有虎航股票：
        </p>
        
        <div className="space-y-4 mb-10 overflow-hidden sketch-border border-2 border-black border-b-4 border-r-4 rounded-none">
          <div className="flex flex-col sm:flex-row bg-yellow-100 border-b-2 border-black font-bold">
            <div className="p-4 sm:w-1/3 border-b-2 sm:border-b-0 sm:border-r-2 border-black">持有股數</div>
            <div className="p-4 sm:w-2/3">回饋額度</div>
          </div>
          <div className="flex flex-col sm:flex-row border-b border-gray-300">
            <div className="p-4 sm:w-1/3 border-b sm:border-b-0 sm:border-r border-gray-300 bg-white font-bold text-gray-800">持有規定數量股數以上</div>
            <div className="p-4 sm:w-2/3 bg-white text-red-600 font-bold">贈送 800 點 tigerpoints (價值 NT$ 800)！</div>
          </div>
        </div>
        <p className="text-sm font-bold text-gray-600 mb-8">💡 小知識：tigerpoints 可直接 1:1 折抵台灣虎航機票票價，但不含稅金及機場附加費。</p>


        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <Ticket className="w-6 h-6 text-indigo-600"/> 手把手教學：三步驟完成登錄
        </h4>
        <p className="mb-4 text-gray-800">
          要注意，這筆回饋金<strong>不會自動掉入你的帳戶</strong>，你必須手動進行「股東身分綁定與登錄」。請準備好你的身分證字號與 tigerclub 會員帳號。
        </p>
        <ol className="list-decimal list-inside space-y-4 font-bold text-gray-800 mb-10 border-l-4 border-black pl-4 ml-2">
          <li>
            <span className="text-lg">註冊 / 確保已有 tigerclub 會員</span>
            <p className="text-sm font-normal text-gray-600 mt-1 pl-5">如果你還不是會員，請先到台灣虎航官網或 APP 免費註冊。<strong>註冊的「身分證字號」與「姓名」必須與你證券戶登記的資料一模一樣。</strong></p>
          </li>
          <li>
            <span className="text-lg">前往專屬的「<a href="https://tigerairtw.my.salesforce-sites.com/cc/ShareholdersLogin" target="_blank" rel="noopener" className="text-indigo-600 underline decoration-wavy underline-offset-4 hover:text-indigo-800 transition-colors">股東登錄網頁</a>」</span>
            <p className="text-sm font-normal text-gray-600 mt-1 pl-5">在虎航發送的股東大會通知書上，或是前往官網的「最新公告」，點擊進入專屬登錄入口。</p>
          </li>
          <li>
            <span className="text-lg">輸入與確認資料</span>
            <p className="text-sm font-normal text-gray-600 mt-1 pl-5">登入會員後，輸入你的股東戶號或身分證字號進行檢核。確認畫面顯示「登錄成功」即完成，點數將在指定的作業期（通常是股東會後一個月左右）自動發放至帳戶。</p>
          </li>
        </ol>


        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-red-50 border-red-800 border-2 border-b-4 border-r-4 text-red-800">
          <AlertTriangle className="w-6 h-6"/> 避雷針：你必須知道的 3 個魔鬼規則
        </h4>
        <p className="mb-4 text-gray-800">
          「拿到點數好開心，我要等到賞櫻季一口氣折抵！」等等，在你幻想之前，請先讀懂這三條鐵則，否則點數只會歸零：
        </p>
        
        <div className="space-y-6 mb-10">
          <div className="sketch-border p-6 bg-white hover:bg-gray-50 transition-colors">
            <h5 className="font-bold text-xl mb-2 flex items-center gap-2"><XCircle className="w-5 h-5 text-red-500"/> 無法折抵稅金與拖運行李</h5>
            <p className="text-gray-700 leading-relaxed text-sm">tigerpoints 只能折抵「純機票的基準票價 (Base Fare)」。機場稅、燃油附加費、額外購買的行李或超重費、餐點選位，<strong>通通不能使用點數折抵</strong>，仍需刷卡支付。</p>
          </div>
          <div className="sketch-border p-6 bg-white hover:bg-gray-50 transition-colors">
            <h5 className="font-bold text-xl mb-2 flex items-center gap-2"><CalendarDays className="w-5 h-5 text-indigo-500"/> 點數會過期！而且效期不長</h5>
            <p className="text-gray-700 leading-relaxed text-sm">股東回饋點數通常會有嚴格的「使用期限」（請看當年活動公告，多數為發放日起半年或一年內要「訂完票」）。如果放著沒用，時間一到直接報銷歸零。</p>
          </div>
          <div className="sketch-border p-6 bg-white hover:bg-gray-50 transition-colors">
            <h5 className="font-bold text-xl mb-2 flex items-center gap-2"><Plane className="w-5 h-5 text-gray-500"/> 連續假期與機位限制 (Blackout Dates)</h5>
            <p className="text-gray-700 leading-relaxed text-sm">依據往年經驗，使用股東特惠可能會有「禁運期」，像是農曆春節、連續大休假可能無法使用，或是單一航班有開放折抵的名額上限。建議拿到點數後，盡快下手規劃你的淡季或平假日旅遊！</p>
          </div>
        </div>

        <div className="mt-10 p-6 bg-yellow-50 sketch-border text-center relative overflow-hidden mb-10 border-2 border-black">
          <div className="absolute -bottom-4 -right-4 opacity-10"><Plane className="w-40 h-40"/></div>
          <p className="font-bold mb-2 text-xl">點數準備入帳，機票看好了嗎？</p>
          <p className="text-gray-700 mb-6">趕快去專屬連結看你的虎航點數狀態，順便透過本站查查有沒有合適的特價機票能折抵！</p>
          <a href="https://onelink.one/s/ypRRk" target="_blank" rel="noopener" className="inline-block sketch-border bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
            前往查看虎航最新報價與活動 &rarr;
          </a>
        </div>
        
        
      </>
    )
  },
  {
    id: 'article-6',
    category: '行李圖解',
    title: '【2026 避坑圖解】日韓廉航行李限制：這 2kg 的差距，可能讓你多付 $1,500！',
    author: '黑白飛避雷針',
    readTime: '3 分鐘',
    image: 'https://images.unsplash.com/photo-1553531384-cc64ac80f931?w=800&q=80',
    imageAlt: '日韓廉航行李限制',
    excerpt: '買到便宜機票的快樂，往往在櫃檯秤重那一刻消失。虎航、樂桃、酷航，每一家的『手提 7kg』其實長得都不一樣。圖解教你不再機場出糗！',
    badge: '📛 避坑指南',
    content: (
      <>
        <p>
          買到便宜機票的快樂，往往在櫃檯秤重那一刻消失。虎航、樂桃、酷航，每一家的「手提 7kg」其實長得都不一樣。不想在機場狼狽地翻行李箱湊重量？看懂這篇就夠了。
        </p>

        <div className="my-8 sketch-border bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-gray-100 border-b-2 border-black">
                  <th className="p-3 font-bold border-r-2 border-black text-center">航空公司</th>
                  <th className="p-3 font-bold border-r-2 border-black text-center">總重限制</th>
                  <th className="p-3 font-bold border-r-2 border-black">件數規定</th>
                  <th className="p-3 font-bold">尺寸限制</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b-2 border-dashed border-gray-300 hover:bg-gray-50 transition-colors">
                  <td className="p-3 font-bold border-r-2 border-black text-center">台灣虎航 🐯</td>
                  <td className="p-3 text-green-700 font-bold border-r-2 border-black text-center text-lg">10 <span className="text-sm">kg</span></td>
                  <td className="p-3 border-r-2 border-black text-sm">最多 2 件<br/><span className="text-xs text-gray-500">(1件手提 + 1件隨身)</span></td>
                  <td className="p-3 text-sm">54 x 38 x 23 cm</td>
                </tr>
                <tr className="border-b-2 border-dashed border-gray-300 hover:bg-red-50 bg-red-50/30 transition-colors">
                  <td className="p-3 font-bold border-r-2 border-black text-center text-red-700">樂桃航空 🍑</td>
                  <td className="p-3 text-red-600 font-bold border-r-2 border-black text-center text-lg">7 <span className="text-sm">kg</span><span className="text-xs block text-red-500">(最嚴格)</span></td>
                  <td className="p-3 border-r-2 border-black text-sm">最多 2 件<br/><span className="text-xs text-red-500">(機場免稅品也算件數)</span></td>
                  <td className="p-3 text-sm">3邊合計 115 cm</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-3 font-bold border-r-2 border-black text-center">酷航 🟡</td>
                  <td className="p-3 text-green-700 font-bold border-r-2 border-black text-center text-lg">10 <span className="text-sm">kg</span></td>
                  <td className="p-3 border-r-2 border-black text-sm">最多 2 件<br/><span className="text-xs text-gray-500">(若有筆電可額外+3kg)</span></td>
                  <td className="p-3 text-sm">54 x 38 x 23 cm</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-gray-900 text-white p-3 text-sm flex flex-col md:flex-row items-center justify-center gap-2">
            <span className="font-bold text-yellow-300">⚠️ 避坑重點：</span>
            <span>提袋、免稅袋、腰包通通算一件！超件時請務必在櫃檯前想辦法塞進同一個登機箱內。</span>
          </div>
        </div>

        <h4 className="text-xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-3 py-1 bg-gray-50">
          <Map className="w-5 h-5"/> 實際機場觀測分析
        </h4>
        <p className="mb-4">
          根據我在 <code>flybw.qzz.io</code> 的觀測與讀者回報，2026 年各家廉航對手提行李的尺寸查核變得<strong>非常嚴格</strong>。地勤不只看重量，還會拿皮尺量，或是直接叫你把行李塞進那個「萬惡的鐵框框」裡。
        </p>

        <div className="sketch-border p-5 bg-red-50/50 mb-8">
          <h5 className="font-bold text-red-700 mb-2 flex items-center gap-2"><Lightbulb className="w-5 h-5"/> 給大採購族的良心建議</h5>
          <p className="text-sm text-gray-800">
            如果你計畫去日本狂買藥妝、電器、零食，<strong>強烈建議在「訂單買機票」時就直接加購托運行李！</strong><br/><br/>
            千萬不要抱著僥倖心態想在機場闖關，萬一超重或尺寸不合，現場被罰加買托運的費用，高達台幣 $1,500 以上——<strong>這筆錢足夠讓你在大阪多吃三盤超豪華章魚燒還有找！</strong>
          </p>
        </div>

        
      </>
    )
  },
  {
    id: 'article-5',
    category: '最新消息',
    title: '虎航 2026 訂閱制今天開放兌換！不想訂閱？這裡看今日最便宜單買票價。',
    author: '黑白飛特派員',
    readTime: '4 分鐘',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    imageAlt: '虎航 2026 訂閱制與便宜機票',
    excerpt: '萬眾矚目的「虎航 2026 訂閱制」今天終於開放兌換啦！究竟是花大錢買訂閱制划算，還是單買更省？這篇幫你深度解析，加碼告訴你不訂閱也能搶便宜的秘訣！',
    badge: '🔥 最新消息',
    content: (
      <>
        <p>
          台灣虎航的死忠粉絲們注意啦！備受期待的<strong>「虎航 2026 全年無休訂閱制（Tiger Pass）」</strong>在今天正式開放首波航班兌換。許多群組跟論壇已經吵翻天，到底這個訂閱制是「神仙企劃」還是「強迫推銷」？
        </p>

        <h4 className="text-xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-3 py-1 bg-gray-50">
          <Plane className="w-5 h-5"/> 訂閱制適合你嗎？殘酷二選一
        </h4>
        <p className="mb-4">
          如果你還在猶豫要不要上車，我們幫你整理了最核心的「適合」與「不適合」族群。請誠實面對自己的請假能力：
        </p>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="sketch-border p-5 bg-green-50/50">
            <h5 className="font-bold text-green-700 mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5"/> 這些人快訂閱</h5>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-700">
              <li><strong>財富與時間自由：</strong> 不用受限於特休假，講走就走的特權階級。</li>
              <li><strong>代購業者 / 跑單幫：</strong> 每個月飛一趟日韓批貨，用訂閱制連行李托運也能回本。</li>
              <li><strong>自由工作者：</strong> 可以平日週二、週三出發，完美避開週末加價時段的人。</li>
            </ul>
          </div>
          <div className="sketch-border p-5 bg-red-50/50">
            <h5 className="font-bold text-red-700 mb-3 flex items-center gap-2"><XCircle className="w-5 h-5"/> 這些人請三思</h5>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-700">
              <li><strong>苦命打工仔：</strong> 只能請連假、過年、中秋出國？別傻了，旺季兌換通常會被大打折扣或根本鎖位。</li>
              <li><strong>親子旅遊族：</strong> 帶小孩出門，除了機票還要顧慮學期時間跟請假手續，彈性極低。</li>
              <li><strong>猶豫不決症患者：</strong> 總是拖到最後一刻才決定行程，訂閱制的熱門航班早就被別人換光了。</li>
            </ul>
          </div>
        </div>

        <h4 className="text-xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-3 py-1 bg-gray-50">
          <Sparkles className="w-5 h-5"/> 不想被套牢？單買機票其實更彈性！
        </h4>
        <p className="mb-4">
          說實話，如果一年只飛 2 到 3 次，而且又只能挑週末或連假，<strong>直接單買各種廉航的「促銷票」絕對比訂閱制更實際、更省錢！</strong> 
          你不必侷限只能搭虎航，樂桃、酷航甚至近期狂推特價的傳統航空，誰便宜我們就搭誰。
        </p>

        <div className="bg-yellow-50 sketch-border p-6 mt-6 mb-8 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-4 -mt-4 opacity-10"><Bomb className="w-24 h-24"/></div>
          <h5 className="text-xl font-bold mb-2">🔥 虎航/日韓廉航 本日超殺單買快報 🔥</h5>
          <p className="mb-4 text-gray-700">別管訂閱制了，今天的單點價格超級香！我們每小時都會更新各家航班跳水價：</p>
          <a href="#observatory" className="inline-block sketch-border bg-black text-white px-6 py-3 font-bold hover:bg-gray-800 transition-colors shadow-lg">
            立刻前往「本日最低價觀測儀」查看機票 &rarr;
          </a>
        </div>

        
      </>
    )
  },
  {
    id: 'article-1',
    category: '必讀攻略',
    title: '2026 日韓機票怎麼買最省？淡旺季完全攻略',
    author: '黑白飛主編',
    readTime: '3 分鐘',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
    imageAlt: '日韓機票攻略',
    excerpt: '大家都想飛日本吃和牛、飛韓國吃烤肉，但每次打開購票網站，看到那精美的價格是不是又默默把網頁關掉？其實，買機票就像買股票...',
    content: (
      <>
        <p>
          大家都想飛日本吃和牛、飛韓國吃烤肉，但每次打開購票網站，看到那精美的價格是不是又默默把網頁關掉？其實，買機票就像買股票，<strong>「進場時機」決定了你的荷包厚度！</strong>
        </p>

        <h4 className="text-xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-3 py-1 bg-gray-50">
          <Bomb className="w-5 h-5"/> 絕對要避開的「三大地雷區」
        </h4>
        <p>
          如果你不是非得在這時候出國，請把這三個時段從你的行事曆上劃掉：
        </p>
        <ul className="list-none space-y-3 pl-2">
          <li className="flex gap-3">
            <span className="shrink-0"><XCircle className="w-6 h-6 text-red-500" /></span>
            <span><strong>2月農曆春節：</strong> 全台灣都在放假，機票絕對是天價，而且機場人山人海，光排隊就飽了。</span>
          </li>
          <li className="flex gap-3">
            <span className="shrink-0"><XCircle className="w-6 h-6 text-red-500" /></span>
            <span><strong>5月初日本黃金週：</strong> 日本人的國旅大爆發！這時候去日本，不僅機票貴，連飯店都訂不到，熱門景點全都是人。</span>
          </li>
          <li className="flex gap-3">
            <span className="shrink-0"><XCircle className="w-6 h-6 text-red-500" /></span>
            <span><strong>7-8月暑假：</strong> 學生放假潮，加上天氣炎熱，除非有帶小孩的剛需，否則真的不建議這時候去人擠人。</span>
          </li>
        </ul>

        <h4 className="text-xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-3 py-1 bg-gray-50">
          <Sparkles className="w-5 h-5"/> 內行人才知道的「黃金撿漏期」
        </h4>
        <p>
          想買到來回含稅 5,000 元有找的神價？鎖定這兩個月份就對了：
        </p>
        <ul className="list-none space-y-3 pl-2">
          <li className="flex gap-3">
            <span className="shrink-0"><CloudRain className="w-6 h-6 text-gray-500" /></span>
            <span><strong>6月梅雨季：</strong> 雖然容易下雨，但只要安排好「室內行程」（如：逛百貨、水族館、吃美食），這時候的機票跟住宿簡直便宜到不可思議！</span>
          </li>
          <li className="flex gap-3">
            <span className="shrink-0"><Leaf className="w-6 h-6 text-orange-400" /></span>
            <span><strong>11月中下旬：</strong> 剛好卡在賞楓季尾聲與滑雪季開始前的空檔。天氣微涼舒服，遊客相對較少，是個非常適合悠哉散步的完美時機。</span>
          </li>
        </ul>

        <h4 className="text-xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-3 py-1 bg-gray-50">
          <Lightbulb className="w-5 h-5"/> 搶廉航促銷的 3 個必勝心法
        </h4>
        <ol className="list-decimal list-inside space-y-3 font-bold">
          <li>先把護照英文姓名、效期、出生年月日存在手機記事本，搶票時直接複製貼上！</li>
          <li>不要猶豫「要不要加買行李」，先搶到裸票，行李之後再加購就好。</li>
          <li>善用本站的<a href="#observatory" className="underline decoration-wavy underline-offset-4 hover:text-gray-500 mx-1">本日最低價觀測儀</a>，每天看一眼，培養對價格的敏銳度！</li>
        </ol>

        <div className="mt-10 p-6 bg-gray-50 sketch-border text-center">
          <p className="font-bold mb-2">準備好出發了嗎？</p>
          <p className="text-sm text-gray-600 mb-4">別忘了下載我們為您準備的超可愛手繪行李清單！</p>
          <a href="#checklist" className="inline-block sketch-border bg-white px-6 py-2 font-bold hover:bg-gray-100 transition-colors">
            前往下載行李清單 &rarr;
          </a>
        </div>

        
      </>
    )
  },
  {
    id: 'article-2',
    category: '必讀攻略',
    title: '2026 暑假機票最後上車機會！7-8 月萬元以下廉航總整理',
    author: '黑白飛特派員',
    readTime: '2 分鐘',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    imageAlt: '暑假機票最後上車機會',
    excerpt: '暑假想出國，但看到傳統航空動輒 1.5 萬起跳的票價實在下不了手？別放棄得太早！經過我們地毯式搜索，7-8 月其實還有一些隱藏版的「萬元以下」廉航機票...',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed">
          「現在買暑假的機票是不是太晚了？」這絕對是每年 5 月底、6 月初大家最愛問的問題。傳統航空（長榮、華航、星宇）的暑假票價往往讓人望之卻步。但也別擔心，如果善加運用廉航機票，照樣能把交通預算控制在萬元以下。以下是三個買廉價機票的注意事項，照著做，到機場才不會被反扒一層皮：
        </p>
        <ol className="list-decimal list-inside space-y-4 font-bold text-gray-800 mb-8 border-l-4 border-black pl-4 ml-2">
          <li>
            <span className="text-lg">行李「去中心化」共用制：</span>
            <p className="text-sm font-normal text-gray-600 mt-1 pl-5">不要四個人都買 20kg 托運！去程大家的箱子通常很空，請只買「一個 30kg」把大家的衣物塞一起。回程戰利品多，再依照需求加買，這樣來回現省近兩千元台幣。</p>
          </li>
          <li>
            <span className="text-lg">千萬不要在機上才想買水：</span>
            <p className="text-sm font-normal text-gray-600 mt-1 pl-5">廉航上連白開水都要收費。暑假天氣極熱，請務必帶「空寶特瓶或保溫瓶」過安檢，到了登機門附近的飲水機裝滿再上飛機。</p>
          </li>
          <li>
            <span className="text-lg">交叉開票大法 (A航空去、B航空回)：</span>
            <p className="text-sm font-normal text-gray-600 mt-1 pl-5">廉航的最大優勢是可以買單程票而不會變貴。如果虎航去程便宜、但回程很貴，請大膽地「去程買虎航、回程買捷星」。透過本站的「觀測儀」找組合，常常能配出更便宜的黃金交叉價。</p>
          </li>
        </ol>

        <div className="mt-10 p-6 bg-yellow-50 sketch-border text-center relative">
          <div className="absolute top-2 right-2 text-3xl">⏳</div>
          <p className="font-bold mb-2 text-xl">猶豫，就會敗北！</p>
          <p className="text-gray-700 mb-6">暑假的廉航機票，每隔一天價格可能就往上跳一千塊。現在就打開觀測儀查詢明天的價格吧！</p>
          <a href="#observatory" className="inline-block sketch-border bg-black text-white px-8 py-3 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-none hover:translate-y-1 hover:translate-x-1">
            前往查看每日最低價觀測儀 &rarr;
          </a>
        </div>

        
      </>
    )
  },
  {
    id: 'article-3',
    category: '必讀攻略',
    title: '2026 沖繩自由行 5 天 4 夜終極攻略，吃好買滿！',
    author: '黑白飛主編',
    readTime: '10 分鐘',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&q=80',
    imageAlt: '沖繩自由行攻略',
    excerpt: '解封後的沖繩又變得更迷人了！新手如何安排不走回頭路的行程？從租車自駕的眉角、美國村的異國風情、到絕美古宇利島，這是一篇涵蓋美食、購物、打卡秘境的 3000 字終極深度指南。',
    badge: '🏖️ 海島度假必選',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed">
          距離台灣只需 1.5 小時航程的「沖繩 (Okinawa)」，一直都是台灣人海島度假的首選。2026 年的沖繩，不僅保留了透亮如果凍般的「慶良間藍」海水，更增加了許多全新落成的海景度假村、特色咖啡廳以及大型購物商城。這座揉合了琉球傳統文化、美式異國風情與日式精緻服務的島嶼，充滿著讓人一去再去的魔力。這篇高達 3000 字的「2026 沖繩 5 天 4 夜終極攻略」，將為你詳細拆解如何規劃完美的南北縱走路線。我們秉持「不走回頭路、吃好買滿」的最高指導原則，從行前準備、租車注意事項，到隱藏版的美食清單，手把手帶你玩遍沖繩的精華！
        </p>
        <p className="text-lg mb-6 leading-relaxed">
          從絕美的古宇利大橋到那霸市區的國際通，沖繩提供了與東京、大阪截然不同的氛圍。在這裡，不需要追趕緊湊的地鐵時刻表，你可以選擇自己最舒服的節奏，吹著海風，看著蔚藍大海，在沖繩獨有的慢活時光中，感受最極致的放鬆。這也是為什麼，只要來過一次沖繩的人，幾乎都會在回程班機上開始規劃下一次的行程。
        </p>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <Backpack className="w-6 h-6"/> 零失敗：行前必備的交通與通關指引
        </h4>
        <p className="mb-4 leading-relaxed">
          沖繩的地形狹長，雖然那霸市區有單軌電車 (Yui Rail)，但若要深入中北部的絕美海灘與秘境咖啡廳，<strong>「租車自駕」絕對是唯一解</strong>。請務必在出發前做好以下準備：
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-10">
          <div className="sketch-border p-5 bg-white">
            <h5 className="font-bold text-lg mb-2 text-indigo-700">1. 台灣駕照正本與日文譯本</h5>
            <p className="text-sm text-gray-700 leading-relaxed">
              千萬別帶了國際駕照卻忘了這兩樣！在日本租車，台灣人必須出示「台灣駕照正本」以及去監理所申請的「日文譯本」。少了任何一樣，租車公司絕對會無情地拒絕你取車。另外，旺季（如暑假、連假）請務必提前 2-3 個月上網預約租車，否則一車難求。這點一定要再三確認，因為這是發生在無數旅客身上最痛的教訓。
            </p>
          </div>
          <div className="sketch-border p-5 bg-white">
            <h5 className="font-bold text-lg mb-2 text-indigo-700">2. Visit Japan Web (VJW) 提前填妥</h5>
            <p className="text-sm text-gray-700 leading-relaxed">
              現在日本入境已經全面數位化。請在登機前登入 Visit Japan Web 填寫入境與海關申報，目前系統已經極度簡化，<strong>入境與海關已「合併為單一 QR Code」</strong>。那霸機場雖然不大，但同時段若降落多部國際線班機，排隊人潮依然可怕，提前填好能幫省下至少 30 分鐘以上，贏在起跑點。
            </p>
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <Map className="w-6 h-6"/> 5 天 4 夜「由南至北包抄」完美路線
        </h4>
        <p className="mb-8 leading-relaxed">
          沖繩主要景點分佈在南部（那霸機場/國際通）、中部（美國村/恩納村海景）、北部（水族館/古宇利島）。我們建議採取<strong>「頭尾住那霸、中段住海景」</strong>的策略，一路往北玩再順路往南回，最大化你的遊玩時間！不要每天都住在同一間飯店然後花幾小時車程南北奔波，那是極度浪費時間的做法。
        </p>

        <div className="space-y-12 mt-6">
          {/* Day 1 */}
          <div className="sketch-border p-8 bg-white relative hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-shadow">
            <div className="absolute -top-4 -left-4 bg-black text-white font-bold px-4 py-2 sketch-border rotate-[-6deg] text-xl">Day 1：抵達那霸 ✈️ 暖身血拚與道地拉麵</div>
            <h5 className="font-bold text-xl mb-4 ml-6 mt-4">適應右駕節奏，走進那霸的熱鬧夜生活</h5>
            <img src="https://images.unsplash.com/photo-1624253321171-1be53e12f5f4?w=800&q=80" alt="那霸國際通" className="grayscale w-full h-64 object-cover sketch-border border-2 border-black mb-6" />
            <div className="space-y-4 text-gray-800 leading-relaxed">
              <p>
                <strong>📌 下午：機場取車與波上宮祈福</strong><br/>
                抵達那霸機場後，通常會有各大租車公司的接駁車載你前往取車中心。剛坐上右駕車的第一天，請隨時默唸「左轉小彎、右轉大彎」，雨刷和方向燈打錯是必經之路，別擔心，幾乎所有外國遊客都會經歷這一段！取車後的第一站，前往那霸市區唯一的海灘神社——<strong>波上宮</strong>。這座建在珊瑚礁懸崖上的紅柱神社，不僅是打卡勝地，還可求個行車平安御守。
              </p>
              <p>
                <strong>📌 晚上：國際通 (Kokusai Dori) 瘋狂採購與吃爆</strong><br/>
                將車停妥於那霸市區飯店後，直奔奇蹟的一英里「國際通」。這裡集結了全沖繩最齊全的伴手禮店。晚餐絕對要排隊吃一碗享譽盛名的<strong>暖暮拉麵</strong>，或是品嚐充滿膠原蛋白的濃郁<strong>沖繩麵 (Okinawa Soba)</strong>，為明天豐富的海島行程儲備體力。吃飽後，到附近的「驚安殿堂 唐吉訶德」或大國藥妝買齊零嘴與防曬乳，因為接下來往中北部移動，大型賣場就不那麼密集了。晚上回到飯店早點休息，準備迎接明天的美麗海景。
              </p>
            </div>
          </div>

          {/* Day 2 */}
          <div className="sketch-border p-8 bg-white relative hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-shadow">
            <div className="absolute -top-4 -left-4 bg-black text-white font-bold px-4 py-2 sketch-border rotate-[3deg] text-xl">Day 2：前進中部海線 🌴 異國美國村與萬座毛</div>
            <h5 className="font-bold text-xl mb-4 ml-6 mt-4">從和風轉換頻道，感受濃濃的美式加州風情</h5>
            
            <div className="space-y-4 text-gray-800 leading-relaxed">
              <p>
                <strong>📌 早上：港川外人住宅區尋找夢幻甜點</strong><br/>
                離開那霸一路往北開，第一站先停留在文青最愛的「港川外人住宅區」。這裡曾是美軍眷村，如今改建成了數十家各有特色的咖啡廳、選物店。強烈推薦去 <strong>oHacorte</strong> 點一份美味的水果塔，在老屋與花園間享受一個悠哉的早晨。這裡隨便一面彩色的牆、老式鐵窗都很容易拍出充滿日雜風格的美照。
              </p>
              <p>
                <strong>📌 下午：北谷美國村 (American Village) 拍到手軟</strong><br/>
                接著抵達充滿奇幻色彩與美式休閒風的「美國村」。雖然標誌性的巨大摩天輪已經拆除，但色彩繽紛的建築聚落、無敵海景步道與滿街的美式塗鴉，依然好拍得不得了。你可以逛逛 Depot Island 挑選復古花襯衫，或是坐在海邊的咖啡廳，點一杯冰檸檬茶，吹著海風看著遠方的衝浪客。別忘了在傍晚時分，走到海岸線上欣賞被夕陽染紅的絕美天際線。
              </p>
              <p>
                <strong>📌 傍晚：萬座毛的象鼻絕景與頂級和牛</strong><br/>
                繼續往恩納村方向前進，抵達有著「象鼻岩」奇景的萬座毛。在平坦的草原上，看著夕陽將清澈見底的海洋染成金黃，是沖繩最經典的畫面。晚餐時間，強烈推薦你一定要提早一個月預約傳說中的<strong>燒肉 琉球的牛 (琉球の牛)</strong>。那油花分佈均勻、入口即化的頂級縣產和牛，稍微烤過之後沾上一點點海鹽，絕對會讓你在心裡大聲歡呼「這趟來沖繩太值得了！」。吃飽後回到恩納村的海景飯店，伴著海浪聲入睡。
              </p>
            </div>
          </div>

          {/* Day 3 */}
          <div className="sketch-border p-8 bg-white relative hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-shadow">
            <div className="absolute -top-4 -left-4 bg-black text-white font-bold px-4 py-2 sketch-border rotate-[-4deg] text-xl">Day 3：探索北國 🐋 黑潮之海與古宇利大橋</div>
            <h5 className="font-bold text-xl mb-4 ml-6 mt-4">遇見海洋巨人，駛向傳說中的神之島</h5>
            <img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80" alt="美麗海水族館" className="grayscale w-full h-64 object-cover sketch-border border-2 border-black mb-6" />
            
            <div className="space-y-4 text-gray-800 leading-relaxed">
              <p>
                <strong>📌 上午：沖繩美麗海水族館 (Churaumi Aquarium)</strong><br/>
                第三天的重頭戲！我們將拜訪這座擁有世界級水槽「黑潮之海」的水族館。站在巨大的壓克力玻璃前，看著身長超過 8 公尺的鯨鯊與鬼蝠魟慵懶地游過，那種深海的寧靜與震撼，言語難以形容。建議至少留 2.5 到 3 小時在這裡，並把握在館外的海豚劇場觀賞完全免費的海豚跳躍秀。這裡的海底隧道與豐富的深海珊瑚礁生態展示，也是帶小孩的家庭不可錯過的無敵放電聖地。
              </p>
              <p>
                <strong>📌 下午：穿越湛藍，直達古宇利島 (Kouri Island)</strong><br/>
                離開水族館後，驅車駛上海水藍得不可思議的「古宇利大橋」。這座長達 2 公里的跨海大橋，兩側是完全無死角的漸層藍綠色海域，開車行駛在上面彷彿在海上低空飛行一樣夢幻。抵達古宇利島後，第一件事就是去買大名鼎鼎的 <strong>Shrimp Wagon 蒜香蝦蝦飯</strong>，酥脆的炸蝦配上濃郁的大蒜奶油香氣，坐在海堤邊吃簡直是來沖繩享受的最高境界！接著可前往島北邊的「心型石 (Heart Rock)」，傳說中嵐 (ARASHI) 拍攝廣告的浪漫景點，甚至踏入清涼的海水中，感受沖繩最純淨的自然氣息。
              </p>
            </div>
          </div>

          {/* Day 4 */}
          <div className="sketch-border p-8 bg-white relative hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-shadow">
            <div className="absolute -top-4 -left-4 bg-black text-white font-bold px-4 py-2 sketch-border rotate-[3deg] text-xl">Day 4：滿載而歸 🛍️ 大型商場與無敵海景</div>
            <h5 className="font-bold text-xl mb-4 ml-6 mt-4">開啟無限購物模式，享受離境前最頂級的血拚</h5>
            
            <div className="space-y-4 text-gray-800 leading-relaxed">
              <p>
                <strong>📌 上午：永旺夢樂城 沖繩來客夢 (AEON Mall Okinawa Rycom)</strong><br/>
                第四天是專屬的血拼日。離開中北部飯店後，前往這間佔地驚人的全沖繩最大購物中心，絕對能滿足戰鬥力滿點的你！一樓挑高的巨大水族箱是商場招牌。不管你想買 UNIQLO、無印良品、各大日系戶外服飾品牌，或是寶可夢中心，這裡通通都有。中餐可以直接在超大且充滿各種選擇的美食街解決。請務必帶著一個「半空」的行李箱來裝戰利品，因為你絕對會買到手軟。
              </p>
              <p>
                <strong>📌 下午與晚上：入住那霸市區，品嚐阿古豬與泡盛</strong><br/>
                帶著大包小包的戰利品南下，回到那霸市區歸還這幾天陪伴你的租車。最後一晚，不如前往充滿昭和復古氛圍的「牧志公設市場」周邊居酒屋，點一份沖繩特有的<strong>阿古豬 (Agu)</strong> 涮涮鍋或鐵板燒，搭配沖繩特產「海葡萄」與一杯沁涼的傳統「泡盛 (Awamori)」，在微醺中回味這幾天充滿陽光與海風的公路之旅。這是只有在沖繩才能體會的豪邁與浪慢。
              </p>
            </div>
          </div>

          {/* Day 5 */}
          <div className="sketch-border p-8 bg-white relative hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-shadow">
            <div className="absolute -top-4 -left-4 bg-black text-white font-bold px-4 py-2 sketch-border rotate-[0deg] text-xl">Day 5：瀨長島小希臘 🌅 ＆ 再見沖繩</div>
            <h5 className="font-bold text-xl mb-4 ml-6 mt-4">純白建築與飛機起落的完美落幕</h5>
            
            <div className="space-y-4 text-gray-800 leading-relaxed">
              <p>
                <strong>📌 上午：瀨長島 Umikaji Terrace 的微風與純白</strong><br/>
                如果在去機場前還有一點時間，那霸機場附近的「瀨長島」絕對是完美的最後一站。這座充滿地中海風情、沿著山坡而建的純白建築群，被譽為沖繩的小希臘。點一份名店 <strong>幸福鬆餅 (A Happy Pancake)</strong> (強烈建議網路上先預約)，坐在戶外露台，一邊吃著像雲朵般綿密的舒芙蕾鬆餅，一邊看著那霸機場的飛機頻繁起降，這絕對是所有 IG 美照的終極誕生地。在這裡，為你的沖繩之旅畫上最完美的休止符。
              </p>
              <p>
                <strong>📌 近午：打包美好記憶，通關免稅店的最後衝刺</strong><br/>
                沖繩那霸國際機場雖然免稅店不如東京成田機場龐大，但這也是你買 <strong>Royce生巧克力</strong> (有沖繩限定的石垣鹽與黑糖口味喔！)、<strong>紅芋塔</strong> 與各式雪鹽蘇打餅乾的最後機會。踏上班機時，隔著窗戶看著漸漸變小的琉球群島，你會發現原來短短 1.5 小時的距離，就能切換到如此不可思議的度假天堂。沖繩的神奇魅力，就在於它會讓你忍不住在心裡許下承諾：沖繩，我們明年一定會再見！
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 p-6 bg-blue-50 sketch-border text-center relative overflow-hidden mb-10">
          <div className="absolute -bottom-4 -right-4 opacity-20 text-6xl">🐳</div>
          <p className="font-bold mb-2 text-xl">機票還沒買？行程規劃可是不等人的！</p>
          <p className="text-gray-700 mb-6">馬上看看最近飛沖繩的最新神價，抓住萬元以下的早鳥票！打開特價觀測機，看看下一班飛往無敵海景的廉航機票要多少錢！</p>
          <a href="https://afflink.one/s/25z9Q" target="_blank" rel="noopener" className="inline-block sketch-border bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
            查看沖繩本日最低機票 &rarr;
          </a>
        </div>

        
      </>
    )
  },
  {
    id: 'article-7',
    category: '票券攻略',
    title: '【深度解析】美麗海水族館門票怎麼買？Okinawa Fun Pass 真實評測與使用教學',
    author: '黑白飛主編',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80', // Need replace if dead, but we will use the working one
    imageAlt: 'Okinawa Fun Pass',
    excerpt: '「要去美麗海水族館，門票到底怎麼買最划算？」這幾乎是所有沖繩新手都會在出發前 Google 的問題。透過最真實深度的實戰分析，教你如何買對票券，既省錢又不變成斯巴達行軍！',
    badge: '🎫 票券攻略',
    content: (
      <>
        <div className="space-y-6 text-gray-800 leading-relaxed">
          <p className="text-lg">
            「要去美麗海水族館，門票到底怎麼買最划算？」這幾乎是所有沖繩新手都會在出發前 Google 的問題。目前市面上有現場購票、旅遊平台單買，以及最受歡迎的套票形式——<strong>「Okinawa Fun Pass（好好玩沖繩護照）」</strong>。
          </p>
          <p className="text-lg">
            許多新手常被網路上過去的舊資訊誤導，或者不清楚這個 Pass 到底實不實用。這裡我們直接幫你破解盲點，透過最真實深度的實戰分析，教你如何挑選 Okinawa Fun Pass 最適合的方案，既省錢又不變成斯巴達行軍！
          </p>
          
          <img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80" alt="美麗海水族館" className="grayscale w-full h-64 object-cover sketch-border border-2 border-black my-6" />

          <h5 className="font-bold text-xl mt-8 mb-4 text-indigo-700 flex items-center gap-2"><div className="w-2 h-6 bg-indigo-600"></div> 1. 什麼是 Okinawa Fun Pass？</h5>
          <p>
            <strong>Okinawa Fun Pass</strong> 是一種「景點＋餐飲＋購物」三合一的電子通行證。它主打讓你用一個 App 的 QR Code 就能搞定熱門景點門票，同時還附帶了像是 Blue Seal 冰淇淋、Zooton\'s 手工漢堡等熱門餐飲，甚至有松本清或大國藥妝的折扣優惠。你可以把它想像成沖繩版的「遊樂園快速通關 ＋ 餐券 ＋ 購物折價券」。
          </p>

          <h5 className="font-bold text-xl mt-8 mb-4 text-indigo-700 flex items-center gap-2"><div className="w-2 h-6 bg-indigo-600"></div> 2. 方案怎麼選？3+1、4+1、5+1 終極比較圖</h5>
          <p>Okinawa Fun Pass 最大的特色，就是它根據您想去的景點數量不同，提供了彈性的搭配方案。不論哪個方案，都一定包含一張「美麗海水族館」門票，差別在於您可以「額外自選」幾個景點。讓我們看看以下比較圖：</p>
          
          <div className="overflow-x-auto my-6 border-2 border-black sketch-border bg-white outline-none">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-indigo-100 text-indigo-900 border-b-2 border-black">
                  <th className="border-r-2 border-black p-4 font-black">比較項目</th>
                  <th className="border-r-2 border-black p-4 font-black text-indigo-700">3 + 1 方案 (激推)</th>
                  <th className="border-r-2 border-black p-4 font-black">4 + 1 方案</th>
                  <th className="p-4 font-black">5 + 1 方案</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black">
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="border-r-2 border-black p-4 font-bold bg-gray-100 w-1/4">方案內容</td>
                  <td className="border-r-2 border-black p-4 font-semibold text-indigo-800 w-1/4">美麗海水族館 <br/>+ 2個自選景點 <br/>+ 1份小吃</td>
                  <td className="border-r-2 border-black p-4 text-gray-700 w-1/4">美麗海水族館 <br/>+ 3個自選景點 <br/>+ 1份小吃</td>
                  <td className="p-4 text-gray-700 w-1/4">美麗海水族館 <br/>+ 4個自選景點 <br/>+ 1份小吃</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="border-r-2 border-black p-4 font-bold bg-gray-100">適合天數</td>
                  <td className="border-r-2 border-black p-4 font-semibold text-indigo-800">4天3夜 / 5天4夜</td>
                  <td className="border-r-2 border-black p-4 text-gray-700">5天4夜 / 6天5夜</td>
                  <td className="p-4 text-gray-700">超過 6 天的長天數旅客</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="border-r-2 border-black p-4 font-bold bg-gray-100">行程節奏</td>
                  <td className="border-r-2 border-black p-4 font-semibold text-indigo-800">一天一亮點，彈性休閒</td>
                  <td className="border-r-2 border-black p-4 text-gray-700">行程較緊湊</td>
                  <td className="p-4 text-gray-700">打卡狂人，挑戰極限</td>
                </tr>
                <tr className="bg-indigo-50 hover:bg-indigo-100 transition-colors">
                  <td className="border-r-2 border-black p-4 font-bold bg-gray-100">疲累指數 (真實)</td>
                  <td className="border-r-2 border-black p-4 text-indigo-600 font-bold">★★☆☆☆ (最完美節奏)</td>
                  <td className="border-r-2 border-black p-4 text-gray-700 font-bold">★★★☆☆ (稍微充實)</td>
                  <td className="p-4 text-red-600 font-bold">★★★★★ (非常疲累)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h5 className="font-bold text-xl mt-8 mb-4 text-indigo-700 flex items-center gap-2"><div className="w-2 h-6 bg-indigo-600"></div> 3. 殘酷的真實實用性：你真的需要買到 5+1 嗎？</h5>
          <p>
            我們看過太多旅客，為了想著「買越多越划算」，直接下訂了 5+1 方案。結果為了把景點券「用好用滿」，硬生生把美好的海島度假變成了「斯巴達打卡行軍」。帶小孩的爸媽為了趕下一個景點不給午休，小孩在汽車後座崩潰大哭；情侶為了多去一個琉球村，放棄了在海邊發呆看夕陽的浪漫。<strong>強烈建議：出來度假，千萬不要被無盡的票券清單綁架。</strong>
          </p>
          <p>
            這也是為什麼我們<strong>極度推薦新手直接買「3+1 方案」</strong>（核心水族館 + 2 個自選亮點 + 1 餐食）的輕量設定。這意味著什麼？
          </p>
          <ul className="list-disc pl-6 space-y-3 mt-4 text-gray-700 bg-white p-6 border-2 border-black sketch-border">
            <li><span className="font-bold text-black border-b-2 border-indigo-400">✅ 完美契合 5 天 4 夜節奏：</span> 在去水族館那天，順路安插一個「名護動植物園 (Neo Park)」，隔天從中北部南下時，再去「沖繩世界文化王國」看天然鐘乳石洞。一天排一個大景點，剛好夠精彩，又預留了下午茶與購物的廢人時間。</li>
            <li><span className="font-bold text-black border-b-2 border-indigo-400">✅ 餐飲折抵才是隱藏的王牌：</span> Fun Pass 最殺的優勢是它包含了你<strong>本來就打算自費吃的</strong>「Blue Seal 冰淇淋」。想像一下，當你把這幾百塊台幣的餐點費用扣掉後，水族館加上另外兩個樂園景點的門票，幾乎等同於買一送一。這才是真實的聰明省錢大法！</li>
            <li><span className="font-bold text-black border-b-2 border-indigo-400">✅ 免排隊換票的無價體驗：</span> 每逢暑假旺季，美麗海水族館的售票口人龍絕對會讓你立刻懷疑人生。使用電子 Pass，你只需打開手機讓工作人員掃描 QR Code，三秒快速入場。在別人還在烈日下揮汗排隊拿著日幣找零時，你已經在吹冷氣看著巨大的鯨鯊了。這個特權，無價。</li>
          </ul>

          <h5 className="font-bold text-xl mt-8 mb-4 text-indigo-700 flex items-center gap-2"><div className="w-2 h-6 bg-indigo-600"></div> 4. 給新手的購買與使用指引 (Step by Step 教學)</h5>
          <p>雖然 App 完全數位化非常方便，但有幾個「防笨雷區」請務必避開，以下是真實的血淚經驗：</p>
          
          <div className="bg-yellow-50 p-6 sketch-border border-2 border-black inline-block w-full mt-4">
            <ol className="list-decimal pl-6 space-y-4 font-medium text-gray-800">
              <li><strong>出發前先買好：</strong> 在台灣的旅遊電商平台 (如 Klook 或 KKday) 提前結帳，通常能避開海外刷卡手續費或匯率浮動。</li>
              <li><strong>在飯店預先下載與綁定 App：</strong> <strong>【極度重要】</strong>切記在有穩定 Wi-Fi 的地方（機場或飯店房間），先下載好專屬的「Okinawa Fun Pass」App。接著打開電子郵件信箱找到憑證，將兌換碼一一綁定到 App 中載入完畢。千萬別到了景點大門口才發覺當地 4G 網路大塞車，連 App 都無法下載。</li>
              <li><strong>開卡的計時陷阱：</strong> 注意！當你進入「第一個景點」（或者換了第一支免費冰淇淋）並讓人員掃描 QR Code 的那一瞬間，<strong>5 天（120小時）的效期就開始倒數了！</strong><br/>
              <span className="text-indigo-700 font-bold block mt-1">✨ 聰明用法：</span> 建議把所有想去的景點集中在 Day 2 到 Day 4。如果您 Day 1 傍晚剛抵達那霸，千萬別急著跑去國際通換一隻免費的冰淇淋而觸發了開卡，這會導致您 Day 5 想去 DMM 水族館時，票券竟然已經過期了！</li>
              <li><strong>⚠️ 最大雷區警告：「一人代表制」：</strong> 這點官方說明通常寫得很隱晦！Okinawa Fun Pass 原則上是認「手機裝置」的。如果您幫同行家人或朋友買了例如 4 張票，<strong>請把它們通通綁定在「同一個人的手機 App 裡」！</strong>絕對不要每個人分開綁定。為什麼呢？因為入場時，只要用總召的那支手機，滑動螢幕顯示 4 張票給工作人員點擊即可，三秒快速通關。如果 4 個人分開綁，光是在大門口手忙腳亂各自切換網路、尋找並打開 QR Code，絕對會拖慢進場速度並被後面的排隊人潮翻白眼。通通交給家裡最懂 3C 的人保管就對了！</li>
            </ol>
          </div>

          <h5 className="font-bold text-xl mt-8 mb-4 text-indigo-700 flex items-center gap-2"><div className="w-2 h-6 bg-indigo-600"></div> 5. 最終結論：你該買哪一種？</h5>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-[#f2f4ff] p-6 sketch-border border-2 border-indigo-200 shadow-[4px_4px_0px_0px_#4f46e5]">
              <h6 className="font-black text-indigo-800 text-lg mb-3 flex items-center gap-2">🎯 直接入手 Okinawa Fun Pass</h6>
              <ul className="list-disc pl-5 text-gray-800 space-y-2 font-medium">
                <li>行程已經 100% 確定一定會去美麗海水族館。</li>
                <li>除了水族館，至少還打算順路去名護動植物園、古宇利海洋塔或世界文化王國（至少去其中之一）。</li>
                <li>這趟旅程，不管天氣多熱，都一定會去買一隻 Blue Seal 冰淇淋來吃。</li>
                <li>極度討厭在烈日下排隊買票，享受專屬快速通關的尊榮感。</li>
              </ul>
            </div>
            <div className="bg-gray-100 p-6 sketch-border border-2 border-gray-300 shadow-[4px_4px_0px_0px_#9ca3af]">
              <h6 className="font-black text-gray-800 text-lg mb-3 flex items-center gap-2">🏖️ 乖乖單買實體門票就好</h6>
              <ul className="list-disc pl-5 text-gray-800 space-y-2 font-medium">
                <li>出國心態超級隨性，可能隔天起床嫌累就不想去任何樂園了。</li>
                <li>除了去一趟水族館打卡之外，其他時間只想癱在海景飯店的陽台耍廢一整天。</li>
                <li>完全不想費神安排任何收費行程，走到哪玩到哪的終極佛系特休達人。</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-10 p-6 bg-blue-50 sketch-border text-center relative overflow-hidden mb-10">
            <div className="absolute -bottom-4 -right-4 opacity-20 text-6xl">🐳</div>
            <p className="font-bold mb-2 text-xl">心動不如馬上行動</p>
            <p className="text-gray-700 mb-6">點擊下方按鈕，了解最新的 Okinawa Fun Pass 票價與優惠！</p>
            <a href="https://afflink.one/s/0V69X" target="_blank" rel="noopener" className="inline-block sketch-border bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
              查看 Okinawa Fun Pass 優惠 &rarr;
            </a>
          </div>

          
        </div>
      </>
    )
  },
  {
    id: 'article-4',
    category: '最新消息',
    title: '2027 迪士尼探險號 (Disney Adventure) 新加坡開賣！艙房與預訂深度攻略',
    author: '黑白飛主編',
    readTime: '6 分鐘',
    image: 'https://images.unsplash.com/photo-1599640842225-85d111c60e6b?w=800&q=80',
    imageAlt: '2027 迪士尼探險號',
    excerpt: '亞洲第一艘！2027 迪士尼探險號（Disney Adventure）正式從新加坡啟航啦！這篇深度攻略帶你秒懂航線、艙房怎麼選、開賣時間與早鳥價格，以及帶小孩出國必看的預訂防呆指南！',
    badge: '🔥 最新開賣',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed">
          各位爸媽看過來！不用再千辛萬苦飛 15 個小時到美國佛羅里達或歐洲了，<strong>亞洲第一艘迪士尼遊輪「迪士尼探險號 (Disney Adventure)」</strong>已經確認將以「新加坡」為母港，並於 2025 年底首航，2026-2027 年航線進入全面熱賣期！
        </p>
        <p className="mb-8 leading-relaxed">
          這艘原本名為「環球夢號」的海上巨無霸，被迪士尼接手後進行了史詩級的魔法改造。總噸位高達 20.8 萬噸，可乘載超過 6,000 名旅客，不僅是迪士尼艦隊中體積最大的一艘，其特殊的船體結構也讓它擁有其他迪士尼遊輪沒有的獨家特色。這篇為你準備了<strong>最硬核的預訂深度攻略</strong>，打破迷思，教你如何搶到最香的價格！
        </p>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <Ship className="w-6 h-6"/> 獨步全球：探險號專屬的七大魔法主題區
        </h4>
        <p className="mb-4 leading-relaxed">
          如果你以為它跟之前的「願望號(Disney Wish)」一樣，那就大錯特錯了。探險號的船體設計極為特殊，正中央有一個露天的山谷區域，因此誕生了亞洲限定的七大主題區：
        </p>
        <div className="space-y-6 mb-10">
          <div className="sketch-border p-6 bg-white hover:bg-yellow-50 transition-colors">
            <h5 className="font-bold text-xl mb-2 text-indigo-800">🎡 Marvel Landing (漫威登陸區) —— 海上雲霄飛車首創！</h5>
            <p className="text-gray-700 leading-relaxed">迪士尼遊輪史上最狂的設施就在這！位於船隻頂層甲板，包含了三項全新遊樂設施。最受矚目的是<strong>「鐵甲奇俠雲霄飛車 (Ironcycle Test Run)」</strong>，這是一條長達 250 公尺，甚至懸空於船舷之外的海上雙人過山車。還有 Groot Galaxy Spin（格魯特星系旋轉）與 Pym Quantum Racers（皮姆量子賽車），絕對是青少年的最愛。</p>
          </div>
          <div className="sketch-border p-6 bg-white hover:bg-green-50 transition-colors">
            <h5 className="font-bold text-xl mb-2 text-indigo-800">🌳 Disney Imagination Garden (迪士尼奇幻花園)</h5>
            <p className="text-gray-700 leading-relaxed">這艘船沒有傳統的密封室內中庭，取而代之的是位於船體中央、露天且充滿綠意的奇幻花園。這裡將上演結合聲光效果的華麗舞台秀（例如 Avengers Assemble!），花園盡頭是一座高達三層樓的童話城堡藝術裝置，是整艘船的核心心臟地帶。</p>
          </div>
          <div className="sketch-border p-6 bg-white hover:bg-blue-50 transition-colors">
            <h5 className="font-bold text-xl mb-2 text-indigo-800">🤖 San Fransokyo Street (舊金奏區)</h5>
            <p className="text-gray-700 leading-relaxed">完美還原《大英雄天團(Big Hero 6)》中充滿賽博龐克與日式燈籠交錯的街景。這是一條充滿家庭娛樂設施、電玩街機與電影院的充滿活力的動態街道，走到哪都能感受杯麵的溫暖氛圍。</p>
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <BedDouble className="w-6 h-6"/> 艙房大解密：別再找「魔法舷窗」了！
        </h4>
        <p className="mb-4 leading-relaxed">
          因為船體設計特殊（中間掏空做成花園），探險號的艙房配置與傳統迪士尼遊輪有巨大的差異。<strong>在探險號上，沒有之前舊船傳統的「魔法舷窗 (Magical Porthole)」！</strong> 取而代之的是全新的房型概念：
        </p>
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="sketch-border p-6 bg-white relative">
            <h5 className="font-bold text-lg mb-4 text-orange-700">1. 花園景觀房 (Garden View) - 本船獨家！</h5>
            <p className="text-sm text-gray-800 leading-relaxed">這是探險號的靈魂房型！一般遊輪的內艙就是面對牆壁，但探險號有一大批房間是「面向船中央的開放花園」。你可以選擇<strong>花園景觀陽台房</strong>，坐在自己陽台上就能俯瞰樓下的漫威英雄表演或煙火，不需要去甲板人擠人，CP 值爆表！</p>
          </div>

          <div className="sketch-border p-6 bg-white relative">
            <h5 className="font-bold text-lg mb-4 text-blue-700">2. 海景陽台房 (Oceanview with Verandah)</h5>
            <p className="text-sm text-gray-800 leading-relaxed">預算充足的經典選擇。面相廣闊的汪洋，享受私人的海風。探險號的海景陽台房大量融入了迪士尼動畫元素，且多數配置了迪士尼標誌性的「分離式衛浴（洗手台與馬桶分開，洗澡區也分開）」，這對家庭旅客來說是神一般的設計。</p>
          </div>

          <div className="col-span-1 md:col-span-2 sketch-border p-6 bg-white relative">
            <h5 className="font-bold text-lg mb-2 text-purple-700">3. 禮賓艙 (Concierge) - 奢華尊享</h5>
            <p className="text-sm text-gray-800 leading-relaxed">如果你預算極高且不想妥協，直上禮賓艙。探險號的禮賓區以《阿拉丁》與《復仇者聯盟》為主題。享有船上最頂級的 Concierge Lounge（專屬貴賓室），免費享用酒水與精緻餐點，更重要的是——<strong>由專屬管家幫你搞定所有極難預約的公主見面會與特色餐廳！</strong></p>
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <ShoppingCart className="w-6 h-6"/> 殘酷的預訂戰場：不可不知的「早鳥與梯次」法則
        </h4>
        <p className="mb-4 leading-relaxed">
          迪士尼遊輪的價格是<strong>完完全全的浮動機制</strong>。開賣第一天的價格就是這輩子的最低價，船票只會隨著房間賣出而越來越貴，不可能有清倉大拍賣。要搶到好價格，你必須了解 Castaway Club 的階級制度：
        </p>
        <div className="bg-gray-50 sketch-border p-6 mb-8 mt-4">
          <ul className="space-y-4 text-gray-800">
            <li className="flex items-start gap-2">
              <span className="font-bold text-gray-900 min-w-24">💎 Pearl (珍珠)：</span>
              <span>搭乘過 25 次以上。擁有<strong>最高優先權</strong>，在首日開賣就能搶下最稀有的皇家套房。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-gray-900 min-w-24">🏆 Platinum (白金)：</span>
              <span>搭乘過 10 次以上。第 2 天開賣。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-gray-900 min-w-24">🥇 Gold (金卡)：</span>
              <span>搭乘過 5 次以上。第 3 天開賣。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-gray-900 min-w-24">🥈 Silver (銀卡)：</span>
              <span>搭乘過 1 次以上。第 4 天開賣。</span>
            </li>
            <li className="flex items-start gap-2 border-t-2 border-dashed border-gray-300 pt-4 mt-2">
              <span className="font-bold text-red-600 min-w-24">🆕 首次搭乘：</span>
              <span>第 5 天才開放給一般大眾購買。這意味著，身為首次搭乘的亞洲旅客，<strong>熱門房型與最低價格通常在前幾天就已經被高級別會員掃空大半了！</strong></span>
            </li>
          </ul>
        </div>
        <p className="mb-8 font-bold text-red-600">
          💡 訂房防呆提醒：通常下訂時只需支付約 20% 的訂金。如果你還在猶豫，先付訂金卡住房間與低價，只要在最終付款日（約航程前 90-120 天）之前取消，多數情況下訂金是可以全額退款的！（請務必詳閱你購買時的退款條款）
        </p>

        <h4 className="text-xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-3 py-1 bg-gray-50">
          <CalendarDays className="w-5 h-5"/> 行前防禦：新加坡轉機與登船準備
        </h4>
        <p className="mb-4 text-gray-800">
          即使不用飛歐美，飛新加坡也需要提前做足準備。強烈建議「提前一天」飛達新加坡，避免第一天因為航班延誤而眼睜睜看著遊輪開走（遊輪是不等人的）！出發前先把機票、東南亞跨國網卡跟保險搞定。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <a href="https://afflink.one/s/J1H4B" target="_blank" rel="noopener" className="flex-1 sketch-border p-4 hover:bg-gray-50 transition-colors text-center group">
            <span className="text-3xl flex justify-center mb-2 group-hover:scale-110 transition-transform"><Smartphone className="w-8 h-8" /></span>
            <span className="font-bold underline decoration-wavy underline-offset-4">亞洲多國上網網卡 / eSIM</span>
            <p className="text-sm text-gray-600 mt-2">新加坡落地秒連網，登船前排隊刷 App 搶活動預約必備！</p>
          </a>
          <a href="https://afflink.one/s/RzcX0" target="_blank" rel="noopener" className="flex-1 sketch-border p-4 hover:bg-gray-50 transition-colors text-center group">
            <span className="text-3xl flex justify-center mb-2 group-hover:scale-110 transition-transform"><ShieldCheck className="w-8 h-8" /></span>
            <span className="font-bold underline decoration-wavy underline-offset-4">海外旅遊平安險</span>
            <p className="text-sm text-gray-600 mt-2">遊輪行程建議加保，對抗班機延誤，全家出遊更安心！</p>
          </a>
        </div>

        <div className="mt-10 p-6 bg-blue-50 sketch-border text-center relative overflow-hidden mb-10">
          <div className="absolute -bottom-4 -right-4 opacity-10"><Ship className="w-40 h-40"/></div>
          <p className="font-bold mb-2 text-xl">準備好登上亞洲專屬的魔法遊輪了嗎？</p>
          <p className="text-gray-700 mb-6">探險號首航季價格已經出爐，趕緊去看看還有什麼房型可以撿寶！</p>
          <a href="https://afflink.one/s/508Nw" target="_blank" rel="noopener" className="inline-block sketch-border bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
            立即查詢探險號最新早鳥票價 &rarr;
          </a>
        </div>
      </>
    )
  },
  {
    id: 'summer-travel-trends-2026',
    category: '最新消息',
    title: '【2026暑期出國指南】三大天花板級首選目的地與防禦性避坑指南！最新旅展與機票大盤趨勢解密',
    author: '黑白飛主編',
    readTime: '7 分鐘',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    imageAlt: '2026 暑假 出國 旅遊 趨勢 旅展 目的地 避坑',
    excerpt: '根據 2026 最新夏季旅展、機票大盤走勢與市場艙位去化速度，黑白飛主編為你獨家解密今年暑假最值得去的「三大天花板目的地」，以及在高通膨與超限旅遊時代下的防禦性安全避坑法則！',
    badge: '🔥 2026 暑假特企',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed text-gray-800 font-medium">
          2026 年是國際航網徹底修護、甚至超越疫前繁榮的一年。隨著 2026 夏季旅展完美落幕，各大航空公司（長榮、華航、星宇、國泰、虎航等）無不釋出高強度的線上與線下優惠，引發機票爆量下單。
        </p>
        <p className="mb-8 leading-relaxed text-gray-700">
          據市場最真實的<strong>「艙位去化速度」數據統計</strong>，今年因商務艙與豪華經濟艙深受高端客源喜愛、去化速度來到歷史新高，使得經濟艙中後段的熱門日期也比往年<strong>提前 1.5 到 2 個月被掃空</strong>。
          在這個「熱度至高、機位吃緊」的 2026 暑期黃金航季中，我們該如何做選擇，才能既享受到極致的放鬆，又不會成為超量旅遊下的受害者？
          跟著我們的步伐，深度探索三大天花板方案及四項防禦性避坑守則！
        </p>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <Sparkles className="w-6 h-6 text-yellow-500"/> 天花板首選一：沖繩 & 日本東北仙台——極致性價比與漫步藍天的完美重疊
        </h4>
        <p className="mb-4 leading-relaxed">
          <strong>推薦理由：日圓匯率歷史新低＋精準閃避「人型海嘯」！</strong>
        </p>
        <p className="mb-4 leading-relaxed">
          2026 年日圓仍維持在極度甜美的超低檔，這是我們把行程「天花板化」的最佳武器。然而，東京成田、關西大阪、京都熱門市區近年已陷入嚴重的<strong>超限觀光 (Overtourism)</strong>，光是排隊過海關、等一碗拉麵動輒 2 小時起跳。
        </p>
        <div className="bg-emerald-50 border-2 border-black sketch-border p-5 mb-6">
          <p className="font-bold text-emerald-900 mb-2">💡 黑白飛主編實戰天花板建議：</p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li><strong>方案 A. 沖繩海風與渡假村：</strong> 摒棄匆忙，選擇一家位於沖繩中北部的頂奢海濱五星渡假村。得益於日圓匯率，往常一晚高不可攀的海景別墅，今年房價僅折合台幣 7,000 ~ 12,000 元！直接自駕、享受純室內或陽台發呆，極致放鬆。</li>
            <li><strong>方案 B. 仙台深度自駕：</strong> 避開常規黃金路線，直飛東北<strong>仙台</strong>。不僅能在酷熱盛暑中享受宮城、青森、福島的林間涼爽，更能大啖全日本最具性價比的厚切碳烤牛舌與藏王溫泉。</li>
          </ul>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <Plane className="w-6 h-6 text-blue-600"/> 天花板首選二：泰國（免簽無拘無束）與越南峴港/富國島無痛渡假
        </h4>
        <p className="mb-4 leading-relaxed">
          <strong>推薦理由：永久免簽證福利＋頂規泳池別墅（Villa）人均三千有找！</strong>
        </p>
        <p className="mb-4 leading-relaxed">
          泰國正式拍板對台灣旅客實施<strong>永久免簽證政策</strong>，說走就走，連簽證規費都直接現省下。
          同時間，越南的「富國島」與「峴港」在 2026 年航線打得火熱，大型直飛包機與常規班次充足。
        </p>
        <div className="bg-indigo-50 border-2 border-black sketch-border p-5 mb-6 text-gray-800">
          <p className="font-bold text-indigo-900 mb-2">🌴 熱帶渡假天花板精緻玩法：</p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li><strong>峴港與會安古城：</strong> 直飛僅 2.5 小時，海岸線一字排開國際奢華酒店（萬豪、洲際、凱悅等）。用遠低於台東、墾丁普通雙人房的預算，直接在峴港住進私人無邊際泳池大別墅，天天做頂級 Spa。</li>
            <li><strong>清邁避暑美學：</strong> 選擇清邁的文青設計精品旅館，深入清萊金三角慢活。這裡的消費極低，是厭倦了大都市喧囂、渴望人文沉澱旅客的終極精神庇護所。</li>
          </ul>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <Map className="w-6 h-6 text-purple-600"/> 天花板首選三：北美西雅圖 (Seattle)——新航線大戰受益者的美學之旅
        </h4>
        <p className="mb-4 leading-relaxed">
          <strong>推薦理由：長程線跳水價！星宇、長榮、華航、達美三大四航正面肉搏！</strong>
        </p>
        <p className="mb-4 leading-relaxed">
          2026 連一向價格硬朗的長程美洲航線，也有了「大跳水」的破天荒機會。由於多家航空公司在<strong>台北 - 西雅圖 (TPE - SEA)</strong> 正面開戰，原本動輒台幣 45,000 元以上的暑假直飛票價，今年出現了驚喜的 3 萬出頭入手機會。
        </p>
        <div className="bg-purple-50 border-2 border-black sketch-border p-5 mb-8 text-gray-800">
          <p className="font-bold text-purple-950 mb-2">🏔️ 翡翠之城的夏季天花板亮點：</p>
          <p className="text-sm md:text-base leading-relaxed">
            西雅圖的夏天平均氣溫在超舒服的 22-26 度，是世界級的避暑勝地。在此航線激烈戰鬥下，旅客能用實惠價格，搭乘到擁有全新 A350 精緻客艙、精緻飛機餐的航空公司。您可以租台寬大SUV，在溫暖陽光下自駕前往雷尼爾山國家公園看終年不化雪山，或是坐在派克市場喝一杯第一家星巴克，享受北美好山好水。
          </p>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-red-50 border-black border-2 border-b-4 border-r-4">
          <AlertTriangle className="w-6 h-6 text-red-600"/> 防禦性安全避坑指南：今年暑假的四大安全雷池
        </h4>
        <p className="mb-4">
          除了挑選對的目的地，身處強勢觀光復甦期，做好自我防禦才是順利返國、毫無遺憾的核心。請牢記以下四大避坑原則：
        </p>
        <div className="border-2 border-black sketch-border divide-y-2 divide-black bg-white overflow-hidden mb-10">
          <div className="p-5 hover:bg-red-50/30 transition-colors">
            <span className="inline-block bg-red-600 text-white font-extrabold text-xs px-2 py-0.5 rounded mb-2">雷避一</span>
            <h5 className="font-bold text-lg text-gray-900">千萬不要在出海關、等取行李這件事上不備「旅遊不便險」</h5>
            <p className="text-gray-700 text-sm mt-1 leading-relaxed">
              因全球機場地勤人力短缺（尤其是歐洲與北美轉機點），今年暑假「行李遲到、行李遺失」的機率節節攀升。投保不便險時，請務必選擇<strong>「行李延誤6小時即理賠且為定額＋實支實付」</strong>的方案。一旦行李沒跟上，你才能無痛購入防蚊液、睡衣和換洗內衣。
            </p>
          </div>
          <div className="p-5 hover:bg-red-50/30 transition-colors">
            <span className="inline-block bg-red-600 text-white font-extrabold text-xs px-2 py-0.5 rounded mb-2">雷避二</span>
            <h5 className="font-bold text-lg text-gray-900">警惕熱門城市的偽「合法民宿 (Minshuku / AirBnb)」</h5>
            <p className="text-gray-700 text-sm mt-1 leading-relaxed">
              日本與歐洲對無照民宿大舉掃蕩。今年常有旅客抵達東京或京都後，被突然政府或社區查封的民宿「拒諸門外」，導致流落街頭，臨櫃也訂不到爆滿的旅館。預訂非大型連鎖飯店時，<strong>必須要求房東提供日本當地的「綠色合法民宿許可編號」</strong>；在歐洲則要確認是否有城市旅遊許可碼，切勿貪便宜因小失大。
            </p>
          </div>
          <div className="p-5 hover:bg-red-50/30 transition-colors">
            <span className="inline-block bg-red-600 text-white font-extrabold text-xs px-2 py-0.5 rounded mb-2">雷避三</span>
            <h5 className="font-bold text-lg text-gray-900">勿做大盤「最後一分鐘 (Last-minute)」的機票白日夢</h5>
            <p className="text-gray-700 text-sm mt-1 leading-relaxed">
              以前非熱門班次有機會在出發前 2 週撿到「清倉價」，但 2026 年市場去化速度太驚人。到了臨近日子，往往只剩下令人崩潰的不良過境班次，或是比一般價格貴出 2 倍的「超額經濟艙」或「全價保證艙」。建議在看到目標日期能接受的旅展清倉折扣時，就立刻刷卡定錨！
            </p>
          </div>
          <div className="p-5 hover:bg-red-50/30 transition-colors">
            <span className="inline-block bg-red-600 text-white font-extrabold text-xs px-2 py-0.5 rounded mb-2">雷避四</span>
            <h5 className="font-bold text-lg text-gray-900">小心「單次下載限制」的 eSIM 與防潮假網卡</h5>
            <p className="text-gray-700 text-sm mt-1 leading-relaxed">
              不管是去沖繩、東南亞還是美西，eSIM 都是極其便利的。但千萬記得：<strong>eSIM 二維碼一旦已經下載到某手機，便不可再傳給另一台手機或移除後重掃！</strong> 在飛機落地切換前，若貪玩私自手動移除描述檔，出國網卡將立刻作廢！
            </p>
          </div>
        </div>

        <div className="mt-10 p-6 bg-slate-900 text-white sketch-border text-center relative overflow-hidden mb-10 border-2 border-black">
          <div className="absolute -bottom-4 -right-4 opacity-10"><Plane className="w-40 h-40 text-white"/></div>
          <p className="font-bold mb-2 text-xl text-yellow-300">✈️ 乘風起飛！黑白飛 2026 暑期特推限時專區</p>
          <p className="text-slate-300 mb-6 font-medium">現在正是鎖定暑期最狂機票、最強渡假不便險指南與神級不降速 eSIM 的黃金時刻。點擊下方專屬通道，探索 2026 暑假精選最強好康組合！</p>
          <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="inline-block border-2 border-white bg-white text-slate-950 px-8 py-4 font-extrabold hover:bg-gray-100 transition-colors shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
            搶先預約 2026 暑假天花板精緻出國提案 &rarr;
          </a>
        </div>
      </>
    )
  },
  {
    id: 'article-tte-2026',
    category: '最新消息',
    title: '【2026夏季旅展攻略】世貿一館實戰！五大航空公司線上/線下優惠、票價、隱藏折扣碼懶人包',
    author: '黑白飛主編',
    readTime: '7 分鐘',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    imageAlt: '2026 夏季旅展 台北世貿一館',
    excerpt: '2026 台北國際觀光博覽會（TTE）在台北世貿一館隆重開跑！本篇為整理台灣虎航、星宇、華航、長榮、國泰等各大航空的最強票價折扣、旅展現場限定好康，以及100%真實的優惠價格與購票心法！',
    badge: '🔥 22-25日世貿現場',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed">
          萬眾矚目的<strong>「2026 台北國際觀光博覽會 (TTE) 夏季旅展」</strong>正式於 5 月 22 日至 5 月 25 日在台北世貿一館隆重開跑！作為暑假與下半年出國熱潮的前哨站，今年不只旅行社殺紅了眼，<strong>五大航空公司更是傾巢而出</strong>，紛紛祭出「線下現場好禮」與「線上旅展超狂折扣」！
        </p>
        <p className="mb-8 leading-relaxed">
          不論你打算在暑假出發，還是已在超前部署賞楓、滑雪或跨年行程，現在就是買機票的最棒時機！黑白飛編輯團隊第一時間親赴世貿一館現場，為大家彙整<strong>100%真實的促銷價格、隱藏折扣碼及最新買票心法</strong>，拒當旅展現場盤子，看完這篇直接幫你省下大筆旅費！
        </p>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <CalendarDays className="w-6 h-6"/> 2026 TTE 夏季旅展：基本觀展資訊
        </h4>
        <div className="bg-yellow-50 sketch-border p-6 mb-8 mt-4 border-2 border-black font-medium">
          <ul className="space-y-3 text-gray-800 pb-2">
            <li className="flex items-center gap-2">
              <span className="bg-black text-white px-2 py-0.5 text-xs">展期時間</span>
              <span>2026 / 05 / 22 (五) ～ 2026 / 05 / 25 (一)，每日 10:00 - 18:00</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="bg-black text-white px-2 py-0.5 text-xs">展出地點</span>
              <span>台北世貿一館 (台北市信義路五段5號)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="bg-black text-white px-2 py-0.5 text-xs">現場門票</span>
              <span>全票 NT$150、優待票 NT$100 (建議先到 Klook 等平台買 80 元早鳥電子票掃 QR 進場)</span>
            </li>
          </ul>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <Plane className="w-6 h-6"/> 五大航空公司 2026 旅展最新促銷詳情
        </h4>

        {/* 台灣虎航 Lineup */}
        <div className="sketch-border p-6 bg-white hover:bg-yellow-50/30 transition-colors mb-6 border-2 border-black">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h5 className="font-extrabold text-2xl text-amber-500 flex items-center gap-2">🐯 台灣虎航 Tigerair Taiwan</h5>
            <span className="bg-amber-100 text-amber-900 border border-amber-400 px-3 py-1 text-xs font-bold sketch-border">現場抽不限航線免費機票 (天天送)</span>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            台灣虎航是本次實體展最熱門、排隊人潮最誇張的攤位！主打<strong>全航線單程未稅 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="text-red-600 hover:text-red-800 underline font-extrabold">NT$799 起</a></strong>！
          </p>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-left border-collapse border-2 border-black bg-white">
              <thead>
                <tr className="bg-amber-100 border-b-2 border-black text-amber-900">
                  <th className="p-3 font-bold border-r-2 border-black">目的地航線</th>
                  <th className="p-3 font-bold">旅展促銷最低價 (單程未稅)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-black font-medium">
                  <td className="p-3 border-r-2 border-black font-semibold">台北-澳門 / 濟州 / 釜山</td>
                  <td className="p-3 text-red-600 font-extrabold">
                    <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline">NT$799 起</a> / <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline">NT$1,299 起</a>
                  </td>
                </tr>
                <tr className="border-b border-black font-medium">
                  <td className="p-3 border-r-2 border-black font-semibold">台北-沖繩那霸</td>
                  <td className="p-3 text-red-600 font-extrabold">
                    <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline">NT$1,599 起</a>
                  </td>
                </tr>
                <tr className="border-b border-black font-medium">
                  <td className="p-3 border-r-2 border-black font-semibold">台北-東京成田 / 大阪關西</td>
                  <td className="p-3 text-red-600 font-extrabold">
                    <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline">NT$1,799 起</a> / <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline">NT$1,899 起</a>
                  </td>
                </tr>
                <tr className="font-medium">
                  <td className="p-3 border-r-2 border-black font-semibold">台北-曼谷 / 普吉島</td>
                  <td className="p-3 text-red-600 font-extrabold">
                    <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline">NT$1,599 起</a> / <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline">NT$2,699 起</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-gray-50 sketch-border mt-2 text-sm leading-relaxed text-gray-800">
            <strong>💡 隱藏版省錢密碼 (ITSUMMER)：</strong> 線上買虎航來回票，在折扣碼欄位輸入 <strong>ITSUMMER</strong> 即可再享票價 <strong>9 折 (10% off)</strong> 優惠！如果是虎航尊榮卡(tigerprime)會員更可享高達 <strong>85 折</strong>！
          </div>
        </div>

        {/* 星宇航空 Lineup */}
        <div className="sketch-border p-6 bg-white hover:bg-slate-50 transition-colors mb-6 border-2 border-black">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h5 className="font-extrabold text-2xl text-slate-800 flex items-center gap-2">✨ 星宇航空 STARLUX Airlines</h5>
            <span className="bg-slate-100 text-slate-900 border border-slate-400 px-3 py-1 text-xs font-bold sketch-border">全航線 85 折起 / 官網享高配服務</span>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            高質感精品航空愛好者必看！星宇航空官網「2026 線上旅展」自 5 月 10 日開跑至 6 月 1 日，實體旅展現場更是精美贈品送不停。精品級體驗下殺令人驚豔：
          </p>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-left border-collapse border-2 border-black bg-white">
              <thead>
                <tr className="bg-slate-100 border-b-2 border-black text-slate-900">
                  <th className="p-3 font-bold border-r-2 border-black">目的地航線</th>
                  <th className="p-3 font-bold">熱門出發期 (來回含稅真實票價)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-black font-medium">
                  <td className="p-3 border-r-2 border-black font-semibold">台北-沖繩那霸</td>
                  <td className="p-3 text-green-700 font-extrabold">
                    <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline text-green-700">NT$9,200+ 起</a>
                  </td>
                </tr>
                <tr className="border-b border-black font-medium">
                  <td className="p-3 border-r-2 border-black font-semibold">台北-熊本 / 福岡</td>
                  <td className="p-3 text-green-700 font-extrabold">
                    <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline text-green-700">NT$8,900+ 起</a> / <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline text-green-700">NT$9,800+ 起</a>
                  </td>
                </tr>
                <tr className="border-b border-black font-medium">
                  <td className="p-3 border-r-2 border-black font-semibold">台北-仙台 (東北極致美景)</td>
                  <td className="p-3 text-green-700 font-extrabold">
                    <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline text-green-700">NT$11,500+ 起</a>
                  </td>
                </tr>
                <tr className="font-medium">
                  <td className="p-3 border-r-2 border-black font-semibold">台北-西雅圖 (最新長程航線)</td>
                  <td className="p-3 text-green-700 font-extrabold">
                    <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="hover:underline text-green-700">NT$24,000+ 起</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-gray-50 sketch-border mt-2 text-sm leading-relaxed text-gray-800">
            <strong>🎈 旅展代碼 (JX2026TTE)：</strong> 官網下單結帳輸入專屬旅展代碼，部分商務艙、豪華經濟艙精選航班最多可現省 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="font-bold underline text-slate-800 hover:text-black">NT$1,000 - NT$2,000</a>，非常划算！
          </div>
        </div>

        {/* 華航/長榮 Lineup */}
        <div className="sketch-border p-6 bg-white hover:bg-blue-50/20 transition-colors mb-6 border-2 border-black">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h5 className="font-extrabold text-2xl text-blue-800 flex items-center gap-2">🌸 中華航空 China Airlines</h5>
            <span className="bg-blue-50 text-blue-900 border border-blue-300 px-3 py-1 text-xs font-bold sketch-border">網上旅展 全航線優惠 72 折起</span>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            華航推出「有感促銷」，即日起至 6 月 10 日官網直接買。最受歡迎的沖繩、日本都有佛心價：
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-800 font-medium mb-4">
            <li><strong>台北-香港：</strong>來回含稅僅約 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-blue-800 text-blue-600 font-bold">NT$6,800+</a></li>
            <li><strong>台北-沖繩那霸：</strong>來回含稅約 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-blue-800 text-blue-600 font-bold">NT$9,300+</a> 起</li>
            <li><strong>台北-東京成田：</strong>來回含稅約 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-blue-800 text-blue-600 font-bold">NT$12,500+</a> 起</li>
          </ul>

          <div className="border-t-2 border-dashed border-gray-300 my-4 pt-4">
            <h5 className="font-extrabold text-2xl text-emerald-700 mb-2 flex items-center gap-2">🌲 長榮航空 EVA Air</h5>
            <p className="text-gray-700 leading-relaxed mb-4">
              實體展長榮攤位同樣大排長龍，網上旅展打出 **75 折起** 年底前出發的清倉超殺價。全航線購票還能抽「精選雙人來回不限航線免費機票」！
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-800 font-medium">
              <li><strong>台北-沖繩：</strong>來回含稅低至 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-emerald-800 text-emerald-700 font-bold">NT$8,990+</a> 起 (未稅 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-emerald-800 text-emerald-700 font-bold">NT$5,388+</a>)</li>
              <li><strong>台北-首爾：</strong>來回含稅低至 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-emerald-800 text-emerald-700 font-bold">NT$10,120+</a> 起 (未稅 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-emerald-800 text-emerald-700 font-bold">NT$6,550+</a>)</li>
              <li><strong>台北-東京羽田/成田：</strong>來回含稅低至 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-emerald-800 text-emerald-700 font-bold">NT$12,800+</a> (未稅 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-emerald-800 text-emerald-700 font-bold">NT$9,288+</a>)</li>
            </ul>
          </div>
        </div>

        {/* 國泰航空 Special Lineup */}
        <div className="sketch-border p-6 bg-white hover:bg-teal-50/20 transition-colors mb-6 border-2 border-black">
          <h5 className="font-extrabold text-2xl text-teal-800 mb-2 flex items-center gap-2">✈️ 國泰航空 Cathay Pacific (多人同行大推)</h5>
          <p className="text-gray-700 leading-relaxed mb-4">
            如果您是跟親朋好友一同出遊，國泰航空是神一般的光芒選擇。主打「多人同行超狂優惠」：
          </p>
          <div className="bg-teal-50 p-4 sketch-border text-gray-800 font-medium space-y-2 mb-4">
            <p className="font-bold text-teal-900">👥 2位成人同行：全航線現折 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-teal-950">8 折</a> (20% off)！</p>
            <p className="font-bold text-teal-900">👨‍👩‍👧 3位或以上成人同行：全航線直接享 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-teal-950">75 折</a> (25% off)！</p>
          </div>
          <div className="p-4 bg-gray-50 sketch-border text-sm leading-relaxed text-gray-800">
            <strong>🔥 限時折扣碼 (TTE2026)：</strong> 國泰官網預訂指定航線（包括日本沖繩、東京、香港、歐洲等），結帳時輸入官方提供的 <strong>TTE2026</strong> 折扣碼，每個航班的預訂單還可額外再<strong>現折最高 <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="underline hover:text-teal-900 text-teal-800 font-bold">NT$2,000</a></strong>，真的是大方到了頂點！
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <AlertTriangle className="w-6 h-6"/> 編輯提醒：避開以下三大「雷點」
        </h4>
        <div className="bg-red-50 p-6 sketch-border border-2 border-black inline-block w-full">
          <ol className="list-decimal pl-6 space-y-4 font-medium text-gray-800">
            <li><strong>不要盲目在現場旅行社下單不熟悉的航空包機：</strong> 有部分廉航包機在現場由小旅行社合賣，若合約不清楚，一旦有航班調度問題（如飛沖繩、四國等非主幹線），事後客服極為難找，請一定要確認好退賠條款。</li>
            <li><strong>比價前請看「含稅含行李」之後的總價：</strong> 許多現場廣告寫著「沖繩 $1,999 起、大阪 $2,499 起」都是單程未稅且連 10kg 手提重量都沒含的促銷。當你點到最後結帳時會發現加上稅金與 20kg 託運行李（通常來回要加 NT$2,500以上），價格已經跟傳統航空的「旅展特惠價」差不多了！</li>
            <li><strong>注意出發日期的「紅眼限制」與黑心出發段：</strong> 旅展超低價機票往往去程是「凌晨 2:00 起飛、5:00 降落」，回程是「上午 7:00 起飛、9:00 降落」。第一天跟最後一天都在不眠不休或睡機場中度過，算上在當地少睡一天酒店、多租一天車、或者計程車來回機場 of 費用，其實根本沒有省到錢，甚至小孩直接在機場哭崩，請一定要慎重考量！</li>
          </ol>
        </div>

        <div className="mt-10 p-6 bg-indigo-50 sketch-border text-center relative overflow-hidden mb-10 border-2 border-black">
          <div className="absolute -bottom-4 -right-4 opacity-10"><Plane className="w-40 h-40"/></div>
          <p className="font-bold mb-2 text-xl">全副武裝！線上搶票比實體擠沙丁魚更香</p>
          <p className="text-gray-700 mb-6">點擊下方按鈕，了解最新的 2026 夏季旅展各大直達折扣管道，開始計劃你的暑期出國之旅！</p>
          <a href="https://afflink.one/s/508Nw" target="_blank" rel="noopener" className="inline-block sketch-border bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
            立即查看 2026 旅展最新直達管道 &rarr;
          </a>
        </div>
      </>
    )
  },
  {
    id: 'okinawa-typhoon-guide',
    category: '必讀攻略',
    title: '【沖繩颱風生存指南】100%真實實戰！航班取消、自駕禁忌、景點關閉與囤糧避難全攻略',
    author: '黑白飛主編',
    readTime: '6 分鐘',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&q=80',
    imageAlt: '沖繩 颱風天 自救 避難 備案',
    excerpt: '暑假與秋季去沖繩最怕碰上颱風！當暴風警報響起，單軌電車與公車停駛時，連美麗海水族館都會關閉！本文為你解密最真實的沖繩颱風天交通規則、租車駕駛自救方針、景點應變方案與防颱準備。',
    badge: '⚠️ 夏秋防颱必看',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed text-gray-800">
          沖繩的夏天（7月～9月）是藍天白雲的自駕天堂，但也正好是<strong>西北太平洋颱風最活躍的季節</strong>。出發前或在當地猛然發現颱風正朝著沖繩撲來，應該怎麼辦？
        </p>
        <p className="mb-8 leading-relaxed">
          「機票會不會取消？」「能不能繼續開車出門？」「水族館還會開嗎？」「便利商店真的會沒食物嗎？」這些都是所有受困旅客最真實也最慌張的疑問。
          黑白飛團隊為大家整理這篇<strong>100%沖繩現場真實防颱實戰守則</strong>，教你如何安全、優雅且有條不紊地應對沖繩颱風天！
        </p>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <CloudRain className="w-6 h-6 text-blue-600"/> 關鍵鐵則一：公車、單軌電車停駛之日，即景點關閉之時
        </h4>
        <p className="mb-4 leading-relaxed">
          在沖繩防颱最重要、100%真實的判斷指標就是<strong>「路線巴士（公車）是否停駛」</strong>。
        </p>
        <div className="bg-gray-50 border-2 border-black sketch-border p-5 mb-6">
          <p className="font-bold text-gray-900 mb-2">沖繩官方與各大景點（如：美麗海水族館、首里城、沖繩世界等）的硬性規定：</p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>當沖繩氣象台發布<strong>「暴風警報」</strong>，且琉球巴士、沖繩巴士、那霸巴士等四大巴士公司宣布<strong>全天停駛（路線バスが運行中止）</strong>時，公營與大型私人景點將<strong>同步休館、暫停對外開放</strong>。</li>
            <li><strong>單軌電車 (Yui Rail)：</strong> 當風速達到一定限制，單軌電車也會同步宣布預防性停駛。此時連那霸市區的交通都會陷入半癱瘓。</li>
            <li><strong>如何查詢：</strong> 當天清晨 6:00 ～ 7:00 上 <strong>「沖繩觀光會議局 (OCVB)」</strong> 或各大巴士公司官網，就會公布今日是否停駛。</li>
          </ul>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <AlertTriangle className="w-6 h-6 text-amber-500"/> 關鍵鐵則二：颱風暴風圈籠罩時，絕對不要開租車外出！
        </h4>
        <p className="mb-4 leading-relaxed">
          許多自駕遊客心想：「反正外面風雨大，我開租來的車出門逛街、去看海，在車裡很安全吧？」<strong>這是最危險、最致命的錯誤觀念！</strong>
        </p>
        <div className="bg-red-50 border-2 border-red-500 text-red-955 sketch-border p-6 mb-8">
          <ul className="space-y-3 font-semibold text-sm md:text-base">
            <li className="flex items-start gap-2">
              <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded mt-1">1</span>
              <span><strong>風力足以翻車：</strong> 沖繩颱風學名叫作「島颱風」，威力極大沒有中央山脈阻擋。強風在平坦無遮蔽的海濱道路上，可以<strong>輕易吹翻輕量級車輛 (K-Car)</strong>，甚至造成多台車連環側翻。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded mt-1">2</span>
              <span><strong>飛石與招牌暗器：</strong> 暴風中會有大片折斷路樹、掉落招牌、飛石、倒塌鐵皮。一旦砸中車窗，玻璃破碎將造成嚴重人身傷害。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded mt-1">3</span>
              <span><strong>保險 (免責補償 / NOC) 恐失效：</strong> 在暴風警報發布期間，若旅客仍執意駕駛車輛出外導致毀損，部分租車公司（如 OTS、Times 等）可能會<strong>判定為「個人疏忽」而拒絕理賠</strong>，屆時所有的車損均需由旅客全額買單！</span>
            </li>
          </ul>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <Lightbulb className="w-6 h-6 text-yellow-500"/> 關鍵鐵則三：黃金避難 24 小時——「超商與食物囤積術」
        </h4>
        <p className="mb-4 leading-relaxed">
          沖繩與日本本土不相連，島上的各類物資（尤其是生鮮食品、麵包、御飯糰、牛奶與蔬菜）100% 依賴大型貨輪從九州或大阪運送。
        </p>
        <p className="mb-4 leading-relaxed">
          一旦颱風接近、海象變航，<strong>海上貨輪會預防性停航至少 3 - 5 天</strong>。這代表沖繩全島的便利商店（FamilyMart、Lawson）、超商與超市會出現<strong>「斷貨潮」</strong>，架上在颱風登陸前 24 小時就會被徹底清空！
        </p>
        <div className="bg-blue-50 border-2 border-black sketch-border p-5 mb-8 text-gray-800">
          <p className="font-bold text-lg mb-2 text-blue-900">🏠 編輯貼心防颱囤糧清单：</p>
          <ol className="list-decimal pl-5 space-y-2 font-medium">
            <li>在暴風雨來臨前一天，務必前往 <strong>San-A (サンエー)</strong>、<strong>AEON 永旺超市</strong> 或 <strong>Union (ユニオン) 超市</strong> 採購。(Union超市以24小時不打烊出名，但風雨過大時依然會安全休店)。</li>
            <li>採購<strong>不需烹煮、可用溫水或直接食用的食品：</strong> 泡麵（部分飯店備有熱水瓶）、小零食、麵包、罐頭、礦泉水。</li>
            <li><strong>預防大停電：</strong> 沖繩電線桿很多，強風極容易扯斷電線引起局部大停電（甚至持續12-24小時）。請將行動電源充滿電，並準備好手電筒或應急白手電筒。</li>
          </ol>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <Smartphone className="w-6 h-6 text-purple-600"/> 關鍵鐵則四：班機停飛？實戰退改與保險索賠四步驟
        </h4>
        <p className="mb-4 leading-relaxed">
          如果航班正好在颱風暴風半徑襲擊時間內，有 90% 以上的機率會延誤或取消。這時千萬別慌，按照以下四個最穩妥的步驟處理：
        </p>
        <div className="border-l-4 border-black pl-5 space-y-6 my-8">
          <div>
            <h5 className="font-bold text-lg text-gray-900">1. 確認航班狀態，切勿盲目衝機場</h5>
            <p className="text-gray-700 text-sm mt-1">當那霸機場大眾交通工具全數停運時，機場航廈（Terminal）會直接鎖閉大門。此時留在原飯店房間或留在那霸市區最安全，絕不要在此時冒強風搭計程車強行前往沒開門的機場。</p>
          </div>
          <div>
            <h5 className="font-bold text-lg text-gray-900">2. 自助排隊改簽，或聯絡客服退改</h5>
            <p className="text-gray-700 text-sm mt-1">傳統航空會傳送免費改簽連結。如果是搭乘廉航（如台灣虎航、樂桃），一旦宣布航班取消，即可上網申請全額退票或改簽後面班次。</p>
          </div>
          <div>
            <h5 className="font-bold text-lg text-gray-900">3. 下載保存「欠航證明書 (Certificate of Flight Cancellation)」</h5>
            <p className="text-gray-700 text-sm mt-1">這是向保險公司索賠<strong>「旅遊不便險」</strong>的最核心憑證，直接在航空官方 App 或官網輸入班機編號即可免費下載 PDF 版本。</p>
          </div>
          <div>
            <h5 className="font-bold text-lg text-gray-900">4. 收集所有延誤期間的額外開銷收據</h5>
            <p className="text-gray-700 text-sm mt-1">因航班取消多留所需之額外<strong>住宿費、交通費、必要餐飲費</strong>等，記得全部索取「紙本正式收據 (領収書 / Receipt)」。返台後連同欠航證明、登機證一起送件給保險公司進行退款理賠。</p>
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <ShieldCheck className="w-6 h-6 text-emerald-600"/> 關鍵鐵則五：大風大雨中的「勉強備案」景點
        </h4>
        <p className="mb-4 leading-relaxed">
          如果是<strong>颱風接近前夕（尚未發布暴風警報，大眾交通正常，僅是大風大雨）</strong>，不想悶在飯店，有哪些 100% 全室內、不受風雨侵襲的好去處？
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-10">
          <div className="border-2 border-black sketch-border p-4 bg-white">
            <h5 className="font-bold text-lg text-indigo-900 mb-2">🛍️ PARCO CITY 浦添 or 永旺來客夢</h5>
            <p className="text-sm text-gray-700">這兩個是沖繩最大的全室內巨型購物商城。裡面吃的、買的全在一棟樓，雨下再大都不會淋濕。唯一要注意的是：當暴風警報正式掛起，為了員工生命安全，商場也會公告提前打烊！</p>
          </div>
          <div className="border-2 border-black sketch-border p-4 bg-white">
            <h5 className="font-bold text-lg text-teal-900 mb-2">🐠 DMM Kariyushi 水族館</h5>
            <p className="text-sm text-gray-700">位於豐見城市，是純室內的沉浸式高科技水族館。比起偏遠、半露天的北部美麗海水族館，DMM水族館在南部的室內高樓中，即使外面暴風驟雨，裡面依舊與世隔絕、光影絢麗。</p>
          </div>
        </div>

        <div className="mt-10 p-6 bg-red-50 sketch-border text-center relative overflow-hidden mb-10 border-2 border-black">
          <div className="absolute -bottom-4 -right-4 opacity-10"><CloudRain className="w-40 h-40"/></div>
          <p className="font-bold mb-2 text-xl">預防勝於補救！出國首要先備妥不便險與網卡</p>
          <p className="text-gray-700 mb-6">在風雨中查詢航班進度、與保險公司溝通，穩定的網路最重要。點擊下方連結購入防颱神物與旅展大推的不便險工具！</p>
          <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="inline-block sketch-border bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
            立即查看 2026 夏季防颱超狂優惠機票/備案方案 &rarr;
          </a>
        </div>
      </>
    )
  },
  {
    id: 'esim-usage-guide',
    category: '必讀攻略',
    title: '【eSIM完整教學】iOS / Android 實戰安裝指南！出國免換卡，雙系統設定與常見雷點排解',
    author: '黑白飛主編',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
    imageAlt: 'eSIM 安裝設定 入門 蘋果 安卓 雙系統',
    excerpt: '出國不想再攜帶笨重 WiFi 分享器或用別針狼狽換 SIM 卡？最新高實用 eSIM 旅遊必看！手把手帶您看：購買前後兼容性檢測、iOS 蘋果系統與 Android 安卓系統（三星、Pixel）安裝細節，以及落地無法連線上網的最速排障心法！',
    badge: '📱 出國上網必看',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed text-gray-800">
          近年出國旅遊，<strong>eSIM (虛動態嵌入式SIM卡)</strong> 已經徹底改變了大家的手機上網習慣！只要在出發前掃描 QR Code，不用替換原實體 SIM 卡、不怕弄丟卡針，落地就能無縫開網，超級優雅！
        </p>
        <p className="mb-8 leading-relaxed">
          但在購買之後呢？不少旅人在機場臨櫃或飛機落地時，常發生「掃描出現錯誤」、「連不上網」、「電話打不通」等狀況。
          本篇黑白飛主編將為大家帶來<strong>100%實測真實的 Apple iOS 及 Android（安卓）雙系統設定全圖解</strong>，並提醒你三大絕不可忽視的避雷關鍵！
        </p>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <AlertTriangle className="w-6 h-6 text-amber-500"/> 關鍵核心：購買 eSIM 前，請先做「機型與鎖卡檢測」
        </h4>
        <p className="mb-4 leading-relaxed">
          不是所有手機都支援 eSIM！在興高采烈購買或掃描前，不論你是 iOS 或安卓手機，一定要先核對以下兩點：
        </p>
        <div className="bg-red-50 border-2 border-black sketch-border p-5 mb-6 space-y-3 text-gray-800">
          <p className="font-bold text-red-900">⚠️ eSIM 不相容的兩大真實地雷：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>iPhone 的實體雙卡版本：</strong> 中國大陸銷售的所有 iPhone，以及港澳部分機型（如 iPhone 11~15 Pro Max 港版）為雙實體 SIM 卡插槽，<strong>出廠即不具備 eSIM 晶片</strong>，無法使用！</li>
            <li><strong>電信鎖卡機：</strong> 若你的手機是國外電信商綁約、鎖定的合約機 (Carrier Locked)，無法新增其他電信商的 plan。</li>
          </ul>
          <p className="font-bold text-gray-900 mt-4">🔍 測試相容性密技：</p>
          <p className="text-sm">手機打開「撥號鍵盤」，輸入 <strong className="bg-yellow-100 px-1 py-0.5 border border-yellow-400 font-mono">*#06#</strong>。如果畫面上出現了 <strong className="font-bold">「EID」</strong>（長串數值與條碼），就代表晶片支援 eSIM，可以安心購入！</p>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <Smartphone className="w-6 h-6 text-blue-600"/> Apple iOS (iPhone) 詳細設定步驟
        </h4>
        <p className="mb-4 leading-relaxed">
          建議在<strong>出發前一天、於家中有穩定 WiFi 的環境下</strong>先掃描加入方案。落地沖繩或海外時再開啟漫遊即可：
        </p>
        <div className="border-l-4 border-blue-600 pl-5 space-y-4 my-6">
          <div>
            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-bold">STEP 1</span>
            <p className="font-bold text-gray-900 mt-1">打開網頁，找到條碼</p>
            <p className="text-sm text-gray-700">準備好商家發送的 eSIM 二維條碼信件。因為手機鏡頭要掃描，建議將二維條碼顯示在另一台手機、平板、電腦上，或是列印成紙張。</p>
          </div>
          <div>
            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-bold">STEP 2</span>
            <p className="font-bold text-gray-900 mt-1">設定新增 eSIM</p>
            <p className="text-sm text-gray-700">到手機「設定」 &rarr; 「行動服務」 &rarr; 點選「加入行動方案」或「加入 eSIM」。</p>
          </div>
          <div>
            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-bold">STEP 3</span>
            <p className="font-bold text-gray-900 mt-1">鏡頭對準掃描二維條碼</p>
            <p className="text-sm text-gray-700">掃描成功後，系統會下載描述檔。若掃不到，可點按最下方的手動輸入，複製貼上信件中的「SM-DP+ 位址」與「啟用代碼 (Activation Code)」。</p>
          </div>
          <div>
            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-bold">STEP 4</span>
            <p className="font-bold text-gray-900 mt-1">標籤命名與主副卡切換</p>
            <p className="text-sm text-gray-700">系統會詢問如何命名。將原本的台灣門號命名防呆為「主要 (Primary)」，新下載的國外門號命名為「出國」、「eSIM」或「旅遊」。</p>
          </div>
          <div>
            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-bold">STEP 5 (落地後關鍵)</span>
            <p className="font-bold text-red-600 mt-1">飛機降落後：開啟數據漫遊</p>
            <ul className="text-sm text-gray-700 list-disc pl-5 mt-1 space-y-1">
              <li>關閉原「主要」卡片的數據，但可保留通話接收台灣重要簡訊（把主要卡的漫遊上網關閉，避免產生天價台灣漫遊費）。</li>
              <li>進入「設定」 &rarr; 「行動服務」，將「行動數據」預設指向 <strong className="font-bold text-blue-600">eSIM 旅遊卡</strong>。</li>
              <li>點進該 eSIM 欄位，將「開啟此號碼」切換為啟用，並<strong>務必勾選開啟「數據漫遊 (Data Roaming)」</strong>！</li>
            </ul>
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-gray-50 border-black border-2 border-b-4 border-r-4">
          <Smartphone className="w-6 h-6 text-emerald-600"/> Android (安卓系統：三星、Pixel) 詳細設定步驟
        </h4>
        <p className="mb-4 leading-relaxed">
          Android 手機因廠商介面不同，選單名稱稍有差異，但核心邏輯相同。以下以主流的三星 OneUI 及 Google 原生系統為示範：
        </p>
        <div className="border-l-4 border-emerald-600 pl-5 space-y-4 my-6">
          <div>
            <span className="bg-emerald-600 text-white text-xs px-2 py-0.5 rounded font-bold">STEP 1</span>
            <p className="font-bold text-gray-900 mt-1">進入網路管理介面</p>
            <p className="text-sm text-gray-700">
              <strong>原生/Pixel：</strong>「設定」 &rarr; 「網路和網際網路」 &rarr; SIM卡旁的「+ (新增)」 &rarr; 點按「改為下載 SIM 卡嗎？」。<br />
              <strong>三星：</strong>「設定」 &rarr; 「連接」 &rarr; 「SIM 卡管理工具」 &rarr; 「加入行動方案」。
            </p>
          </div>
          <div>
            <span className="bg-emerald-600 text-white text-xs px-2 py-0.5 rounded font-bold">STEP 2</span>
            <p className="font-bold text-gray-900 mt-1">掃描與下載設置</p>
            <p className="text-sm text-gray-700">選擇「使用 QR 碼掃描」，對準商家提供的 eSIM 設定檔。下載通常需要 1-2 分鐘，請確保在 WiFi 穩定的場所，千萬不要中途退出。</p>
          </div>
          <div>
            <span className="bg-emerald-600 text-white text-xs px-2 py-0.5 rounded font-bold">STEP 3</span>
            <p className="font-bold text-gray-900 mt-1">給予卡片標籤</p>
            <p className="text-sm text-gray-700">下載完成後，將此下載之 SIM 卡啟用並命名為「旅遊eSIM」。</p>
          </div>
          <div>
            <span className="bg-emerald-600 text-white text-xs px-2 py-0.5 rounded font-bold">STEP 4 (飛機落地後)</span>
            <p className="font-bold text-red-600 mt-1">選定行動數據並開啟漫遊</p>
            <ul className="text-sm text-gray-700 list-disc pl-5 mt-1 space-y-1">
              <li>於「SIM 卡管理工具 / 行動網路」中，將<strong>預設「行動數據」</strong>調整為剛剛下載的 eSIM 上網方案。</li>
              <li>點擊該張 eSIM 卡片詳情，找到並且<strong>打開「數據漫遊 (Data Roaming)」切換開關</strong>。此時手機會自動搜索當地的軟銀 Softbank 或 docomo 網路，約過 15-30 秒即會顯示 4G/5G 訊號上網！</li>
            </ul>
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <AlertTriangle className="w-6 h-6 text-red-500"/> 進階除錯：落地連不上網的三大急救心法
        </h4>
        <p className="mb-4">
          如果您照著步驟做完，甚至看到有收訊訊號格，卻「無法正常載入網頁、通訊軟體打轉」，請不要慌。99% 以上的旅客靠以下這三個動作就能獲得完美解決：
        </p>
        <div className="bg-amber-50 p-6 border-2 border-black sketch-border space-y-4">
          <div>
            <h5 className="font-bold text-gray-900 flex items-center gap-1">❌ 狀況一：顯示有訊號但完全連不上網</h5>
            <p className="text-sm text-gray-700 mt-1">
              <strong>💡 急救藥方：</strong> 請 100% 確認該國外 eSIM 卡的<strong>「數據漫遊」開關是否有打開</strong>。多數國外上網卡是漫遊卡，如果「行動漫遊」未打開，電信商絕不會配發 IP 網路配額。
            </p>
          </div>
          <div className="border-t border-dashed border-black pt-4">
            <h5 className="font-bold text-gray-900 flex items-center gap-1">❌ 狀況二：跳出來「無法加入此門號 / 條碼代碼無效」</h5>
            <p className="text-sm text-gray-700 mt-1">
              <strong>💡 急救藥方：</strong> 每個 eSIM QR Code 在<strong>全世界通常只有一次「一機下載」的權利</strong>。如果你之前曾無意間掃過，即使後來移除了或是下載到一半中斷，官方電信安全機制會自動註銷它。請勿更動已下載的描述檔；若遇到，請立刻拍下錯誤代碼，使用網路與原賣家客服對接（此時能有備用漫遊或備用卡就很重要啦！）。
            </p>
          </div>
          <div className="border-t border-dashed border-black pt-4">
            <h5 className="font-bold text-gray-900 flex items-center gap-1">❌ 狀況三：APN 設定不對 (部分舊版機型需手動指定)</h5>
            <p className="text-sm text-gray-700 mt-1">
              <strong>💡 急救藥方：</strong> 在「行動網路設定」中有一個 APN 欄位。主流 eSIM 會自動帶入；若卡住，請看信件說明，例如部分日卡需要手動在 APN 名稱輸入 <code className="font-mono bg-white px-1 border border-gray-400">vmobile.jp</code> 或其他專屬字。
            </p>
          </div>
        </div>

        <div className="mt-10 p-6 bg-indigo-50 sketch-border text-center relative overflow-hidden mb-10 border-2 border-black">
          <div className="absolute -bottom-4 -right-4 opacity-10"><Smartphone className="w-40 h-40"/></div>
          <p className="font-bold mb-2 text-xl">出國完美神隊友！最速購買優質 eSIM 方案</p>
          <p className="text-gray-700 mb-6">了解了如此詳細的步驟，是時候預約你下一段完美出國旅程的上網卡了！
          立即透過我們的專屬連結，選購全球吃到飽、最穩定的不降速 eSIM 與網卡方案，享受流暢不斷網的沖繩/日本絕讚旅程！</p>
          <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="inline-block sketch-border bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
            看 2026 夏季旅展 eSIM 與網卡最強折扣方案 &rarr;
          </a>
        </div>
      </>
    )
  },
  {
    id: 'japan-suica-card-guide-2026',
    category: '票券攻略',
    title: '【2026日本自助必備】手機 Suica / PASMO 交通卡綁定與儲值全攻略！實體卡限購停售後的終極解決方案',
    author: '黑白飛日本線主編',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=800&q=80',
    imageAlt: '日本 手機 Suica 交通卡 西瓜卡 綁定 儲值 信用卡 失敗 解決',
    excerpt: '自日本實體 Suica / PASMO 交通卡因全球晶片短缺宣布無限期停售、甚至連機場特別卡（Welcome Suica）也受到嚴格限制後，旅日自助到底該怎麼辦？這篇為你手把手整理最完美的「手機綁定」教學：iPhone 錢包 10 秒免費開卡、JCB/Visa 信用卡儲值阻擋破解，以及 Android 手機的替代神方案！',
    badge: '🚇 旅日必學神技',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed text-gray-800 font-medium">
          去日本自助旅行，一張可以搭地鐵、公車，還能在便利商店與自動販賣機嗶嗶消費的 IC 交通卡（俗稱西瓜卡 Suica / PASMO / ICOCA）絕對是靈魂裝備。
        </p>
        <p className="mb-8 leading-relaxed text-gray-700">
          然而自晶片短缺風暴以來，JR 東日本與東京地鐵等交通大廠已<strong>無限期停止販售不記名與記名的實體 Suica / PASMO 卡</strong>。雖然偶有短暫開放，但在 2026 年的今天，對外國旅客而言，實體卡依然極難入手，甚至連機場發行的 Welcome Suica / PASMO Passport 也時常面臨限購或斷貨。
          不想要每次搭車都花 10 分鐘排隊用現金買單程票？別擔心！本篇黑白飛日本線主編將為大家奉上<strong>「手機版 Suica 10 秒免實體卡綁定教學」</strong>、<strong>儲值失敗的急救避坑藥方</strong>，以及<strong>非日版 Android 手機的生存指南</strong>！
        </p>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <Smartphone className="w-6 h-6 text-blue-600"/> iPhone (iOS) 用戶：10 秒免費申辦虛擬西瓜卡 / PASMO 卡
        </h4>
        <p className="mb-4 leading-relaxed">
          這是目前最優雅、最方便、也完全免費的方案！你<strong>不需要擁有任何實體卡片</strong>，甚至不需要下載日本當地的 App，只要手機是 iPhone 8 / Apple Watch Series 3 或以上機型（且地區設定無需更改，在台灣或出國後皆可操作），就能直接在 Apple 錢包裡建立一張新卡：
        </p>
        <div className="border-l-4 border-blue-600 pl-5 space-y-5 my-6">
          <div>
            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-bold">步驟一：開啟 Apple 錢包</span>
            <p className="font-bold text-gray-900 mt-1">進入錢包，點按新增</p>
            <p className="text-sm text-gray-700">打開 iPhone 內建的「錢包 (Wallet)」App，點選右上角的「+」或「加入」按鈕。</p>
          </div>
          <div>
            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-bold">步驟二：選擇「交通卡」</span>
            <p className="font-bold text-gray-900 mt-1">搜尋日本交通工具</p>
            <p className="text-sm text-gray-700">在卡片類型清單中，點選「交通卡 (Transit Card)」，並在搜尋欄輸入「Suica」或「PASMO」。(如果找不到，請至手機設定 &rarr; 一般 &rarr; 語言與地區，將「地區」暫時切換為「日本」，開好卡後即可切換回台灣)。</p>
          </div>
          <div>
            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-bold">步驟三：決定儲值金額</span>
            <p className="font-bold text-gray-900 mt-1">首次開卡需儲值至少 1,000 日圓</p>
            <p className="text-sm text-gray-700">點選 Suica 或 PASMO 卡，按「繼續」。輸入你想要儲值的金額（最低 1,000 JPY，上限為 20,000 JPY）。系統將使用你 Apple Pay 綁定的信用卡進行扣款與儲值。儲值成功後，卡片就正式啟用囉！</p>
          </div>
          <div>
            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-bold">步驟四：務必確認「快速交通卡」開啟</span>
            <p className="font-bold text-red-600 mt-1">免 FaceID 快速過閘門的精髓！</p>
            <p className="text-sm text-gray-700 font-medium">
              至手機「設定」 &rarr; 「錢包與 Apple Pay」 &rarr; 點選「快速交通卡 (Express Transit)」，並將剛剛辦好的 Suica 卡勾選開啟。
              設定好後，<strong>進出日本地鐵閘門時，你不需要將手機解鎖、不需要按任何按鈕，甚至在手機沒電的數小時內，直接把手機背面貼近感應區即可秒嗶過閘！</strong>
            </p>
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-red-50 border-black border-2 border-b-4 border-r-4">
          <AlertTriangle className="w-6 h-6 text-red-600"/> 痛點破解：Apple Pay 儲值西瓜卡狂失敗、被阻擋？三大解密！
        </h4>
        <p className="mb-4 leading-relaxed">
          這是 2026 年旅日社群中，天天都有人哀號的頭號難題：<strong>「用 Apple Pay 給 Suica 加值時，畫面一直跳出『付款已取消』或卡片不支援！」</strong>
          這並非你的手機壞掉，而是因為日本電信與刷卡安全機制 (3D驗證) 升級，導致非日本發行的部分信用卡容易被自動阻擋。請收藏以下三條 100% 實測有效的解決藥方：
        </p>
        <div className="bg-gray-50 border-2 border-black sketch-border p-5 mb-8 space-y-4">
          <div className="flex gap-3">
            <span className="font-bold text-red-700 text-lg min-w-[30px]">🎯 1.</span>
            <div>
              <p className="font-bold text-gray-950">避開「Visa 信用卡」，改用「Mastercard」或「JCB」</p>
              <p className="text-sm text-gray-600 mt-1">
                根據社群統計，<strong>Visa 卡是加值失敗率最高的重災區</strong>。而 <strong>JCB 卡與 Mastercard 的加值成功率幾乎高達 95% 以上</strong>（例如富邦 J 卡、聯邦吉鶴卡、國泰 CUBE 卡等）。如果你綁定了 Visa 一直失敗，請隨意更換一張 Mastercard 或 JCB 信用卡再試一次！
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 flex gap-3">
            <span className="font-bold text-red-700 text-lg min-w-[30px]">🎯 2.</span>
            <div>
              <p className="font-bold text-gray-950">注意加值「伺服器維護時間」</p>
              <p className="text-sm text-gray-600 mt-1">
                JR 東日本的 Suica 系統在<strong>日本時間每日凌晨 01:45 到 05:00 之間</strong>會進行系統例行維護。在這段時間內，不管是 Apple Pay 加值或是實體機器操作，皆會被直接阻擋！如果加值失敗，請確認是否剛好在深夜，等天亮再儲值即可。
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 flex gap-3">
            <span className="font-bold text-red-700 text-lg min-w-[30px]">🎯 3.</span>
            <div>
              <p className="font-bold text-gray-950">終極絕招：去日本車站找「實體粉紅色售票機」用現金儲值</p>
              <p className="text-sm text-gray-600 mt-1">
                如果你的卡全部被擋，或者身上只有 Visa 卡，完全不用驚慌！你可以直接到東京地鐵或 JR 車站，尋找<strong>「可以插入手機的粉紅色售票機」</strong>或<strong>「IC卡加值感應機」</strong>。把手機放上感應槽，投入日圓現鈔，同樣可以直接以現金方式給你的手機版 Suica 儲值！
              </p>
            </div>
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <Ticket className="w-6 h-6 text-amber-500"/> 安卓 (Android) 用戶：非日版手機的交通替代方案
        </h4>
        <p className="mb-4 leading-relaxed">
          非常殘酷且真實的事實是：<strong>非日本購買的 Android 手機，由於缺乏日本特有的「Osaifu-Keitai (Felica)」硬體晶片，因此 100% 無法直接使用手機 Suica 或 PASMO 卡！</strong>（即使下載了 Mobile Suica App 也會提示不相容）。
          作為非日版 Android 的使用者，在沒有實體卡的情況下，你可以選擇以下三種防禦性替代方案：
        </p>
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <p className="font-bold text-indigo-800 mb-2">方案一：購買 Welcome Suica</p>
            <p className="text-xs text-gray-600 leading-relaxed">
              在羽田、成田機場的紅色 JR 東日本旅行服務中心，或專屬自助販賣機購買 Welcome Suica 實體卡。此卡免押金（不可退卡內餘額），有效期限為 28 天，是安卓用戶的絕佳救星！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <p className="font-bold text-emerald-850 mb-2">方案二：KKday / Klook 買實體 ICOCA</p>
            <p className="text-xs text-gray-600 leading-relaxed">
              關西地區發行的 <strong>ICOCA 卡</strong> 晶片庫存目前相對充足！您可以提前在出發前，於線上平台（如 KKday/Klook）購買實體 ICOCA 卡，直接在關西機場、甚至是東京市區各大車站領取，全日本都通用！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <p className="font-bold text-yellow-800 mb-2">方案三：買「東京地鐵 24-72 小時券」</p>
            <p className="text-xs text-gray-600 leading-relaxed">
              如果你是在東京市區自助，可以直接用手機刷卡購買<strong>「Tokyo Subway Ticket (地鐵乘車券)」</strong>。在指定時間內無限次搭乘東京 Metro 與都營地鐵，只要在機器刷 QR Code 領取實體票就能用，甚至更省錢！
            </p>
          </div>
        </div>

        <div className="mt-10 p-6 bg-emerald-50 sketch-border text-center relative overflow-hidden mb-10 border-2 border-black">
          <div className="absolute -bottom-4 -right-4 opacity-10"><Ticket className="w-40 h-40"/></div>
          <p className="font-bold mb-2 text-xl">行前準備更齊全！超值日本周遊券與不降速網卡</p>
          <p className="text-gray-700 mb-6">解決了日本交通神卡的煩惱，下一段旅程的網卡與景點套票也絕對不能漏掉！
          立刻點選下方專屬連結，選購日本吃到飽 eSIM 與各類超人氣周遊券套票，享受極致划算的超速日本行！</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://onelink.one/s/j7GYr" target="_blank" rel="noopener" className="inline-block sketch-border bg-black text-white px-6 py-3 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1 text-sm">
              預約日本超值周遊券與套票 &rarr;
            </a>
            <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="inline-block sketch-border bg-indigo-600 text-white px-6 py-3 font-bold hover:bg-indigo-700 transition-colors shadow-[4px_4px_0px_0px_#2e1065] hover:shadow-none hover:translate-x-1 hover:translate-y-1 text-sm">
              買不降速吃到飽 eSIM 網卡 &rarr;
            </a>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'japan-tax-free-2026',
    category: '必讀攻略',
    title: '【2026日本退稅新制】別再排錯隊！先付稅、機場退稅流程與實測避坑指南，必備三大數位省時神招',
    author: '黑白飛日本線主編',
    readTime: '9 分鐘',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80',
    imageAlt: '日本 退稅 新制 2026 機場 流程 攻略 免稅 百貨 藥妝 信用卡 失敗',
    excerpt: '2026 年日本正式上路全新免稅退稅制度（全面改為「先付稅、機場出境再退稅」）。本篇為你詳解新制免稅三大流程轉變、如何在機場快速辦理退稅、避開排隊人龍的黃金法則，以及黑白飛讀者專屬的行前避坑提醒！',
    badge: '🛍️ 2026 退稅新制',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed text-gray-800 font-medium">
          過去到日本血拼，最吸引人的莫過於在藥妝店、百貨公司「結帳當下直接免除 10% 消費稅」的暢快感。
        </p>
        <p className="mb-8 leading-relaxed text-gray-700">
          但為了根絕「境內轉售非法牟利」以及「離境未補稅」等逃漏稅漏洞，日本官方宣布<strong>於 2026 年全面實施「先付稅、機場出境再退稅」的全新機制</strong>。
          這意味著，未來不論是在 Bic Camera、唐吉訶德還是各大百貨，<strong>所有結帳流程一律都得以「含稅價」支付</strong>。想要拿回退稅，就必須在起飛前於機場的專屬櫃檯辦理！
          不想在機場因為排退稅而趕不上飛機？這篇黑白飛日本線主編將帶你徹底實測最新退稅動線，並奉上三大省時神招！
        </p>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-indigo-50 border-black border-2 border-b-4 border-r-4">
          <Sparkles className="w-6 h-6 text-indigo-600"/> 一分鐘對比：日本退稅新舊制差異
        </h4>
        <div className="overflow-x-auto my-6 border-2 border-black sketch-border">
          <table className="w-full text-left border-collapse bg-white">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-black">
                <th className="p-3 font-bold border-r-2 border-black text-gray-900">項目</th>
                <th className="p-3 font-bold border-r-2 border-black text-emerald-800">2026 以前 (舊制)</th>
                <th className="p-3 font-bold text-red-800">2026 全新上路 (新制)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black">
                <td className="p-3 font-bold border-r-2 border-black bg-gray-50">商店結帳金額</td>
                <td className="p-3 border-r-2 border-black text-gray-700">直接支付 <strong>「免稅價」</strong></td>
                <td className="p-3 text-gray-700 font-semibold text-red-600">一律支付 <strong>「含稅價」</strong></td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-3 font-bold border-r-2 border-black bg-gray-50">退稅辦理地點</td>
                <td className="p-3 border-r-2 border-black text-gray-700">店鋪櫃檯現場扣除/現場退現</td>
                <td className="p-3 text-gray-700 font-semibold text-indigo-600"><strong>機場出境大廳 / 專屬退稅機台</strong></td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-3 font-bold border-r-2 border-black bg-gray-50">退稅款項方式</td>
                <td className="p-3 border-r-2 border-black text-gray-700">現金（日圓）直接折抵</td>
                <td className="p-3 text-gray-700">可選擇：<strong>退回信用卡 / 數位支付(微信、支付寶) / 日圓現金</strong></td>
              </tr>
              <tr>
                <td className="p-3 font-bold border-r-2 border-black bg-gray-50">海關隨機抽查</td>
                <td className="p-3 border-r-2 border-black text-gray-700">機率極低（海關系統刷護照即可）</td>
                <td className="p-3 text-gray-700 font-semibold text-red-600"><strong>機率大幅提高</strong>（出境前須隨身攜帶備查，如不符直接拒絕退稅）</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-yellow-50 border-black border-2 border-b-4 border-r-4">
          <Smartphone className="w-6 h-6 text-yellow-600"/> 實戰演練：最新日本「機場退稅」四大步驟
        </h4>
        <p className="mb-4 leading-relaxed">
          既然必須在機場辦理，整個流程的順序就變得至關重要。稍有不慎，卡在出境關卡前，你的 10% 退稅可能就直接泡湯！請務必遵循以下實測黃金步驟：
        </p>
        <div className="border-l-4 border-indigo-600 pl-5 space-y-6 my-6">
          <div>
            <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded font-bold">步驟一：商店消費與登錄數位免稅紀錄</span>
            <p className="font-bold text-gray-900 mt-1">購物時出示護照與 QR Code</p>
            <p className="text-sm text-gray-700">
              在合作的免稅店購物結帳時，請出示護照。店員會掃描護照並將免稅明細數位傳送至日本國稅廳的雲端系統。結帳後，請保留店鋪提供給你的<strong>「退稅專用電子交易收據 / QR Code明細」</strong>，這是之後在機場退稅的核心憑證！
            </p>
          </div>
          <div>
            <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded font-bold">步驟二：帶著商品抵達機場（先別托運！）</span>
            <p className="font-bold text-red-600 mt-1">🚨 核心防坑點：商品必須在身邊備查 🚨</p>
            <p className="text-sm text-gray-700">
              海關在退稅確認時有權要求抽查你的免稅品（特別是高價名牌包、電子產品、未拆封藥妝等）。
              如果你<strong>先把行李箱托運了，海關抽查不到商品，將會直接判定不予退稅</strong>！
              因此，請在航空公司櫃檯 Check-in 時告知地勤：「我有需要退稅的免稅品，等下海關檢查完後再進行托運。」
            </p>
          </div>
          <div>
            <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded font-bold">步驟三：前往「機場免稅確認櫃檯/自助機」辦理</span>
            <p className="font-bold text-gray-900 mt-1">刷護照、掃交易明細，選擇退款管道</p>
            <p className="text-sm text-gray-700">
              出發安檢（Security Check）前，前往安檢口旁的<strong>「稅關 (Customs)」</strong>或新設的<strong>「免稅退稅確認大廳 / 專屬退稅自助機台」</strong>。
              將護照與店家的 QR Code 放上機台掃描。系統會比對你的雲端免稅消費資料，經確認無誤後，即可點選退稅方式。
              推薦選擇<strong>「退回信用卡」</strong>或<strong>「行動支付」</strong>，能省去排隊領現鈔的漫長等待！
            </p>
          </div>
          <div>
            <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded font-bold">步驟四：領取退款並過安檢/出境</span>
            <p className="font-bold text-gray-900 mt-1">退款即刻入帳，行李正式交運</p>
            <p className="text-sm text-gray-700 font-medium">
              如果是選擇退現，機台會吐出日圓現鈔；選擇信用卡的，通常會在 3-10 個工作天內入帳。
              完成退稅程序後，即可返回航空公司櫃檯交運行李，並安心過安檢出境囉！
            </p>
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-red-50 border-black border-2 border-b-4 border-r-4">
          <AlertTriangle className="w-6 h-6 text-red-600"/> 避坑必看！黑白飛讀者專屬「省時退稅三大神招」
        </h4>
        <p className="mb-4 leading-relaxed">
          由於成田、羽田、關西國際機場在旺季的人潮本就極為恐怖，新制上路後，機場退稅區極易排成誇張的「貪食蛇人龍」。主編在此傳授三招，幫你優雅度過新制：
        </p>
        <div className="bg-gray-50 border-2 border-black sketch-border p-5 mb-8 space-y-4">
          <div className="flex gap-3">
            <span className="font-bold text-indigo-700 text-lg min-w-[30px]">💡 1.</span>
            <div>
              <p className="font-bold text-gray-950">行前綁定 Visit Japan Web (VJW)</p>
              <p className="text-sm text-gray-600 mt-1">
                2026 最新版 <strong>Visit Japan Web</strong> 已整合了個人免稅申報條碼。在入店消費時直接出示 VJW 上的 QR Code，商家系統就能自動與你的出入境證照對接，免去反覆人工登錄，能大幅縮短在店家結帳等候的時間！
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 flex gap-3">
            <span className="font-bold text-indigo-700 text-lg min-w-[30px]">💡 2.</span>
            <div>
              <p className="font-bold text-gray-950">起飛前「至少 3.5 小時」抵達機場</p>
              <p className="text-sm text-gray-600 mt-1">
                以前提早 2 小時到機場綽綽有餘，但自退稅新制全面普及後，退稅排隊的不可控性大幅提高。強烈建議在<strong>起飛前 3.5 小時</strong>就抵達，把退稅流程走完，才不會因為卡在排隊而與好不容易買到的免稅品甚至飛機擦身而過。
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 flex gap-3">
            <span className="font-bold text-indigo-700 text-lg min-w-[30px]">💡 3.</span>
            <div>
              <p className="font-bold text-gray-950">液體、化妝品退稅，請在行李櫃檯告知</p>
              <p className="text-sm text-gray-600 mt-1">
                像日本清酒、大容量乳液、藥水等液體免稅品，根據國際安檢法規是<strong>「絕對不能攜帶隨身登機」</strong>的。
                遇到這種必須托運的液體免稅品，請在航空公司櫃檯辦理登機時，<strong>明確出示該物品，並請地勤貼上行李標籤後，再帶至退稅海關櫃檯檢查</strong>。檢查完畢後，直接在海關旁邊的專用行李道託運即可。
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 p-6 bg-indigo-50 sketch-border text-center relative overflow-hidden mb-10 border-2 border-black">
          <div className="absolute -bottom-4 -right-4 opacity-10"><Coins className="w-40 h-40"/></div>
          <p className="font-bold mb-2 text-xl">出國刷卡賺回退稅差額！最神旅日信用卡推薦</p>
          <p className="text-gray-700 mb-6">退稅新制下雖然要先墊付 10% 稅金，但只要選對了神卡，海外高回饋不僅能補貼稅差，還能額外賺取驚人的哩程與紅利！
          立刻點選下方專屬連結，選購最穩定的日本不降速 eSIM 與最殺購物折價券，讓你的 2026 日本血拼之旅不花冤枉錢！</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://afflink.one/s/508Nw" target="_blank" rel="noopener" className="inline-block sketch-border bg-black text-white px-6 py-3 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1 text-sm">
              領取 2026 百貨與藥妝店最新 17% 獨家折價券 &rarr;
            </a>
            <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="inline-block sketch-border bg-indigo-600 text-white px-6 py-3 font-bold hover:bg-indigo-700 transition-colors shadow-[4px_4px_0px_0px_#2e1065] hover:shadow-none hover:translate-x-1 hover:translate-y-1 text-sm">
              選購日韓吃到飽不降速上網卡 &rarr;
            </a>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'japan-autumn-leaves-2026',
    category: '必讀攻略',
    title: '【2026日本賞楓極致攻略】紅葉預測、三大黃金路線與避開人潮省錢密技（京都/東京/東北）',
    author: '黑白飛日本線主編',
    readTime: '10 分鐘',
    image: 'https://images.unsplash.com/photo-1542044896530-05d85be9b11a?w=800&q=80',
    imageAlt: '2026日本賞楓、紅葉預測、京都賞楓、東京紅葉、東北奧入瀨溪、交通票券、省錢攻略',
    excerpt: '2026 日本紅葉季即將到來！不論是經典的京都古寺楓紅、東京近郊銀杏步道，還是東北奧入瀨溪的壯麗秋色，本篇為你統整最準確的賞楓預測時間、三條經典黃金賞楓路線、交通票券搭配，以及如何避開暴增旅客的實戰避坑指南！',
    badge: '🍁 2026 賞楓必備',
    content: (
      <>
        <p className="text-lg mb-6 leading-relaxed text-gray-800 font-medium">
          秋天的日本，是一場由深紅、金黃與翠綠交織而成的視覺盛宴。不論是倒映在古寺水池中的火紅楓葉，還是隨風飄落的金色銀杏，都美得令人屏息。
        </p>
        <p className="mb-8 leading-relaxed text-gray-700">
          然而，隨著近年全球旅日遊客暴增，賞楓勝地往往人滿為患。想要在 2026 年享受完美的「紅葉狩」之旅，絕不能只是隨興漫遊，必須精準掌握<strong>紅葉預測、路線規劃與避開人龍技巧</strong>！
          這篇由黑白飛日本線主編為你親自踩點整理，從北到南推薦最經典的三大黃金路線，搭配交通票券與行前神道具，讓你完美避坑、省錢又省心！
        </p>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-rose-50 border-black border-2 border-b-4 border-r-4">
          <CalendarDays className="w-6 h-6 text-rose-600"/> 2026 日本各地紅葉預測時間表
        </h4>
        <p className="mb-4 leading-relaxed text-gray-700">
          紅葉的轉紅時間受「氣溫」影響極大，越冷轉紅越早。因此賞楓期是由北向南延伸，與櫻花季剛好相反。以下是依據 2026 最新氣候觀測所整理的<strong>最佳賞楓預測區間</strong>：
        </p>
        <div className="overflow-x-auto my-6 border-2 border-black sketch-border">
          <table className="w-full text-left border-collapse bg-white">
            <thead>
              <tr className="bg-rose-500 text-white border-b-2 border-black">
                <th className="p-3 font-bold border-r-2 border-black">地區</th>
                <th className="p-3 font-bold border-r-2 border-black">代表景點</th>
                <th className="p-3 font-bold">預估最佳觀賞期 (見頃)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black">
                <td className="p-3 font-bold border-r-2 border-black bg-gray-50">北海道 / 東北</td>
                <td className="p-3 border-r-2 border-black text-gray-700">大雪山、青森奧入瀨溪、十和田湖</td>
                <td className="p-3 text-emerald-800 font-semibold">10 月上旬 ～ 10 月下旬</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-3 font-bold border-r-2 border-black bg-gray-50">關東近郊 / 信州</td>
                <td className="p-3 border-r-2 border-black text-gray-700">日光、輕井澤、富士五湖</td>
                <td className="p-3 text-amber-700 font-semibold">10 月中旬 ～ 11 月中旬</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-3 font-bold border-r-2 border-black bg-gray-50">東京市區</td>
                <td className="p-3 border-r-2 border-black text-gray-700">神宮外苑 (銀杏)、新宿御苑、六義園</td>
                <td className="p-3 text-red-700 font-semibold">11 月下旬 ～ 12 月上旬</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-3 font-bold border-r-2 border-black bg-gray-50">關西地區</td>
                <td className="p-3 border-r-2 border-black text-gray-700">京都嵐山、清水寺、東福寺、奈良公園</td>
                <td className="p-3 text-red-700 font-semibold">11 月中旬 ～ 11 月下旬</td>
              </tr>
              <tr>
                <td className="p-3 font-bold border-r-2 border-black bg-gray-50">九州 / 四國</td>
                <td className="p-3 border-r-2 border-black text-gray-700">由布院、寒霞溪、高千穗峽</td>
                <td className="p-3 text-amber-700 font-semibold">11 月中旬 ～ 12 月上旬</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-amber-50 border-black border-2 border-b-4 border-r-4">
          <Map className="w-6 h-6 text-amber-600"/> 2026 三大黃金賞楓路線推薦
        </h4>

        <div className="space-y-8 my-6">
          <div className="bg-white border-2 border-black sketch-border p-6 shadow-[4px_4px_0px_0px_#1a1a1a]">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-red-600 text-white text-xs px-2 py-1 rounded font-bold">路線 A</span>
              <h5 className="text-xl font-bold text-gray-900">【京都古典紅葉深秋之旅】古寺與楓紅的絕對禪意</h5>
            </div>
            <p className="text-sm text-gray-600 mb-3"><strong>推薦天數：</strong>5 天 | <strong>最佳時間：</strong>11/15 - 11/30 | <strong>主攻地區：</strong>嵐山、清水坂、東福寺、宇治</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
              <li><strong>Day 1：</strong>抵達關西機場 &rarr; 搭乘 HARUKA 直達京都 &rarr; 傍晚散步祇園與鴨川，搶先欣賞古街夜楓。</li>
              <li><strong>Day 2：</strong>東福寺（京都最震撼的楓葉溪谷，早鳥 8:30 前務必抵達）&rarr; 伏見稻荷大社 &rarr; 宇治平等院（綠茶配楓紅）。</li>
              <li><strong>Day 3：</strong>嵐山一日遊：搭乘嵐山嵯峨野小火車（需提早一個月預約）&rarr; 渡月橋 &rarr; 常寂光寺與寶嚴院（超美青苔與紅葉對比）。</li>
              <li><strong>Day 4：</strong>清水寺（清水舞台楓紅圍繞）&rarr; 二年坂/三年坂 &rarr; 永觀堂（日本點燈夜楓之王，排隊約 1 小時，絕對值得）。</li>
              <li><strong>Day 5：</strong>錦市場最後採購 &rarr; 搭車回關西機場返台。</li>
            </ul>
          </div>

          <div className="bg-white border-2 border-black sketch-border p-6 shadow-[4px_4px_0px_0px_#1a1a1a]">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-amber-600 text-white text-xs px-2 py-1 rounded font-bold">路線 B</span>
              <h5 className="text-xl font-bold text-gray-900">【東北秘境壯麗秋色】奧入瀨溪流與溫泉紅葉</h5>
            </div>
            <p className="text-sm text-gray-600 mb-3"><strong>推薦天數：</strong>6 天 | <strong>最佳時間：</strong>10/10 - 10/25 | <strong>主攻地區：</strong>青森、十和田、仙台、鳴子峽</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
              <li><strong>Day 1：</strong>抵達東京/仙台 &rarr; 啟用 <strong>JR Pass 東日本鐵路周遊券</strong> &rarr; 搭乘新幹線直達青森。</li>
              <li><strong>Day 2：</strong>八甲田山纜車（鳥瞰滿山紅葉地毯）&rarr; 酸之湯溫泉（體驗極致古老溫泉浴）。</li>
              <li><strong>Day 3：</strong>奧入瀨溪流健行（日本最美溪谷，沿途瀑布與紅葉交織，推石之戶到雲井之瀧路段）&rarr; 十和田湖遊船。</li>
              <li><strong>Day 4：</strong>弘前城（秋季弘前城菊花紅葉節，夜間護城河倒影美得不真實）。</li>
              <li><strong>Day 5：</strong>前往宮城縣 &rarr; 鳴子峽（經典火車穿過峽谷紅葉名場景）&rarr; 仙台吃烤牛舌。</li>
              <li><strong>Day 6：</strong>松島灣遊船 &rarr; 搭乘新幹線返回東京/返台。</li>
            </ul>
          </div>

          <div className="bg-white border-2 border-black sketch-border p-6 shadow-[4px_4px_0px_0px_#1a1a1a]">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-yellow-600 text-white text-xs px-2 py-1 rounded font-bold">路線 C</span>
              <h5 className="text-xl font-bold text-gray-900">【關東經典近郊雙響】輕井澤自行車與富士楓葉迴廊</h5>
            </div>
            <p className="text-sm text-gray-600 mb-3"><strong>推薦天數：</strong>5 天 | <strong>最佳時間：</strong>10/20 - 11/15 | <strong>主攻地區：</strong>輕井澤、富士五湖（河口湖）、東京市區</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
              <li><strong>Day 1：</strong>抵達東京 &rarr; 搭乘北陸新幹線直達 <strong>輕井澤</strong> &rarr; 租自行車漫遊雲場池（倒映在天鵝湖上的紅葉）。</li>
              <li><strong>Day 2：</strong>輕井澤王子購物廣場（血拼行程）&rarr; 下午搭巴士直達 <strong>草津溫泉</strong>（日本三大名泉之一，享受湯畑與秋楓）。</li>
              <li><strong>Day 3：</strong>返回東京 &rarr; 轉搭高速巴士前往 <strong>河口湖</strong> &rarr; 散步富士「楓葉迴廊」（夜間有夢幻點燈，配上富士山背景超壯觀）。</li>
              <li><strong>Day 4：</strong>搭乘河口湖天上山纜車 &rarr; 下午返回東京市區 &rarr; 傍晚散步 <strong>明治神宮外苑</strong>（金色銀杏大道）。</li>
              <li><strong>Day 5：</strong>新宿御苑野餐 &rarr; 前往成田/羽田機場返台。</li>
            </ul>
          </div>
        </div>

        <h4 className="text-2xl font-bold mt-10 mb-6 inline-flex items-center gap-2 sketch-border px-4 py-2 bg-red-50 border-black border-2 border-b-4 border-r-4">
          <AlertTriangle className="w-6 h-6 text-red-600"/> 2026 賞楓實戰避坑指南
        </h4>
        <p className="mb-4 leading-relaxed">
          想在熱門季節玩得開心，以下四大避坑細節絕對要牢記在心，能幫你省下大把時間與體力：
        </p>
        <div className="bg-gray-50 border-2 border-black sketch-border p-5 mb-8 space-y-4">
          <div className="flex gap-3">
            <span className="font-bold text-red-600 text-lg min-w-[30px]">1.</span>
            <div>
              <p className="font-bold text-gray-950">「早鳥原則」是唯一真理</p>
              <p className="text-sm text-gray-600 mt-1">
                像京都的東福寺、清水寺，早上 9:35 後團客巴士一到，現場就會塞得水洩不通。<strong>強烈建議在早上 7:30 - 8:00 抵達景點</strong>，此時光線最溫和、遊客最少，能拍出空靈乾淨的絕美照片。
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 flex gap-3">
            <span className="font-bold text-red-600 text-lg min-w-[30px]">2.</span>
            <div>
              <p className="font-bold text-gray-950">夜間點燈先買預售票，或避開開門前半小時</p>
              <p className="text-sm text-gray-600 mt-1">
                永觀堂、清水寺的夜楓點燈非常熱門，傍晚 5:00 開始排隊的人龍會長達數百公尺。建議可以先在網路上買好電子預售票，或者<strong>等到晚上 7:30 之後再入場</strong>，此時第一波人潮已散去，入場速度會快非常多。
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 flex gap-3">
            <span className="font-bold text-red-600 text-lg min-w-[30px]">3.</span>
            <div>
              <p className="font-bold text-gray-950">一定要攜帶防寒防風外套</p>
              <p className="text-sm text-gray-600 mt-1">
                秋季日本日夜溫差極大（特別是山區如日光、八甲田山，或入夜後的京都）。白天有陽光時可能有 15-18 度，但晚上賞夜楓時會驟降到 5-8 度。請務必採用<strong>洋蔥式穿法</strong>，保暖內著與輕量防風外套必不可少。
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 flex gap-3">
            <span className="font-bold text-red-600 text-lg min-w-[30px]">4.</span>
            <div>
              <p className="font-bold text-gray-950">日本網路不能斷！地圖導航與人潮避開器</p>
              <p className="text-sm text-gray-600 mt-1">
                不論是隨時用 Google Maps 查詢公車即時動態、用 Visit Japan Web 快速通關，還是用黑白飛推薦的優惠券買免稅品，一條高網速且不降速的上網卡是絕對的行前剛需！
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 p-6 bg-indigo-50 sketch-border text-center relative overflow-hidden mb-10 border-2 border-black">
          <div className="absolute -bottom-4 -right-4 opacity-10"><Leaf className="w-40 h-40 text-rose-300"/></div>
          <p className="font-bold mb-2 text-xl">2026 賞楓行前最殺特惠！</p>
          <p className="text-gray-700 mb-6">不論你是要去京都古寺追楓，還是東京銀杏大道散步，穩定的吃到飽不降速 eSIM 與最殺的購物折價券都為你準備好了！
          立刻點選下方專屬連結，享受黑白飛讀者專屬最殺優惠，提早預約你的秋日漫遊時光！</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://afflink.one/s/9FiVT" target="_blank" rel="noopener" className="inline-block sketch-border bg-black text-white px-6 py-3 font-bold hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1 text-sm">
              預購日韓吃到飽不降速上網卡 (eSIM/實體卡) &rarr;
            </a>
            <a href="https://afflink.one/s/508Nw" target="_blank" rel="noopener" className="inline-block sketch-border bg-rose-600 text-white px-6 py-3 font-bold hover:bg-rose-700 transition-colors shadow-[4px_4px_0px_0px_#4c0519] hover:shadow-none hover:translate-x-1 hover:translate-y-1 text-sm">
              領取 2026 最新百貨 & 藥妝店 17% 獨家折價券 &rarr;
            </a>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'japan-kansai-icoca-haruka-2026',
    title: '【2026 關西交通必讀】ICOCA卡與 Haruka 特急全攻略！關空進大阪/京都最便宜買法與劃位避坑',
    author: '黑白飛機票特價組',
    readTime: '7 分鐘',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    imageAlt: '日本京都神社與交通列車手繪意象',
    excerpt: '2026 搭乘廉航降落關西機場 (KIX)，究竟該搭南海電鐵還是 JR Haruka？最新 ICOCA & Haruka 優惠套票實名制、電子票自動改閘與 Hello Kitty 合作車廂快速劃位圖解！',
    badge: '2026交通必讀',
    category: '票券攻略',
    content: (
      <>
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-3">
            KIX 關空實測
          </div>
          <h3 className="font-bold text-lg text-amber-900 mb-2 flex items-center gap-2">
            <Ticket className="w-5 h-5 text-amber-800" /> 2026 關西機場出關首要難題：我該買哪張票？
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            降落大阪關西國際機場（KIX）後，光是出關跟排綠色窗口（Midori-no-madoguchi）買票就能耗掉你 1~2 小時！2026 最新政策已大幅更新電子 QR Code 兌換流程與實名制規定，這篇教你不用排隊、輕鬆 45 分鐘內直達京都或難波！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Plane className="w-6 h-6 text-indigo-600" /> 一圖搞懂：目的地 vs 交通工具選擇矩陣
        </h3>
        <p className="mb-4">
          許多第一次去關西的新手最常犯的錯誤，就是目的地去大阪「難波/心齋橋」，卻誤買了直達「京都/新大阪」的 JR Haruka 特急！請直接依照下方目的地對號入座：
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="font-bold text-lg text-rose-700 mb-2 flex items-center gap-2">
              <Ticket className="w-5 h-5" /> 直奔大阪難波、心齋橋、天王寺
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              <strong>首選：南海電鐵 (Nankai Line)</strong>
            </p>
            <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
              <li><strong>南海特急 Rapi:t：</strong>約 38 分鐘直達難波（全車對號座，舒服安靜）。</li>
              <li><strong>南海空港急行：</strong>約 44 分鐘直達難波（車資僅約 ¥970，班次極多）。</li>
              <li><strong>筆記：</strong>用手機綁定 Apple Pay 實體 Pay / VISA 感應支付即可刷卡過閘！</li>
            </ul>
          </div>

          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="font-bold text-lg text-indigo-700 mb-2 flex items-center gap-2">
              <Ship className="w-5 h-5" /> 直奔京都、新大阪、奈良、神戶
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              <strong>首選：JR 関空特急 Haruka</strong>
            </p>
            <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
              <li><strong>直達京都：</strong>約 75 分鐘不需換車，行車極平穩。</li>
              <li><strong>直達新大阪：</strong>約 45 分鐘，轉乘新幹線往廣島/岡山極方便。</li>
              <li><strong>車廂亮點：</strong>Hello Kitty 塗裝車廂，指定席車廂附有大型行李置物架與專用鎖。</li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Coins className="w-6 h-6 text-amber-600" /> 2026 聰明劃位省時 3 步驟 (避開排隊人潮)
        </h3>
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start p-4 bg-gray-50 sketch-border border">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">1</span>
            <div>
              <p className="font-bold text-gray-900">出發前先線上預訂電子 QR Code</p>
              <p className="text-sm text-gray-600 mt-1">
                切勿到了關西機場現場排隊買紙本票！出發前在 Klook 或 KKday 預訂 JR Haruka 折扣電子票，價格比現場原價便宜近 20%。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-gray-50 sketch-border border">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">2</span>
            <div>
              <p className="font-bold text-gray-900">善用「白色綠色護照機」自動取票</p>
              <p className="text-sm text-gray-600 mt-1">
                出關後直奔 JR 改閘口旁設有「護照讀取器」的白色售票機，掃描手機 QR Code 與護照，30 秒即可印出指定席車票。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-gray-50 sketch-border border">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">3</span>
            <div>
              <p className="font-bold text-gray-900">ICOCA 綁定 iPhone 錢包免實體卡</p>
              <p className="text-sm text-gray-600 mt-1">
                iPhone 使用者只需在錢包點擊「+」新增交通卡，搜尋「ICOCA」即可直接用台灣信用卡加值，完全省去實體卡押金與退卡手續費！
              </p>
            </div>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'korea-travel-budget-guide-2026',
    title: '【2026 韓國自由行新手指南】首爾/釜山雙城廉航省錢全攻略！WOWPASS、交通卡與金浦進市區祕訣',
    author: '黑白飛機票特價組',
    readTime: '6 分鐘',
    image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80',
    imageAlt: '首爾南山塔與繁華夜景',
    excerpt: '韓國廉航特價機票破盤 NT$ 4,500 起！首爾仁川 (ICN) vs 金浦 (GMP) 怎麼選？WOWPASS 預付卡台幣換匯、無現金支付與釜山輕軌進市區全實測。',
    badge: '新手必讀',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-sky-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <h3 className="font-bold text-lg text-sky-900 mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-sky-700" /> 2026 韓流小資族：廉航機票比日本更划算！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            包含真航空、濟州航空、德威航空、易斯達航空與台灣虎航，每到淡季（如 3 月、11 月）經常出現未稅 NT$ 1,200 的震撼特價！加上韓國消費稅退稅簡易、交通便捷，是兩天一夜快閃或週休三日旅遊首選！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Plane className="w-6 h-6 text-sky-600" /> 首爾機場二選一：仁川 (ICN) vs 金浦 (GMP)
        </h3>
        <p className="mb-4">
          買韓國機票時，千萬別只看價格！降落「金浦機場 (GMP)」省下的交通時間與車資，往往遠勝過仁川機場特價票：
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <h4 className="font-bold text-lg text-gray-900 mb-2">仁川國際機場 (ICN)</h4>
            <p className="text-xs text-gray-600 mb-3">各大廉航主陣地，班次極多。</p>
            <ul className="text-xs text-gray-700 space-y-1.5 list-disc list-inside">
              <li><strong>直達市區：</strong>搭乘 A'REX 直達車至首爾站約 43 分鐘（約 10,800 韓元）。</li>
              <li><strong>普通列車：</strong>至弘大入口站約 58 分鐘，票價極便宜。</li>
              <li><strong>缺點：</strong>入境通關人潮極多，旺季可能排隊超過 1 小時。</li>
            </ul>
          </div>

          <div className="sketch-border p-5 bg-sky-50 border-2 border-black">
            <h4 className="font-bold text-lg text-sky-900 mb-2">金浦國際機場 (GMP) ★首推</h4>
            <p className="text-xs text-sky-700 mb-3">類似台北松山機場，超神地段！</p>
            <ul className="text-xs text-gray-700 space-y-1.5 list-disc list-inside">
              <li><strong>直達市區：</strong>搭地鐵 5/9 號線或 A'REX，約 15-20 分鐘直達弘大與金浦商圈。</li>
              <li><strong>車資極省：</strong>僅需約 1,450 韓元（約 NT$ 35）。</li>
              <li><strong>優勢：</strong>通關神速、出關 5 分鐘直接上地鐵，快閃極致！</li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Coins className="w-6 h-6 text-amber-600" /> 2026 韓國無現金神器：WOWPASS 信用卡實測
        </h3>
        <div className="p-5 sketch-border bg-white border-2 border-black mb-8 space-y-3">
          <p className="text-sm text-gray-800 leading-relaxed">
            韓國目前已近乎 99% 邁入無現金社會，傳統換錢所（如明洞民間換錢所）不再是唯一選擇。2026 必備神卡 <strong>WOWPASS</strong> 具備以下三大特點：
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-xs pt-2">
            <div className="p-3 bg-gray-50 border border-black sketch-border">
              <p className="font-bold text-gray-900">1. 台幣直接卡內換匯</p>
              <p className="text-gray-600 mt-1">在機場或明洞機台插入新台幣千元鈔，直接以即期優良匯率換成韓幣存入卡內。</p>
            </div>
            <div className="p-3 bg-gray-50 border border-black sketch-border">
              <p className="font-bold text-gray-900">2. 內建 T-money 交通卡</p>
              <p className="text-gray-600 mt-1">一張卡兼具一般店家刷卡消費與搭乘首爾/釜山地鐵、公車之雙重功能。</p>
            </div>
            <div className="p-3 bg-gray-50 border border-black sketch-border">
              <p className="font-bold text-gray-900">3. App 帳目與回饋即時通知</p>
              <p className="text-gray-600 mt-1">綁定手機 App 每一筆消費立刻扣款提醒，並享有星巴克、CU 超市專屬現金回饋。</p>
            </div>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'hand-baggage-packing-hacks-2026',
    title: '【廉航手提行李免超重】極致 7 公斤收納術！液體過關規範與壓縮袋選購全圖解',
    author: '黑白飛機票特價組',
    readTime: '5 分鐘',
    image: 'https://images.unsplash.com/photo-1553531384-397c80973a0b?auto=format&fit=crop&w=800&q=80',
    imageAlt: '打包極簡行李箱與旅行裝備',
    excerpt: '搭廉航沒買託運行李也能玩 5 天？獨家公開 7kg 完美配重法、透明夾鏈袋 100ml 液體安檢規定與 2026 必備三折式壓縮袋防坑心法！',
    badge: '省錢必備',
    category: '行李圖解',
    content: (
      <>
        <div className="bg-emerald-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <h3 className="font-bold text-lg text-emerald-900 mb-2 flex items-center gap-2">
            <Backpack className="w-5 h-5 text-emerald-700" /> 告別臨櫃加價罰款！手提 7kg 才是真正的廉航高手
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            台灣虎航、樂桃航空與捷星日本均嚴格執行「手提 2 件合算不超過 7.0 kg」規定（超重 0.1kg 都不行！）。地勤在登機門前常會再次放秤重，不想現場被罰 NT$ 1,500 - 2,000，請熟記這套打包法則！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-rose-600" /> 致命地雷：隨身攜帶液體/噴霧 100ml 鐵律
        </h3>
        <p className="mb-4">
          安檢區（Security Check）每天被扔掉最多的就是高價化妝水、防曬乳與護手霜！請嚴格遵照以下規定收納：
        </p>

        <div className="p-5 bg-white border-2 border-black sketch-border mb-8 space-y-2 text-sm text-gray-700">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>單容器不得超過 100ml (100g)：</strong>就算 200ml 的瓶子只剩最後 10ml，安檢依然看「容器容量標示」直接沒收！</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>必須集中於 20cm x 20cm 透明夾鏈袋：</strong>所有液體瓶罐必須能輕鬆封口，每人限帶 1 包。</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>行動電源/鋰電池：</strong>嚴禁託運！必須隨身手提，且單顆容量需小於 100Wh（約 20,000mAh）。</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Lightbulb className="w-6 h-6 text-amber-500" /> 7kg 完美黃金配重比例表
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-gray-50 border-2 border-black text-center">
            <p className="font-bold text-gray-900 text-base">輕量登機背包</p>
            <p className="text-2xl font-black font-mono text-indigo-600 my-1">0.8 kg</p>
            <p className="text-xs text-gray-500">選用無鋼架布質後背包，省下硬殼箱體重量</p>
          </div>
          <div className="sketch-border p-4 bg-gray-50 border-2 border-black text-center">
            <p className="font-bold text-gray-900 text-base">衣物壓縮袋 (3套)</p>
            <p className="text-2xl font-black font-mono text-indigo-600 my-1">2.5 kg</p>
            <p className="text-xs text-gray-500">使用免抽氣壓縮袋，體積直接縮小 50%</p>
          </div>
          <div className="sketch-border p-4 bg-gray-50 border-2 border-black text-center">
            <p className="font-bold text-gray-900 text-base">電子產品與備品</p>
            <p className="text-2xl font-black font-mono text-indigo-600 my-1">3.0 kg</p>
            <p className="text-xs text-gray-500">含行動電源、相機、相應線材與個人藥品</p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'japan-vjw-visit-japan-web-2026',
    title: '【2026 日本入境必讀】Visit Japan Web 快速通關全圖解！二合一 QR Code 填寫、同行家人綁定與海關電子申報避雷實測',
    author: '黑白飛機票特價組',
    readTime: '6 分鐘',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    imageAlt: '日本東京機場通關與繁華街景',
    excerpt: '2026 入境日本不再手忙腳亂！Visit Japan Web (VJW) 全面升級「入境審查與海關申報合一 QR Code」。從註冊帳號、同行嬰幼兒綁定、免紙本申報卡，到成田/關西/福岡機場出關電子閘門刷臉 30 秒秒過全流程實測！',
    badge: '2026入境必讀',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-rose-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-2">
            2026最新改版
          </div>
          <h3 className="font-bold text-lg text-rose-900 mb-2 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-rose-700" /> 出發前 3 天填好 VJW，下飛機免排 1 小時長龍！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            日本數位廳已全面簡化 Visit Japan Web（VJW）流程，原本分開的「入境審查（黃碼）」與「海關申報（藍碼）」已整合成<strong>單一「二合一 QR Code」</strong>。抵達成田、羽田、關西、福岡等大機場時，只要一支手機出示 QR Code 並刷臉，就能走電子申報閘門直接出關！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Smartphone className="w-6 h-6 text-indigo-600" /> VJW 填寫 4 步驟防呆教學 (手機 5 分鐘搞定)
        </h3>
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">1</span>
            <div>
              <p className="font-bold text-gray-900">建立帳號與登錄本人資料</p>
              <p className="text-sm text-gray-600 mt-1">
                進入 Visit Japan Web 官方網站（建議加入手機主畫面捷徑），用 Email 註冊帳號並填寫護照資訊。支援相機掃描護照自動帶入英文姓名與護照號碼。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">2</span>
            <div>
              <p className="font-bold text-gray-900">登錄同行家人 (幼兒/年長長輩適用)</p>
              <p className="text-sm text-gray-600 mt-1">
                若有無法自行操作智慧型手機的嬰幼兒或高齡長輩，可在「同行家人」項目內直接綁定最多 10 人。通關時由主帳號持有人一次切換 QR Code 即可！
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">3</span>
            <div>
              <p className="font-bold text-gray-900">登錄本次入境預定 (航班與飯店)</p>
              <p className="text-sm text-gray-600 mt-1">
                輸入出發地、抵達日期、航班代號（如 IT202、MM859）以及日本第一晚飯店名稱、地址與電話（可直接 Google 複製貼上郵遞區號自動帶入）。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">4</span>
            <div>
              <p className="font-bold text-gray-900">產生二合一通關 QR Code 並「螢幕截圖備用」</p>
              <p className="text-sm text-gray-600 mt-1">
                回答入境審查（有無犯罪紀錄等）與海關申報（有無攜帶黃金、肉品、超額菸酒等），確認後點擊「顯示 QR 碼」。<strong>強烈建議將 QR Code 截圖存入手機相簿</strong>，避免機場航廈 Wi-Fi 斷線無法開啟！
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-amber-600" /> 機場實測避坑：3 大常見新手錯誤
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-gray-50 border-2 border-black">
            <div className="font-bold text-base text-rose-800 mb-2 flex items-center gap-1.5">
              <XCircle className="w-4 h-4" /> 誤以為小孩也能刷電子閘門
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              身高不足 135 公分或無法配合電子閘門臉部識別的幼兒，海關申報依然需走「人工查驗櫃台」，但仍可出示 VJW 同行家人 QR Code 免寫紙本。
            </p>
          </div>
          <div className="sketch-border p-4 bg-gray-50 border-2 border-black">
            <div className="font-bold text-base text-amber-800 mb-2 flex items-center gap-1.5">
              <Wifi className="w-4 h-4" /> 沒截圖遇到機場網路塞車
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              數百名廉航旅客同時下機時，機場免費 Wi-Fi 常常瞬間卡死。若沒事先截圖或開通 eSIM，往往會卡在入境長廊手忙腳亂。
            </p>
          </div>
          <div className="sketch-border p-4 bg-gray-50 border-2 border-black">
            <div className="font-bold text-base text-indigo-800 mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> 忘了領行李後再刷海關機
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              正確流程：下機 ➔ 入境審查（壓指紋+看鏡頭）➔ 提領行李轉盤 ➔ 在行李區旁的「電子申報機」刷護照與 QR Code ➔ 走電子申報閘門出關。
            </p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'fukuoka-48h-express-itinerary-2026',
    title: '【2026 福岡廉航快閃指南】機場 5 分鐘直奔市區！博多、天神、太宰府 48 小時不走回頭路手繪攻略',
    author: '黑白飛機票特價組',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80',
    imageAlt: '日本福岡博多街景與屋台文化',
    excerpt: '買到台灣虎航福岡特價票不知道怎麼排？福岡機場 (FUK) 是全日本最狂機場，地鐵 2 站 5 分鐘直達博多！獨家整理 48 小時週休二日快閃路線、中洲屋台防坑規則與太宰府梅枝餅排隊指南。',
    badge: '48h極速快閃',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-emerald-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            特價首選航點
          </div>
          <h3 className="font-bold text-lg text-emerald-900 mb-2 flex items-center gap-2">
            <Plane className="w-5 h-5 text-emerald-700" /> 全日本離市區最近的機場！福岡週休二日說走就走
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            比起東京成田搭 Skyliner 要 40 分鐘、大阪關西搭 Haruka 要 75 分鐘，<strong>福岡機場（FUK）搭乘地鐵空港線到博多站只要 5 分鐘、到天神只要 11 分鐘！</strong>出關後不用奔波轉車，下機直接開吃博多拉麵，是上班族快閃無痛首選！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Compass className="w-6 h-6 text-indigo-600" /> 48 小時極速快閃行程表 (不走回頭路)
        </h3>
        
        <div className="space-y-6 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
              <span className="font-black text-lg text-indigo-900">DAY 1：機場光速進城 ➔ 天神購物 ➔ 中洲屋台宵夜</span>
              <span className="text-xs bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 sketch-border">週六首日</span>
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-indigo-600 shrink-0">10:30</span>
                <span>抵達福岡機場國際線，搭乘免費接駁巴士 10 分鐘至國內線航廈轉乘地下鐵。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-indigo-600 shrink-0">11:30</span>
                <span><strong>博多車站（JR Hakata City）</strong>寄放行李，午餐直奔博多一雙或 Shin-Shin 拉麵（濃郁泡沫系豚骨！）。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-indigo-600 shrink-0">14:00</span>
                <span>地鐵 5 分鐘抵達<strong>天神地下街</strong>與福岡 PARCO，集中採買藥妝與日系服飾（全面免稅退稅）。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-indigo-600 shrink-0">19:00</span>
                <span>步行至<strong>中洲川端屋台街</strong>或<strong>天神渡邊通屋台</strong>，體驗烤串、明太子煎餃與關東煮，感受福岡夜生活！</span>
              </li>
            </ul>
          </div>

          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
              <span className="font-black text-lg text-emerald-900">DAY 2：太宰府求學問 ➔ 大濠公園 ➔ 免稅買伴手禮回台</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 sketch-border">週日滿載</span>
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-emerald-600 shrink-0">08:30</span>
                <span>西鐵天神站搭乘「太宰府旅人列車」直達<strong>太宰府天滿宮</strong>，摸御神牛祈求好運，品嚐熱騰騰現烤「梅枝餅」。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-emerald-600 shrink-0">12:30</span>
                <span>返回市區，在<strong>大濠公園</strong>湖畔散步並在隈研吾設計的星巴克喝杯咖啡放鬆。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-emerald-600 shrink-0">15:30</span>
                <span>博多車站最後採買「博多通饅頭 (Hakata Torimon)」、「福砂屋長崎蛋糕」與「明太子仙貝」。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-emerald-600 shrink-0">17:00</span>
                <span>地鐵 5 分鐘抵達機場，輕鬆出關登機返台！</span>
              </li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Coffee className="w-6 h-6 text-amber-700" /> 中洲屋台防坑 3 大潛規則
        </h3>
        <div className="bg-amber-50 p-5 sketch-border border-2 border-black mb-8 space-y-3 text-sm text-gray-800">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>低消一人一杯飲料（ワンオーダー制）：</strong>日本屋台文化約定俗成每位入座顧客都必須點一杯飲品（含烏龍茶或啤酒），不可多人共吃一份料理。</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>看清菜單明細價目：</strong>入座前確認攤位上有清楚標價的菜單。若遇上無標價之時價海鮮攤位，建議先詢問計價方式再點餐。</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>現金為王：</strong>絕大多數傳統屋台只收日圓現金或 PayPay，請備妥千元鈔與零錢，避免無法刷信用卡。</p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'japan-korea-esim-sim-wifi-guide-2026',
    title: '【2026 日韓出國上網終極對決】eSIM / 實體 SIM 卡 / Wi-Fi 分享器優缺點全實測！廉航小資省錢選法與斷網急救包',
    author: '黑白飛機票特價組',
    readTime: '6 分鐘',
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80',
    imageAlt: '智慧型手機地圖導航與日本旅遊科技',
    excerpt: '買廉航機票出國，網路到底該選哪種？eSIM 免換卡 3 分鐘開通、實體 SIM 卡長輩防呆、Wi-Fi 分享器家庭共用！精選日本 Docomo/Softbank 與韓國 SKT/KT 訊號實測，加上手機斷網 3 大自救招式。',
    badge: '網卡省錢指南',
    category: '票券攻略',
    content: (
      <>
        <div className="bg-sky-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-2">
            小資省錢首選
          </div>
          <h3 className="font-bold text-lg text-sky-900 mb-2 flex items-center gap-2">
            <Wifi className="w-5 h-5 text-sky-700" /> 出國網路選錯，廉航省下來的機票錢全被漫遊吃光！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            現在出國查乘車路線、翻譯菜單、退稅出示 QR Code 都要用到網路。2026 市面上主流有三大上網方式：<strong>eSIM（虛擬網卡）、實體 SIM 卡、Wi-Fi 機</strong>。這篇用一張圖表幫你找出最適合你旅遊型態的高 CP 值方案！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Ticket className="w-6 h-6 text-indigo-600" /> 三大上網方式超級比一比 (實測總整理)
        </h3>

        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">上網方式</th>
                <th className="p-3 border-r-2 border-black font-black">優點</th>
                <th className="p-3 border-r-2 border-black font-black">缺點</th>
                <th className="p-3 font-black">適合族群</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">eSIM (虛擬SIM卡) ★推薦</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-700">免換實體卡、不用帶退卡針、Email 掃碼 3 分鐘啟用、原台灣門號可收簡訊 OTP 驗證碼。</td>
                <td className="p-3 border-r-2 border-black text-xs text-rose-700">需手機型號支援（iPhone XR以上/部分安卓機）、掃描後無法轉移給他人。</td>
                <td className="p-3 font-bold text-xs text-emerald-700">自由行小資族、獨旅背包客、科技控首選！</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">實體 SIM 卡</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-700">任何解鎖手機皆可用、插卡即連線、長輩完全免複雜設定。</td>
                <td className="p-3 border-r-2 border-black text-xs text-rose-700">需小心保管原本台灣小 SIM 卡（弄丟補發很麻煩）、飛機上需找退卡針換卡。</td>
                <td className="p-3 font-bold text-xs text-indigo-700">長輩出國、舊型手機使用者。</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-amber-900">Wi-Fi 分享器 (隨身機)</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-700">一台可連 3-5 台設備、多人分攤價格最便宜、筆電平板同時上網。</td>
                <td className="p-3 border-r-2 border-black text-xs text-rose-700">每天需充電、增加手提行李重量（約 200g）、同行者一旦分開逛街就斷網！</td>
                <td className="p-3 font-bold text-xs text-amber-700">家庭親子同遊（不分開行動）、商務筆電族。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldCheck className="w-6 h-6 text-emerald-600" /> 日韓電信業者實測訊號評比
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="font-bold text-lg text-indigo-900 mb-2">🇯🇵 日本上網電信建議</div>
            <ul className="text-xs text-gray-700 space-y-2">
              <li><strong>SoftBank（軟銀）：</strong>東京、大阪、福岡市區訊號最穩，地鐵地下街測速破 80Mbps。</li>
              <li><strong>NTT Docomo：</strong>郊區、富士山、合掌村、北海道山區涵蓋率最高，戶外踏青首推。</li>
              <li><strong>避坑提醒：</strong>避免購買標榜「每日高速 500MB 後降速 128kbps」的低價卡，降速後連 Google Maps 都跑不動！</li>
            </ul>
          </div>

          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="font-bold text-lg text-sky-900 mb-2">🇰🇷 韓國上網電信建議</div>
            <ul className="text-xs text-gray-700 space-y-2">
              <li><strong>SK Telecom (SKT)：</strong>韓國最大電信龍頭，網速極快，首爾釜山無死角。</li>
              <li><strong>KT (Olleh)：</strong>性價比極高，機場櫃檯提領服務完善，支援熱點分享穩定。</li>
              <li><strong>特色推薦：</strong>部分韓國 eSIM 支援內建 010 韓國受話電話號碼，叫外送或排隊餐廳登記超方便！</li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Lightbulb className="w-6 h-6 text-amber-500" /> 出發前 eSIM 防呆 3 大口訣
        </h3>
        <div className="p-5 bg-gray-50 border-2 border-black sketch-border mb-8 space-y-2 text-sm text-gray-800">
          <p><strong>1. 在台灣機場登機前先連 Wi-Fi 掃描 QR Code 安裝：</strong>安裝完成後先關閉此標籤，抵達目的地再打開。</p>
          <p><strong>2. 降落日本/韓國後才開啟「數據漫遊」：</strong>將行動數據切換至 eSIM 方案，並開啟該方案的「數據漫遊」。</p>
          <p><strong>3. 原台灣門號關閉漫遊並保留開啟：</strong>如此即可免費接收信用卡刷卡簡訊 OTP 驗證碼，又不會產生高額海外漫遊上網費！</p>
        </div>
      </>
    )
  },
  {
    id: 'japan-tax-free-new-rules-2026',
    title: '【2026 日本退稅新制全面解析】市區不再直接免稅？先付後退機場查驗新制、電子退稅流程與手提/託運避雷全攻略',
    author: '黑白飛機票特價組',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80',
    imageAlt: '日本購物街景與免稅退稅標誌圖解',
    excerpt: '日本全面實施「先付後退」免稅新制！市區購物結帳需先付 10% 消費稅，離境機場查驗核銷後再退回信用卡或現金。搭廉航手提行李僅 7kg 怎麼裝免稅品？託運商品被抽查怎麼辦？2026 最新退稅 SOP、自助退稅機操作與 5 大防踩雷重點一次看懂！',
    badge: '2026退稅新制',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-2">
            2026 全面改制
          </div>
          <h3 className="font-bold text-lg text-amber-900 mb-2 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-amber-800" /> 日本免稅大變革：告別現場免稅，全面改為「機場先查驗後退稅」！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            過去在唐吉訶德、Bic Camera 結帳只要出示護照就能直接免除 10% 消費稅；但為了防範海外轉賣套利，日本自 2026 年起正式推行<strong>「先付全額含稅價，出境機場海關核對商品後退稅」</strong>的全新機制。尤其對於搭乘低成本航空（LCC）有嚴格行李限重的旅客，打包方式必須全面升級！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <DollarSign className="w-6 h-6 text-emerald-600" /> 2026 日本購物退稅 4 步驟 SOP (出境流暢過關)
        </h3>
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">1</span>
            <div>
              <p className="font-bold text-gray-900">市區購物：出示護照或 VJW QR Code 結帳付全額</p>
              <p className="text-sm text-gray-600 mt-1">
                於貼有 Tax-Free 標誌的店家單日單店消費滿 5,000 日圓（未稅）。結帳時出示護照或 Visit Japan Web 免稅代碼，店家將退稅明細連線至日本國稅廳，並開立含稅發票與退稅電子聯。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">2</span>
            <div>
              <p className="font-bold text-gray-900">商品打包分流：手提隨身 vs 託運行李</p>
              <p className="text-sm text-gray-600 mt-1">
                藥妝、零食等「消耗品」依然會被密封袋封裝，在出境日本前嚴禁拆封！請依液體限制與重量將免稅品妥善分配，若需放入託運行李務必提早到機場處理。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">3</span>
            <div>
              <p className="font-bold text-gray-900">機場海關查驗機：刷護照完成核銷</p>
              <p className="text-sm text-gray-600 mt-1">
                在成田、羽田、關西、福岡等機場的海關電子申報機（Customs Tax-Free Kiosk）掃描護照與登記退稅信用卡。海關若抽查商品，需現場出示實物核驗。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">4</span>
            <div>
              <p className="font-bold text-gray-900">退稅款項返還：信用卡刷退或電子錢包</p>
              <p className="text-sm text-gray-600 mt-1">
                核驗完成後，10% 消費稅將於 3 至 7 個工作天內直接刷退至原信用卡，或選擇退至電子支付帳戶，免去攜帶大量日幣零錢回台的煩惱。
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-rose-600" /> 廉航旅客 3 大致命踩雷警告 (沒注意直接補繳 10% 稅金)
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-rose-50 border-2 border-black">
            <div className="font-bold text-base text-rose-900 mb-2 flex items-center gap-1.5">
              <XCircle className="w-4 h-4 text-rose-700" /> 託運前未先找海關申報
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              <strong>超重要！</strong>如果免稅品放在大行李箱準備託運，務必在航空公司櫃檯秤重前，先至「海關查驗櫃檯」蓋章確認。一旦行李被輸送帶送走，過安檢時被海關抽查要求看商品卻拿不出來，<strong>會被判定未攜帶出境直接追繳稅金！</strong>
            </p>
          </div>
          <div className="sketch-border p-4 bg-amber-50 border-2 border-black">
            <div className="font-bold text-base text-amber-900 mb-2 flex items-center gap-1.5">
              <Backpack className="w-4 h-4 text-amber-700" /> 手提 7kg 限制超重罰款
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              為了方便海關查驗而全部手提？小心廉航登機門前地勤秤重！若手提超過 7.0kg，臨櫃被迫加購託運費用動輒 NT$ 1,500 - 2,000，比退稅退回來的錢還貴！
            </p>
          </div>
          <div className="sketch-border p-4 bg-indigo-50 border-2 border-black">
            <div className="font-bold text-base text-indigo-900 mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-700" /> 密封袋在日本境內偷拆
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              消耗品（藥品、零食、化妝品）包裝若有拆封破損痕跡，海關查驗時將視同「已在日本國內消費」，無法享有免稅資格，必須現場全額補稅。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Lightbulb className="w-6 h-6 text-amber-500" /> 聰明退稅隨身清單整理訣竅
        </h3>
        <div className="p-5 bg-gray-50 border-2 border-black sketch-border mb-8 space-y-2 text-sm text-gray-800">
          <p><strong>• 高單價精品/手錶/相機：</strong>一律隨身手提，方便海關核對，同時避免託運碰撞遺失。</p>
          <p><strong>• 大容量化妝水/防曬乳液（超過100ml）：</strong>受航空安檢法規限制「嚴禁手提」，必須放入託運行李，並提早到機場完成海關預先審驗。</p>
          <p><strong>• 購物發票統一收集：</strong>準備專用透明夾鏈袋存放所有退稅明細單據，核銷對帳 1 分鐘搞定。</p>
        </div>
      </>
    )
  },
  {
    id: 'flight-delay-inconvenience-insurance-claim-guide',
    title: '【廉航延誤取消自救手冊】2026 旅遊不便險理賠實測全指南！航班異動證明取得、餐飲住宿收據留存與申請 5 步驟',
    author: '黑白飛機票特價組',
    readTime: '7 分鐘',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    imageAlt: '機場停機坪班機與旅遊不便險理賠實測',
    excerpt: '搭廉航遇到颱風、暴雪或機械故障班機延誤 4 小時以上甚至取消怎麼辦？別慌！教你現場索取「航班延誤證明 (遅延証明書)」、免費改期/退票技巧，以及實測旅遊不便險如何實報實銷吃大餐、住星級飯店的理賠 5 大關鍵步驟！',
    badge: '理賠自救指南',
    category: '最新消息',
    content: (
      <>
        <div className="bg-rose-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-1deg]">
            搭廉航必備護身符
          </div>
          <h3 className="font-bold text-lg text-rose-900 mb-2 flex items-center gap-2">
            <Umbrella className="w-5 h-5 text-rose-700" /> 廉航遇上天候延誤不包食宿？「旅遊不便險」就是你的第二張免費機票！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            不同於傳統航空，低成本航空（LCC）若遭遇颱風天候、航管或機械檢修等不可抗力因素導致班機延誤或取消，通常<strong>不提供免費過夜飯店或餐券補償</strong>。只要在出發前花幾百元投保「產險公司旅遊不便險」，延誤滿 4 小時就能啟動定額補償或實報實銷，把損失變升級！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Clock className="w-6 h-6 text-indigo-600" /> 航班延誤/取消當下！黃金 30 分鐘必做 3 件事
        </h3>
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">1</span>
            <div>
              <p className="font-bold text-gray-900">立即索取「班機延誤/取消證明 (遅延・欠航証明書)」</p>
              <p className="text-sm text-gray-600 mt-1">
                若在機場現場，至航空公司地勤櫃檯索取紙本證明；若已離開機場，可於台灣虎航、樂桃、酷航官網的「航班動態」頁面下載電子版 PDF（理賠效力完全相同）。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">2</span>
            <div>
              <p className="font-bold text-gray-900">保留原本的「實體登機證」或電子登機證截圖</p>
              <p className="text-sm text-gray-600 mt-1">
                所有保險公司出險必備<strong>「原航班登機證存根」</strong>與<strong>「重新安排後之新登機證」</strong>！千萬別隨手揉掉丟進垃圾桶。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">3</span>
            <div>
              <p className="font-bold text-gray-900">確認延誤時數門檻：達 4 小時立即啟動理賠</p>
              <p className="text-sm text-gray-600 mt-1">
                台灣多數產險不便險以「延誤滿 4 小時」為基準。一旦確定延誤超過門檻，在等待期間產生的合理必要飲食、住宿及前往飯店之交通費用即可依約請款。
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Receipt className="w-6 h-6 text-emerald-600" /> 實測理賠申請 5 步驟 (回台 7 天內款項入帳)
        </h3>
        <div className="p-5 bg-white border-2 border-black sketch-border mb-8 space-y-3 text-sm text-gray-800">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>第一步：收集所有紙本發票收據正本（Receipt / 領収書）</strong>——包含延誤期間的餐費明細、過夜飯店住宿證明、往返機場交通車票（需記載搭乘時間）。</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>第二步：登入產險公司官網下載理賠申請書</strong>——填寫事故經過（例如：因受康芮颱風影響，原定 8/18 MM860 班機延誤 6 小時）。</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>第三步：附上護照出入境戳章頁影本或出入境證明</strong>——若走自動通關，可使用電子機票存根或移民署出入境證明佐證。</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>第四步：檢附存摺封面影本</strong>——確保給付帳號與被保險人身分證字號完全相符。</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>第五步：掛號郵寄或線上專區上傳送件</strong>——目前多家保險支援 App 拍照快速理賠，審核通過後約 3-5 個工作天直接匯入帳戶！</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldCheck className="w-6 h-6 text-amber-600" /> 信用卡附贈險 vs 自行投保產險不便險差在哪？
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">比較項目</th>
                <th className="p-3 border-r-2 border-black font-black">信用卡刷卡附贈不便險</th>
                <th className="p-3 font-black">產險公司自購不便險 ★推薦</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">理賠方式</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-600">多為<strong>「實報實銷」</strong>（需每一筆發票單據實額審核）</td>
                <td className="p-3 text-xs font-bold text-emerald-700">多提供<strong>「定額給付」</strong>（如滿4小時直接給 NT$ 5,000，免收據核銷）</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">出發地在台灣</td>
                <td className="p-3 border-r-2 border-black text-xs text-rose-600">多數<strong>不賠台灣出發</strong>（人在家裡延誤不賠）</td>
                <td className="p-3 text-xs font-bold text-emerald-700">許多專案<strong>涵蓋台灣境內出發延誤</strong>！</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">隨行家人保障</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-600">僅限持卡人配偶與未滿 25 歲未婚子女</td>
                <td className="p-3 text-xs text-gray-700">只要有投保每位同行者均有獨立完整保額</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    )
  },
  {
    id: 'tokyo-narita-haneda-transit-guide-2026',
    title: '【2026 東京機場交通終極懶人包】成田 (NRT) vs 羽田 (HND) 進市區全評比！Skyliner、N\'EX、Access特快與紅眼班機交通解法',
    author: '黑白飛機票特價組',
    readTime: '9 分鐘',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    imageAlt: '東京成田特快與城市天際線',
    excerpt: '買了廉航飛東京，成田機場第三航廈走多遠？Skyliner 41 分鐘直奔上野、JR N\'EX 直達新宿澀谷、Access 特快免特急費進淺草！2026 最完整票價耗時對照矩陣與半夜清晨紅眼班機通宵巴士實戰攻略。',
    badge: '東京交通速查',
    category: '票券攻略',
    content: (
      <>
        <div className="bg-sky-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-1">
            東京快閃必備
          </div>
          <h3 className="font-bold text-lg text-sky-900 mb-2 flex items-center gap-2">
            <Train className="w-5 h-5 text-sky-700" /> 東京兩大機場定位：成田航線特價多、羽田近市區班次少！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            絕大多數低成本航空（台灣虎航、樂桃、酷航、捷星日本）均以<strong>成田國際機場（NRT）</strong>為主基地；而<strong>羽田機場（HND）</strong>則離市區僅 20 分鐘。降落成田後如何以最快、最省錢的方式抵達飯店？這篇幫你省下大把冤枉路！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Map className="w-6 h-6 text-indigo-600" /> 成田機場進市區 4 大主力交通對決矩陣
        </h3>

        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">交通工具</th>
                <th className="p-3 border-r-2 border-black font-black">直達主要車站</th>
                <th className="p-3 border-r-2 border-black font-black">抵達時間</th>
                <th className="p-3 border-r-2 border-black font-black">單程票價 (約)</th>
                <th className="p-3 font-black">特點與推薦族群</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">京成電鐵 Skyliner ★最快</td>
                <td className="p-3 border-r-2 border-black font-bold">日暮里、京成上野</td>
                <td className="p-3 border-r-2 border-black font-mono text-emerald-700 font-bold">41 分鐘</td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">¥2,570 (網訂特價¥2,300)</td>
                <td className="p-3 text-xs text-gray-700">全車指定席、配備插座與免費 Wi-Fi，住上野/淺草/秋葉原首選！</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-rose-900">JR 成田特快 N'EX</td>
                <td className="p-3 border-r-2 border-black font-bold">東京站、品川、澀谷、新宿</td>
                <td className="p-3 border-r-2 border-black font-mono text-gray-700">約 60~85 分鐘</td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">來回特價 ¥5,000</td>
                <td className="p-3 text-xs text-gray-700">直達東京西側各大站免換車，行李箱放置架附密碼鎖，住新宿澀谷最省力。</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-amber-900">京成 Access 特快 ★高CP</td>
                <td className="p-3 border-r-2 border-black font-bold">押上(晴空塔)、淺草、日本橋、東銀座</td>
                <td className="p-3 border-r-2 border-black font-mono text-gray-700">約 50~65 分鐘</td>
                <td className="p-3 border-r-2 border-black font-mono text-emerald-700 font-bold">¥1,350~1,450</td>
                <td className="p-3 text-xs text-gray-700">免特急券費用！直通運轉都營淺草線，住淺草/人形町/銀座高性價比。</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">利木津巴士 (Airport Bus)</td>
                <td className="p-3 border-r-2 border-black font-bold">各大指定星級飯店門口、東京站</td>
                <td className="p-3 border-r-2 border-black font-mono text-gray-700">約 70~90 分鐘</td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">¥1,300~3,600</td>
                <td className="p-3 text-xs text-gray-700">專人幫忙搬行李上車，免在車站爬樓梯轉車，親子與長輩族最輕鬆。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Building className="w-6 h-6 text-indigo-600" /> 成田第三航廈（LCC 大本營）出關注意事項
        </h3>
        <div className="p-5 bg-white border-2 border-black sketch-border mb-8 space-y-3 text-sm text-gray-800">
          <p className="leading-relaxed">
            搭乘捷星（Jetstar）、樂桃部分國際航班、春秋航空降落於<strong>成田 T3 航廈</strong>。請注意：<strong>T3 航廈內沒有任何鐵路車站！</strong>
          </p>
          <div className="grid md:grid-cols-2 gap-3 pt-1">
            <div className="p-3 bg-gray-50 border border-black sketch-border">
              <p className="font-bold text-gray-900">方式 A：走 PU 跑道步道至 T2 (推薦)</p>
              <p className="text-xs text-gray-600 mt-1">沿著藍色田徑跑道地面指標步行約 500 公尺（約 6-8 分鐘），即可抵達 T2 地下一樓的鐵路售票處與月台。</p>
            </div>
            <div className="p-3 bg-gray-50 border border-black sketch-border">
              <p className="font-bold text-gray-900">方式 B：搭乘免費航廈接駁巴士</p>
              <p className="text-xs text-gray-600 mt-1">每 3 至 5 分鐘一班車，車程約 3 分鐘，若攜帶大件行李箱或推嬰兒車可利用接駁車。</p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Clock className="w-6 h-6 text-amber-600" /> 紅眼班機深夜與清晨交通指南
        </h3>
        <div className="bg-amber-50 p-5 sketch-border border-2 border-black mb-8 space-y-3 text-sm text-gray-800">
          <p><strong>• 抵達羽田機場半夜（如虎航清晨抵達）：</strong>羽田機場國際線航廈設有 24 小時營業的<strong>「泉天空之湯」溫泉水療中心</strong>，可泡湯、躺平休息至清晨 05:30 首班電車發車。</p>
          <p><strong>• 抵達或出發成田機場清晨：</strong>可利用成田 T2 航廈地下一樓的<strong>「9h Nine Hours」膠囊旅館</strong>短暫補眠與淋浴，或搭乘深夜通宵 Airport Bus 直達東京車站（車資約 ¥1,500）。</p>
        </div>
      </>
    )
  },
  {
    id: 'korea-travel-apps-guide-2026',
    title: '【2026 韓國自由行必備 App 懶人包】Google Maps 在首爾大迷航？Naver Map 中文導航、Kakao T 叫車與 WOWPASS 換匯刷卡實測手繪指南',
    author: '黑白飛機票特價組',
    readTime: '7 分鐘',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80',
    imageAlt: '韓國首爾市區街景與首爾塔夜景',
    excerpt: '去首爾釜山自由行，打開 Google Maps 卻發現「無法規劃步行路線」？因為韓國國防安全法規限制，地圖導航一定要用 Naver Map！搭配 Kakao T 免綁韓國電話叫計程車、Papago 拍照秒翻韓文菜單、WOWPASS 韓幣提領儲值卡，新手也能無痛玩遍韓國。',
    badge: '韓國自由行神器',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-sky-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-2">
            首爾釜山必載
          </div>
          <h3 className="font-bold text-lg text-sky-900 mb-2 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-sky-700" /> 為什麼在韓國不能只靠 Google Maps？
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            許多第一次去韓國自由行的旅客，一落地打開 Google Maps 想找烤肉店或咖啡廳，卻發現<strong>「無法使用步行導航與汽車路線規劃」</strong>！這是因為韓國《雲端數據法》與國防法規限制高精度地理資料輸出海外。想在首爾、釜山暢行無阻，出發前一定要先下載這 4 款在地神級 App！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Smartphone className="w-6 h-6 text-indigo-600" /> 韓國自由行 4 大天王 App 實測評比
        </h3>
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">1</span>
            <div>
              <p className="font-bold text-gray-900 flex items-center gap-2">
                Naver Map（中文版地圖導航） <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 font-bold sketch-border">必裝第一名</span>
              </p>
              <p className="text-sm text-gray-600 mt-1">
                支援簡體中文與繁體搜尋，提供超精準的地鐵公車轉乘班次、月台最佳搭車車廂、以及小巷弄步行即時箭頭導航。還能查看店家營業時間、真實訪客照片與 Naver 評分！
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">2</span>
            <div>
              <p className="font-bold text-gray-900 flex items-center gap-2">
                Kakao T（叫車出行神隊友） <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 font-bold sketch-border">深夜/提行李必備</span>
              </p>
              <p className="text-sm text-gray-600 mt-1">
                韓國路邊攔計程車難度高，且司機多不諳英文。Kakao T 支援海外信用卡綁定，或選擇「現場向司機付款（General Request）」，免韓語對話、目的地精準定位，防坑防繞路！
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">3</span>
            <div>
              <p className="font-bold text-gray-900 flex items-center gap-2">
                Papago（Naver 旗下中韓翻譯神器） <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-0.5 font-bold sketch-border">看菜單無障礙</span>
              </p>
              <p className="text-sm text-gray-600 mt-1">
                比 Google 翻譯更懂韓語口語、敬語與餐飲專有名詞！直接開啟相機「即時拍照翻譯」，牆壁上的手寫韓文菜單或商品標籤 1 秒變成繁體中文。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">4</span>
            <div>
              <p className="font-bold text-gray-900 flex items-center gap-2">
                WOWPASS / NAMANE（換匯+交通卡合一卡） <span className="text-xs bg-rose-100 text-rose-800 px-2 py-0.5 font-bold sketch-border">省去明洞排隊</span>
              </p>
              <p className="text-sm text-gray-600 mt-1">
                直接拿新台幣千元鈔在機場或弘大、明洞機台存入卡片，即時轉為韓元餘額！具備一般簽帳金融卡（百貨/餐廳刷卡）與 T-money 交通卡雙重功能，App 隨時查餘額與消費明細。
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CreditCard className="w-6 h-6 text-emerald-600" /> 韓國消費換匯小撇步：現金 vs WOWPASS vs 台灣海外回饋卡
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">支付方式</th>
                <th className="p-3 border-r-2 border-black font-black">匯率優勢</th>
                <th className="p-3 border-r-2 border-black font-black">適用場合</th>
                <th className="p-3 font-black">注意事項</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">台灣高回饋信用卡</td>
                <td className="p-3 border-r-2 border-black text-emerald-700 font-bold">國際組織即時匯率 - 1.5%手續費 + 3~5%回饋</td>
                <td className="p-3 text-xs text-gray-700">大型百貨、Olive Young、超商、品牌服飾店</td>
                <td className="p-3 text-xs text-gray-600">刷卡時務必選擇「韓元 (KRW)」結帳，避免 DCC 動態貨幣轉換手續費。</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-amber-900">WOWPASS 預付卡</td>
                <td className="p-3 border-r-2 border-black text-gray-700">台幣直接存入換韓元，匯率優於台灣銀行現鈔</td>
                <td className="p-3 text-xs text-gray-700">一般餐廳、咖啡廳、地鐵公車刷卡</td>
                <td className="p-3 text-xs text-gray-600">T-money 交通卡餘額與主帳戶餘額分開，搭地鐵前需先在機台轉存。</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-rose-900">韓元現金現鈔</td>
                <td className="p-3 border-r-2 border-black text-gray-700">傳統市場與明洞換錢所匯率最佳</td>
                <td className="p-3 text-xs text-gray-700">廣藏市場小吃攤、路邊布帳馬車、地鐵單程票</td>
                <td className="p-3 text-xs text-gray-600">建議每人準備 5~10 萬韓元現金備用即可，多數店家皆已無現金化。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Lightbulb className="w-6 h-6 text-amber-500" /> 出發前韓國 App 防呆設定 3 招
        </h3>
        <div className="p-5 bg-gray-50 border-2 border-black sketch-border mb-8 space-y-2 text-sm text-gray-800">
          <p><strong>1. 在台灣就先下載並註冊 Kakao Talk 帳號：</strong>Kakao T 叫車 App 需連動 Kakao 帳號，在台灣先收簡訊驗證碼最順暢。</p>
          <p><strong>2. Naver Map 預先收藏想去的景點：</strong>登入帳號後可建立「首爾咖啡廳」、「弘大美食」等自訂圖層清單，到當地一點開就能導航。</p>
          <p><strong>3. 準備好護照掃描 WOWPASS：</strong>首次於機台開卡需掃描護照正本，出國前確認護照效期大於 6 個月。</p>
        </div>
      </>
    )
  },
  {
    id: 'power-bank-aviation-rules-2026',
    title: '【2026 航空行動電源規定】搭廉航帶錯安檢直接沒收！額定容量 Wh 換算公式、嚴禁託運與日韓安檢防踩雷圖解',
    author: '黑白飛機票特價組',
    readTime: '6 分鐘',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80',
    imageAlt: '旅行行動電源與充電線材安全檢驗',
    excerpt: '「我的行動電源 20000mAh 可以帶上飛機嗎？」、「標示磨損看不清楚會怎樣？」2026 最新各家廉航（虎航、樂桃、酷航）與民航局鋰電池規範：嚴禁放行李箱託運、額定容量 Wh 計算方式、每人限帶顆數、以及無清晰規格標示直接沒收等 4 大致命痛點一次解惑！',
    badge: '行動電源新規',
    category: '行李圖解',
    content: (
      <>
        <div className="bg-rose-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-1deg]">
            機場沒收排行榜 No.1
          </div>
          <h3 className="font-bold text-lg text-rose-900 mb-2 flex items-center gap-2">
            <BatteryCharging className="w-5 h-5 text-rose-700" /> 行李箱放行動電源？地勤安檢直接開箱攔截重驗！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            行動電源（鋰電池）在高空氣壓變化與貨艙撞擊下具有起火燃燒風險，因此<strong>全世界所有民航法規一律「嚴禁託運」！</strong>必須全程放在「隨身手提行李」中。然而隨身攜帶也有嚴格的瓦時（Wh）上限與標示規定，稍不注意就會在海關安檢台被當場丟棄！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Zap className="w-6 h-6 text-amber-600" /> 1 秒搞懂容量限制：mAh 如何換算成航空規定的「瓦時 (Wh)」？
        </h3>
        <div className="p-5 bg-white border-2 border-black sketch-border mb-8 text-sm text-gray-800 leading-relaxed">
          <p className="mb-3">
            航空安全標準看的是<strong>能量單位「瓦時 (Wh)」</strong>，而非單純的電容量毫安時（mAh）。鋰電池標準電壓通常為 <strong>3.7V</strong>，換算公式如下：
          </p>
          <div className="bg-amber-100/70 p-4 border-2 border-black sketch-border font-mono font-bold text-center text-base text-gray-900 mb-4">
            瓦時 (Wh) = [ 電容量 (mAh) × 電壓 (3.7V) ] ÷ 1000
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="p-3 bg-emerald-50 border border-black sketch-border">
              <p className="font-bold text-emerald-900">10,000 mAh 行動電源</p>
              <p className="text-xs text-gray-700 mt-1">10000 × 3.7 ÷ 1000 = <strong>37 Wh</strong><br/><span className="text-emerald-700 font-bold">✅ 綠燈：隨身攜帶完全合法！</span></p>
            </div>
            <div className="p-3 bg-emerald-50 border border-black sketch-border">
              <p className="font-bold text-emerald-900">20,000 mAh 行動電源</p>
              <p className="text-xs text-gray-700 mt-1">20000 × 3.7 ÷ 1000 = <strong>74 Wh</strong><br/><span className="text-emerald-700 font-bold">✅ 綠燈：隨身攜帶完全合法！</span></p>
            </div>
            <div className="p-3 bg-amber-50 border border-black sketch-border">
              <p className="font-bold text-amber-900">27,000 mAh 大容量電芯</p>
              <p className="text-xs text-gray-700 mt-1">27000 × 3.7 ÷ 1000 = <strong>99.9 Wh</strong><br/><span className="text-amber-700 font-bold">⚠️ 壓線合格（不可超標）</span></p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldCheck className="w-6 h-6 text-indigo-600" /> 2026 航空鋰電池攜帶標準一覽表
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">電池容量 (Wh)</th>
                <th className="p-3 border-r-2 border-black font-black">手提隨身攜帶規定</th>
                <th className="p-3 border-r-2 border-black font-black">託運規定</th>
                <th className="p-3 font-black">常見設備</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-emerald-900">小於等於 100 Wh (約 27,000mAh 以下)</td>
                <td className="p-3 border-r-2 border-black text-emerald-700 font-bold">✅ 免報備，每人通常限帶 2~4 顆</td>
                <td className="p-3 border-r-2 border-black text-rose-700 font-bold">❌ 嚴禁託運</td>
                <td className="p-3 text-xs text-gray-700">一般手機行動電源、相機電池、Switch、藍牙耳機</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-amber-900">100 Wh ~ 160 Wh 之間</td>
                <td className="p-3 border-r-2 border-black text-amber-800 font-bold">⚠️ 需航空公司報備同意，每人限帶 2 顆</td>
                <td className="p-3 border-r-2 border-black text-rose-700 font-bold">❌ 嚴禁託運</td>
                <td className="p-3 text-xs text-gray-700">高功率筆電外接電源、專業空拍機大電池</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-rose-900">大於 160 Wh</td>
                <td className="p-3 border-r-2 border-black text-rose-700 font-bold">❌ 嚴禁隨身攜帶（需走危險品貨運）</td>
                <td className="p-3 border-r-2 border-black text-rose-700 font-bold">❌ 嚴禁託運</td>
                <td className="p-3 text-xs text-gray-700">戶外儲能行動電站、電動滑板車大電池</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-rose-600" /> 安檢最常被沒收的 3 個冤枉原因
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-rose-50 border-2 border-black">
            <div className="font-bold text-base text-rose-900 mb-2 flex items-center gap-1.5">
              <XCircle className="w-4 h-4 text-rose-700" /> 1. 機身容量標示磨損不清
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              <strong>超多苦主！</strong>日韓或台灣海關安檢人員若無法在電池外殼上明確辨識「容量規格（mAh 或 Wh）」字樣，一律視同「規格不明危險品」直接強制丟棄，無法通融！
            </p>
          </div>
          <div className="sketch-border p-4 bg-amber-50 border-2 border-black">
            <div className="font-bold text-base text-amber-900 mb-2 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-700" /> 2. 膨脹變形或外殼裂損
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              已有膨脹現象或外殼摔破露芯的行動電源，機艙增壓時極易發生短路自燃，安檢一旦查獲立即沒收。
            </p>
          </div>
          <div className="sketch-border p-4 bg-indigo-50 border-2 border-black">
            <div className="font-bold text-base text-indigo-900 mb-2 flex items-center gap-1.5">
              <Plane className="w-4 h-4 text-indigo-700" /> 3. 飛行途中禁止使用行動電源
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              部分廉航（如樂桃、酷航等）規定飛機起飛降落滑行期間，或全程禁止將行動電源插著手機充電，以確保機艙消防安全。
            </p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'kansai-kix-airport-transit-guide-2026',
    title: '【2026 大阪關西機場 (KIX) 交通全攻略】Haruka 特急 vs 南海電鐵 Rapi:t 怎麼選？T1 翻新過關秘訣與 T2 樂桃搭車全圖解',
    author: '黑白飛機票特價組',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=800&q=80',
    imageAlt: '日本關西機場特急列車與大阪市區',
    excerpt: '降落關西機場直奔大阪或京都！JR Haruka 45 分鐘抵達天王寺、80 分鐘直達京都；南海電鐵 Rapi:t 34 分鐘狂飆難波！精闢解析 KIX T1 翻新後的通關動線、T2 廉航（樂桃航廈）免費接駁車搭乘教學，以及省下數百日圓的早鳥優惠票券買法。',
    badge: '關西交通全解',
    category: '票券攻略',
    content: (
      <>
        <div className="bg-emerald-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-1">
            關西進城首選
          </div>
          <h3 className="font-bold text-lg text-emerald-900 mb-2 flex items-center gap-2">
            <Train className="w-5 h-5 text-emerald-700" /> 大阪京都快速進城：去大阪住難波選南海，去京都新大阪選 JR Haruka！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            關西國際機場（KIX）是前往大阪、京都、神戶與奈良的大門戶。出關之後過一條空中空橋，就是 JR 與南海電鐵的聯合車站。只要掌握<strong>「住大阪難波/心齋橋搭南海電鐵」</strong>、<strong>「住京都/新大阪/梅田搭 JR Haruka」</strong>的黃金口訣，就能省時又省錢！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Ticket className="w-6 h-6 text-indigo-600" /> KIX 兩大王牌鐵道全方位比較表
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">鐵路業者</th>
                <th className="p-3 border-r-2 border-black font-black">列車車種</th>
                <th className="p-3 border-r-2 border-black font-black">直達車站與時間</th>
                <th className="p-3 border-r-2 border-black font-black">單程票價</th>
                <th className="p-3 font-black">最推薦住宿地區</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">南海電鐵</td>
                <td className="p-3 border-r-2 border-black font-bold text-indigo-700">特急 Rapi:t (藍色鐵人車頭)</td>
                <td className="p-3 border-r-2 border-black font-mono">難波 (Namba) <strong>約 34 分鐘</strong></td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">¥1,490 (全車指定席)</td>
                <td className="p-3 text-xs text-gray-700">心齋橋、道頓堀、難波、日本橋</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">南海電鐵</td>
                <td className="p-3 border-r-2 border-black font-bold text-gray-700">空港急行 (普通電車)</td>
                <td className="p-3 border-r-2 border-black font-mono">難波 (Namba) <strong>約 44 分鐘</strong></td>
                <td className="p-3 border-r-2 border-black font-mono font-bold text-emerald-700">¥970 (免特急券，刷IC卡可)</td>
                <td className="p-3 text-xs text-gray-700">小資背包客省錢首選</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-rose-900">JR 西日本</td>
                <td className="p-3 border-r-2 border-black font-bold text-rose-700">關空特急 Haruka (Hello Kitty彩繪)</td>
                <td className="p-3 border-r-2 border-black font-mono">
                  天王寺 (35分)<br/>
                  大阪/梅田 (47分)<br/>
                  新大阪 (50分)<br/>
                  <strong>京都 (80分)</strong>
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold">
                  至大阪約 ¥1,800<br/>
                  至京都約 ¥2,200 (海外優惠票)
                </td>
                <td className="p-3 text-xs text-gray-700">直奔京都、住梅田或新大阪轉乘新幹線</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Building className="w-6 h-6 text-amber-600" /> 樂桃航空專屬：第二航廈 (T2) 轉乘 T1 注意事項
        </h3>
        <div className="p-5 bg-white border-2 border-black sketch-border mb-8 space-y-3 text-sm text-gray-800">
          <p className="leading-relaxed">
            搭乘<strong>樂桃航空（Peach Aviation）</strong>國際線與國內線均降落於獨立的 <strong>第二航廈（T2）</strong>。
          </p>
          <div className="bg-gray-50 p-4 border border-black sketch-border space-y-2">
            <p className="font-bold text-gray-900">🚌 免費接駁巴士指南：</p>
            <p className="text-xs text-gray-700">
              出關後跟著「免費接駁巴士（Free Shuttle Bus）」指標走，搭乘約 7~9 分鐘即可直達「第一航廈旁 Aeroplaza」，再步行 2 分鐘即抵達南海與 JR 關西機場站。
            </p>
            <p className="text-xs text-rose-700 font-bold">
              ⚠️ 回程搭機提醒：請在起飛前至少 2.5 小時抵達 T1，預留 15 分鐘搭接駁車至 T2 辦理報到手續！
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Lightbulb className="w-6 h-6 text-amber-500" /> 關西出關購票省錢 3 大秘技
        </h3>
        <div className="p-5 bg-gray-50 border-2 border-black sketch-border mb-8 space-y-2 text-sm text-gray-800">
          <p><strong>1. 在台灣出發前先線上訂好 Haruka / Rapi:t 車票：</strong>抵達現場持 QR Code 直接在綠色自助售票機台掃碼劃位取票，省下排人工售票窗口 30 分鐘以上！</p>
          <p><strong>2. 關西機場 T1 免稅店 2026 最新美食街已全面升級：</strong>過安檢後有超大型免稅精品與知名拉麵甜點進駐，回程記得提早進關採買伴手禮。</p>
          <p><strong>3. 綁定手機 Apple Wallet 虛擬 ICOCA / Suica：</strong>搭乘南海空港急行或大阪市區地鐵，進出閘門直接感應手機嗶一聲秒過，免去購票排隊煩惱！</p>
        </div>
      </>
    )
  },
  {
    id: 'okinawa-car-rental-self-drive-guide-2026',
    title: '【2026 沖繩租車自駕避坑手冊】那霸機場接駁、右駕黃金口訣、ETC/高速公路收費與免責保險 (CDW/NOC) 實測全解',
    author: '黑白飛機票特價組',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
    imageAlt: '沖繩沿海公路自駕與租車圖解',
    excerpt: '廉航飛沖繩只要 80 分鐘，但租車踩雷可能毀了整趟旅程！2026 最新那霸機場租車接駁避排隊技巧、日文譯本正本攜帶原則、右駕「左小轉、右大轉」防呆口訣、CDW vs NOC 全險怎麼買最安心，以及沖繩唯一高速公路收費實測！',
    badge: '沖繩自駕全攻略',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-emerald-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-2">
            自由行首選
          </div>
          <h3 className="font-bold text-lg text-emerald-900 mb-2 flex items-center gap-2">
            <Car className="w-5 h-5 text-emerald-700" /> 飛行 80 分鐘直奔蔚藍海島！沖繩自駕新手上路必備保命手冊
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            沖繩大眾運輸除了那霸市區的單軌電車（Yui-Rail）外，前往美麗海水族館、古宇利大橋、美國村等中北部景點最方便自由的方式絕對是<strong>「租車自駕」</strong>。第一次在日本右駕不用慌，搞懂這篇核心規則，新手也能輕鬆上手！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldCheck className="w-6 h-6 text-indigo-600" /> 租車取車 3 大關鍵必備文件與流程
        </h3>
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">1</span>
            <div>
              <p className="font-bold text-gray-900">黃金三角證件（缺一不可，否則絕對無法取車！）</p>
              <p className="text-sm text-gray-600 mt-1">
                <strong>① 台灣駕照正本</strong>（效期內）、<strong>② 監理所申請之日文譯本正本</strong>（注意：國際駕照在日本無效！）、<strong>③ 駕駛人護照</strong>。三者姓名英文拼音必須完全一致。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">2</span>
            <div>
              <p className="font-bold text-gray-900">那霸機場接駁車搭乘避開排隊潮</p>
              <p className="text-sm text-gray-600 mt-1">
                出國際線航廈後走到對面公車月台，找到預約租車公司（如 OTS、Times、ORIX 等）旗幟，出示預約單號領取號碼牌搭乘免費接駁巴士（車程約 15~20 分鐘抵達營業所）。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">3</span>
            <div>
              <p className="font-bold text-gray-900">取車時全程錄影檢查外觀傷痕</p>
              <p className="text-sm text-gray-600 mt-1">
                交車時與店員一同確認車身刮痕與凹痕，並<strong>拿起手機環繞錄影存證</strong>（包含輪框、前後保險桿底側），避免還車時產生認知爭議。
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Compass className="w-6 h-6 text-indigo-600" /> 日本右駕 3 大黃金防呆口訣
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-sky-50 border-2 border-black">
            <div className="font-bold text-base text-sky-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-700" /> 1. 左轉小彎、右轉大彎
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              日本靠左行駛！轉彎時牢記<strong>「左轉貼近左側車道（小彎），右轉跨過對向車道（大彎）」</strong>。駕駛座始終保持靠馬路中央分隔線！
            </p>
          </div>
          <div className="sketch-border p-4 bg-amber-50 border-2 border-black">
            <div className="font-bold text-base text-amber-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-amber-700" /> 2. 雨刷在左、方向燈在右
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              轉彎時打成雨刷是每位台灣人的必經之路！上車前先在心裡默念：<strong>右手打方向燈</strong>，給自己 10 分鐘市區慢速適應。
            </p>
          </div>
          <div className="sketch-border p-4 bg-rose-50 border-2 border-black">
            <div className="font-bold text-base text-rose-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-rose-700" /> 3. 遇「止まれ」標誌必完全煞停
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              地面或路口倒三角形紅底<strong>「止まれ（STOP）」</strong>標誌，必須完全靜止停止 3 秒，左右擺頭確認無人車後方可前行，否則日本警察會直接開罰！
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldCheck className="w-6 h-6 text-emerald-600" /> 保險方案怎麼買？CDW vs NOC 全險比較表
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">保險類別</th>
                <th className="p-3 border-r-2 border-black font-black">保障範圍</th>
                <th className="p-3 border-r-2 border-black font-black">自負額負擔</th>
                <th className="p-3 font-black">建議與推薦指數</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">強制基本險 (已內含)</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-600">第三人責任險與乘客體傷</td>
                <td className="p-3 border-r-2 border-black text-xs text-rose-700 font-bold">自負額約 5~10 萬日圓 + 營業損失</td>
                <td className="p-3 text-xs text-rose-600">❌ 極度不推薦（出事賠慘）</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">CDW 車輛免責補償</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-700">車輛碰撞受損修復費用免賠</td>
                <td className="p-3 border-r-2 border-black text-xs text-amber-700 font-bold">仍需賠償 NOC (2~5 萬日圓)</td>
                <td className="p-3 text-xs text-gray-700">⚠️ 基本及格線</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-emerald-900">安心全險 (CDW + NOC 免除)</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-700">車損、NOC 營業損失、道路救援、爆胎拖吊全包</td>
                <td className="p-3 border-r-2 border-black text-xs text-emerald-700 font-bold">0 元（完全免負擔）</td>
                <td className="p-3 text-xs font-bold text-emerald-700">★★★★★ 唯一指定必保！</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Lightbulb className="w-6 h-6 text-amber-500" /> 沖繩高速公路（西原 ⇄ 許田）收費指南
        </h3>
        <div className="p-5 bg-gray-50 border-2 border-black sketch-border mb-8 space-y-2 text-sm text-gray-800">
          <p><strong>• 有租借 ETC 卡：</strong>直接走紫色「ETC 專用車道」，時速降至 20km/h 感應自動扣款開閘門。</p>
          <p><strong>• 無 ETC 卡（走一般通道）：</strong>入口處抽一張通行券，出口處走綠色「一般通道」將通行券與日幣現金或信用卡交給收費員即可（那霸到許田終點單程約 ¥1,040）。</p>
        </div>
      </>
    )
  },
  {
    id: 'busan-48h-visit-busan-pass-guide-2026',
    title: '【2026 釜山自由行極速攻略】金海機場 20 分鐘進市區！海雲台膠囊列車預約、Visit Busan Pass 免費暢玩 48 小時不走回頭路',
    author: '黑白飛機票特價組',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?auto=format&fit=crop&w=800&q=80',
    imageAlt: '韓國釜山海雲台海景與天空膠囊列車',
    excerpt: '買到釜山特價機票怎麼排行程？金海機場搭輕軌 20 分鐘光速進市區！海雲台 Blue Line Park 天空膠囊列車官方搶票教學、Visit Busan Pass（釜山通行證）免費玩樂天世界+松島纜車+X the SKY 觀景台回本密技與 48 小時行程表大公開。',
    badge: '釜山48h極速攻略',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-sky-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-1">
            CP值最高海港城市
          </div>
          <h3 className="font-bold text-lg text-sky-900 mb-2 flex items-center gap-2">
            <Ship className="w-5 h-5 text-sky-700" /> 廉航機票超便宜！釜山週休二日快閃吃海鮮、搭海岸列車
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            比起首爾的都市節奏，釜山擁有蔚藍無敵海景、便宜肥美的生醃醬蟹與烤鰻魚。從<strong>金海國際機場（PUS）</strong>搭乘機場輕軌轉地鐵 2 號線到西面站只要 25 分鐘！搭配神級「Visit Busan Pass」，兩天就能省下破千元台幣門票費用！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CalendarDays className="w-6 h-6 text-indigo-600" /> 48 小時精華快閃行程表 (順路不繞路)
        </h3>
        
        <div className="space-y-6 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
              <span className="font-black text-lg text-indigo-900">DAY 1：海雲台海岸線 ➔ 天空膠囊 ➔ 廣安里夜景</span>
              <span className="text-xs bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 sketch-border">首日海景大餐</span>
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-indigo-600 shrink-0">10:00</span>
                <span>抵達金海機場，搭乘輕軌至<strong>西面站</strong>飯店寄放行李，午餐先來一碗滾燙濃郁的<strong>「松亭 3 代豬肉湯飯」</strong>。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-indigo-600 shrink-0">13:30</span>
                <span>地鐵至尾浦站（Mipo），搭乘超人氣<strong>「海雲台天空膠囊列車 (Sky Capsule)」</strong>至青沙浦，欣賞海天一線絕景與灌籃高手平交道。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-indigo-600 shrink-0">16:30</span>
                <span>登上<strong>「BUSAN X the SKY」</strong>100 樓觀景台（全球最高星巴克），俯瞰整座海雲台沙灘與夕陽。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-indigo-600 shrink-0">19:30</span>
                <span>前往<strong>廣安里海水浴場</strong>，邊吃烤烤生蠔邊欣賞廣安大橋夜景（週六晚間還有免費常態無人機燈光秀！）。</span>
              </li>
            </ul>
          </div>

          <div className="sketch-border p-5 bg-white border-2 border-black">
            <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
              <span className="font-black text-lg text-emerald-900">DAY 2：甘川洞彩繪 ➔ 松島海上纜車 ➔ 南浦洞採買</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 sketch-border">次日文化與採購</span>
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-emerald-600 shrink-0">09:00</span>
                <span>搭公車上山抵達<strong>「甘川洞文化村」</strong>，與小王子和沙漠狐狸背影合照，穿梭色彩繽紛的階梯小巷。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-emerald-600 shrink-0">12:30</span>
                <span>搭乘<strong>「松島海上纜車 (Crystal Cruise)」</strong>透明水晶車廂跨海，走訪龍宮吊橋感受海風吹拂。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-emerald-600 shrink-0">15:30</span>
                <span>返回<strong>南浦洞 BIFF 廣場</strong>吃黑糖餅，狂逛光復路 Olive Young 採購保養彩妝，並於樂天百貨地下超市買伴手禮。</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="font-mono font-bold text-emerald-600 shrink-0">18:30</span>
                <span>搭地鐵至金海機場出境返台，結束完美的 48 小時快閃！</span>
              </li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Ticket className="w-6 h-6 text-indigo-600" /> Visit Busan Pass (VBP) 怎麼用最划算？
        </h3>
        <div className="p-5 bg-white border-2 border-black sketch-border mb-8 text-sm text-gray-800 space-y-3">
          <p>
            <strong>24小時卡 (約 NT$1,200) / 48小時卡 (約 NT$1,800)</strong> 包含超過 30 個頂級付費景點免費入場！
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 bg-emerald-50 border border-black sketch-border">
              <p className="font-bold text-emerald-900">必去免費景點原價總計：</p>
              <ul className="text-xs text-gray-700 mt-1 space-y-1">
                <li>• 釜山樂天世界門票：47,000 韓元</li>
                <li>• BUSAN X the SKY 觀景台：27,000 韓元</li>
                <li>• 松島海上纜車來回票：17,000 韓元</li>
                <li>• 海雲台海濱列車來回票：12,000 韓元</li>
              </ul>
            </div>
            <div className="p-3 bg-amber-50 border border-black sketch-border flex flex-col justify-center">
              <p className="font-bold text-amber-900">回本算術題：</p>
              <p className="text-xs text-gray-700 mt-1">
                光玩上述 4 個景點總票價就高達 <strong>103,000 韓元（約台幣 2,500 元）</strong>，買 24 小時卡直接現賺一倍以上！
              </p>
            </div>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'japan-convenience-store-hacks-2026',
    title: '【2026 日本三大超商隱藏神功能】7-11 / 全家 / Lawson 必吃炸物甜點評比！黑貓宅急便跨城市寄行李、ATM 免手續費提領日幣全實測',
    author: '黑白飛機票特價組',
    readTime: '6 分鐘',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    imageAlt: '日本超商美食與便利服務圖解',
    excerpt: '日本超商不只能買宵夜，更是自由行旅客的救命神器！三大超商王牌炸物與甜點深度評比、廉航旅客必學「超商黑貓宅急便寄行李箱到下一間飯店或機場」、Seven Bank ATM 台灣金融卡領日圓免手續費教學，以及免稅超商門市退稅技巧！',
    badge: '超商實戰指南',
    category: '票券攻略',
    content: (
      <>
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-1deg]">
            自由行最強補給站
          </div>
          <h3 className="font-bold text-lg text-amber-900 mb-2 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-amber-800" /> 日本旅遊的神級後盾：從美味宵夜到跨城市寄行李全搞定！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            日本街頭隨處可見的 7-Eleven、FamilyMart（全家）與 Lawson（羅森），除了是每晚回飯店前的必逛宵夜天堂，還藏著許多能解決自由行痛點的<strong>「神級生活機能」</strong>。這篇把美食推薦與實用黑科技一次整理給你！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Utensils className="w-6 h-6 text-rose-600" /> 三大超商王牌美食大 PK (旅客真實票選)
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-blue-50 border-2 border-black">
            <div className="font-bold text-base text-blue-900 mb-2">🔵 Lawson (羅森)</div>
            <ul className="text-xs text-gray-700 space-y-2">
              <li><strong>• からあげクン (Karage-kun)：</strong>一口炸雞塊！原味、辣味與起司口味多汁不油膩。</li>
              <li><strong>• Uchi Café 生乳卷：</strong>使用北海道純濃鮮奶油，蛋糕體鬆軟入口即化。</li>
              <li><strong>• 串燒與可麗餅：</strong>保溫櫃限定烤雞肉串性價比極高。</li>
            </ul>
          </div>
          <div className="sketch-border p-4 bg-emerald-50 border-2 border-black">
            <div className="font-bold text-base text-emerald-900 mb-2">🟢 FamilyMart (全家)</div>
            <ul className="text-xs text-gray-700 space-y-2">
              <li><strong>• ファミチキ (Famichiki)：</strong>全日本最狂脆皮多汁無骨炸雞排！咬下去肉汁直接爆開。</li>
              <li><strong>• 舒芙蕾布丁：</strong>上層鬆軟舒芙蕾蛋糕＋下層香濃焦糖布丁，口感層次極豐富。</li>
              <li><strong>• 冰沙 Frappe 系列：</strong>拿冰沙杯到咖啡機注入熱牛奶攪拌，消暑神品。</li>
            </ul>
          </div>
          <div className="sketch-border p-4 bg-amber-50 border-2 border-black">
            <div className="font-bold text-base text-amber-900 mb-2">🔴 7-Eleven (小七)</div>
            <ul className="text-xs text-gray-700 space-y-2">
              <li><strong>• ななチキ (Nana-chiki)：</strong>香料醃漬入味厚切炸雞，肉質扎實。</li>
              <li><strong>• 白玉宇治抹茶百匯：</strong>Q彈白玉糰子搭抹茶凍與紅豆泥，日式甜點天花板。</li>
              <li><strong>• 現打果昔 Smoothie：</strong>冷凍水果杯放入專用攪拌機現打，新鮮無添加。</li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Package className="w-6 h-6 text-indigo-600" /> 超級神技：在超商寄送「黑貓宅急便 (Yamato)」行李箱
        </h3>
        <div className="p-5 bg-white border-2 border-black sketch-border mb-8 space-y-3 text-sm text-gray-800">
          <p className="leading-relaxed">
            不想拖著 28 吋大行李箱搭新幹線或爬地鐵樓梯？日本 7-11 與全家均支援<strong>黑貓宅急便託運</strong>！
          </p>
          <div className="space-y-2 pt-1">
            <p><strong>① 跟店員說：</strong>「Takkyubin onegaishimasu（宅急便お願いします）」，索取紫色「元払い（寄件人預付）」託運單。</p>
            <p><strong>② 填寫收件資訊：</strong>填入下一間飯店名稱、地址、電話與<strong>「預計入住日期 (Check-in Date)」</strong>及訂房人英文姓名。</p>
            <p><strong>③ 櫃檯測量支付：</strong>店員用皮尺測量行李箱三邊總和長度計費（一般 28 吋行李跨城市東京寄大阪約 ¥2,000~2,500 日圓），隔天下午就安全送達下一間飯店櫃檯！</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Coins className="w-6 h-6 text-emerald-600" /> Seven Bank ATM 提領日幣現金秘訣
        </h3>
        <div className="bg-emerald-50 p-5 sketch-border border-2 border-black mb-8 space-y-2 text-sm text-gray-800">
          <p><strong>• 全繁體中文介面：</strong>日本 7-11 店內的 Seven Bank ATM 插入台灣支援國外提款的晶片金融卡（需先在台灣開通跨國提款密碼），直接顯示中文指引。</p>
          <p><strong>• 快速救急：</strong>在拉麵店或小吃攤遇到只收現金時，隨時到隔壁 7-11 提領，匯率依當日國際即時匯率結算，手續費透明便利！</p>
        </div>
      </>
    )
  },
  {
    id: 'taiwan-overseas-credit-card-rewards-2026',
    title: '【2026 旅日韓海外刷卡神卡推薦】告別 1.5% 手續費！實體消費/Suica交通卡加值/韓國現金回饋 3%~8% 實測避雷指南',
    author: '黑白飛機票特價組',
    readTime: '7 分鐘',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    imageAlt: '日本韓國旅遊海外信用卡消費與行動支付圖解',
    excerpt: '出國刷卡每筆都被扣 1.5% 海外交易手續費？選對信用卡不只手續費全免，還能倒賺 3%~8.5% 回饋！精選 2026 台灣旅人必備日韓神卡（富邦 J 卡、玉山熊本熊卡、聯邦吉鶴卡、國泰 CUBE 卡），實測 Apple Pay 嗶日本 Suica 加值、韓國 WOWPASS 綁定與「DCC 動態貨幣轉換」天坑避雷法！',
    badge: '2026海外神卡',
    category: '票券攻略',
    content: (
      <>
        <div className="bg-emerald-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-2">
            台灣旅客必備
          </div>
          <h3 className="font-bold text-lg text-emerald-900 mb-2 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-emerald-700" /> 出國別再傻傻換大把現金！海外刷卡回饋高達 3%~8.5%
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            台灣信用卡在海外刷卡時，銀行會收取固定 <strong>1.5% 海外交易手續費</strong>（包含國際組織 1% + 台灣發卡銀行 0.5%）。只要挑選回饋大於 1.5% 的卡片，不僅等於免手續費，還能賺進大把現金回饋或哩程！
          </p>
        </div>

        <div className="bg-rose-50 border-2 border-black sketch-border p-5 mb-8">
          <h4 className="font-black text-rose-900 text-base mb-2 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> 致命陷阱：絕對拒絕「DCC (動態貨幣轉換)」！
          </h4>
          <p className="text-sm text-gray-800 leading-relaxed">
            在國外實體店或免稅店結帳時，刷卡機若詢問您要用<strong>「TWD (新台幣)」</strong>還是<strong>「JPY (日圓) / KRW (韓元)」</strong>結帳，請務必堅定回答：<strong>「當地貨幣 (Local Currency)！」</strong>
          </p>
          <div className="mt-3 p-3 bg-white border border-black sketch-border text-xs text-rose-700 space-y-1">
            <p>• 若選新台幣結帳（DCC 機制），店家系統會用極差的專屬匯率結算，並加收 <strong>4% ~ 8%</strong> 的隱藏換匯手續費！</p>
            <p>• 很多海外回饋卡更會因此判定為「台幣交易」而<strong>直接取消海外高額回饋</strong>，一來一回直接現虧 10% 以上！</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <BadgePercent className="w-6 h-6 text-indigo-600" /> 2026 台灣熱門日韓神卡實測評比
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">信用卡名稱</th>
                <th className="p-3 border-r-2 border-black font-black">日韓基本回饋</th>
                <th className="p-3 border-r-2 border-black font-black">指定通路/實體最高</th>
                <th className="p-3 font-black">特色與亮點評比</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">富邦 J 卡</td>
                <td className="p-3 border-r-2 border-black text-xs">3% 無上限 (日韓實體)</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">最高 6% ~ 10% (需登錄/指定超商百貨)</td>
                <td className="p-3 text-xs text-gray-700">遊日韓標配神卡，伴手禮藥妝店加碼超有感。</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">玉山熊本熊卡</td>
                <td className="p-3 border-r-2 border-black text-xs">2% 日本一般消費免手續費</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">最高 8.5% (指定日本交通/藥妝/唐吉訶德)</td>
                <td className="p-3 text-xs text-gray-700"><strong>Suica / PASMO / ICOCA 加值神卡</strong>，雙幣卡直接扣日幣帳戶免匯差。</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">聯邦吉鶴卡</td>
                <td className="p-3 border-r-2 border-black text-xs">2.5% 日幣無上限</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">最高 4% ~ 4.5% (Apple Pay 感應支援 QUICPay)</td>
                <td className="p-3 text-xs text-gray-700">支援日本國內 QUICPay 感應，結帳速度極快。</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">國泰世華 CUBE 卡</td>
                <td className="p-3 border-r-2 border-black text-xs">切換「日本賞/趣旅行」3%</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">3% ~ 3.3% 小樹點無上限</td>
                <td className="p-3 text-xs text-gray-700">大額消費（精品包、昂貴電器、五星飯店）回饋無上限首選！</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Sparkles className="w-6 h-6 text-amber-500" /> 行動支付與交通卡儲值 3 大賺回饋秘招
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-indigo-600" /> 1. iPhone 內建西瓜卡直接充
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              在 Apple 錢包綁定高回饋卡，直接加值 Suica 或 ICOCA。不僅搭地鐵不用排隊買票，在日本 7-11、自動販賣機、拉麵店「嗶」手機付款同樣享受海外高額回饋！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 2. 韓國刷卡普及率高達 95%
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              韓國連路邊路邊攤、計程車都收信用卡！備妥一張無上限海外 3% 卡直刷，比在台灣先換大筆韓元更划算，不必為了換匯奔波明洞。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-600" /> 3. 出發前開啟「海外交易」
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              出發前 3 天打開銀行網銀 App，檢查「海外實體交易功能」與「網路交易」是否已開啟，並確認臨時信用額度充足，避免人在國外刷卡被拒！
            </p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'lcc-promo-flight-ticket-snatch-guide-2026',
    title: '【廉航搶票黑客秘技】2026 台灣虎航/樂桃/酷航特價大促！搶 99 元與千元促銷票 5 大黃金技巧：防卡關結帳、隱藏加購避坑與手速防呆',
    author: '黑白飛機票特價組',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    imageAlt: '廉價航空特價搶票與機票訂位畫面圖解',
    excerpt: '每次開賣 99 元、799 元促銷機票，轉圈圈卡在結帳頁面就賣光？2026 廉航搶票老司機不藏私公開：搶票前備妥「文字剪貼簿」防呆、無痕多開視窗防 Session 逾時、取消預選座位與加購餐點等「系統自動勾選陷阱」、信用卡 3D 簡訊驗證碼備援招式，提高搶票成功率 300%！',
    badge: '搶票黑客秘笈',
    category: '最新消息',
    content: (
      <>
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-1deg]">
            省錢必學
          </div>
          <h3 className="font-bold text-lg text-amber-900 mb-2 flex items-center gap-2">
            <Plane className="w-5 h-5 text-amber-800" /> 搶不到特價機票不是網速慢，而是輸在步驟細節！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            每當台灣虎航（Tigerair）、樂桃（Peach）或酷航（Scoot）發布夏季、冬季班表或週年慶大促，動輒湧入數十萬人排隊。老司機能搶到來回台幣 3,000 元飛東京、沖繩的票，靠的是這套標準搶票作業流程（SOP）！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <MousePointer className="w-6 h-6 text-indigo-600" /> 搶票前 15 分鐘：必備「防手殘剪貼簿」
        </h3>
        <div className="bg-white border-2 border-black sketch-border p-5 mb-8">
          <p className="text-sm text-gray-800 leading-relaxed mb-4">
            搶票時系統倒數計時 10~15 分鐘，手動敲打每位乘客的英文姓名拼音最容易手抖打錯或超時被踢出！請在搶票前打開電腦<strong>「記事本 (Notepad)」</strong>預先排版好：
          </p>
          <div className="bg-gray-100 p-4 font-mono text-xs text-gray-800 border border-black sketch-border space-y-1">
            <p className="text-indigo-700 font-bold">// 範例格式：方便滑鼠雙擊反白直接 Ctrl+C 複製</p>
            <p>【旅客1】姓 (Last): WANG | 名 (First): XIAOMING</p>
            <p>稱謂: MR | 生日 (YYYY/MM/DD): 1995/08/15</p>
            <p>護照號碼: 312345678 | 護照效期: 2032/12/31</p>
            <p>手機: 0912345678 | Email: mytravel@gmail.com</p>
            <p className="text-rose-600 pt-1 font-bold">※ 虎航與樂桃購票時若護照號碼還沒辦好，部分先填舊號碼或後續可於官網免費補填！</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Flame className="w-6 h-6 text-rose-600" /> 5 大搶票致勝心法 (避開系統自動加價陷阱)
        </h3>
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">1</span>
            <div>
              <p className="font-bold text-gray-900">Chrome 無痕視窗 + 手機 5G 雙軌備援</p>
              <p className="text-sm text-gray-600 mt-1">
                電腦開啟無痕視窗能避免 Cookie 快取造成排隊號碼卡死；同時用手機連 5G 行動網路（不同 IP 網段）同步等待，誰先進去就用誰結帳！
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">2</span>
            <div>
              <p className="font-bold text-gray-900">光速取消「自動勾選」的托運行李、選位與保險！</p>
              <p className="text-sm text-gray-600 mt-1">
                廉航系統常預設勾選 <strong>20kg 托運行李（約 +$850/單程）</strong>、<strong>標準選位（+$200）</strong>與<strong>旅遊險（+$400）</strong>。先全部點「不加購」，以最低裸票價快速鎖票，行李等開票成功後隨時都能登入官網加買！
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">3</span>
            <div>
              <p className="font-bold text-gray-900">結帳卡在轉圈圈（Loading）絕對不要按 F5 重新整理！</p>
              <p className="text-sm text-gray-600 mt-1">
                進入付款頁面轉圈圈是伺服器在跟銀行連線，若狂按 F5 會被系統判定放棄並重複扣款或退回排隊隊尾。請耐心等待至少 90 秒。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">4</span>
            <div>
              <p className="font-bold text-gray-900">準備支援「網銀 App 一鍵推播」的信用卡</p>
              <p className="text-sm text-gray-600 mt-1">
                搶票高峰期各大電信的 3D 簡訊驗證碼常常塞車 3~5 分鐘收不到導致交易逾時！建議使用國泰、富邦或玉山等支援<strong>網銀 App 內建即時生物辨識確認</strong>的信用卡，1 秒完成刷卡驗證！
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">5</span>
            <div>
              <p className="font-bold text-gray-900">看準出發日：避開台灣連假與五六日出發</p>
              <p className="text-sm text-gray-600 mt-1">
                促銷票名額通常集中在<strong>週二、週三、週四出發</strong>的離峰航班。避開清明、端午、中秋、雙十連假，鎖定非假期的紅眼班次，搶中機率高達 80%！
              </p>
            </div>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'taiwan-customs-duty-free-inbound-rules-2026',
    title: '【2026 台灣入境海關違禁品清單】回國買太多被沒收罰百萬？日韓藥妝限量 36 瓶、肉品與加熱菸重罰、免稅額 3.5 萬防坑全實測',
    author: '黑白飛機票特價組',
    readTime: '7 分鐘',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    imageAlt: '台灣海關入境查驗與行李申報圖解',
    excerpt: '滿載日韓戰利品回台灣，走綠色通道卻被米格魯狗狗攔截？2026 台灣海關入境最新規定嚴打：含肉泡麵與肉乾最高罰 100 萬、加熱菸與電子菸入境全面違法沒收重罰、免稅額 NT$35,000 計算方式、以及藥妝（合利他命/眼藥水）每種限 2 瓶、總數不超過 36 瓶防踩雷條款！',
    badge: '台灣入境必讀',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-rose-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-1">
            罰鍰無上限
          </div>
          <h3 className="font-bold text-lg text-rose-900 mb-2 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-700" /> 出國血拼回台必看！一個不注意，罰單可能比機票貴 10 倍！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            近年台灣為了防堵非洲豬瘟及維護國人健康，海關與防檢署在桃園、松山、小港機場嚴格執法。帶錯一片肉乾直接開罰 <strong>新台幣 20 萬元</strong>！趕快檢查你的行李箱有沒有誤觸以下紅線！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <XCircle className="w-6 h-6 text-rose-600" /> 絕對禁止攜帶入境黑名單 (查獲直接開罰)
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-rose-900 mb-1 flex items-center gap-1.5">
              <Bomb className="w-4 h-4 text-rose-600" /> 1. 所有豬肉/禽畜肉類
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              肉鬆、肉乾、香腸、火腿、含肉塊調理包（如日本特定含肉泡麵、真空包裝肉類）。<strong>首次查獲直接開罰 NT$200,000，二次查獲罰 NT$1,000,000！</strong>
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-rose-900 mb-1 flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-emerald-600" /> 2. 新鮮水果與植物生鮮
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              日本水蜜桃、草莓、哈密瓜、柑橘、鮮切水果盤一律禁止帶上飛機入境！經乾燥加工或醃漬的水果乾、果凍則可以攜帶。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-rose-900 mb-1 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-600" /> 3. 加熱菸與電子菸
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              依《菸害防制法》，加熱菸及其載具、電子菸油全面禁止攜帶入境！即使在國外免稅店購買，帶進台灣一律沒收並處 <strong>NT$50,000 ~ NT$5,000,000 罰鍰</strong>！
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Pill className="w-6 h-6 text-indigo-600" /> 2026 日韓伴手禮、藥妝與免稅額度一覽表
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">物品類別</th>
                <th className="p-3 border-r-2 border-black font-black">每人入境攜帶上限規定</th>
                <th className="p-3 font-black">海關稽查重點防踩雷叮嚀</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">非處方成藥 / 保健品</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-700">每種最多 12 瓶（盒），合計不超過 <strong>36 瓶</strong></td>
                <td className="p-3 text-xs text-gray-600">合利他命、EVE止痛藥、大正微粒等均在此限，僅供自用不得網購轉售！</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">隱形眼鏡 (日拋/美瞳)</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-700">單一度數上限 60 片，最多 2 種度數 (<strong>上限 120 片</strong>)</td>
                <td className="p-3 text-xs text-gray-600">買太多會被視為醫療器材遭沒入海關扣留。</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">酒類免稅額</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-700">每人 <strong>1 公升 (1,000ml)</strong> 免稅，不限瓶數</td>
                <td className="p-3 text-xs text-gray-600">需年滿 18 歲。超過 1 公升走紅線申報補繳稅金即可合法帶入（上限 5 公升）。</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">個人物品免稅總額</td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-700">每人自用物品總值 <strong>新台幣 35,000 元</strong> 為上限</td>
                <td className="p-3 text-xs text-gray-600">名牌包、高價手錶若未拆封且總額超過 3.5 萬，應走紅線申報繳納關稅。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" /> 海關保命法則：「走紅線 (申報檯)」頂多沒收、絕不罰款！
        </h3>
        <div className="p-5 bg-emerald-50 border-2 border-black sketch-border mb-8 text-sm text-gray-800 space-y-2">
          <p className="font-bold text-emerald-900">
            行李箱裡如果買了不確定能不能帶的零食、泡麵或調味包，下飛機領完行李後：
          </p>
          <p>
            請<strong>毫不猶豫直接走「紅線 (應申報檯)」</strong>並向海關主動告知：「我不確定這包商品能不能帶進台灣，請幫忙確認」。
          </p>
          <p className="text-xs text-gray-700">
            • 若判定違禁：海關只會請您丟入銷毀桶，<strong>合法合規、完全免罰！</strong><br/>
            • 但若心存僥倖走「綠線 (免申報檯)」被緝毒犬或 X 光抽查抓到：<strong>視同走私違規，直接開罰數十萬，絕對沒有轉圜餘地！</strong>
          </p>
        </div>
      </>
    )
  },
  {
    id: 'taoyuan-airport-redeye-flight-transit-guide-2026',
    title: '【2026 桃園機場夜間/紅眼航班交通全解】搭廉航半夜怎麼去桃機？國光客運 1819 深夜班次、機捷首末班車、接送叫車與免費貴賓室淋浴洗澡休息實測',
    author: '黑白飛機票特價組',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=800&q=80',
    imageAlt: '桃園機場航廈與夜間客運交通指引圖解',
    excerpt: '搶到半夜 2:00 或清晨 5:00 的虎航、樂桃紅眼特價票，卻發現機捷停駛？2026 桃機深夜交通大拆解：台北車站「國光客運 1819」全天候班表實測、機場捷運直達車末班車時間表、深夜包車共乘行情，加碼公開第一/第二航廈「免費淋浴間、隱藏躺椅與免費休息區」過夜保命攻略！',
    badge: '桃機紅眼交通',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-sky-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-2">
            紅眼必備指南
          </div>
          <h3 className="font-bold text-lg text-sky-900 mb-2 flex items-center gap-2">
            <Plane className="w-5 h-5 text-sky-700" /> 買了凌晨 3 點飛機，半夜怎麼去機場？機捷停駛也不用怕！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            台灣虎航（Tigerair）、樂桃航空（Peach）、酷航（Scoot）的清晨與凌晨紅眼班機通常價格最殺！但桃園機場捷運<strong>午夜約 23:30 就發出末班車，隔天清晨 06:00 才發首班車</strong>。半夜出發的旅客只要掌握客運、專車接送與機場免費過夜設施，省錢又舒適！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Train className="w-6 h-6 text-indigo-600" /> 1. 桃園機場捷運「直達車 vs 普通車」關鍵時刻表
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-indigo-600" /> 台北車站 (A1) 往 桃園機場 (A12/A13)
            </div>
            <ul className="text-xs text-gray-700 space-y-2">
              <li>• <strong>首班車：</strong>06:00（直達車約 36 分鐘抵達 T1 第一航廈）</li>
              <li>• <strong>末班直達車：</strong>約 23:00 發車</li>
              <li>• <strong>末班普通車：</strong>約 23:36 發車（約 50 分鐘抵達機場）</li>
              <li>• <span className="text-rose-600 font-bold">⚠️ 注意：</span>如果航班是早上 06:00~07:30 起飛，需提前 2~2.5 小時報到，搭首班機捷絕對來不及！</li>
            </ul>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-indigo-600" /> 機場回台北 (A12/A13 往 A1)
            </div>
            <ul className="text-xs text-gray-700 space-y-2">
              <li>• <strong>T2 末班車：</strong>直達車約 23:22；普通車約 23:37</li>
              <li>• <strong>T1 末班車：</strong>直達車約 23:25；普通車約 23:40</li>
              <li>• <strong>次日首班車：</strong>05:57（普通車）/ 05:59（直達車）</li>
              <li>• <span className="text-amber-700 font-bold">💡 建議：</span>半夜返台領完行李若過午夜 23:40，請直接至客運轉運站搭國光 1819。</li>
            </ul>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Bus className="w-6 h-6 text-emerald-600" /> 2. 台北深夜救命草：國光客運 1819 號 24 小時搭乘指引
        </h3>
        <div className="bg-white border-2 border-black sketch-border p-5 mb-8 space-y-3 text-sm text-gray-800">
          <p className="leading-relaxed">
            <strong>國光客運 1819（台北車站 ⇄ 桃園機場）</strong>是台灣少數提供深夜往返營運的客運路線，單程全票約 NT$140 元，車程約 45~55 分鐘。
          </p>
          <div className="space-y-2 pt-2 text-xs">
            <div className="p-3 bg-gray-50 border border-black sketch-border">
              <p className="font-bold text-gray-900">📍 台北車站上車地點：</p>
              <p className="text-gray-600 mt-1">
                位於「國光客運台北轉運站」（台北車站東三門外側、市民大道與承德路交叉口）。現場有售票櫃台與自動售票機，亦可直接使用<strong>悠遊卡、一卡通感應上車</strong>。
              </p>
            </div>
            <div className="p-3 bg-gray-50 border border-black sketch-border">
              <p className="font-bold text-gray-900">⏰ 深夜班距（00:00 ~ 05:00）：</p>
              <p className="text-gray-600 mt-1">
                深夜時段採固定班次（約每 40 ~ 60 分鐘一班車）。建議在搭車前透過「公路客運即時動態網」或現場確認當晚發車時刻，預留 15 分鐘提早排隊。
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <BadgePercent className="w-6 h-6 text-indigo-600" /> 4 種深夜赴桃機交通方式成本比較表
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">交通方式</th>
                <th className="p-3 border-r-2 border-black font-black">單人花費</th>
                <th className="p-3 border-r-2 border-black font-black">深夜可用時段</th>
                <th className="p-3 font-black">優缺點與適合族群</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">國光客運 1819</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">約 NT$140 / 人</td>
                <td className="p-3 border-r-2 border-black text-xs">24 小時營運（深夜有班次）</td>
                <td className="p-3 text-xs text-gray-700">CP值最高！獨旅背包客首選，需配合班次時間。</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">預約機場專車/叫車</td>
                <td className="p-3 border-r-2 border-black text-xs">NT$900 ~ 1,300 / 車</td>
                <td className="p-3 border-r-2 border-black text-xs">24 小時到府接送</td>
                <td className="p-3 text-xs text-gray-700">3~4 人均分極划算，免提大行李轉車，省時舒服。</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">自駕外圍停車場</td>
                <td className="p-3 border-r-2 border-black text-xs">NT$150 ~ 250 / 天</td>
                <td className="p-3 border-r-2 border-black text-xs">多數 24H 免費接駁航廈</td>
                <td className="p-3 text-xs text-gray-700">需注意信用卡免費機場停車天數與回國深夜接駁預約。</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-rose-900">機場捷運 (A1-A12/13)</td>
                <td className="p-3 border-r-2 border-black text-xs">NT$150 / 人</td>
                <td className="p-3 border-r-2 border-black text-xs text-rose-600 font-bold">❌ 00:00 ~ 06:00 停駛</td>
                <td className="p-3 text-xs text-gray-700">僅適合日間與晚間非紅眼航班。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Sparkles className="w-6 h-6 text-amber-500" /> 機場過夜避難密技：第一/第二航廈「免費淋浴熱水＋充電躺椅」
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="sketch-border p-4 bg-emerald-50 border-2 border-black">
            <div className="font-bold text-base text-emerald-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" /> 免費熱水淋浴間 (出境管制區內)
            </div>
            <p className="text-xs text-gray-700 leading-relaxed mb-2">
              <strong>• 第一航廈 4 樓：</strong>貴賓室專區旁設有男女免費淋浴間，提供 24 小時熱水、沐浴乳、洗髮精與吹風機（自備毛巾）。
            </p>
            <p className="text-xs text-gray-700 leading-relaxed">
              <strong>• 第二航廈 4 樓：</strong>南北側中央貴賓室走道均有乾溼分離免費淋浴間，搭紅眼前先洗個舒服熱水澡超神清氣爽！
            </p>
          </div>
          <div className="sketch-border p-4 bg-sky-50 border-2 border-black">
            <div className="font-bold text-base text-sky-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-700" /> 24 小時過夜補給與充電沙發
            </div>
            <p className="text-xs text-gray-700 leading-relaxed mb-2">
              <strong>• T1 地下一樓美食街 & T2 5樓觀景台商場：</strong>有 24 小時營業的便利超商（小七/全家）與漢堡王等餐飲。
            </p>
            <p className="text-xs text-gray-700 leading-relaxed">
              <strong>• 免費貴賓體驗區：</strong>第一與第二航廈管制區內 4 樓，即使沒有信用卡貴賓室資格，外側公共區也有大片舒適皮沙發、插座充電吧台與安靜躺椅！
            </p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'visit-japan-web-vjw-complete-tutorial-2026',
    title: '【2026 Visit Japan Web (VJW) 填寫全圖解】下機免排隊 10 分鐘光速通關！最新二合一 QR Code、同行家人登錄與免稅購物掃碼實測',
    author: '黑白飛機票特價組',
    readTime: '7 分鐘',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    imageAlt: '日本入境通關與手機 Visit Japan Web QR Code 掃描圖解',
    excerpt: '飛日本別再機上趕著借筆填紙本入境卡！2026 最新版 Visit Japan Web (VJW) 將「入境審查」與「海關申報」合體為單一二合一 QR Code，成田/羽田/關西/福岡機場電子閘門 10 秒嗶過！手把手教學：離線截圖救命招式、同行嬰幼兒登錄技巧，以及百貨免稅購物條碼實測。',
    badge: 'VJW光速通關',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-rose-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-1">
            2026最新整合版
          </div>
          <h3 className="font-bold text-lg text-rose-900 mb-2 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-rose-700" /> 別再手寫黃色小卡！下飛機出示手機 10 秒通過入境閘門
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            日本數位廳已將 <strong>Visit Japan Web (VJW)</strong> 流程大幅精簡！原本入境審查與海關申報需要分別出示兩個不同的 QR Code，現在已經全面升級為<strong>「單一二合一 QR Code」</strong>。下機後走電子申報機 Kiosk 刷護照再刷手機，領完行李直接走臉部辨識閘門出關，完全不用排人工長龍！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <FileText className="w-6 h-6 text-indigo-600" /> 4 步驟手把手建立 VJW 入境登記
        </h3>
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">1</span>
            <div>
              <p className="font-bold text-gray-900">建立帳號與登錄「本人資訊」</p>
              <p className="text-sm text-gray-600 mt-1">
                進入 Visit Japan Web 官方網站（建議使用手機瀏覽器），登入後點擊「本人資訊」，輸入護照英文姓名、護照號碼與出生年月日（可用手機相機直接掃描護照照片頁自動帶入）。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">2</span>
            <div>
              <p className="font-bold text-gray-900">同行家人登錄規則（最多 10 人）</p>
              <p className="text-sm text-gray-600 mt-1">
                同行的<strong>嬰幼兒、無智慧型手機之高齡長輩</strong>可登錄在同一帳號下；但具有自主行動能力且有手機的成年同行者，強烈建議<strong>每人各填一個帳號</strong>，通關速度最快！
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">3</span>
            <div>
              <p className="font-bold text-gray-900">登錄入境行程（航班號碼與日本飯店地址）</p>
              <p className="text-sm text-gray-600 mt-1">
                填寫出發機場、搭乘航空公司（如 IT/MM/TR）、航班編號與抵達日。日本住址只要輸入飯店的「郵遞區號 (7碼)」，系統即會自動帶出都道府縣與市町村，再手動填入飯店名稱與電話即可。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">4</span>
            <div>
              <p className="font-bold text-gray-900">填寫提問事項並生成「單一二合一 QR Code」</p>
              <p className="text-sm text-gray-600 mt-1">
                如實回答是否有攜帶違禁品、肉類、黃金等問題。送出後立即產出右上角有動態天藍色外框的 QR Code。
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShieldCheck className="w-6 h-6 text-emerald-600" /> 日本機場出關 3 大實戰操作步驟
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2">Step 1：檢疫與審查</div>
            <p className="text-xs text-gray-700 leading-relaxed">
              下飛機沿著 Arrival 指標走，入境審查排隊時向地勤人員出示手機 VJW 畫面，依照引導排入電子驗證動線或人工櫃台，按壓指紋與拍照。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2">Step 2：行李轉盤旁電子申報機</div>
            <p className="text-xs text-gray-700 leading-relaxed">
              等待領行李時，先走到行李轉盤旁的<strong>電子海關申報機（Kiosk）</strong>，將護照放在掃描區，手機開啟 VJW QR Code 靠在讀卡機上，30 秒完成海關預先登錄！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2">Step 3：臉部辨識直接走過</div>
            <p className="text-xs text-gray-700 leading-relaxed">
              領完托運行李後，直接推行李走向「電子申報閘門（Walk-through Gate）」，攝影機感應臉部辨識，玻璃門自動打開直接出關，完全不用等收費員驗單！
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-amber-500" /> 2 個保命防呆秘訣
        </h3>
        <div className="p-5 bg-amber-50 border-2 border-black sketch-border mb-8 space-y-2 text-sm text-gray-800">
          <p><strong>• 離線截圖到底行不行？</strong> 日本官方雖然宣導建議連上網出示即時動態畫面，但出發前<strong>請務必先將 QR Code 截圖存入手機相簿</strong>！若在飛機落地當下遇到機場 Wi-Fi 當機或 eSIM 尚未開通，截圖畫面依然可以通過多數檢驗與掃描，絕對是斷網保命符。</p>
          <p><strong>• 機上空服員發紙本黃卡/白卡要拿嗎？</strong> 建議順手拿一張備用放在隨身包包內，若手機遇到電力耗盡或系統故障，隨時可手寫備援，萬無一失。</p>
        </div>
      </>
    )
  },
  {
    id: 'japan-tax-free-coupons-donki-bic-camera-2026',
    title: '【2026 日本藥妝電器折價券秘技】免稅 10% 再折 5%~7%！唐吉訶德、Bic Camera、松本清、Sundrug 條碼出示方式與不適用排外商品避坑',
    author: '黑白飛機票特價組',
    readTime: '6 分鐘',
    image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=800&q=80',
    imageAlt: '日本連鎖電器量販店與藥妝店免稅購物折價券圖解',
    excerpt: '結帳直接省一張機票錢！2026 台灣旅客日本掃貨必備優惠券大合集：Bic Camera 10%+7% 電器優惠、Donki 唐吉訶德滿額現折 5%~7%、松本清最高折 7%！手把手破解「唐吉訶德條碼不能截圖必須連網開啟」、「蘋果商品/任天堂 Switch/威士忌排外不打折」、「藥品專用收銀台」結帳天坑！',
    badge: '日韓購物神券',
    category: '票券攻略',
    content: (
      <>
        <div className="bg-amber-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-1deg]">
            現折省機票
          </div>
          <h3 className="font-bold text-lg text-amber-900 mb-2 flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-800" /> 別只退 10% 稅！出示折價券再折 5%~7%，疊加神卡現省高達 20%！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            日本外國遊客只要在同一店家同一天<strong>消費滿 5,000 日圓（不含稅）</strong>即可享有 10% 消費稅退稅。但聰明的台灣旅客絕對會在結帳時出示專屬優惠券（Coupon），享受<strong>「免稅 10% ＋ 折價 5%~7%」</strong>雙重折抵！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <BadgePercent className="w-6 h-6 text-indigo-600" /> 2026 日本四大連鎖商場優惠券速查表
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">商場 / 藥妝名稱</th>
                <th className="p-3 border-r-2 border-black font-black">基本退稅</th>
                <th className="p-3 border-r-2 border-black font-black">折價券加碼優惠</th>
                <th className="p-3 font-black">必買品項與限制</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">Bic Camera / Kojima / Sofmap</td>
                <td className="p-3 border-r-2 border-black text-xs">免稅 10%</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">電器 +7% / 藥妝 +5% / 日本酒 +3%</td>
                <td className="p-3 text-xs text-gray-700">吹風機、水波爐、吸塵器、保溫杯必用！</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">唐吉訶德 (DON DON DONKI)</td>
                <td className="p-3 border-r-2 border-black text-xs">免稅 10%</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">滿 ¥10,000 折 5% / 滿 ¥30,000 折 7%</td>
                <td className="p-3 text-xs text-gray-700"><span className="text-rose-600 font-bold">⚠️ 必須連網出示電子條碼，截圖無效！</span></td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">松本清 (Matsumoto Kiyoshi)</td>
                <td className="p-3 border-r-2 border-black text-xs">免稅 10%</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">滿 ¥10,000 折 3% / 滿 ¥30,000 折 5% / 滿 ¥50,000 折 7%</td>
                <td className="p-3 text-xs text-gray-700">醫藥品、保健食品、專櫃彩妝掃貨首選。</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-indigo-900">尚都樂客 (Sundrug)</td>
                <td className="p-3 border-r-2 border-black text-xs">免稅 10%</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">滿 ¥10,000 折 3% / 滿 ¥30,000 折 5% / 滿 ¥50,000 折 7%</td>
                <td className="p-3 text-xs text-gray-700">常態售價通常比同業更低，搭配券更超值。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-rose-600" /> 3 大結帳天坑避雷：為什麼折價券刷不過？
        </h3>
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">1</span>
            <div>
              <p className="font-bold text-gray-900">排外不適用商品（買了也不算在打折額度內！）</p>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Apple 蘋果全系列產品</strong>、<strong>任天堂 Switch 主機與遊戲卡夾</strong>、<strong>PlayStation 5</strong>、勞力士等特定精品、未稅價特價促銷商品、以及特定日本名酒（如獺祭、山崎威士忌），幾乎全日本各大商場均明文排除於加碼折價之外（但依然可享 10% 免稅）。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">2</span>
            <div>
              <p className="font-bold text-gray-900">唐吉訶德電子條碼「防截圖機制」</p>
              <p className="text-sm text-gray-600 mt-1">
                唐吉訶德的專屬折價條碼具有動態防弊機制，<strong>直接出示手機相簿截圖店員會拒收</strong>！必須在上收銀台前用手機連上官網連結，當場點擊按鈕生成即時有效條碼讓店員掃描。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">3</span>
            <div>
              <p className="font-bold text-gray-900">第一類醫藥品必須至「專門藥劑師櫃台」分開結帳</p>
              <p className="text-sm text-gray-600 mt-1">
                購買含有特定強效成分的「第一類醫藥品」（如特定強效止痛藥洛索寧 Loxonin），日本法規規定必須有專業藥劑師在場說明並分開結帳，若藥劑師已下班（通常為晚上 7~8 點後），該品項將無法結帳購買！
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 bg-emerald-50 border-2 border-black sketch-border mb-8 text-sm text-gray-800 space-y-2">
          <p className="font-bold text-emerald-900 flex items-center gap-1.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-700" /> 終極省錢疊加公式：
          </p>
          <p>
            「商品原價」➔ <strong>免稅直接扣 10%</strong> ➔ <strong>出示商場折價券再扣 7%</strong> ➔ <strong>使用台灣旅日高回饋神卡（如富邦 J 卡 / 玉山熊本熊卡）賺 3%~8.5% 刷卡金</strong> ＝ <strong>實質享有 8 折到 78 折的極致驚人優惠！</strong>
          </p>
        </div>
      </>
    )
  },
  {
    id: 'taiwan-egate-passport-renewal-guide-2026',
    title: '【2026 台灣機場快速通關 e-Gate 第三代】免註冊秒過！臉部+指紋通關、未滿12歲親子通關與外交部換護照免排隊攻略',
    author: '黑白飛機票特價組',
    readTime: '7 分鐘',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    imageAlt: '台灣桃園機場第三代自動查驗通關 e-Gate 閘門與晶片護照感應',
    excerpt: '連假出國桃機出境大排長龍？2026 內政部移民署「第三代新世代自動查驗通關系統 (e-Gate)」全面上線！免事先排隊人工註冊，年滿 12 歲持晶片護照直接走進閘道「邊通關邊拍照完成註冊」10 秒放行！未滿 12 歲兒童同行專用通道、護照效期不足 6 個月登機遭拒血淚教訓，以及外交部領務局「線上填表預約」免現場抽號排 3 小時換照秘技全收錄！',
    badge: '快速通關免排隊',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-emerald-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-2">
            2026全新第三代
          </div>
          <h3 className="font-bold text-lg text-emerald-900 mb-2 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-emerald-700" /> 出國別傻傻排人工海關！第三代 e-Gate「免事先註冊」直接走進去
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            以前第一次使用台灣機場自動查驗通關（e-Gate），還必須大包小包跑到旁邊移民署人工櫃檯填表、捺指印註冊。2026 年桃園機場（T1/T2）、台北松山、台中清泉崗、高雄小港機場全面啟用<strong>「第三代新世代 e-Gate」</strong>，只要<strong>年滿 12 歲、身高 140 公分以上、持中華民國晶片護照</strong>，直接推行李走入閘道，<strong>10 秒同步完成即時註冊與身分驗證</strong>，完全零等待！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Sparkles className="w-6 h-6 text-indigo-600" /> 1. 第三代 e-Gate 與前代關鍵差別比較
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">比較項目</th>
                <th className="p-3 border-r-2 border-black font-black">舊版（第一/二代 e-Gate）</th>
                <th className="p-3 font-black">2026 第三代新世代 e-Gate</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">首次註冊門檻</td>
                <td className="p-3 border-r-2 border-black text-xs text-rose-600">需先到移民署專櫃人工錄入指紋面相</td>
                <td className="p-3 text-xs font-bold text-emerald-700">免事先註冊！閘道內現場 5 秒自動採集註冊</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">通關識別速度</td>
                <td className="p-3 border-r-2 border-black text-xs">約 15 ~ 25 秒（常遇指紋脫皮辨識失敗）</td>
                <td className="p-3 text-xs font-bold text-indigo-900">約 8 ~ 10 秒（高解析動態人臉辨識）</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">通關閘門設計</td>
                <td className="p-3 border-r-2 border-black text-xs">傳統狹窄雙層旋轉拍打門，卡大行李箱</td>
                <td className="p-3 text-xs">加寬型全透明玻璃翼門，推嬰兒車或 29 吋行李也順暢</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">適用年齡資格</td>
                <td className="p-3 border-r-2 border-black text-xs">年滿 12 歲且身高 140cm 以上</td>
                <td className="p-3 text-xs">年滿 12 歲且身高 140cm 以上（未滿 12 歲走親子專道）</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Navigation className="w-6 h-6 text-emerald-600" /> 2. 實測 3 步驟光速通關手勢指南
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <span className="bg-black text-white px-2 py-0.5 text-xs font-black sketch-border">1</span>
              護照照片頁朝下平貼
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              走到閘道第一道門前，將<strong>護照資料頁（有個人大頭照那頁）朝下翻開平貼在光學掃描區</strong>。感應成功後第一道閘門開啟，請直接走進閘道內。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <span className="bg-black text-white px-2 py-0.5 text-xs font-black sketch-border">2</span>
              脫下帽子口罩直視鏡頭
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              站在地上腳印標線區，<strong>脫下帽子、粗框墨鏡與口罩</strong>，抬頭看向前方鏡頭螢幕。系統將進行 AI 臉部特徵快速比對與初次註冊備檔。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <span className="bg-black text-white px-2 py-0.5 text-xs font-black sketch-border">3</span>
              指紋輔助確認（若需輔助）
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              若臉部辨識因光線或髮型有些微落差，螢幕會提示將<strong>右手或左手食指按壓在指紋感應窗</strong>上，雙重確認後第二道玻璃門即刻開啟出關！
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-amber-500" /> 3. 帶小孩同行怎麼辦？未滿 12 歲通關最佳解法
        </h3>
        <div className="bg-amber-50 border-2 border-black sketch-border p-5 mb-8 space-y-3 text-sm text-gray-800">
          <p className="font-bold text-amber-950">
            ⚠️ 「我家小孩 7 歲，全家人能不能一起走 e-Gate？」
          </p>
          <p className="leading-relaxed">
            依據法規與生物辨識精準度，<strong>未滿 12 歲孩童目前無法使用 e-Gate 自動閘門</strong>！但是帶小孩的家長<strong>千萬別去排一般觀光客大長龍</strong>：
          </p>
          <div className="grid md:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 bg-white border border-black sketch-border">
              <p className="font-bold text-gray-900">👨‍👩‍👧 方案 A：走「親子友善 / 愛心通道」</p>
              <p className="text-gray-600 mt-1">
                桃園機場各航廈均設有「嬰幼兒同行及行動不便專用查驗通道」，家長攜帶未滿 12 歲兒童可全家一同走此專用人工櫃台，排隊人數通常僅個位數。
              </p>
            </div>
            <div className="p-3 bg-white border border-black sketch-border">
              <p className="font-bold text-gray-900">⏱️ 方案 B：兵分兩路最速通關</p>
              <p className="text-gray-600 mt-1">
                若同行有多位成年長輩，長輩與年滿 12 歲大孩子直接走 e-Gate 快速通關先去免稅店吹冷氣，一位家長陪同幼童走親子專道，分流效率最高！
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Clock className="w-6 h-6 text-rose-600" /> 4. 出發前關鍵防坑：護照效期不足 6 個月，廉航當場拒發登機證！
        </h3>
        <div className="bg-white border-2 border-black sketch-border p-5 mb-8 space-y-3 text-sm text-gray-800">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-gray-900 text-base">國際航空慣例：返國日算起必須「滿 6 個月以上」效期</p>
              <p className="text-gray-600 mt-1 leading-relaxed">
                很多台灣旅客常常以為「護照還沒過期就可以飛」，結果在桃機櫃台報到時，地勤一刷發現有效期限只剩 4 個月，依目的地入境規定（如日本、韓國、泰國、越南），航空公司會<strong>依法直接拒絕報到並撕毀登機資格，機票全額泡湯</strong>！
              </p>
            </div>
          </div>
          <div className="p-4 bg-gray-50 border border-black sketch-border text-xs space-y-2">
            <p className="font-bold text-gray-900">⚡ 外交部換發護照免排隊「神級省時技」：</p>
            <p>1. <strong>絕對不要當天衝現場抽號碼牌</strong>（連假前夕現場常需排隊 2~3 小時以上）。</p>
            <p>2. 先使用外交部領事事務局<strong>「個人申辦護照網路填表及預約系統」</strong>，線上預約未來 10~60 天內的申辦時段並上傳電子大頭照。</p>
            <p>3. 預約當天抵達領務局（台北濟南路、台中、高雄、花蓮、嘉義辦事處），至專用機台報到抽號碼牌，<strong>專屬預約櫃檯約 10 分鐘內辦理完畢</strong>！</p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'lcc-cabin-baggage-size-weight-rules-2026',
    title: '【2026 廉航手提行李鐵架秤重魔鬼細節】塞不進去罰 $1,800！台灣虎航/樂桃/酷航 7kg 抓超重、登機門免稅袋算一件避坑實測',
    author: '黑白飛機票特價組',
    readTime: '8 分鐘',
    image: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=800&q=80',
    imageAlt: '廉價航空登機門手提行李秤重金屬鐵架尺寸測量實測',
    excerpt: '廉航登機門前地勤拿秤子逐一突襲點名！2026 台灣人常搭廉航手提行李最新秤重潛規則：虎航、樂桃嚴抓「手提箱＋隨身包合計 2 件且限重 7.0kg」（7.1kg 也會被加收超額託運費），酷航 10kg 放行標準、金屬鐵架包含輪子手把尺寸陷阱、以及「在免稅店買太多伴手禮提袋」在登機門被抓包算第 3 件行李當場罰款的慘痛血淚史！',
    badge: '手提行李避罰',
    category: '行李圖解',
    content: (
      <>
        <div className="bg-rose-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            登機門抓超重血淚
          </div>
          <h3 className="font-bold text-lg text-rose-900 mb-2 flex items-center gap-2">
            <Scale className="w-5 h-5 text-rose-700" /> 以為買了免稅品就能隨便提？登機門地勤秤重直接開罰！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            近年廉價航空（LCC）為加速登機效率與提高輔助收入，地勤在<strong>登機門前擺出電子吊秤與金屬鐵架，針對排隊旅客逐一突擊秤重！</strong>最常踩雷的並非櫃檯報到，而是<strong>「在出境管制區免稅店爆買白色戀人、ROYCE 巧克力提袋，結果登機門被抓包合計算第 3 件行李」</strong>，當場被迫以天價門市費託運！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Luggage className="w-6 h-6 text-indigo-600" /> 1. 2026 台灣熱門 5 大廉航手提行李限制一覽表
        </h3>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-black">
                <th className="p-3 border-r-2 border-black font-black">航空公司</th>
                <th className="p-3 border-r-2 border-black font-black">重量限制（合計）</th>
                <th className="p-3 border-r-2 border-black font-black">件數規定</th>
                <th className="p-3 font-black">登機箱尺寸限制（含輪子手把）</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">台灣虎航 (Tigerair Taiwan)</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-rose-600">嚴格 10.0kg ➔ 7.0kg</td>
                <td className="p-3 border-r-2 border-black text-xs">最多 2 件（1登機箱+1隨身小包）</td>
                <td className="p-3 text-xs">54 x 36 x 23 公分以內</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">樂桃航空 (Peach Aviation)</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-rose-600">嚴格 7.0kg</td>
                <td className="p-3 border-r-2 border-black text-xs">最多 2 件（合計不超過 7.0kg）</td>
                <td className="p-3 text-xs">三邊合計 115 公分以內（50 x 40 x 25cm）</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">酷航 (Scoot)</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">寬鬆 10.0kg（或加購+7kg）</td>
                <td className="p-3 border-r-2 border-black text-xs">最多 2 件（1件隨身行李+1件個人物品）</td>
                <td className="p-3 text-xs">54 x 38 x 23 公分以內</td>
              </tr>
              <tr className="bg-gray-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">亞洲航空 (AirAsia)</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-rose-600">嚴格 7.0kg</td>
                <td className="p-3 border-r-2 border-black text-xs">最多 2 件（主行李+小型電腦包/隨身包）</td>
                <td className="p-3 text-xs">56 x 36 x 23 公分以內</td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">越捷航空 (VietJet Air)</td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-rose-600">嚴格 7.0kg</td>
                <td className="p-3 border-r-2 border-black text-xs">最多 2 件（1主要行李+1小手袋）</td>
                <td className="p-3 text-xs">56 x 36 x 23 公分以內</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <AlertTriangle className="w-6 h-6 text-amber-500" /> 2. 登機鐵架測量 3 大致命死穴：為什麼 20 吋行李箱也塞不進去？
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2">死穴 1：凸出萬向輪</div>
            <p className="text-xs text-gray-700 leading-relaxed">
              市售標榜「20 吋」的登機箱通常只計算箱體內部！但廉航地勤鐵架是<strong>「含輪子與拉桿把手整體尺寸」</strong>，飛機雙輪或加大避震輪只要突出 2 公分，鐵架卡住進不去就會被判定違規！
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2">死穴 2：拉鍊擴充層拉開</div>
            <p className="text-xs text-gray-700 leading-relaxed">
              很多行李箱有拉鍊擴充功能（可增加 5cm 厚度）。一旦拉開厚度立刻達到 28~30cm，遠超廉航限制的 23~25cm 深度，一放進鐵架馬上卡死。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2">死穴 3：布質軟包塞得像肉粽</div>
            <p className="text-xs text-gray-700 leading-relaxed">
              後背包或旅行袋雖然柔軟，但如果裡面塞滿厚重羽絨衣或零食變成圓球狀，寬度隆起超過鐵架標準，地勤有權要求你壓進鐵架，壓不進去照樣開罰。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <ShoppingCart className="w-6 h-6 text-rose-600" /> 3. 最常挨罰冤大頭：免稅店紙袋「算不算 1 件手提行李」？
        </h3>
        <div className="bg-white border-2 border-black sketch-border p-5 mb-8 space-y-3 text-sm text-gray-800">
          <p className="leading-relaxed">
            <strong>真實解答：絕對算！</strong>廉航規定的「最多 2 件手提物品」，計算標準是：
          </p>
          <div className="p-4 bg-rose-50 border border-black sketch-border text-xs space-y-2">
            <p className="font-bold text-rose-950">🚨 登機門地勤眼中的算式：</p>
            <p>1 個隨身後背包 ＋ 1 個 20 吋登機箱 ＋ <strong>1 個免稅店裝滿點心的提袋 ＝ 3 件（直接違規！）</strong></p>
            <p className="text-gray-700 mt-2">
              當場在登機門被要求二選一：<strong>要嘛在 30 秒內把免稅店袋子全部塞進後背包或登機箱裡；要嘛當場刷卡支付「登機門超額託運手續費」（通常約 NT$1,500 ~ 2,000 元不等）！</strong>
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Lightbulb className="w-6 h-6 text-emerald-600" /> 4. 實戰防超重 4 大零花費偷吃步技巧
        </h3>
        <div className="space-y-3 mb-8">
          <div className="flex gap-3 items-start p-3 bg-white sketch-border border-2 border-black">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs text-gray-800 leading-relaxed">
              <strong>把最重的大衣、靴子穿在身上：</strong>過磅秤重時，只要是穿在身上的衣物、厚重外套都不列入秤重！外套大口袋還可以暫時放行動電源或相機。
            </p>
          </div>
          <div className="flex gap-3 items-start p-3 bg-white sketch-border border-2 border-black">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs text-gray-800 leading-relaxed">
              <strong>善用超輕量登機箱（空重 2.0kg 以下）：</strong>很多老舊登機箱空箱就重達 3.5kg，裝沒兩件衣服就直接突破 7kg 上限。改用輕量布包或超輕 PC 登機箱能省下珍貴額度。
            </p>
          </div>
          <div className="flex gap-3 items-start p-3 bg-white sketch-border border-2 border-black">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs text-gray-800 leading-relaxed">
              <strong>隨身攜帶迷你電子行李秤：</strong>一支百元的小型電子秤只要幾十克，在飯店收拾好先秤好，避免在機場櫃台狼狽開箱翻行李。
            </p>
          </div>
          <div className="flex gap-3 items-start p-3 bg-white sketch-border border-2 border-black">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs text-gray-800 leading-relaxed">
              <strong>預先加購託運行李遠比現場便宜：</strong>起飛前 24~48 小時線上加購託運通常只要 $700~$900，比登機門被抓超重現場被扒一層皮便宜一半以上！
            </p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'overseas-medical-taiwan-nhi-reimbursement-2026',
    title: '【出國生病花幾萬台幣？回台領回健保費全圖解】2026 海外就醫健保自墊費用核退全攻略：診斷證明/收據準備、門診急診退款上限與6個月時限',
    author: '黑白飛機票特價組',
    readTime: '7 分鐘',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    imageAlt: '出國旅遊就醫醫療收據與台灣健保自墊醫療費用核退圖解',
    excerpt: '日本賞雪摔倒骨折急診噴 10 萬日圓？去東南亞突發急性腸胃炎打點滴花上萬台幣？別自認倒楣！只要是「突發不可預期之緊急傷病」，回台灣 6 個月內都能向衛福部健保署申請「自墊醫療費用核退」拿回現金！手把手教學：在國外醫院必向院方索取的 3 大文件、2026 最新門診/急診/住院單日核退上限金額、搭配旅平險「實支實付」雙重理賠請領秘笈！',
    badge: '國外就醫核退',
    category: '必讀攻略',
    content: (
      <>
        <div className="bg-sky-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-1">
            台灣健保神福利
          </div>
          <h3 className="font-bold text-lg text-sky-900 mb-2 flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-sky-700" /> 出國看病花大錢？回國 6 個月內憑單據向健保署請款退費！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            許多台灣旅客不知道：只要具有全民健保身分，出國旅遊期間若發生<strong>「不可預期之緊急傷病」</strong>（例如：急性腸胃炎、高燒不退、車禍摔傷骨折、急性闌尾炎等），在國外當地合格醫療院所就醫自費支付的醫藥費，回台灣後可以在<strong>就醫日起 6 個月內向健保署申請「自墊醫療費用核退」</strong>，貼補大筆海外醫療支出！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <DollarSign className="w-6 h-6 text-indigo-600" /> 1. 健保海外就醫核退標準與單日最高上限
        </h3>
        <div className="bg-white border-2 border-black sketch-border p-5 mb-8 space-y-3 text-sm text-gray-800">
          <p className="leading-relaxed">
            健保核退並非「在國外花多少就全賠多少」，而是以<strong>台灣國內醫學中心與各級醫院的平均醫療費用</strong>為計算基準，每季定期公布最高核退上限。
          </p>
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left border-collapse border-2 border-black text-sm bg-white">
              <thead>
                <tr className="bg-gray-50 border-b-2 border-black">
                  <th className="p-3 border-r-2 border-black font-black">就醫類別</th>
                  <th className="p-3 border-r-2 border-black font-black">單日核退支付上限（約略金額）</th>
                  <th className="p-3 font-black">說明與適用情況</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black">
                <tr>
                  <td className="p-3 border-r-2 border-black font-bold text-gray-900">門診 (Outpatient)</td>
                  <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">約 NT$ 1,000 ~ 1,200 / 次</td>
                  <td className="p-3 text-xs text-gray-700">突發急性高燒、過敏發作、診所拿藥處方。</td>
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="p-3 border-r-2 border-black font-bold text-indigo-900">急診 (Emergency)</td>
                  <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">約 NT$ 3,500 ~ 4,200 / 次</td>
                  <td className="p-3 text-xs text-gray-700">滑雪跌倒外傷送急診、半夜劇烈腹痛吊點滴。</td>
                </tr>
                <tr>
                  <td className="p-3 border-r-2 border-black font-bold text-gray-900">住院 (Inpatient)</td>
                  <td className="p-3 border-r-2 border-black text-xs font-bold text-emerald-700">約 NT$ 6,800 ~ 7,800 / 日</td>
                  <td className="p-3 text-xs text-gray-700">嚴重需留院開刀或觀察治療，按實際住院天數計算。</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <FileText className="w-6 h-6 text-emerald-600" /> 2. 在國外醫院就醫時，務必向院方索取這 3 大文件
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 1. 醫療費用收據正本
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              載明患者英文姓名（必須與護照英文拼音完全一致）、就診日期、幣別與支付總金額的蓋章正本。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 2. 費用明細清單
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              詳細列出診察費、處方藥品品名劑量、檢查檢驗項目（如 X 光、抽血）、處置費用的個別細項明細。
            </p>
          </div>
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <div className="font-bold text-base text-gray-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 3. 診斷證明書
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              由主治醫師開立之英文或中文病歷摘要/診斷證明（載明病名、發病時間與處置內容）。若為非中英文語言（如韓文、泰文），回台需附中文翻譯。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Clock className="w-6 h-6 text-indigo-600" /> 3. 回國申請核退 4 步驟流程
        </h3>
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">1</span>
            <div>
              <p className="font-bold text-gray-900">填寫申請書</p>
              <p className="text-sm text-gray-600 mt-1">
                至衛生福利部中央健康保險署官網下載<strong>「全民健康保險自墊醫療費用核退申請書」</strong>，填寫個人健保卡號、匯款銀行帳戶與就醫經過。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">2</span>
            <div>
              <p className="font-bold text-gray-900">備齊相關證明文件</p>
              <p className="text-sm text-gray-600 mt-1">
                檢附：① 醫療費用收據正本及費用明細、② 診斷證明書、③ 護照影本（含身分頁及該次入出境戳章或電子登機證證明）、④ 存摺封面影本。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">3</span>
            <div>
              <p className="font-bold text-gray-900">送件至健保署分區業務組（掛號郵寄或臨櫃）</p>
              <p className="text-sm text-gray-600 mt-1">
                向<strong>投保單位所在地之健保署分區業務組</strong>（台北、北區、中區、南區、高屏、東區）遞件辦理。
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start p-4 bg-white sketch-border border-2 border-black">
            <span className="font-black text-xl text-white bg-black px-3 py-1 sketch-border">4</span>
            <div>
              <p className="font-bold text-gray-900">審核通過直接匯入指定銀行帳戶</p>
              <p className="text-sm text-gray-600 mt-1">
                健保署通常在 1 ~ 3 個月內完成審核，將核退款項直接撥入存摺，並寄發「核定通知書」。
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 bg-emerald-50 border-2 border-black sketch-border mb-8 text-sm text-gray-800 space-y-2">
          <p className="font-bold text-emerald-900 flex items-center gap-1.5">
            <Sparkles className="w-5 h-5 text-emerald-700" /> 聰明旅人密技：健保 ＋ 商業旅平險「雙重請領全額拿回」！
          </p>
          <p className="leading-relaxed">
            如果在國外急診花了 3 萬台幣，健保核退上限約 4,000 元，剩下的 26,000 差額怎麼辦？<br/>
            <strong>先送健保核退！</strong>健保署審核完成後，會隨函寄發<strong>「醫療費用收據正本核章返還本」</strong>以及<strong>「核定通知書」</strong>。拿到這兩份文件後，即可向你出國前投保的<strong>海外旅行平安險（含海外突發疾病醫療保險）</strong>申請實支實付理賠，商業保險公司會將健保不足的差額全數理賠，達到 100% 零損失完全填補！
          </p>
        </div>
      </>
    )
  }
,
  {
    id: 'nagoya-ghibli-park-complete-guide-2026',
    title: '【2026 名古屋吉卜力公園全攻略】愛知萬博園區門票種類比較（大散步券 Premium vs 普通版）、海外搶票時程、市區磁浮列車交通、5 大園區必玩動線與限定周邊全解密！',
    author: '黑白飛機票特派員',
    readTime: '12 分鐘',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80',
    imageAlt: '日本名古屋愛知萬博紀念公園吉卜力公園綠意與自然建築景觀',
    excerpt: '想去名古屋朝聖宮崎駿的動畫世界？2026 年吉卜力公園「魔女之谷」與「魔法之里」全區開放！本篇整理最新門票預約機制：大散步券 Premium（豪華版）到底值不值得搶？海外搶票時間表、從名古屋站搭乘 Linimo 磁浮列車交通、5 大展區參觀動線與湯婆婆合照、霍爾城堡內部參觀秘訣一次看懂！',
    badge: '2026最新全區開放',
    category: '票券攻略',
    content: (
      <>
        <div className="bg-emerald-50 p-6 sketch-border mb-8 border-2 border-black relative">
          <div className="absolute -top-3 -right-3 bg-black text-white px-3 py-1 text-xs font-bold sketch-border rotate-[-2deg]">
            2026 全新票制解析
          </div>
          <h3 className="font-bold text-lg text-emerald-900 mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-700" /> 走進宮崎駿經典世界：全 5 大園區正式合體開放！
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed">
            位於日本愛知縣長久手市「愛・地球博記念公園」內的<strong>吉卜力公園（Ghibli Park）</strong>，自「魔女之谷」與「魔法公主之里」完工後，全區 5 大園區已 100% 完整合體！與傳統遊樂園不同，這裡沒有雲霄飛車，而是將《神隱少女》、《龍貓》、《霍爾的移動城堡》、《魔女宅急便》等場景極致還原在森林大自然中。但園區採<strong>「完全預約日時指定制」</strong>，現場絕不賣當日票！2026 年改採全新的「大散步券」制度，選錯票種將無法進入霍爾城堡或小月小梅的家，出發前務必詳讀本篇避坑手冊！
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Ticket className="w-6 h-6 text-indigo-600" /> 1. 2026 吉卜力公園全新票種比較表：大散步券 Premium vs 普通版到底差在哪？
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          吉卜力公園目前的售票架構以<strong>「大散步券」</strong>為主軸。很多旅人常被「普通版」與「豪華版 (Premium)」搞混，兩者最大的關鍵在於：<strong>「是否能進入特定建築物內部」</strong>！
        </p>

        <div className="sketch-border p-4 bg-white border-2 border-black mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-3 border-r-2 border-black font-black">票券名稱</th>
                <th className="p-3 border-r-2 border-black font-black">可參觀園區範圍</th>
                <th className="p-3 border-r-2 border-black font-black">可進入之建築內部</th>
                <th className="p-3 border-r-2 border-black font-black">參考票價 (成人平日/假日)</th>
                <th className="p-3 font-black">適合對象與建議</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black">
              <tr className="bg-amber-50/50">
                <td className="p-3 border-r-2 border-black font-bold text-amber-900">
                  大散步券 Premium<br/>
                  <span className="text-xs text-amber-700 font-normal">（豪華版・秒殺款）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs font-bold text-gray-800">
                  全 5 大園區皆可進入：<br/>
                  吉卜力大倉庫、魔女之谷、青春之丘、咚咚森林、魔法公主之里
                </td>
                <td className="p-3 border-r-2 border-black text-xs text-emerald-800 font-bold">
                  ⭕ 全面開放建築內部：<br/>
                  ・霍爾的移動城堡<br/>
                  ・琪琪的歐其諾家<br/>
                  ・心之谷「地球屋」<br/>
                  ・龍貓「小月與小梅之家」
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold text-xs text-gray-900">
                  平日：約 ¥7,300<br/>
                  假日：約 ¥7,800
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  <strong>超級宮崎駿鐵粉必搶！</strong>建築內部的書架、廚房鍋具、抽屜細節才是精華靈魂。每月 10 號開賣 3 分鐘內秒殺！
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">
                  大散步券 Standard<br/>
                  <span className="text-xs text-gray-500 font-normal">（標準版）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-800">
                  全 5 大園區戶外空間：<br/>
                  吉卜力大倉庫（全室內）、魔女之谷、青春之丘、咚咚森林、魔法公主之里
                </td>
                <td className="p-3 border-r-2 border-black text-xs text-red-600 font-bold">
                  ❌ 僅能觀賞建築外觀<br/>
                  （不可進入霍爾城堡、小月小梅家、地球屋內部）
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold text-xs text-gray-900">
                  平日：約 ¥3,300<br/>
                  假日：約 ¥3,800
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  適合想重點看「吉卜力大倉庫」、拍拍戶外大城堡與園區氛圍的旅人。搶不到 Premium 時的第一替代首選！
                </td>
              </tr>
              <tr>
                <td className="p-3 border-r-2 border-black font-bold text-gray-900">
                  散步券 (Light)<br/>
                  <span className="text-xs text-gray-500 font-normal">（戶外漫步券）</span>
                </td>
                <td className="p-3 border-r-2 border-black text-xs text-gray-800">
                  僅 4 大戶外園區<br/>
                  （<strong>不包含</strong>「吉卜力大倉庫」）
                </td>
                <td className="p-3 border-r-2 border-black text-xs text-red-600">
                  ❌ 不能進建築物
                </td>
                <td className="p-3 border-r-2 border-black font-mono font-bold text-xs text-gray-900">
                  平日：約 ¥1,500 ~ ¥2,000
                </td>
                <td className="p-3 text-xs text-gray-700 leading-relaxed">
                  不推薦第一次造訪者！大倉庫是整個吉卜力公園的核心，少了它會留下極大遺憾。
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <CalendarDays className="w-6 h-6 text-emerald-600" /> 2. 海外旅客搶票時程與 3 大購票管道實測
        </h3>
        
        <div className="space-y-4 mb-8">
          <div className="sketch-border p-5 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-600" /> 搶票黃金時間軸（請設好行事曆鬧鐘！）
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              吉卜力公園採<strong>提前 2 個月預約制</strong>，統一於<strong>每個月的 10 日日本時間 14:00（台灣時間 13:00）</strong>準時開賣接下來兩個月的門票：
            </p>
            <div className="bg-gray-50 p-3 sketch-border border border-black text-xs font-mono text-gray-800 space-y-1">
              <p>📅 <strong>範例 1</strong>：預計 4 月份入園 ➔ <strong>2 月 10 日 13:00 (台灣時間)</strong> 準時開搶！</p>
              <p>📅 <strong>範例 2</strong>：預計暑假 7 月入園 ➔ <strong>5 月 10 日 13:00 (台灣時間)</strong> 準時開搶！</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="sketch-border p-4 bg-white border-2 border-black">
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 sketch-border">管道 1（強烈推薦）</span>
              <h5 className="font-bold text-base text-gray-900 mt-2 mb-1">KKday / Klook 海外專區</h5>
              <p className="text-xs text-gray-600 leading-relaxed">
                全繁體中文介面、支援台灣信用卡，不需要日本電話簡訊認證。雖然名額有限，但購票流暢度與取票憑證（QR Code）最穩定方便！
              </p>
            </div>
            <div className="sketch-border p-4 bg-white border-2 border-black">
              <span className="text-xs bg-blue-100 text-blue-800 font-bold px-2 py-0.5 sketch-border">管道 2（官方管道）</span>
              <h5 className="font-bold text-base text-gray-900 mt-2 mb-1">Lawson Ticket 國際版</h5>
              <p className="text-xs text-gray-600 leading-relaxed">
                官方專為海外旅客開設的英文版售票網頁（Ghibli Park Official International Ticket）。開賣當天需排隊進虛擬等候室，支援海外 VISA / Master 信用卡扣款。
              </p>
            </div>
            <div className="sketch-border p-4 bg-white border-2 border-black">
              <span className="text-xs bg-red-100 text-red-800 font-bold px-2 py-0.5 sketch-border">管道 3（極不推薦）</span>
              <h5 className="font-bold text-base text-gray-900 mt-2 mb-1">Boo-Woo 日本境內官網</h5>
              <p className="text-xs text-gray-600 leading-relaxed">
                日本境內專用售票系統，需要註冊日本帳號並強制進行<strong>「日本手機門號 SMS / 語音驗證」</strong>，台灣手機號碼無法通過，海外旅客請直接跳過！
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Train className="w-6 h-6 text-blue-600" /> 3. 名古屋市區前往吉卜力公園：2 大直達交通路線避坑
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          吉卜力公園位於名古屋近郊長久手市的「愛・地球博記念公園」內。從名古屋車站出發，主要有以下兩種方式：
        </p>

        <div className="space-y-4 mb-8">
          <div className="p-4 bg-white sketch-border border-2 border-black">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-black text-white font-black text-xs px-2 py-1 sketch-border">方案 A（最推薦）</span>
              <span className="font-bold text-base text-gray-900">地下鐵東山線 ＋ 日本唯一磁浮列車「Linimo」</span>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed mb-3">
              班次最密集、最不容易受路面塞車影響的經典搭法，全程可使用 iPhone Apple Pay Suica / ICOCA 感應進出站！
            </p>
            <div className="grid md:grid-cols-3 gap-2 text-xs font-bold text-gray-800">
              <div className="bg-gray-50 p-2.5 sketch-border border border-black">
                ① 名古屋站搭乘<strong>地下鐵東山線（黃線）</strong>往「藤之丘」方向 ➔ 終點「藤之丘站（藤が丘）」下車（車程約 28 分鐘，車資 ¥310）。
              </div>
              <div className="bg-gray-50 p-2.5 sketch-border border border-black">
                ② 依指標站內轉乘<strong>東部丘陵線磁浮列車 Linimo（リニモ）</strong>往八草方向（車程約 13 分鐘，車資 ¥360）。
              </div>
              <div className="bg-gray-50 p-2.5 sketch-border border border-black">
                ③ 在<strong>「愛・地球博記念公園站」</strong>下車出站，出站即是公園北口與電梯塔，步行 2 分鐘直達園區入口！
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2 font-mono">
              ⏱️ 總車程：約 45 ~ 50 分鐘 ｜ 單程總車資：¥670 ｜ 轉乘銜接非常順暢。
            </p>
          </div>

          <div className="p-4 bg-white sketch-border border-2 border-black">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-gray-200 text-gray-800 font-black text-xs px-2 py-1 sketch-border">方案 B</span>
              <span className="font-bold text-base text-gray-900">名鐵巴士中心直達高速巴士</span>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              從名古屋車站旁的「名鐵巴士中心」3 樓 4 號乘車處出發，有直達愛・地球博記念公園的巴士（平日約 1 小時 1 班、假日班次較多），單程約 40~50 分鐘（票價 ¥1,000）。適合帶長輩或不想轉車的人，但要注意上下班尖峰時間公路可能塞車，請預留充裕時間。
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Map className="w-6 h-6 text-purple-600" /> 4. 全 5 大園區精華導覽與必拍必吃地圖
        </h3>

        <div className="space-y-4 mb-8">
          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-indigo-950 mb-1 flex items-center gap-2">
              <Building className="w-5 h-5 text-indigo-600" /> 1. 吉卜力大倉庫（全室內・核心必逛大本營）
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed mb-2">
              整個吉卜力公園最精華、最殺底片的室內大展館，建議預留至少 2.5 ~ 3 小時！
            </p>
            <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
              <li><strong>名場面展覽（排隊大魔王）</strong>：與《神隱少女》無臉男坐在紅色電車車廂內拍經典合照（一開園就衝，否則下午需排隊 40 分鐘以上）。</li>
              <li><strong>湯婆婆的假設執勤室</strong>：極致奢華的辦公室，桌上堆滿契約書與漫天飛舞的紙片，眼神霸氣逼人。</li>
              <li><strong>獵戶座影像展示室</strong>：播放吉卜力工作室專門為三鷹之森與萬博製作的獨家短篇動畫（每次造訪隨機輪播，憑票根免費觀看一次）。</li>
              <li><strong>大陸橫斷飛行 Café</strong>：提供各國特色長棍三明治與印有紅豬圖樣的披薩，風味極佳！</li>
            </ul>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-purple-950 mb-1 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" /> 2. 魔女之谷（最新開放・歐風夢幻之鄉）
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed mb-2">
              2024年壓軸全面開放的最大戶外區域，完美重現《霍爾的移動城堡》、《魔女宅急便》與《安雅與魔女》：
            </p>
            <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
              <li><strong>霍爾的移動城堡</strong>：高達 16 公尺、每小時會定時噴氣並機關轉動的巨大鋼鐵城堡！持 Premium 票可進入客廳壁爐看卡西法、霍爾凌亂華麗的臥室與浴室。</li>
              <li><strong>Guchokipanya 麵包店</strong>：《魔女宅急便》琪琪與黑貓吉吉寄宿的麵包店，二樓是琪琪的小房間（需 Premium），一樓真實販售剛出爐的香脆牛角與可頌！</li>
              <li><strong>旋轉木馬與飛行機遊樂設施</strong>：融入吉卜力交通工具意象打造的旋轉木馬，大人小孩都能搭乘。</li>
            </ul>
          </div>

          <div className="sketch-border p-4 bg-white border-2 border-black">
            <h4 className="font-bold text-base text-emerald-950 mb-1 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-emerald-600" /> 3. 咚咚森林（《龍貓》的世界）
            </h4>
            <p className="text-xs text-gray-700 leading-relaxed">
              隱身在公園後方山林中，完美複製了昭和時代草壁一家的<strong>「小月與小梅之家」</strong>。持 Premium 票走進屋內，不管是拉開廚房碗櫥、用手搖水井汲水、或是抬頭看二樓灰塵精靈掉下來的樓梯口，100% 擬真程度令人起雞皮疙瘩！後方山頂還有木造龍貓大遊具可供兒童穿梭。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="sketch-border p-4 bg-white border-2 border-black">
              <h4 className="font-bold text-base text-amber-950 mb-1 flex items-center gap-2">
                <Utensils className="w-5 h-5 text-amber-600" /> 4. 魔法公主之里
              </h4>
              <p className="text-xs text-gray-700 leading-relaxed">
                以室町時代達達拉城 (Tatara) 鐵工廠為藍本，戶外矗立著巨型乙事主滑梯與邪魔神滑梯。此處最受歡迎的是「五平餅炭火燒烤體驗」（需現場購票體驗），自己動手刷味噌醬烤香噴噴的傳統點心！
              </p>
            </div>
            <div className="sketch-border p-4 bg-white border-2 border-black">
              <h4 className="font-bold text-base text-sky-950 mb-1 flex items-center gap-2">
                <Compass className="w-5 h-5 text-sky-600" /> 5. 青春之丘
              </h4>
              <p className="text-xs text-gray-700 leading-relaxed">
                位於電梯塔旁的開闊小丘，佇立著《心之谷》天澤聖司爺爺經營的古董樂器工坊<strong>「地球屋」</strong>。紅色陽台可俯瞰整個公園綠地，旁邊還有精緻微縮的《貓的報恩》「貓事務所」，貓男爵就在裡面優雅喝茶！
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-8 mb-4 inline-flex items-center gap-2 sketch-border px-4 py-1.5 bg-gray-100">
          <Backpack className="w-6 h-6 text-emerald-600" /> 5. 一日遊黃金攻略動線與伴手禮避坑秘技
        </h3>

        <div className="space-y-4 mb-8">
          <div className="p-4 bg-white sketch-border border-2 border-black">
            <h4 className="font-bold text-sm text-gray-900 mb-2">⏱️ 特派員推薦「不繞路極速動線」：</h4>
            <div className="space-y-2 text-xs text-gray-700 leading-relaxed">
              <p>❶ <strong>09:20 抵達</strong>：搭 Linimo 抵達愛・地球博記念公園站，走過電梯塔在入口拍照。</p>
              <p>❷ <strong>10:00 第一梯次入園「吉卜力大倉庫」</strong>：大倉庫必須指定時間入場，<strong>強烈建議選 10:00 梯次</strong>！進去先直衝無臉男合照與紀念品店，避開午後大排長龍的人潮。</p>
              <p>❸ <strong>12:45 前往「魔女之谷」</strong>：參觀霍爾城堡與琪琪麵包店，順便在園區享用午餐輕食。</p>
              <p>❹ <strong>14:30 搭乘園區免費接駁巴士前往「咚咚森林」</strong>：各區步行距離長達 15~20 分鐘，善用園區林間巴士可省下大量腿力！</p>
              <p>❺ <strong>16:00 順路參觀「魔法公主之里」與「青春之丘」</strong>：黃昏時分的青春之丘光線最柔美，拍完即可悠閒步出園區搭車回名古屋市區吃手羽先拉麵！</p>
            </div>
          </div>

          <div className="p-4 bg-yellow-50 border-2 border-black sketch-border text-xs text-gray-800 space-y-1.5">
            <p className="font-bold text-yellow-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-yellow-700" /> 紀念品血拚避雷守則：
            </p>
            <p className="leading-relaxed">
              大倉庫內的「冒險飛行團」紀念品店是全園區商品最齊全的地方，但<strong>部分熱門商品（如：湯婆婆假髮抱枕、魔女之谷限定卡西法平底鍋、霍爾綠寶石耳環）每人皆有限購規定</strong>！且下午 14:00 後結帳櫃台通常大排長龍，建議看到喜歡的直接放籃子，結帳後可先寄放在入口處的投幣式置物櫃（大件行李也可寄放於北口案內所），輕鬆暢遊全園！
            </p>
          </div>
        </div>
      </>
    )
  }

];
