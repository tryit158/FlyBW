import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { useState, useMemo } from 'react';
import { articlesData, AffiliateFooter } from '../data/articles';
import dailyPrices from '../data/dailyPrices.json';
import { 
  Sparkles, 
  Copy, 
  Check, 
  ShieldCheck, 
  Share2, 
  Calendar, 
  AlertCircle,
  HelpCircle,
  Plane,
  ArrowRight,
  BookOpen
} from 'lucide-react';

const TOPIC_KEYWORDS = [
  '韓國', '首爾', '釜山', '日本', '東京', '大阪', '京都',
  '北海道', '沖繩', '福岡', '九州', '名古屋', '行李',
  '退稅', '網卡', 'eSIM', '刷卡', '訂房', '餐廳', '跨年', '廉航'
];

export default function ArticleDetail() {
  const { id } = useParams<{ id: string }>();
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  const article = articlesData.find(a => a.id === id);

  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  const cleanTitle = article.title.replace(/<[^>]+>/g, '');
  const url = `https://flybw.qzz.io/articles/${article.id}/`;
  const currentDate = new Date().toISOString().split('T')[0];

  // 複製引用文字功能
  const handleCopyCitation = (format: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFormat(format);
    setTimeout(() => setCopiedFormat(null), 2500);
  };

  // 依據文章主題挑選最相關的 2 條即時機票甜甜價 + 飯店/港澳分潤
  const CITY_GO_MAP: Record<string, string> = {
    '東京': '/go/tokyo',
    '大阪': '/go/osaka',
    '首爾': '/go/seoul',
    '釜山': '/go/busan'
  };

  const contextOffer = useMemo(() => {
    const text = `${article.id} ${cleanTitle}`;
    const isKorea = /韓國|首爾|釜山|korea|seoul|busan|olive|wowpass/i.test(text);
    const isKansai = /大阪|京都|關西|環球|osaka|kyoto|kansai|usj/i.test(text);
    const isLuggageDelivery = /寄放行李|宅急便|置物櫃|airporter|ecbo|yamato|luggage-storage/i.test(text);
    const isHaruka = /haruka|關西機場|關空|kix|icoca/i.test(text);
    const isShibuya = /shibuya-sky|shibuya|澀谷|渋谷/i.test(text);
    const isTaxi = /taxi|計程車|叫車|uber|go-app/i.test(text);
    const isArex = /arex|incheon|仁川機場/i.test(text);
    const isWinter = /冬天|防寒|滑雪|雪地|冰爪|winter|ski|snow/i.test(text);
    const isOnsen = /溫泉|錢湯|泡湯|湯屋|刺青|onsen|sento/i.test(text);
    const isHairIron = /離子夾|電捲棒|吹風機|電壓|hair-iron|voltage/i.test(text);
    const isShopping = /藥妝|退稅|電器|海關|行李|超市|百元|3coins|防寒|滑雪|打包|手提|託運|超重|7kg|行動電源|充電|鋰電池|drugstore|tax-free|customs|baggage|appliances|supermarket|100yen|winter|ski|packing|carry-on|powerbank/i.test(text);
    const isHotel = /訂房|飯店|住宿|hotel/i.test(text);
    const isDrive = /自駕|租車|etc|car-rental|self-drive/i.test(text);
    const isTicket = /箱根|鎌倉|輕井澤|迪士尼|環球|吉卜力|周遊券|新幹線|hakone|kamakura|karuizawa|disney|usj|ghibli|haruka|icoca|pass/i.test(text);
    const isEsim = /esim|網卡|上網|sim|wifi/i.test(text);
    const isTour = /親子|滑雪|賞櫻|北海道|九州|沖繩|富國島|長輩|family|ski|sakura|hokkaido|kyushu|okinawa|phu-quoc/i.test(text);

    if (isKorea) {
      return {
        isLuggageDelivery,
        isHaruka,
        isShibuya,
        isTaxi,
        isArex,
        isWinter,
        isOnsen,
        isHairIron,
        isShopping,
        isHotel,
        isDrive,
        isTicket,
        isEsim,
        isTour,
        hotelLink: '/go/hotel-seoul',
        hotelLabel: 'Trip.com 首爾住宿',
        hkFlightLink: '/go/hk-seoul',
        hkFlightLabel: '🇭🇰 香港出發首爾特價',
        esimLink: '/go/esim',
        esimLabel: 'JOYTEL 韓國/日韓 eSIM'
      };
    }
    if (isKansai) {
      return {
        isLuggageDelivery,
        isHaruka,
        isShibuya,
        isTaxi,
        isArex,
        isWinter,
        isOnsen,
        isHairIron,
        isShopping,
        isHotel,
        isDrive,
        isTicket,
        isEsim,
        isTour,
        hotelLink: '/go/hotel-osaka',
        hotelLabel: 'Trip.com 大阪/京都飯店',
        hkFlightLink: '/go/hk-osaka',
        hkFlightLabel: '🇭🇰 香港出發大阪特價',
        esimLink: '/go/esim-jp',
        esimLabel: 'JOYTEL 日本吃到飽 eSIM'
      };
    }
    return {
      isLuggageDelivery,
      isHaruka,
      isShibuya,
      isTaxi,
      isArex,
      isWinter,
      isOnsen,
      isHairIron,
      isShopping,
      isHotel,
      isDrive,
      isTicket,
      isEsim,
      isTour,
      hotelLink: '/go/hotel-tokyo',
      hotelLabel: 'Trip.com 東京住宿',
      hkFlightLink: '/go/hk-tokyo',
      hkFlightLabel: '🇭🇰 香港出發東京特價',
      esimLink: '/go/esim-jp',
      esimLabel: 'JOYTEL 日本吃到飽 eSIM'
    };
  }, [article.id, cleanTitle]);

  const relevantDeals = useMemo(() => {
    const text = `${article.id} ${cleanTitle}`;
    const isKorea = /韓國|首爾|釜山|korea|seoul|busan|olive|wowpass/i.test(text);
    const isKansai = /大阪|京都|關西|環球|osaka|kyoto|kansai|usj/i.test(text);
    const isJapan = /日本|東京|北海道|沖繩|福岡|名古屋|九州|japan|tokyo|hokkaido|okinawa/i.test(text);

    const findCity = (city: string) => dailyPrices.destinations.find(d => d.city === city);

    if (isKorea) {
      return [findCity('首爾'), findCity('釜山')].filter(Boolean);
    }
    if (isKansai) {
      return [findCity('大阪'), findCity('東京')].filter(Boolean);
    }
    if (isJapan) {
      return [findCity('東京'), findCity('大阪')].filter(Boolean);
    }
    return [findCity('東京'), findCity('釜山')].filter(Boolean);
  }, [article.id, cleanTitle]);

  // 依據關鍵字與分類挑選最相關的 3 篇延伸閱讀
  const relatedArticles = useMemo(() => {
    const currentText = `${article.id} ${cleanTitle}`;
    const matchedKeywords = TOPIC_KEYWORDS.filter(kw => currentText.includes(kw));

    return articlesData
      .filter(a => a.id !== article.id)
      .map(a => {
        const targetText = `${a.id} ${a.title}`;
        let score = a.category === article.category ? 2 : 0;
        for (const kw of matchedKeywords) {
          if (targetText.includes(kw)) score += 3;
        }
        return { article: a, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(item => item.article);
  }, [article.id, article.category, cleanTitle]);

  // 生成好讀分享短文
  const shareText = `✈️ 推薦這篇實用自由行攻略：【${cleanTitle}】\n\n💡 精華重點：${article.excerpt.slice(0, 110)}...\n\n👉 完整圖解實測好讀版：\n${url}\n（分享自 黑白飛 Fly B&W）`;

  // 強化版結構化資料 (Schema.org JSON-LD Graph) 包含 Article, BreadcrumbList, WebPage
  const structuredDataGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        "isPartOf": {
          "@type": "WebPage",
          "@id": url
        },
        "headline": cleanTitle,
        "description": article.excerpt,
        "image": [article.image],
        "author": {
          "@type": "Person",
          "name": article.author,
          "jobTitle": "旅遊情報專欄作家",
          "url": "https://flybw.qzz.io/about"
        },
        "publisher": {
          "@type": "Organization",
          "name": "黑白飛 Fly B&W",
          "url": "https://flybw.qzz.io",
          "logo": {
            "@type": "ImageObject",
            "url": "https://flybw.qzz.io/favicon.svg"
          }
        },
        "datePublished": "2026-09-15T08:00:00+08:00",
        "dateModified": `${currentDate}T09:00:00+08:00`,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": url
        },
        "inLanguage": "zh-TW",
        "articleSection": article.category,
        "isAccessibleForFree": "true",
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": [".article-headline", ".markdown-body"]
        },
        "citation": url
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "首頁",
            "item": "https://flybw.qzz.io/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "專欄文章",
            "item": "https://flybw.qzz.io/articles"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": cleanTitle,
            "item": url
          }
        ]
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>{cleanTitle} | 黑白飛 Fly B&W</title>
        <meta name="description" content={article.excerpt} />
        <link rel="canonical" href={url} />
        <meta name="author" content={article.author} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

        {/* Open Graph Tags */}
        <meta property="og:title" content={`${cleanTitle} | 黑白飛 Fly B&W`} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={article.image} />
        <meta property="og:site_name" content="黑白飛 Fly B&W" />
        <meta property="article:published_time" content="2026-09-15T08:00:00+08:00" />
        <meta property="article:modified_time" content={`${currentDate}T09:00:00+08:00`} />
        <meta property="article:author" content={article.author} />
        <meta property="article:section" content={article.category} />

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${cleanTitle} | 黑白飛 Fly B&W`} />
        <meta name="twitter:description" content={article.excerpt} />
        <meta name="twitter:image" content={article.image} />

        {/* 強化版結構化資料 (Schema.org JSON-LD Graph) */}
        <script type="application/ld+json">
          {JSON.stringify(structuredDataGraph)}
        </script>
      </Helmet>

      <motion.article 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sketch-border bg-white p-6 md:p-12 max-w-4xl mx-auto relative animate-in fade-in"
      >
        <Link 
          to="/articles"
          className="absolute -top-5 left-4 md:left-8 sketch-border bg-white px-4 py-1 font-bold text-sm hover:bg-gray-100 transition-colors flex items-center gap-2 z-10"
        >
          &larr; 返回文章列表
        </Link>

        {/* Breadcrumb - 麵包屑導覽 */}
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-500 font-bold hidden md:block mt-8">
          <ol className="flex items-center space-x-2">
            <li>
              <Link to="/" className="hover:text-black">首頁</Link>
            </li>
            <li>/</li>
            <li>
              <Link to="/articles" className="hover:text-black">專欄文章</Link>
            </li>
            <li>/</li>
            <li>
              <Link to={`/articles?category=${encodeURIComponent(article.category)}`} className="hover:text-black">
                {article.category}
              </Link>
            </li>
            <li>/</li>
            <li aria-current="page" className="text-black overflow-hidden text-ellipsis whitespace-nowrap max-w-[220px]" title={cleanTitle}>
              {cleanTitle}
            </li>
          </ol>
        </nav>

        <header className="mb-8 border-b-2 border-dashed border-gray-300 pb-6 text-center mt-4 md:mt-0">
          <h1 
            className="article-headline text-2xl md:text-4xl font-black leading-snug mb-4 tracking-tight" 
            dangerouslySetInnerHTML={{ __html: article.title }}
          ></h1>

          <div className="flex items-center justify-center gap-4 text-sm font-bold text-gray-600 flex-wrap">
            <span className="bg-gray-100 px-3 py-1 sketch-border text-black">{article.category}</span>
            <span className="inline-flex items-center gap-1">
              <span className="text-gray-400">作者：</span>{article.author}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gray-500" /> 2026 最新修訂
            </span>
            <span>•</span>
            <span>閱讀時間：{article.readTime}</span>
          </div>

          {/* 讀者分享推薦按鈕 */}
          <div className="flex justify-center items-center gap-2 mt-4">
            <button
              onClick={() => handleCopyCitation('share', shareText)}
              className="bg-indigo-50 hover:bg-indigo-100 text-indigo-950 border-2 border-black sketch-border px-4 py-1.5 text-xs font-black flex items-center gap-2 transition-all shadow-xs cursor-pointer"
              title="複製這篇攻略的好讀推薦摘要給朋友或社群"
            >
              <Share2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>{copiedFormat === 'share' ? '✅ 已複製推薦摘要與文章連結！' : '📤 分享此攻略給旅伴'}</span>
            </button>
          </div>
        </header>

        {/* 文章首圖 */}
        <div className="mb-6 relative">
          {article.badge && (
            <div className="absolute -top-3 -right-3 bg-black text-white font-bold px-4 py-2 sketch-border rotate-[5deg] z-10 shadow-sm text-sm">
              {article.badge}
            </div>
          )}
          <img 
            src={article.image} 
            alt={article.imageAlt} 
            referrerPolicy="no-referrer"
            className="w-full h-auto max-h-[500px] object-cover sketch-border shadow-md grayscale"
          />
        </div>

        {/* 情境化行前小提示條 (非侵入式單行高轉換入口) */}
        <div className="mb-8 px-4 py-2.5 sketch-border bg-amber-50/60 border border-black flex flex-wrap items-center justify-between gap-2 text-xs">
          {contextOffer.isEsim ? (
            <>
              <span className="font-bold text-gray-800">
                📶 免換卡掃 QR Code 落地即上網！JOYTEL 日韓高速吃到飽特價中：
              </span>
              <a href={contextOffer.esimLink} target="_blank" rel="noopener noreferrer" className="font-black underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black">
                立即選購 JOYTEL eSIM →
              </a>
            </>
          ) : contextOffer.isDrive ? (
            <>
              <span className="font-bold text-gray-800">
                🚗 日本自駕必備比價（含雪胎 / ETC 免排隊方案）：
              </span>
              <div className="flex items-center gap-3 font-black">
                <a href="/go/tocoo" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-rose-800 hover:text-black">
                  TOCOO! 日本租車早鳥 →
                </a>
                <a href={contextOffer.esimLink} target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black">
                  導航吃到飽 eSIM →
                </a>
              </div>
            </>
          ) : contextOffer.isLuggageDelivery ? (
            <>
              <span className="font-bold text-gray-800">
                🧳 寄行李怕刮傷／想直接機場配送？行前先備齊：
              </span>
              <div className="flex items-center gap-3 font-black flex-wrap">
                <a href="/go/klook-luggage" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-orange-700 hover:text-black">
                  Klook 行李當日配送預訂 →
                </a>
                <a href="/go/luggage" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-amber-900 hover:text-black">
                  行李防塵套・電子秤 (蝦皮) →
                </a>
                <a href="/go/agoda" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black">
                  Agoda 飯店比價 →
                </a>
                <a href={contextOffer.esimLink} target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black">
                  吃到飽 eSIM →
                </a>
              </div>
            </>
          ) : contextOffer.isHotel ? (
            <>
              <span className="font-bold text-gray-800">
                🏨 看完房型避坑後直接雙平台比價：
              </span>
              <div className="flex items-center gap-3 font-black">
                <a href="/go/agoda" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black">
                  Agoda 訂房優惠 →
                </a>
                <a href={contextOffer.hotelLink} target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-emerald-800 hover:text-black">
                  {contextOffer.hotelLabel} →
                </a>
              </div>
            </>
          ) : contextOffer.isTicket ? (
            <>
              <span className="font-bold text-gray-800">
                🎟️ 提前線上買好交通周遊券／景點門票免現場排隊：
              </span>
              <div className="flex items-center gap-3 font-black flex-wrap">
                <a href={contextOffer.isArex ? '/go/klook-arex' : contextOffer.isShibuya ? '/go/klook-shibuya' : contextOffer.isHaruka ? '/go/klook-haruka' : '/go/klook'} target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-orange-700 hover:text-black">
                  {contextOffer.isArex ? 'Klook 仁川 AREX 直達車票 →' : contextOffer.isShibuya ? 'Klook SHIBUYA SKY 門票預訂 →' : contextOffer.isHaruka ? 'Klook 關西 HARUKA 特快車票 →' : 'Klook 票券優惠 →'}
                </a>
                {contextOffer.isArex && (
                  <a href="/go/klook-wowpass" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black">
                    Klook WOWPASS 機場領取 →
                  </a>
                )}
                <a href={contextOffer.esimLink} target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black">
                  吃到飽 eSIM →
                </a>
              </div>
            </>
          ) : contextOffer.isHairIron ? (
            <>
              <span className="font-bold text-gray-800">
                🔌 怕無線離子夾在機場被沒收？出國用雙電壓有線款最安全：
              </span>
              <div className="flex items-center gap-3 font-black flex-wrap">
                <a href="/go/hair-iron-gear" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-amber-900 hover:text-black">
                  雙電壓有線離子夾・防燙收納袋 (蝦皮) →
                </a>
                <a href={contextOffer.esimLink} target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black">
                  吃到飽 eSIM →
                </a>
              </div>
            </>
          ) : contextOffer.isOnsen ? (
            <>
              <span className="font-bold text-gray-800">
                ♨️ 準備去日本泡溫泉／錢湯？防水遮蓋貼與泡湯裝備先備好：
              </span>
              <div className="flex items-center gap-3 font-black flex-wrap">
                <a href="/go/onsen-gear" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-amber-900 hover:text-black">
                  泡湯防水遮蓋貼・收納裝備 (蝦皮) →
                </a>
                <a href="/go/klook" target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-orange-800 hover:text-black">
                  Klook 日歸溫泉門票 →
                </a>
              </div>
            </>
          ) : contextOffer.isShopping ? (
            <>
              <span className="font-bold text-gray-800">
                🧳 怕掃貨超重被罰錢或防寒裝備還沒買齊？行前先備好：
              </span>
              <div className="flex items-center gap-3 font-black flex-wrap">
                <a href={contextOffer.isWinter ? '/go/winter-gear' : '/go/luggage'} target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-amber-900 hover:text-black">
                  {contextOffer.isWinter ? '雪地防滑鞋套・壓縮袋・防寒裝備 (蝦皮) →' : '行李箱防塵套・壓縮袋・電子秤 (蝦皮) →'}
                </a>
                <a href={contextOffer.esimLink} target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-blue-800 hover:text-black">
                  吃到飽 eSIM →
                </a>
              </div>
            </>
          ) : relevantDeals[0] ? (
            <>
              <span className="font-bold text-gray-800">
                ✈️ 今日實測含稅甜價：台北 ⇄ {relevantDeals[0].city} <strong className="font-mono text-black">NT$ {relevantDeals[0].price.toLocaleString()}</strong> 起
              </span>
              <div className="flex items-center gap-3 font-black">
                <a href={CITY_GO_MAP[relevantDeals[0].city] || relevantDeals[0].link} target="_blank" rel="noopener noreferrer" className="underline decoration-wavy underline-offset-4 text-indigo-800 hover:text-black">
                  即時查低價 →
                </a>
                <a href={contextOffer.hkFlightLink} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black underline underline-offset-4">
                  {contextOffer.hkFlightLabel}
                </a>
              </div>
            </>
          ) : null}
        </div>

        {/* 文章正文 */}
        <div className="space-y-6 text-lg leading-relaxed text-gray-800 markdown-body">
          {article.content}
        </div>

        {/* 延伸閱讀：相關攻略推薦（緊接正文，拉高站內互轉） */}
        {relatedArticles.length > 0 && (
          <section aria-label="相關攻略推薦" className="mt-10 pt-8 border-t-2 border-black border-dashed space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg md:text-xl font-black flex items-center gap-2 text-gray-900">
                <BookOpen className="w-5 h-5 text-indigo-600" /> 旅伴都在看：相關避坑推薦
              </h3>
              <Link to="/articles" className="text-xs font-bold underline underline-offset-4 hover:text-indigo-700">
                看全部 {articlesData.length} 篇 →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedArticles.map((rel) => {
                const relTitle = rel.title.replace(/<[^>]+>/g, '');
                return (
                  <Link
                    key={rel.id}
                    to={`/articles/${rel.id}`}
                    className="sketch-border bg-white hover:bg-gray-50 transition-colors overflow-hidden flex flex-col group"
                  >
                    <div className="aspect-video w-full overflow-hidden border-b-2 border-black bg-gray-100">
                      <img
                        src={rel.image}
                        alt={rel.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3.5 flex flex-col flex-grow justify-between gap-2">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5 text-[11px] font-bold text-gray-500">
                          <span className="bg-gray-100 text-black px-2 py-0.5 sketch-border">{rel.category}</span>
                          <span>{rel.readTime}</span>
                        </div>
                        <h4 className="font-bold text-sm leading-snug text-gray-900 line-clamp-2 group-hover:underline">
                          {relTitle}
                        </h4>
                      </div>
                      <span className="text-xs font-black text-indigo-700 inline-flex items-center gap-1">
                        閱讀攻略 <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* 即時含稅甜甜價機票小卡 + AI 行程規劃入口 */}
        <section
          aria-label="即時機票優惠與行程規劃"
          className="mt-12 p-5 md:p-6 sketch-border bg-white border-2 border-black shadow-[4px_4px_0px_0px_#000] space-y-4"
        >
          <div className="flex items-center justify-between flex-wrap gap-2 border-b-2 border-dashed border-gray-200 pb-3">
            <div className="flex items-center gap-2">
              <Plane className="w-5 h-5 text-black" />
              <h3 className="font-black text-base md:text-lg text-gray-900">
                今日即時含稅甜甜價（實測可開票）
              </h3>
            </div>
            <span className="text-[11px] font-bold bg-emerald-100 text-emerald-900 px-2.5 py-0.5 sketch-border">
              基準日：{dailyPrices.lastUpdated}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {relevantDeals.map((deal) => deal && (
              <a
                key={deal.city}
                href={CITY_GO_MAP[deal.city] || deal.link}
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-border p-3.5 bg-amber-50/40 hover:bg-amber-100/70 transition-colors flex items-center justify-between gap-3 group"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-base text-gray-900">台北 ⇄ {deal.city}</span>
                    <span className="text-[10px] font-bold bg-black text-white px-1.5 py-0.5 sketch-border">
                      {deal.status}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 mt-0.5">來回全額含稅最低起</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-black text-lg font-mono text-gray-900">
                    NT$ {deal.price.toLocaleString()}
                  </div>
                  <span className="text-xs font-bold inline-flex items-center gap-1 underline decoration-wavy underline-offset-4 group-hover:text-indigo-700">
                    立即查低價 <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1 text-xs">
            <a
              href={contextOffer.hotelLink}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-border px-3 py-2 bg-emerald-50/60 hover:bg-emerald-100/80 transition-colors flex items-center justify-between font-bold text-emerald-950"
            >
              <span>🏨 {contextOffer.hotelLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
            <a
              href="/go/agoda"
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-border px-3 py-2 bg-blue-50/60 hover:bg-blue-100/80 transition-colors flex items-center justify-between font-bold text-blue-950"
            >
              <span>🛏️ Agoda 訂房比價</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
            {contextOffer.isDrive ? (
              <a
                href="/go/tocoo"
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-border px-3 py-2 bg-rose-50/60 hover:bg-rose-100/80 transition-colors flex items-center justify-between font-bold text-rose-950"
              >
                <span>🚗 TOCOO! 日本租車</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            ) : contextOffer.isTour ? (
              <a
                href="/go/lion"
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-border px-3 py-2 bg-amber-50/80 hover:bg-amber-100 transition-colors flex items-center justify-between font-bold text-amber-950"
              >
                <span>🦁 雄獅機加酒/跟團</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            ) : (
              <a
                href={contextOffer.isArex ? '/go/klook-arex' : contextOffer.isLuggageDelivery ? '/go/klook-luggage' : contextOffer.isShibuya ? '/go/klook-shibuya' : contextOffer.isHaruka ? '/go/klook-haruka' : contextOffer.isTaxi ? '/go/klook-transfer' : '/go/klook'}
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-border px-3 py-2 bg-orange-50/60 hover:bg-orange-100/80 transition-colors flex items-center justify-between font-bold text-orange-950"
              >
                <span>{contextOffer.isArex ? '🚄 Klook 仁川 AREX 直達車' : contextOffer.isLuggageDelivery ? '🧳 Klook 行李當日配送' : contextOffer.isShibuya ? '🌆 Klook SHIBUYA SKY 門票' : contextOffer.isHaruka ? '🚄 Klook 關西 HARUKA 車票' : contextOffer.isTaxi ? '🚐 Klook 機場專車接送' : '🎟️ Klook 票券/周遊券'}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            )}
            <a
              href={contextOffer.hkFlightLink}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-border px-3 py-2 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between font-bold text-gray-800"
            >
              <span>{contextOffer.hkFlightLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
            <Link
              to="/#observatory"
              className="font-bold text-gray-700 hover:text-black underline underline-offset-4"
            >
              📊 查看全站 4 大航線即時觀測儀 →
            </Link>
            <Link
              to="/itinerary-planner"
              className="inline-flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-950 font-black px-3 py-1.5 sketch-border border border-black transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> 30 秒 AI 免費排日韓行程 →
            </Link>
          </div>
        </section>

        {/* 行前守護清單 */}
        <div className="mt-10 pt-8 border-t-2 border-black border-dashed">
          <AffiliateFooter />
        </div>

        {/* 文末極簡手帳：分享與事實查核 */}
        <section 
          aria-label="分享與查核宣告" 
          className="mt-8 p-5 sketch-border bg-amber-50/40 border-2 border-black flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
              <span className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                <Share2 className="w-4 h-4 text-indigo-600" /> 喜歡這篇攻略？分享給即將出發的旅伴
              </span>
              <span className="text-[10px] text-amber-900 font-bold bg-amber-200/70 px-2 py-0.5 sketch-border">
                CC BY-NC 4.0 自由引用
              </span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3 text-xs text-gray-600 flex-wrap">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 編輯團隊人工實測覆核
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600" /> 2026 最新官方規定
              </span>
            </div>
          </div>

          <button
            onClick={() => handleCopyCitation('bottom-share', shareText)}
            className="shrink-0 bg-white hover:bg-gray-100 text-black border-2 border-black sketch-border px-4 py-2 text-xs font-black flex items-center gap-1.5 transition-all shadow-xs cursor-pointer active:translate-y-0.5"
            title="一鍵複製完整推薦短文與文章連結"
          >
            {copiedFormat === 'bottom-share' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">已複製推薦短文！</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>一鍵複製分享短文</span>
              </>
            )}
          </button>
        </section>

        <footer className="mt-10 pt-6 border-t-2 border-black border-dashed flex justify-between items-center flex-wrap gap-4">
          <Link 
            to="/articles" 
            className="sketch-border bg-black text-white px-5 py-2.5 font-bold text-sm hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            &larr; 返回專欄文章列表
          </Link>
          <span className="text-xs text-gray-500 font-hand">
            黑白飛 Fly B&W 編輯部實測
          </span>
        </footer>
      </motion.article>
    </>
  );
}
