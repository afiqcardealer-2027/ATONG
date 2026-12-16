/* =============================================================
   Fungsi yang dikongsi oleh semua halaman.
   Tidak perlu diubah untuk tambah/buang stok — guna data/kenderaan.json.
   ============================================================= */
(function () {
  'use strict';

  const KEDAI = window.KEDAI || {};

  /* ---------- Ikon SVG garis (viewBox 24x24) ---------- */
  const IKON = {
    kereta: '<path d="M4.6 16.5H4a1 1 0 0 1-1-1V13a2 2 0 0 1 1.3-1.9L6 10.5l2.1-3.7A1.6 1.6 0 0 1 9.5 6h5.2a1.6 1.6 0 0 1 1.3.7l2.8 3.8 1.9.6a2 2 0 0 1 1.3 1.9v2.5a1 1 0 0 1-1 1h-.6"/><path d="M9.4 16.5h5.2"/><circle cx="7" cy="16.5" r="2.4"/><circle cx="17" cy="16.5" r="2.4"/><path d="M6 10.5h12.8"/><path d="M12 6v4.5"/>',
    motor: '<circle cx="5" cy="16.5" r="3.2"/><circle cx="19" cy="16.5" r="3.2"/><path d="M19 16.5 15.8 8h-2.3"/><path d="M5 16.5 8.5 12"/><path d="M8.2 16.5h5.6l2.7-4.5"/><path d="M3.5 12h4.2c1.2-1.6 3-2.4 5-2.4h3.3"/><path d="M9.8 14.2h3"/>',
    semak: '<path d="M20 6 9 17l-5-5"/>',
    semakBulat: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.4 4.6-5"/>',
    cari: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    lokasi: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    kalendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    meter: '<path d="M4.9 18.5a9 9 0 1 1 14.2 0"/><path d="m12 13 4-4"/><circle cx="12" cy="13" r="1.2"/>',
    gear: '<circle cx="6" cy="5.5" r="1.8"/><circle cx="12" cy="5.5" r="1.8"/><circle cx="18" cy="5.5" r="1.8"/><circle cx="6" cy="18.5" r="1.8"/><circle cx="12" cy="18.5" r="1.8"/><path d="M6 7.3v9.4M12 7.3v9.4M18 7.3V12H6"/>',
    enjin: '<path d="M7 8h10v3h2V9h2v8h-2v-2h-2v3h-5l-2-2H7Z"/><path d="M3 10v6M3 13h4M10 5h4M12 5v3"/>',
    minyak: '<path d="M4 20V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14"/><path d="M3 20h12M4 10h10"/><path d="M14 8h2a2 2 0 0 1 2 2v6.5a1.5 1.5 0 0 0 3 0V9l-2.5-2.5"/>',
    warna: '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5Z"/>',
    pengguna: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    whatsapp: '<path d="M3.5 20.5 4.8 16.4A8.5 8.5 0 1 1 7.9 19.3Z"/><path d="M9.2 8.2c-.4 2.9 3.2 6.8 6.6 6.6l.9-1.6-2-1.1-1 .8a5 5 0 0 1-2.4-2.4l.8-1-1.1-2Z"/>',
    telefon: '<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3 4.5 1.8V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    emel: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    jam: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    tutup: '<path d="M6 6l12 12M18 6 6 18"/>',
    kiri: '<path d="m15 5-7 7 7 7"/>',
    kanan: '<path d="m9 5 7 7-7 7"/>',
    balik: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    kalkulator: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h.01"/>',
    perisai: '<path d="M12 3 5 6v5.5c0 4.4 3 8.2 7 9.5 4-1.3 7-5.1 7-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
    wang: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v.01M18 14.5v.01"/>',
    borang: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    kongsi: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
    tag: '<path d="M3 12V4.5A1.5 1.5 0 0 1 4.5 3H12l9 9-9 9Z"/><circle cx="7.5" cy="7.5" r="1.5"/>'
  };

  function ikon(nama, kelas) {
    return '<svg class="ikon' + (kelas ? ' ' + kelas : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      (IKON[nama] || '') + '</svg>';
  }

  /* ---------- Pembantu format ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function nombor(n) {
    return Math.round(Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function rm(n) {
    return 'RM ' + nombor(n);
  }

  function namaPenuh(k) {
    return [k.jenama, k.model].filter(Boolean).join(' ');
  }

  function labelJenis(jenis) {
    return jenis === 'motor' ? 'Motor' : 'Kereta';
  }

  function terjual(k) {
    return k.sold === true;
  }

  // Status stok: "ada" (sedia ada), "akan-tiba", "ditempah", atau terjual ("sold": true).
  function status(k) {
    if (terjual(k)) return 'terjual';
    const s = String(k.status || 'ada').toLowerCase();
    return (s === 'akan-tiba' || s === 'ditempah') ? s : 'ada';
  }

  const LABEL_STATUS = { 'ada': 'Sedia ada', 'akan-tiba': 'Akan tiba', 'ditempah': 'Ditempah', 'terjual': 'Terjual' };

  function labelStatus(k) {
    return LABEL_STATUS[status(k)];
  }

  // Boleh dibeli sekarang? (sedia ada atau akan tiba)
  function bolehBeli(k) {
    const s = status(k);
    return s === 'ada' || s === 'akan-tiba';
  }

  function lencanaStatus(k, besar) {
    const s = status(k);
    if (s === 'ada') return '';
    return '<span class="lencana-status status-' + s + (besar ? ' besar' : '') + '">' + labelStatus(k).toUpperCase() + '</span>';
  }

  function teksHarga(k) {
    if (k.harga_teks) return k.harga_teks;
    if (k.harga == null || k.harga === '') return 'Hubungi kami';
    return rm(k.harga);
  }

  /* ---------- WhatsApp ---------- */
  function pautanWA(mesej) {
    const no = String(KEDAI.whatsapp || '').replace(/\D/g, '');
    return 'https://wa.me/' + no + (mesej ? '?text=' + encodeURIComponent(mesej) : '');
  }

  function mesejMinat(k) {
    return 'Hai, saya berminat dengan ' + namaPenuh(k) + ' ' + k.tahun + ' harga ' + teksHarga(k) + '. Masih ada?' +
      (k.no_stok ? ' (No. stok: ' + k.no_stok + ')' : '');
  }

  function mesejSerupa(k) {
    return 'Hai, saya nampak ' + namaPenuh(k) + ' ' + k.tahun + ' dah ' + (status(k) === 'ditempah' ? 'ditempah' : 'terjual') +
      '. Ada unit lain yang serupa?' + (k.no_stok ? ' (No. stok: ' + k.no_stok + ')' : '');
  }

  function mesejWA(k) {
    return bolehBeli(k) ? mesejMinat(k) : mesejSerupa(k);
  }

  // Buka WhatsApp dalam tab baru (atau tab sama jika tetingkap baru disekat).
  function bukaWA(mesej) {
    const url = pautanWA(mesej);
    const w = window.open(url, '_blank');
    if (w) { w.opener = null; } else { window.location.href = url; }
  }

  function pautanButiran(k) {
    return 'kenderaan.html?id=' + encodeURIComponent(k.id);
  }

  /* ---------- Data ---------- */
  async function muatKenderaan() {
    const res = await fetch('data/kenderaan.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const senarai = Array.isArray(data) ? data : (data.kenderaan || []);
    return senarai
      .filter(function (k) { return k && k.id != null; })
      .map(function (k) {
        k.id = String(k.id);
        k.jenis = String(k.jenis || 'kereta').toLowerCase() === 'motor' ? 'motor' : 'kereta';
        k.gambar = Array.isArray(k.gambar) ? k.gambar.filter(Boolean) : (k.gambar ? [k.gambar] : []);
        return k;
      });
  }

  /* ---------- Kad kenderaan ---------- */
  function tagRingkas(k) {
    const t = [];
    if (k.tahun) t.push({ ikon: 'kalendar', teks: String(k.tahun), label: 'Tahun' });
    if (k.jarak_km != null && k.jarak_km !== '') t.push({ ikon: 'meter', teks: nombor(k.jarak_km) + ' km', label: 'Jarak' });
    if (k.jenis === 'motor') {
      if (k.cc) t.push({ ikon: 'enjin', teks: k.cc + 'cc', label: 'Kapasiti enjin' });
      else if (k.gred) t.push({ ikon: 'perisai', teks: 'Gred ' + k.gred, label: 'Gred' });
    } else if (k.transmisi) {
      t.push({ ikon: 'gear', teks: k.transmisi, label: 'Transmisi' });
    }
    return t;
  }

  function senaraiTag(k) {
    return '<ul class="tag-senarai" aria-label="Spesifikasi ringkas">' +
      tagRingkas(k).map(function (t) {
        return '<li title="' + esc(t.label) + '">' + ikon(t.ikon) + esc(t.teks) + '</li>';
      }).join('') + '</ul>';
  }

  function mediaKenderaan(k, altTeks) {
    const g = k.gambar[0];
    if (g) {
      return '<img src="' + esc(g) + '" alt="' + esc(altTeks || '') + '" loading="lazy" decoding="async">';
    }
    return '<div class="media-kosong">' + ikon(k.jenis) + '</div>';
  }

  function kadKenderaan(k) {
    const nama = namaPenuh(k);
    const tajuk = nama + ' ' + (k.tahun || '');
    const butiran = pautanButiran(k);
    const sold = terjual(k);
    const boleh = bolehBeli(k);
    const waTeks = boleh ? 'WhatsApp' : 'Tanya serupa';
    const waLabel = boleh ? 'WhatsApp tentang ' + tajuk : 'WhatsApp: tanya kenderaan serupa dengan ' + tajuk;

    return '' +
      '<article class="kad-kenderaan' + (sold ? ' is-terjual' : '') + (status(k) === 'ditempah' ? ' is-ditempah' : '') + '">' +
        '<a class="kad-media" href="' + butiran + '" tabindex="-1" aria-hidden="true">' +
          mediaKenderaan(k, '') +
          '<span class="lencana-jenis">' + esc(labelJenis(k.jenis)) + '</span>' +
          lencanaStatus(k) +
        '</a>' +
        '<div class="kad-isi">' +
          '<h3 class="kad-tajuk"><a href="' + butiran + '">' + esc(nama) + '</a></h3>' +
          (status(k) !== 'ada' ? '<span class="sr-only">Status: ' + labelStatus(k) + '.</span>' : '') +
          senaraiTag(k) +
          (k.lokasi ? '<p class="kad-lokasi">' + ikon('lokasi') + esc(k.lokasi) + '</p>' : '') +
          '<p class="kad-harga">' + (sold ? '<span class="sr-only">Harga asal </span>' : '') + esc(teksHarga(k)) + '</p>' +
          '<div class="kad-butang">' +
            '<a class="btn btn-oren btn-kecil" href="' + esc(pautanWA(mesejWA(k))) + '" target="_blank" rel="noopener" aria-label="' + esc(waLabel) + '">' +
              ikon('whatsapp') + waTeks + '</a>' +
            '<a class="btn btn-garis btn-kecil" href="' + butiran + '" aria-label="Butiran ' + esc(tajuk) + '">Butiran</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* ---------- Bahagian umum: header, footer, maklumat kedai ---------- */
  function initUmum() {
    const salam = 'Hai ' + (KEDAI.nama || '') + ', saya nak bertanya tentang kenderaan.';

    document.querySelectorAll('[data-wa]').forEach(function (a) {
      a.href = pautanWA(a.getAttribute('data-wa') || salam);
    });
    document.querySelectorAll('[data-kedai]').forEach(function (el) {
      const v = KEDAI[el.getAttribute('data-kedai')];
      if (v) el.textContent = v;
    });
    document.querySelectorAll('[data-emel]').forEach(function (a) {
      if (KEDAI.emel) a.href = 'mailto:' + KEDAI.emel;
    });
    document.querySelectorAll('[data-peta]').forEach(function (a) {
      a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((KEDAI.nama || '') + ', ' + (KEDAI.alamat || ''));
    });
    document.querySelectorAll('[data-tahun-ini]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    // Menu telefon
    const btn = document.querySelector('.btn-menu');
    const nav = document.getElementById('menu-utama');
    if (!btn || !nav) return;

    function tetapMenu(buka) {
      btn.setAttribute('aria-expanded', String(buka));
      btn.setAttribute('aria-label', buka ? 'Tutup menu' : 'Buka menu');
      nav.classList.toggle('terbuka', buka);
    }
    btn.addEventListener('click', function () {
      tetapMenu(btn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) tetapMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('terbuka')) { tetapMenu(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('terbuka') && !e.target.closest('.header')) tetapMenu(false);
    });
  }

  function mesejRalatMuat() {
    if (location.protocol === 'file:') {
      return 'Laman ini perlu dibuka melalui pelayan web supaya senarai stok boleh dimuatkan. ' +
        'Lihat README.md (bahagian "Buka di komputer") untuk caranya.';
    }
    return 'Maaf, senarai stok tidak dapat dimuatkan. Sila muat semula halaman atau WhatsApp kami terus.';
  }

  window.Kedai = {
    KEDAI: KEDAI,
    ikon: ikon,
    esc: esc,
    nombor: nombor,
    rm: rm,
    namaPenuh: namaPenuh,
    labelJenis: labelJenis,
    terjual: terjual,
    status: status,
    labelStatus: labelStatus,
    bolehBeli: bolehBeli,
    lencanaStatus: lencanaStatus,
    teksHarga: teksHarga,
    mesejWA: mesejWA,
    pautanWA: pautanWA,
    bukaWA: bukaWA,
    mesejMinat: mesejMinat,
    mesejSerupa: mesejSerupa,
    pautanButiran: pautanButiran,
    muatKenderaan: muatKenderaan,
    senaraiTag: senaraiTag,
    tagRingkas: tagRingkas,
    kadKenderaan: kadKenderaan,
    mesejRalatMuat: mesejRalatMuat
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUmum);
  } else {
    initUmum();
  }
})();
