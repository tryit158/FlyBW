import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { articlesData } from '../src/data/articles';
import dailyPrices from '../src/data/dailyPrices.json';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://flybw.qzz.io';
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('❌ 找不到 dist/index.html，請先執行 vite build');
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, 'utf-8');
const today = new Date().toISOString().split('T')[0];

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripTags(str: string): string {
  return String(str).replace(/<[^>]+>/g, '').trim();
}

function buildHeadMeta(
  html: string,
  {
    title,
    description,
    canonical,
    image,
    ogType = 'website',
    jsonLdGraph,
  }: {
    title: string;
    description: string;
    canonical: string;
    image: string;
    ogType?: string;
    jsonLdGraph?: object;
  }
): string {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeUrl = escapeHtml(canonical);
  const safeImg = escapeHtml(image);

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${safeImg}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${ogType}" />`
    )
    .replace(
      /<meta\s+property="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${safeImg}" />`
    )
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>\s*/gi, '')
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>\s*/gi, '');

  const extraHeadTags = [
    `<link rel="canonical" href="${safeUrl}" />`,
    `<meta property="og:url" content="${safeUrl}" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
  ].join('\n    ');

  out = out.replace('</head>', `    ${extraHeadTags}\n  </head>`);

  if (jsonLdGraph) {
    const jsonLdString = JSON.stringify(jsonLdGraph, null, 2);
    out = out.replace(
      /<script\s+type="application\/ld\+json"\s+id="seo-auto-jsonld">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" id="seo-auto-jsonld">\n${jsonLdString}\n    </script>`
    );
  }

  return out;
}

function injectRootContent(html: string, innerHtml: string): string {
  return html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${innerHtml}</div>`
  );
}

const siteNavHtml = `
  <header class="max-w-5xl mx-auto p-4 border-b border-gray-200 flex flex-wrap justify-between items-center gap-4">
    <a href="/" class="font-bold text-xl">黑白飛 Fly B&amp;W</a>
    <nav class="flex gap-4 text-sm">
      <a href="/">首頁觀測儀</a>
      <a href="/articles/">全部 ${articlesData.length} 篇攻略</a>
      <a href="/itinerary-planner/">AI 行程規劃</a>
      <a href="/about/">關於我們</a>
      <a href="/contact/">聯絡我們</a>
    </nav>
  </header>
`;

const siteFooterHtml = `
  <footer class="max-w-5xl mx-auto p-6 mt-12 border-t border-gray-200 text-sm text-gray-600">
    <p>© 2026 黑白飛 Fly B&amp;W | 日韓廉航含稅機票觀測、行李規範與實測自由行攻略</p>
    <p>聯絡信箱：<a href="mailto:lisathy44@gmail.com">lisathy44@gmail.com</a> | <a href="/about/">關於我們</a> | <a href="/contact/">聯絡我們</a> | <a href="/privacy/">隱私權政策</a> | <a href="/terms/">服務條款</a></p>
  </footer>
`;

console.log(`🔄 開始靜態預渲染 (Pre-render) 全站 ${articlesData.length} 篇文章與主要頁面...`);

let renderedCount = 0;

for (let idx = 0; idx < articlesData.length; idx++) {
  const article = articlesData[idx];
  const cleanTitle = stripTags(article.title);
  const pageTitle = `${cleanTitle} | 黑白飛 Fly B&W`;
  const canonical = `${BASE_URL}/articles/${article.id}/`;

  let contentHtml = '';
  try {
    contentHtml = renderToStaticMarkup(React.createElement(React.Fragment, null, article.content));
  } catch (err) {
    console.warn(`⚠️ 文章 ${article.id} 預渲染內容失敗，改用摘要 fallback:`, (err as Error).message);
    contentHtml = `<p>${escapeHtml(article.excerpt)}</p>`;
  }

  const relatedList = articlesData
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3);
  const relatedHtml = relatedList.length
    ? `<section aria-label="相關攻略推薦"><h2>延伸閱讀：相關避坑攻略</h2><ul>${relatedList
        .map((r) => `<li><a href="/articles/${escapeHtml(r.id)}/">${escapeHtml(stripTags(r.title))}</a></li>`)
        .join('')}</ul></section>`
    : '';

  const structuredDataGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        isPartOf: { '@type': 'WebPage', '@id': canonical },
        headline: cleanTitle,
        description: article.excerpt,
        image: [article.image],
        author: {
          '@type': 'Person',
          name: article.author,
          jobTitle: '旅遊情報專欄作家',
          url: `${BASE_URL}/about/`,
        },
        publisher: {
          '@type': 'Organization',
          name: '黑白飛 Fly B&W',
          url: BASE_URL,
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`,
          },
        },
        datePublished: '2026-09-15T08:00:00+08:00',
        dateModified: `${today}T09:00:00+08:00`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        inLanguage: 'zh-TW',
        articleSection: article.category,
        isAccessibleForFree: 'true',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首頁', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: '專欄文章', item: `${BASE_URL}/articles/` },
          { '@type': 'ListItem', position: 3, name: cleanTitle, item: canonical },
        ],
      },
    ],
  };

  const articleBody = `
    ${siteNavHtml}
    <main class="max-w-4xl mx-auto p-6 bg-white">
      <nav aria-label="Breadcrumb"><a href="/">首頁</a> / <a href="/articles/">專欄文章</a> / <span>${escapeHtml(article.category)}</span></nav>
      <article>
        <header>
          <h1>${escapeHtml(cleanTitle)}</h1>
          <p>分類：${escapeHtml(article.category)} | 作者：${escapeHtml(article.author)} | 閱讀時間：${escapeHtml(article.readTime)}</p>
          <p>${escapeHtml(article.excerpt)}</p>
        </header>
        <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt)}" />
        <div class="markdown-body">${contentHtml}</div>
        ${relatedHtml}
      </article>
    </main>
    ${siteFooterHtml}
  `;

  let pageHtml = buildHeadMeta(templateHtml, {
    title: pageTitle,
    description: article.excerpt,
    canonical,
    image: article.image,
    ogType: 'article',
    jsonLdGraph: structuredDataGraph,
  });
  pageHtml = injectRootContent(pageHtml, articleBody);

  const outDir = path.join(distDir, 'articles', article.id);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), pageHtml, 'utf-8');
  renderedCount++;
}

