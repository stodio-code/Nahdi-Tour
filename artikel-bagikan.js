// Tombol bagikan di atas artikel membuka panel yang sama dengan share-card.js.
document.addEventListener('DOMContentLoaded', () => {
  const atas = document.getElementById('shareTop');
  const utama = document.querySelector('.nt-share-btn');
  if (!atas || !utama) return;
  atas.hidden = false;
  atas.addEventListener('click', () => utama.click());
});
