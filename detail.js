// Membaca nomor proyek dari alamat (proyek.html?p=1) lalu menampilkan datanya dari data-proyek.js
(function () {
  const root = document.getElementById('detail');
  const id = parseInt(new URLSearchParams(location.search).get('p'), 10);
  const i = PROYEK.findIndex(p => p.id === id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

  if (i < 0) {
    const s = el('section', 'd-block');
    s.append(el('h2', '', 'Proyek tidak ditemukan'));
    const a = el('a', 'btn', 'Kembali ke portofolio'); a.href = 'index.html#proyek'; s.append(a);
    root.replaceChildren(s); return;
  }
  const p = PROYEK[i];
  document.title = p.judul + ' – Detail Proyek';

  // Bagian atas
  const hero = el('section', 'd-hero');
  hero.style.setProperty('--c1', p.c1); hero.style.setProperty('--c2', p.c2);
  const tags = el('p', 'tags'); p.jenis.forEach(t => tags.append(el('span', '', t)));
  hero.append(tags, el('h1', '', p.judul));
  if (p.periode) hero.append(el('p', 'd-period', p.periode));
  hero.append(el('p', 'd-lead', p.ringkasan));
  const acts = el('div', 'actions');
  if (p.pdf) { const a = el('a', 'btn light', 'Baca manual book'); a.href = '#manual'; acts.append(a); }
  (p.tautan || []).filter(t => t.url).forEach(t => {
    const a = el('a', 'btn light', t.label); a.href = encodeURI(t.url);
    if (t.unduh) { a.download = t.url.split('/').pop(); } else { a.target = '_blank'; a.rel = 'noopener'; }
    acts.append(a);
  });
  if (acts.children.length) hero.append(acts);
  root.append(hero);

  // Galeri
  if (p.gambar && p.gambar.length) {
    const g = el('section', 'd-block'); g.append(el('h2', '', 'Tampilan proyek'));
    const grid = el('div', 'shots');
    p.gambar.forEach(src => {
      const f = el('figure'); const im = el('img'); im.src = encodeURI(src); im.alt = 'Tampilan ' + p.judul; im.loading = 'lazy';
      im.onerror = () => f.remove(); f.append(im); grid.append(f);
    });
    g.append(grid); root.append(g);
  }

  // Manual book (PDF)
  if (p.pdf) {
    // Nama file memuat spasi dan tanda [ ], jadi alamatnya di-encode agar terbaca oleh browser/server
    const pdfUrl = encodeURI(p.pdf);
    const m = el('section', 'd-block'); m.id = 'manual'; m.append(el('h2', '', 'Manual book'));
    const card = el('div', 'pdf-card');
    const ico = el('div', 'pdf-ico', 'PDF');
    const info = el('div', 'pdf-info'); info.append(el('h3', '', 'Manual book ' + p.judul), el('p', '', 'Dokumen lengkap proyek ini dalam format PDF.'));
    const act = el('div', 'pdf-actions');
    const open = el('a', 'btn', 'Buka di tab baru'); open.href = pdfUrl; open.target = '_blank'; open.rel = 'noopener';
    const dl = el('a', 'btn ghost', 'Unduh PDF'); dl.href = pdfUrl; dl.download = p.pdf.split('/').pop();
    act.append(open, dl); card.append(ico, info, act); m.append(card);
    const frame = el('div', 'pdf-frame'); const f = el('iframe'); f.src = pdfUrl + '#navpanes=0'; f.title = 'Manual book ' + p.judul; f.loading = 'lazy';
    frame.append(f); m.append(frame);
    m.append(el('p', 'pdf-note', 'Jika PDF tidak tampil di perangkat Anda (umum di ponsel), gunakan tombol di atas.'));
    root.append(m);
    // Sembunyikan bagian ini jika file PDF tidak ditemukan di server
    fetch(pdfUrl, { method: 'HEAD' }).then(r => { if (r.status === 404) m.remove(); }).catch(() => {});
  }

  // Daftar poin
  const lists = [['Peran dan tanggung jawab', p.peran], ['Teknologi', p.teknologi], ['Hasil', p.hasil]];
  const cols = el('section', 'd-cols');
  lists.filter(l => l[1] && l[1].length).forEach(([title, items]) => {
    const box = el('div', 'box'); box.append(el('h3', '', title));
    const ul = el('ul'); items.forEach(t => ul.append(el('li', '', t))); box.append(ul); cols.append(box);
  });
  if (cols.children.length) root.append(cols);

  // Proyek sebelumnya / berikutnya
  const pager = el('nav', 'd-pager'); pager.setAttribute('aria-label', 'Proyek lain');
  const link = (q, label) => { const a = el('a', 'btn ghost', label); a.href = 'proyek.html?p=' + q.id; return a; };
  if (i > 0) pager.append(link(PROYEK[i - 1], '← ' + PROYEK[i - 1].judul));
  if (i < PROYEK.length - 1) pager.append(link(PROYEK[i + 1], PROYEK[i + 1].judul + ' →'));
  root.append(pager);
  root.append(el('footer', '', '© ' + new Date().getFullYear()));
})();
