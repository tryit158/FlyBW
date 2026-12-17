import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { articlesData } from '../src/data/articles';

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
    );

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

console.log(`🔄 開始靜態預渲染 (Pre-render) 全站 ${articlesData.length} 篇文章...`);

let renderedCount = 0;

for (const article of articlesData) {
  const cleanTitle = stripTags(article.title);
  const pageTitle = `${cleanTitle} | 黑白飛 Fly B&W`;
  const canonical = `${BASE_URL}/articles/${article.id}`;

  let contentHtml = '';
  try {
    contentHtml = renderToStaticMarkup(React.createElement(React.Fragment, null, article.content));
  } catch (err) {
    console.warn(`⚠️ 文章 ${article.id} 預渲染內容失敗，改用摘要 fallback:`, (err as Error).message);
    contentHtml = `<p>${escapeHtml(article.excerpt)}</p>`;
  }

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
          url: `${BASE_URL}/about`,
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
          { '@type': 'ListItem', position: 2, name: '專欄文章', item: `${BASE_URL}/articles` },
          { '@type': 'ListItem', position: 3, name: cleanTitle, item: canonical },
        ],
      },
    ],
  };

  const articleBody = `
    <main class="max-w-4xl mx-auto p-6 bg-white">
      <nav aria-label="Breadcrumb"><a href="/">首頁</a> / <a href="/articles">專欄文章</a> / <span>${escapeHtml(article.category)}</span></nav>
      <article>
        <header>
          <h1>${escapeHtml(cleanTitle)}</h1>
          <p>分類：${escapeHtml(article.category)} | 作者：${escapeHtml(article.author)} | 閱讀時間：${escapeHtml(article.readTime)}</p>
          <p>${escapeHtml(article.excerpt)}</p>
        </header>
        <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt)}" />
        <div class="markdown-body">${contentHtml}</div>
      </article>
      <footer><a href="/articles">返回全部 ${articlesData.length} 篇攻略</a> | <a href="/">黑白飛 Fly B&W 首頁</a></footer>
    </main>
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

// 2. 預渲染 /articles 總覽頁（讓搜尋引擎 1 跳抓到全部 96 篇文章內鏈）
const articlesIndexLinks = articlesData
  .map((a) => {
    const t = escapeHtml(stripTags(a.title));
    return `<li><a href="/articles/${escapeHtml(a.id)}">${t}</a> - ${escapeHtml(a.excerpt.slice(0, 80))}...</li>`;
  })
  .join('\n');

const articlesIndexHtml = injectRootContent(
  buildHeadMeta(templateHtml, {
    title: `日韓自由行攻略總覽（共 ${articlesData.length} 篇實測指南）| 黑白飛 Fly B&W`,
    description: `收錄 ${articlesData.length} 篇 2026-2027 日本、韓國自由行避坑指南、廉航行李規範、交通票券與超市百元店省錢實測。`,
    canonical: `${BASE_URL}/articles`,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop',
  }),
  `<main class="max-w-4xl mx-auto p-6 bg-white">
    <h1>黑白飛 Fly B&W 日韓自由行攻略總覽（${articlesData.length} 篇）</h1>
    <ul>${articlesIndexLinks}</ul>
  </main>`
);

const articlesListDir = path.join(distDir, 'articles');
fs.mkdirSync(articlesListDir, { recursive: true });
fs.writeFileSync(path.join(articlesListDir, 'index.html'), articlesIndexHtml, 'utf-8');

// 3. 預渲染其他主要靜態路由
const staticPages = [
  {
    route: 'itinerary-planner',
    title: '30 秒 AI 免費日韓行程規劃器 | 黑白飛 Fly B&W',
    description: '支援東京、大阪、京都、北海道、首爾、釜山、沖繩、九州，依預算與旅遊步調一鍵產出含 Google Maps 導航與 PDF 的專屬日韓行程。',
  },
  {
    route: 'about',
    title: '關於黑白飛 Fly B&W | 日韓廉航與小資自由行情報站',
    description: '黑白飛 Fly B&W 專注於台港出發日韓含稅低價機票觀測、廉航行李圖解與實測避坑攻略。',
  },
];

for (const page of staticPages) {
  const pageHtml = injectRootContent(
    buildHeadMeta(templateHtml, {
      title: page.title,
      description: page.description,
      canonical: `${BASE_URL}/${page.route}`,
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop',
    }),
    `<main class="max-w-4xl mx-auto p-6 bg-white"><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.description)}</p><a href="/">返回首頁</a></main>`
  );
  const dir = path.join(distDir, page.route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), pageHtml, 'utf-8');
}

console.log(`✅ 靜態預渲染完成！已產生 ${renderedCount} 篇獨立文章 HTML + /articles 總覽頁 + ${staticPages.length} 個功能頁。`);