// 2. 預渲染 /articles 總覽頁（讓搜尋引擎 1 跳抓到全部文章內鏈）
const articlesIndexLinks = articlesData
  .map((a) => {
    const t = escapeHtml(stripTags(a.title));
    return `<li><h2><a href="/articles/${escapeHtml(a.id)}/">${t}</a></h2><p>${escapeHtml(a.excerpt)}</p></li>`;
  })
  .join('\n');

const articlesIndexHtml = injectRootContent(
  buildHeadMeta(templateHtml, {
    title: `日韓自由行攻略總覽（共 ${articlesData.length} 篇實測指南）| 黑白飛 Fly B&W`,
    description: `收錄 ${articlesData.length} 篇 2026-2027 日本、韓國自由行避坑指南、廉航行李規範、交通票券與超市百元店省錢實測。`,
    canonical: `${BASE_URL}/articles/`,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop',
  }),
  `${siteNavHtml}
  <main class="max-w-4xl mx-auto p-6 bg-white">
    <h1>黑白飛 Fly B&amp;W 日韓自由行攻略總覽（${articlesData.length} 篇）</h1>
    <p>我們是一群熱愛旅行的編輯與工程師團隊，實測整理台港出發日本、韓國廉航行李規範、機場交通、退稅與省錢買物全攻略。</p>
    <ul>${articlesIndexLinks}</ul>
  </main>
  ${siteFooterHtml}`
);

const articlesListDir = path.join(distDir, 'articles');
fs.mkdirSync(articlesListDir, { recursive: true });
fs.writeFileSync(path.join(articlesListDir, 'index.html'), articlesIndexHtml, 'utf-8');

