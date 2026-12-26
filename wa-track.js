// GA4: klik WhatsApp di beranda dan artikel biasa (format sama dengan wa_click di halaman Layanan).
// Jangan dipasang di halaman tool atau Layanan: keduanya sudah mengirim wa_click sendiri.
document.addEventListener('click', (e) => {
  const a = e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
  if (!a || typeof window.gtag !== 'function') return;
  const loc = a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : a.closest('main') ? 'main' : 'other';
  const slug = location.pathname.replace(/^\/|\/$/g, '').replace(/\.html$/, '');
  window.gtag('event', 'wa_click', {
    page_name: !slug || slug === 'index' ? 'beranda' : slug,
    link_location: loc,
    link_id: a.id || '',
  });
}, true);
