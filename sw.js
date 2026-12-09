// Service worker: cho cài game lên màn hình chính và chơi lại khi mất mạng.
// Mạng trước, hỏng mạng thì lấy bản đã lưu. Không clients.claim(): bản mới nhận trang từ lần mở sau, không chen vào giữa lúc
// trang đang tải hàng trăm file (Safari dễ kẹt màn tải, chủ dự án 09/11/2026). Mỗi bản dựng một kho riêng, kho cũ bị xoá khi bản mới chạy.
const V = 'f4806ebb';
const KHO = `p2d-${V}`;
// Hình (assets/… có ?v= là mã nội dung, đổi hình là đổi địa chỉ) để ở kho riêng KHÔNG xoá khi có bản mới (làm nhẹ 28/11/2026): trước đây mỗi lần
// đưa bản mới, kho cũ bị xoá rồi máy chép lại hàng nghìn tấm hình vào kho mới trong lúc đang vào game (máy yếu nóng, giật). Tấm đã có thì
// thôi chép lại. Kho hình quá HINH_MAX tấm thì bỏ bớt tấm cũ nhất lúc bản mới chạy.
const KHO_HINH = 'p2d-hinh', HINH_MAX = 4000;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('p2d-') && k !== KHO && k !== KHO_HINH).map(k => caches.delete(k))))
    .then(() => caches.open(KHO_HINH)).then(k => k.keys().then(ds => Promise.all(ds.slice(0, Math.max(0, ds.length - HINH_MAX)).map(d => k.delete(d)))))
));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || (u.origin !== location.origin && u.host !== 'cdn.jsdelivr.net')) return;   // Supabase và chat luôn đi thẳng
  const net = r.mode === 'navigate' ? fetch(r.url, { cache: 'no-store' }) : fetch(r);   // trang chính luôn lấy bản mới, không dùng bộ nhớ đệm HTTP
  e.respondWith(net.then(res => {
    if (res.ok && res.status === 200) {
      const c = res.clone(), hinh = u.pathname.includes('https://auraloracultivation-dotcom.github.io/assets/') && u.searchParams.has('v');
      caches.open(hinh ? KHO_HINH : KHO).then(k => (hinh ? k.match(r) : Promise.resolve(null)).then(x => x || k.put(r, c))).catch(() => {});
    }
    return res;
  }).catch(() => caches.match(r).then(x => x || (r.mode === 'navigate' ? caches.match(r, { ignoreSearch: true }) : null)).then(x => x || Response.error())));
});
// Mạng hỏng: chỉ trả đúng tệp đã lưu (cùng ?v=). Trước 26/11/2026 trả cả bản khác ?v= (ignoreSearch) cho mọi tệp: hình nhân vật đổi cỡ
// (thêm khung chớp mắt 24/11) mà mạng chập là nhận tấm cũ sai cỡ, game coi như chưa có hình. Bỏ qua ?v= chỉ còn cho trang chính lúc mất mạng.