// 3. 預渲染主要功能頁與法律信任頁面 (About / Contact / Privacy / Terms / Itinerary Planner)
const staticPages = [
  {
    route: 'itinerary-planner',
    title: '30 秒 AI 免費日韓行程規劃器 | 黑白飛 Fly B&W',
    description: '支援東京、大阪、京都、北海道、首爾、釜山、沖繩、九州，依預算與旅遊步調一鍵產出含 Google Maps 導航與 PDF 的專屬日韓行程。',
    body: `
      <h1>30 秒 AI 免費日韓行程規劃器</h1>
      <p>黑白飛 Fly B&amp;W 提供免費線上日韓行程規劃工具，涵蓋東京、大阪、京都、北海道、首爾、釜山、沖繩、九州等八大熱門目的地，可依旅遊天數、預算與步調（悠閒親子、緊湊購物、深度文化）自動生成每日動線與交通建議，並支援一鍵開啟 Google Maps 路線與列印 PDF。</p>
      <p><a href="/articles">瀏覽 ${articlesData.length} 篇實測自由行避坑攻略</a></p>
    `,
  },
  {
    route: 'about',
    title: '關於我們 | 黑白飛 Fly B&W 專業旅遊情報與團隊簡介',
    description: '黑白飛 Fly B&W 致力於提供真實、深度、數據核實的日韓廉航機票觀測與自由行避雷攻略，幫助台灣旅客拒當冤大頭。',
    body: `
      <h1>關於 黑白飛 Fly B&amp;W</h1>
      <p>歡迎來到 黑白飛 Fly B&amp;W。我們是一個專注於提供實用、真實且深度的旅行攻略與便宜機票資訊的台灣獨立旅遊情報平台，由熱愛日韓旅行的工程師、設計師與旅遊編輯團隊共同維護。</p>
      <h2>我們的使命與編輯準則</h2>
      <p>在資訊爆炸的時代，找尋含稅真實票價與正確的旅遊攻略變得越來越困難。我們的使命是「拒當機票冤大頭，讓每趟旅行都發揮最大價值」。站內所有 99 篇實測攻略皆由編輯團隊親身驗證或多方查證官方最新規定（例如 2026 日本退稅新制、各家廉航手提行李尺寸與行動電源規範），拒絕內容農場。</p>
      <h2>核心功能與服務</h2>
      <ul>
        <li>每日含稅廉航票價觀測儀：追蹤台北往返東京、大阪、首爾、釜山真實含稅最低行情。</li>
        <li>${articlesData.length} 篇深度旅遊圖解與省錢實測專欄。</li>
        <li>免費 30 秒 AI 行程規劃工具與免費兒童列印版行李清單。</li>
      </ul>
    `,
  },
  {
    route: 'contact',
    title: '聯絡我們 | 黑白飛 Fly B&W 合作洽詢與建議反饋',
    description: '有任何廉航機票問題、合作提案或內容建議？歡迎透過電子郵件 lisathy44@gmail.com 或官方 LINE 與黑白飛 Fly B&W 編輯團隊聯繫。',
    body: `
      <h1>聯絡我們 - 黑白飛 Fly B&amp;W</h1>
      <p>有任何日韓自由行攻略勘誤、廉航資訊更新、合作提案或建議反饋，歡迎透過以下方式與黑白飛 Fly B&amp;W 編輯團隊聯繫：</p>
      <ul>
        <li><strong>官方電子郵件：</strong> <a href="mailto:lisathy44@gmail.com">lisathy44@gmail.com</a></li>
        <li><strong>官方 LINE 客服：</strong> <a href="https://line.me/R/ti/p/@349bnumb">@349bnumb</a></li>
        <li><strong>網站網址：</strong> <a href="https://flybw.qzz.io">https://flybw.qzz.io</a></li>
      </ul>
      <p>我們收到來信後將於 1～2 個工作日內回覆您。</p>
    `,
  },
  {
    route: 'privacy',
    title: '隱私權政策 | 黑白飛 Fly B&W',
    description: '黑白飛 Fly B&W 網站隱私權保護與 Cookie 使用說明，包含 Google AdSense 與分析工具聲明。',
    body: `
      <h1>隱私權政策 (Privacy Policy)</h1>
      <p>黑白飛 Fly B&amp;W（https://flybw.qzz.io）非常重視使用者的隱私權。本網站僅於必要範圍內使用 Cookie 與 Cloudflare Web Analytics 分析匿名流量，以改善網站速度與閱讀體驗。</p>
      <h2>第三方廣告與聯盟夥伴聲明</h2>
      <p>本網站可能使用 Google AdSense 放送廣告，Google 及其合作夥伴會使用 Cookie 根據使用者先前的造訪紀錄提供相關廣告。使用者可隨時透過 Google 廣告設定停用個人化廣告。此外，部分旅遊票券、住宿或裝備連結包含聯盟行銷追蹤參數，不會對讀者產生額外費用。</p>
      <p>若對本隱私權政策有任何疑問，請來信至：<a href="mailto:lisathy44@gmail.com">lisathy44@gmail.com</a>。</p>
    `,
  },
  {
    route: 'terms',
    title: '服務條款與免責聲明 | 黑白飛 Fly B&W',
    description: '黑白飛 Fly B&W 網站使用條款、票價波動免責聲明與智慧財產權說明。',
    body: `
      <h1>服務條款與免責聲明 (Terms of Service)</h1>
      <p>歡迎使用 黑白飛 Fly B&amp;W（https://flybw.qzz.io）。站內所提供之機票價格觀測、航空公司行李規範、日本與韓國交通與退稅資訊皆基於編輯團隊查證當時之官方公告與實測數據整理。</p>
      <h2>票價與規定異動聲明</h2>
      <p>航空票價與各國海關／稅務政策可能隨時間與匯率浮動，實際預訂金額與規定仍請以航空公司、訂房平台及當地官方機構最終結帳或公告頁面為準。站內原創文字與圖解受著作權保護，如需轉載請標註來源或聯繫 <a href="mailto:lisathy44@gmail.com">lisathy44@gmail.com</a>。</p>
    `,
  },
];

