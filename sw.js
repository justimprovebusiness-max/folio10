// Folio 10 Offline Service Worker (folio10-private-ai-v4.7)
const CACHE_NAME = 'folio10-private-ai-v4.8-profile-prices';
const PRECACHE_URLS = [
  "./",
  "./ai_explainer_folio10.js",
  "./firebase_config.js",
  "./firebase_auth_sync.js",
  "./index.html",
  "./manifest.json",
  "./v7_diagrams_ui.js",
  "./assets/vendor/auto-render.min.js",
  "./assets/vendor/katex.min.css",
  "./assets/vendor/katex.min.js",
  "./assets/vendor/lucide.min.js",
  "./assets/vendor/tailwindcss.js",
  "./assets/vendor/fonts/KaTeX_AMS-Regular.woff2",
  "./assets/vendor/fonts/KaTeX_Caligraphic-Bold.woff2",
  "./assets/vendor/fonts/KaTeX_Caligraphic-Regular.woff2",
  "./assets/vendor/fonts/KaTeX_Fraktur-Bold.woff2",
  "./assets/vendor/fonts/KaTeX_Fraktur-Regular.woff2",
  "./assets/vendor/fonts/KaTeX_Main-Bold.woff2",
  "./assets/vendor/fonts/KaTeX_Main-BoldItalic.woff2",
  "./assets/vendor/fonts/KaTeX_Main-Italic.woff2",
  "./assets/vendor/fonts/KaTeX_Main-Regular.woff2",
  "./assets/vendor/fonts/KaTeX_Math-BoldItalic.woff2",
  "./assets/vendor/fonts/KaTeX_Math-Italic.woff2",
  "./assets/vendor/fonts/KaTeX_SansSerif-Bold.woff2",
  "./assets/vendor/fonts/KaTeX_SansSerif-Italic.woff2",
  "./assets/vendor/fonts/KaTeX_SansSerif-Regular.woff2",
  "./assets/vendor/fonts/KaTeX_Script-Regular.woff2",
  "./assets/vendor/fonts/KaTeX_Size1-Regular.woff2",
  "./assets/vendor/fonts/KaTeX_Size2-Regular.woff2",
  "./assets/vendor/fonts/KaTeX_Size3-Regular.woff2",
  "./assets/vendor/fonts/KaTeX_Size4-Regular.woff2",
  "./assets/vendor/fonts/KaTeX_Typewriter-Regular.woff2",
  "./data/part1_pack.js",
  "./data/part2_maths_pack.js",
  "./data/part3_science_pack.js",
  "./data/part4_lang_it_pack.js",
  "./data/part5_sst_pack.js",
  "./data/v2_part2_maths_deep.js",
  "./data/v2_part3_science_deep.js",
  "./data/v2_part4_sst_deep.js",
  "./data/v2_part5_lang_it_deep.js",
  "./data/v3_part1_imps.js",
  "./data/v3_part2_core_pyqs.js",
  "./data/v3_part3_lang_it_pyqs.js",
  "./data/v4_part1_cbse_maths.js",
  "./data/v4_part2_cbse_science.js",
  "./data/v4_part3_mh_maths.js",
  "./data/v4_part4_mh_science.js",
  "./data/v4_part5_sst_both.js",
  "./data/v5_part1_eng_it.js",
  "./data/v5_part2_hindi_marathi.js",
  "./data/v6_part1_cbse_long.js",
  "./data/v6_part2_mh_long.js",
  "./data/v7_diagrams_vault.js",
  "./data/v8_part1_aksharbharati_notes.js",
  "./data/v8_part2_aksharbharati_pyqs.js",
  "./data/v8_part3_kumarbharati_mh.js",
  "./data/v9_lang_literature_drills_imps.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-512.png"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(PRECACHE_URLS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
