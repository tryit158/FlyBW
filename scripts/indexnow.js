import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HOST = 'flybw.qzz.io';
const KEY = 'b8e4f9a2c1d74e3a9f5b2c8d1e6a4f0b';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const sitemapPath = path.resolve(__dirname, '../public/sitemap.xml');

const sitemapXml = fs.readFileSync(sitemapPath, 'utf-8');
const urlList = [...sitemapXml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);

console.log(`📡 準備透過 IndexNow 推播 ${urlList.length} 個網址至 Bing / ChatGPT / 搜尋引擎...`);

const payload = JSON.stringify({
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
});

const req = https.request(
  'https://api.indexnow.org/indexnow',
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload),
    },
  },
  (res) => {
    let body = '';
    res.on('data', (c) => (body += c));
    res.on('end', () => {
      console.log(`✅ IndexNow 回應狀態: HTTP ${res.statusCode}`, body || '(Accepted)');
    });
  }
);

req.on('error', (err) => {
  console.error('❌ IndexNow 推播失敗:', err.message);
  process.exit(1);
});

req.write(payload);
req.end();