for (const page of staticPages) {
  const pageHtml = injectRootContent(
    buildHeadMeta(templateHtml, {
      title: page.title,
      description: page.description,
      canonical: `${BASE_URL}/${page.route}/`,
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop',
    }),
    `${siteNavHtml}
    <main class="max-w-4xl mx-auto p-6 bg-white">${page.body}</main>
    ${siteFooterHtml}`
  );
  const dir = path.join(distDir, page.route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), pageHtml, 'utf-8');
}

// 4. 預渲染首頁 dist/index.html（確保 AdSense 與搜尋爬蟲抓首頁時不會看到空的 <div id="root"></div>）
const flightRowsHtml = dailyPrices.destinations
  .map(
    (d) =>
      `<tr><td>台北 ⇄ ${escapeHtml(d.city)}</td><td>NT$ ${Number(d.price).toLocaleString()} 起（含稅）</td><td>${escapeHtml(d.status)}</td></tr>`
  )
  .join('');

const latestArticlesHtml = articlesData
  .slice(0, 24)
  .map((a) => {
    const t = escapeHtml(stripTags(a.title));
    return `<article><h3><a href="/articles/${escapeHtml(a.id)}/">${t}</a></h3><p>${escapeHtml(a.excerpt)}</p></article>`;
  })
  .join('\n');

const homeBodyHtml = `
  ${siteNavHtml}
  <main class="max-w-5xl mx-auto p-6 bg-white">
    <section>
      <h1>黑白飛 Fly B&amp;W｜2026-2027 日韓廉航機票觀測、手提行李圖解與實測攻略</h1>
      <p>提供台港出發東京、大阪、首爾、釜山每日含稅最低機票觀測，以及 ${articlesData.length} 篇親身實測的日本與韓國自由行省錢避坑指南。</p>
      <h2>今日含稅最低機票觀測（基準日：${escapeHtml(dailyPrices.lastUpdated)}）</h2>
      <table>
        <thead><tr><th>航線</th><th>來回含稅參考價</th><th>買點評價</th></tr></thead>
        <tbody>${flightRowsHtml}</tbody>
      </table>
    </section>
    <section>
      <h2>最新實測專欄精選（全站共 ${articlesData.length} 篇）</h2>
      ${latestArticlesHtml}
      <p><a href="/articles/">查看全部 ${articlesData.length} 篇日韓旅遊攻略 →</a></p>
    </section>
  </main>
  ${siteFooterHtml}
`;

const homeHtml = injectRootContent(
  buildHeadMeta(templateHtml, {
    title: '黑白飛 Fly B&W | 日韓廉航攻略、特價觀測機與親子出國裝備表',
    description: `黑白飛 Fly B&W 提供最新日韓廉航機票觀測、行李超重避雷圖解、AI 行程規劃工具，以及 ${articlesData.length} 篇實測自由行省錢攻略。`,
    canonical: `${BASE_URL}/`,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop',
  }),
  homeBodyHtml
);
fs.writeFileSync(templatePath, homeHtml, 'utf-8');

console.log(`✅ 靜態預渲染完成！已產生首頁 + ${renderedCount} 篇獨立文章 HTML + /articles 總覽頁 + ${staticPages.length} 個功能/信任頁。`);
