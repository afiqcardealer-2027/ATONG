/* Laman utama: senarai stok, carian, tapisan dan borang jual kenderaan. */
(function () {
  'use strict';

  const K = window.Kedai;
  const $ = function (id) { return document.getElementById(id); };

  const grid = $('grid');
  const kiraan = $('kiraan');
  const tiada = $('tiada-hasil');
  const input = $('input-carian');
  const borangCarian = $('borang-carian');
  const notaContoh = $('nota-contoh');
  const butangTapis = document.querySelectorAll('.tapis-btn');

  const pilihStatus = $('pilih-status');
  const pilihSusun = $('pilih-susun');
  const btnLagi = $('btn-lagi');
  const lihatLagi = $('lihat-lagi');
  const SAIZ_HALAMAN = 24;

  const state = { semua: [], jenis: 'semua', cari: '', status: 'semua', susun: 'cadangan', had: SAIZ_HALAMAN, sedia: false };
  const TERTIB_STATUS = { 'ada': 0, 'akan-tiba': 1, 'ditempah': 2, 'terjual': 3 };

  /* ---------- Carian ---------- */
  function normal(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function padan(k) {
    if (state.jenis !== 'semua' && k.jenis !== state.jenis) return false;
    if (state.status !== 'semua' && K.status(k) !== state.status) return false;
    const q = normal(state.cari);
    if (!q) return true;
    const teks = normal([k.jenama, k.model, k.tahun, K.labelJenis(k.jenis), k.warna, k.no_stok].join(' '));
    const rapat = teks.replace(/ /g, '');
    return q.split(' ').every(function (w) { return teks.indexOf(w) !== -1 || rapat.indexOf(w) !== -1; });
  }

  /* ---------- Paparan ---------- */
  function render() {
    if (!state.sedia) return;

    const hasil = state.semua.filter(padan);
    susun(hasil);

    const papar = hasil.slice(0, state.had);
    grid.innerHTML = papar.map(K.kadKenderaan).join('');
    lihatLagi.hidden = hasil.length <= papar.length;
    $('papar-kiraan').textContent = 'Memaparkan ' + papar.length + ' daripada ' + hasil.length + ' kenderaan';
    grid.hidden = hasil.length === 0;
    tiada.hidden = hasil.length !== 0;

    let teks = '<strong>' + hasil.length + '</strong> kenderaan ditemui';
    if (state.cari.trim()) teks += ' untuk “' + K.esc(state.cari.trim()) + '”';
    if (state.jenis !== 'semua') teks += ' · ' + K.labelJenis(state.jenis);
    if (state.status !== 'semua') teks += ' · ' + K.labelStatus({ status: state.status });
    kiraan.innerHTML = teks;

    butangTapis.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-jenis') === state.jenis));
    });

    if (hasil.length === 0) {
      const q = state.cari.trim();
      const mesej = 'Hai ' + K.KEDAI.nama + ', saya sedang mencari ' +
        (q ? q : (state.jenis === 'semua' ? 'kenderaan' : K.labelJenis(state.jenis).toLowerCase())) + '. Ada stok?';
      $('wa-carian').href = K.pautanWA(mesej);
    }
  }

  // Susunan: kenderaan sedia ada dahulu, kemudian akan tiba, ditempah dan terjual.
  function susun(senarai) {
    const harga = function (k) { return Number(k.harga) || 0; };
    const banding = {
      'harga-rendah': function (a, b) { return harga(a) - harga(b); },
      'harga-tinggi': function (a, b) { return harga(b) - harga(a); },
      'tahun': function (a, b) { return (Number(b.tahun) || 0) - (Number(a.tahun) || 0); },
      'jarak': function (a, b) {
        const ja = a.jarak_km == null ? Infinity : Number(a.jarak_km);
        const jb = b.jarak_km == null ? Infinity : Number(b.jarak_km);
        return ja - jb;
      }
    }[state.susun];
    senarai.sort(function (a, b) {
      const s = TERTIB_STATUS[K.status(a)] - TERTIB_STATUS[K.status(b)];
      if (s) return s;
      return banding ? banding(a, b) : (a._urutan - b._urutan);
    });
  }

  function tetapJenis(jenis) {
    state.jenis = (jenis === 'kereta' || jenis === 'motor') ? jenis : 'semua';
    const url = location.pathname + location.search + (state.jenis === 'semua' ? '' : '#' + state.jenis);
    history.replaceState(null, '', url);
    state.had = SAIZ_HALAMAN;
    render();
  }

  function skrolKeStok() {
    $('stok').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  /* ---------- Acara ---------- */
  butangTapis.forEach(function (b) {
    b.addEventListener('click', function () { tetapJenis(b.getAttribute('data-jenis')); });
  });

  // Menu "Kereta" / "Motor" di header: tapis terus tanpa muat semula halaman.
  document.querySelectorAll('[data-tapis]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      tetapJenis(a.getAttribute('data-tapis'));
      skrolKeStok();
    });
  });

  input.addEventListener('input', function () {
    state.cari = input.value;
    state.had = SAIZ_HALAMAN;
    render();
  });

  pilihStatus.addEventListener('change', function () {
    state.status = pilihStatus.value;
    state.had = SAIZ_HALAMAN;
    render();
  });

  pilihSusun.addEventListener('change', function () {
    state.susun = pilihSusun.value;
    state.had = SAIZ_HALAMAN;
    render();
  });

  btnLagi.addEventListener('click', function () {
    const sebelum = state.had;
    state.had += SAIZ_HALAMAN;
    render();
    // Alihkan fokus ke kad pertama yang baru dipaparkan.
    const kad = grid.querySelectorAll('.kad-tajuk a')[sebelum];
    if (kad) kad.focus();
  });

  borangCarian.addEventListener('submit', function (e) {
    e.preventDefault();
    state.cari = input.value;
    render();
    input.blur();
    skrolKeStok();
  });

  $('btn-kosongkan').addEventListener('click', function () {
    input.value = '';
    state.cari = '';
    state.status = 'semua';
    pilihStatus.value = 'semua';
    tetapJenis('semua');
    grid.querySelector('a') && grid.querySelector('.kad-tajuk a').focus();
  });

  // Pautan luar ke index.html#kereta / #motor, atau butang "Back" pelayar.
  window.addEventListener('hashchange', function () {
    const h = location.hash.slice(1);
    if (h === 'kereta' || h === 'motor') { tetapJenis(h); skrolKeStok(); }
  });

  /* ---------- Muat data ---------- */
  const params = new URLSearchParams(location.search);
  if (params.get('cari')) { input.value = params.get('cari'); state.cari = input.value; }
  const hashAwal = location.hash.slice(1);
  if (hashAwal === 'kereta' || hashAwal === 'motor') state.jenis = hashAwal;

  K.muatKenderaan()
    .then(function (senarai) {
      senarai.forEach(function (k, i) { k._urutan = i; });
      state.semua = senarai;
      state.sedia = true;
      notaContoh.hidden = !senarai.some(function (k) { return k.contoh === true; });
      render();
      if (hashAwal === 'kereta' || hashAwal === 'motor') skrolKeStok();
    })
    .catch(function (err) {
      console.error(err);
      kiraan.textContent = 'Stok tidak dapat dimuatkan.';
      grid.innerHTML = '<div class="kotak-ralat" role="alert">' + K.ikon('info') + '<p>' + K.esc(K.mesejRalatMuat()) + '</p></div>';
    });

  /* ---------- Borang jual kenderaan ---------- */
  const borang = $('borang-jual');
  const tahunIni = new Date().getFullYear();
  $('j-tahun').max = String(tahunIni + 1);

  const semakan = {
    nama: function (v) { return v.trim().length >= 2 ? '' : 'Sila masukkan nama anda.'; },
    telefon: function (v) {
      const digit = v.replace(/\D/g, '');
      if (!digit) return 'Sila masukkan nombor telefon.';
      return (/^[0-9+\-\s()]+$/.test(v.trim()) && digit.length >= 9 && digit.length <= 13) ? '' : 'Nombor telefon tidak sah. Contoh: 012-345 6789';
    },
    tahun: function (v) {
      if (!v.trim()) return 'Sila masukkan tahun kenderaan.';
      const t = Number(v);
      return (Number.isInteger(t) && t >= 1970 && t <= tahunIni + 1) ? '' : 'Masukkan tahun antara 1970 dan ' + (tahunIni + 1) + '.';
    },
    model: function (v) { return v.trim().length >= 2 ? '' : 'Sila masukkan jenama dan model.'; }
  };

  function semakMedan(nama) {
    const el = borang.elements[nama];
    const ralat = semakan[nama](el.value);
    const p = $(el.id + '-ralat');
    p.textContent = ralat;
    if (ralat) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    return !ralat;
  }

  Object.keys(semakan).forEach(function (nama) {
    const el = borang.elements[nama];
    el.addEventListener('blur', function () { if (el.value) semakMedan(nama); });
    el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) semakMedan(nama); });
  });

  borang.addEventListener('submit', function (e) {
    e.preventDefault();
    let pertama = null;
    Object.keys(semakan).forEach(function (nama) {
      if (!semakMedan(nama) && !pertama) pertama = borang.elements[nama];
    });
    if (pertama) { pertama.focus(); return; }

    const d = borang.elements;
    const mesej = [
      'Hai ' + K.KEDAI.nama + ', saya nak jual kenderaan saya.',
      '',
      'Nama: ' + d.nama.value.trim(),
      'No. telefon: ' + d.telefon.value.trim(),
      'Jenis: ' + d.jenis.value,
      'Tahun: ' + d.tahun.value.trim(),
      'Jenama & model: ' + d.model.value.trim(),
      '',
      'Boleh beri anggaran harga?'
    ].join('\n');

    K.bukaWA(mesej);
  });
})();
