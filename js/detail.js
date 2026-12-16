/* Halaman butiran kenderaan: kenderaan.html?id=... */
(function () {
  'use strict';

  const K = window.Kedai;
  const ikon = K.ikon;
  const esc = K.esc;
  const bekas = document.getElementById('butiran');
  const id = new URLSearchParams(location.search).get('id');

  K.muatKenderaan()
    .then(function (senarai) {
      const k = senarai.find(function (x) { return x.id === id; });
      if (!k) { tidakJumpa(); return; }
      paparKenderaan(k);
      paparLain(k, senarai);
    })
    .catch(function (err) {
      console.error(err);
      bekas.removeAttribute('aria-busy');
      bekas.innerHTML = '<div class="kotak-ralat" role="alert" style="grid-column:1/-1">' + ikon('info') +
        '<p>' + esc(K.mesejRalatMuat()) + '</p></div>';
    });

  /* ---------- Tidak dijumpai ---------- */
  function tidakJumpa() {
    document.title = 'Kenderaan tidak dijumpai | ' + K.KEDAI.nama;
    bekas.removeAttribute('aria-busy');
    bekas.outerHTML =
      '<div class="tidak-jumpa">' +
        '<div class="tiada-ikon">' + ikon('cari') + '</div>' +
        '<h1>Kenderaan tidak dijumpai</h1>' +
        '<p>Mungkin pautan ini sudah lama atau kenderaan telah dikeluarkan daripada senarai. Lihat stok terkini kami.</p>' +
        '<div class="tiada-butang">' +
          '<a class="btn btn-gelap" href="index.html#stok">' + ikon('balik') + 'Lihat semua stok</a>' +
          '<a class="btn btn-garis" href="' + esc(K.pautanWA('Hai ' + K.KEDAI.nama + ', saya nak bertanya tentang stok kenderaan.')) + '" target="_blank" rel="noopener">WhatsApp kami</a>' +
        '</div>' +
      '</div>';
  }

  /* ---------- Paparan utama ---------- */
  function paparKenderaan(k) {
    const nama = K.namaPenuh(k);
    const tajuk = nama + ' ' + (k.tahun || '');
    const sold = K.terjual(k);
    const st = K.status(k);
    const boleh = K.bolehBeli(k);

    kemaskiniMeta(k, tajuk);

    // Serbuk roti
    const sr = document.getElementById('serbuk-roti');
    sr.innerHTML =
      '<li><a href="index.html">Laman utama</a></li>' +
      '<li><a href="index.html#' + k.jenis + '">' + K.labelJenis(k.jenis) + '</a></li>' +
      '<li><span aria-current="page">' + esc(tajuk) + '</span></li>';

    const waUtama = K.mesejWA(k);
    const notaStatus = {
      'akan-tiba': 'Unit ini <strong>dalam perjalanan</strong> ke kedai kami. WhatsApp untuk tempahan awal dan tarikh tiba.',
      'ditempah': 'Unit ini telah <strong>ditempah</strong>. WhatsApp kami untuk cari unit yang serupa.',
      'terjual': 'Kenderaan ini telah <strong>terjual</strong>. WhatsApp kami untuk cari kenderaan yang serupa.'
    }[st];
    const telefon = String(K.KEDAI.whatsapp || '').replace(/\D/g, '');

    bekas.className = 'butiran' + (sold ? ' is-terjual' : '') + (st === 'ditempah' ? ' is-ditempah' : '');
    bekas.removeAttribute('aria-busy');
    bekas.innerHTML =
      '<div class="kolum kolum-kiri">' +
        galeriHTML(k, tajuk) +
        '<div class="maklumat">' +
          '<section class="kad" aria-labelledby="spes-tajuk">' +
            '<h2 id="spes-tajuk">Spesifikasi</h2>' + spesifikasiHTML(k) +
          '</section>' +
          (k.penerangan ?
            '<section class="kad penerangan" aria-labelledby="penerangan-tajuk">' +
              '<h2 id="penerangan-tajuk">Penerangan</h2>' +
              String(k.penerangan).split(/\n\s*\n/).map(function (p) {
                return '<p>' + esc(p.trim()).replace(/\n/g, '<br>') + '</p>';
              }).join('') +
            '</section>' : '') +
          (Array.isArray(k.ciri) && k.ciri.length ?
            '<section class="kad" aria-labelledby="ciri-tajuk">' +
              '<h2 id="ciri-tajuk">Ciri-ciri utama</h2>' +
              '<ul class="ciri-senarai">' + k.ciri.map(function (c) {
                return '<li><span class="tanda">' + ikon('semak') + '</span>' + esc(c) + '</li>';
              }).join('') + '</ul>' +
            '</section>' : '') +
        '</div>' +
      '</div>' +

      '<div class="kolum kolum-kanan">' +
        '<section class="kad ringkasan" aria-labelledby="tajuk-kenderaan">' +
          '<span class="lencana-jenis-teks">' + K.labelJenis(k.jenis) + ' · ' + K.labelStatus(k) + '</span>' +
          '<h1 id="tajuk-kenderaan">' + esc(nama) + '</h1>' +
          K.senaraiTag(k) +
          (k.lokasi ? '<p class="kad-lokasi">' + ikon('lokasi') + esc(k.lokasi) + '</p>' : '') +
          '<p class="harga-besar">' + (sold ? '<span class="sr-only">Harga asal </span>' : '') + esc(K.teksHarga(k)) + '</p>' +
          (boleh ? '<p class="harga-sub" id="harga-sub"></p>' : '') +
          (notaStatus ? '<p class="nota-terjual">' + ikon('info') + '<span>' + notaStatus + '</span></p>' : '') +
          '<div class="butang-tindakan">' +
            '<a class="btn btn-oren btn-besar" href="' + esc(K.pautanWA(waUtama)) + '" target="_blank" rel="noopener">' +
              ikon('whatsapp') + (boleh ? 'WhatsApp tentang kenderaan ini' : 'Tanya unit serupa') + '</a>' +
            '<div class="butang-tindakan-dua">' +
              '<a class="btn btn-garis" href="tel:+' + esc(telefon) + '">' + ikon('telefon') + 'Telefon</a>' +
              '<button type="button" class="btn btn-garis" id="btn-kongsi">' + ikon('kongsi') + 'Kongsi</button>' +
            '</div>' +
          '</div>' +
        '</section>' +
        (boleh && Number(k.harga) > 0 ? kalkulatorHTML(k) : '') +
      '</div>';

    initGaleri(k, tajuk);
    initKongsi(tajuk);
    if (boleh && Number(k.harga) > 0) initKalkulator(k);
  }

  /* ---------- Galeri ---------- */
  function galeriHTML(k, tajuk) {
    const g = k.gambar;
    let html = '<section class="galeri" aria-label="Galeri gambar">' +
      '<div class="galeri-utama" id="galeri-utama">';

    if (!g.length) {
      html += '<div class="media-kosong">' + ikon(k.jenis) + '<p>Gambar akan dikemas kini</p></div>';
    } else {
      html += '<img id="galeri-img" src="' + esc(g[0]) + '" alt="' + esc(tajuk + ', gambar 1 daripada ' + g.length) + '">';
      if (g.length > 1) {
        html +=
          '<button type="button" class="galeri-nav sebelum" aria-label="Gambar sebelumnya">' + ikon('kiri') + '</button>' +
          '<button type="button" class="galeri-nav seterus" aria-label="Gambar seterusnya">' + ikon('kanan') + '</button>' +
          '<span class="galeri-kiraan" id="galeri-kiraan" aria-hidden="true">1 / ' + g.length + '</span>';
      }
    }
    html += K.lencanaStatus(k, true);
    html += '</div>';

    if (g.length > 1) {
      html += '<ul class="galeri-thumb">' + g.map(function (src, i) {
        return '<li><button type="button" data-i="' + i + '" aria-label="Papar gambar ' + (i + 1) + '"' +
          (i === 0 ? ' aria-current="true"' : '') + '><img src="' + esc(src) + '" alt="" loading="lazy"></button></li>';
      }).join('') + '</ul>';
    }
    return html + '</section>';
  }

  function initGaleri(k, tajuk) {
    const g = k.gambar;
    if (g.length < 2) return;
    const img = document.getElementById('galeri-img');
    const kiraan = document.getElementById('galeri-kiraan');
    const thumbs = document.querySelectorAll('.galeri-thumb button');
    let semasa = 0;

    function papar(i) {
      semasa = (i + g.length) % g.length;
      img.src = g[semasa];
      img.alt = tajuk + ', gambar ' + (semasa + 1) + ' daripada ' + g.length;
      kiraan.textContent = (semasa + 1) + ' / ' + g.length;
      thumbs.forEach(function (b, j) {
        if (j === semasa) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
        else b.removeAttribute('aria-current');
      });
    }

    document.querySelector('.galeri-nav.sebelum').addEventListener('click', function () { papar(semasa - 1); });
    document.querySelector('.galeri-nav.seterus').addEventListener('click', function () { papar(semasa + 1); });
    thumbs.forEach(function (b) {
      b.addEventListener('click', function () { papar(Number(b.getAttribute('data-i'))); });
    });

    // Leret (swipe) di telefon
    const utama = document.getElementById('galeri-utama');
    let mulaX = null;
    utama.addEventListener('touchstart', function (e) { mulaX = e.touches[0].clientX; }, { passive: true });
    utama.addEventListener('touchend', function (e) {
      if (mulaX === null) return;
      const beza = e.changedTouches[0].clientX - mulaX;
      if (Math.abs(beza) > 40) papar(semasa + (beza < 0 ? 1 : -1));
      mulaX = null;
    });
  }

  /* ---------- Spesifikasi ---------- */
  function spesifikasiHTML(k) {
    const motor = k.jenis === 'motor';
    const baris = [
      ['borang', 'No. stok', k.no_stok],
      ['tag', 'Jenama', k.jenama],
      [motor ? 'motor' : 'kereta', 'Model', k.model],
      ['kalendar', 'Tahun', k.tahun],
      ['meter', 'Jarak perjalanan', (k.jarak_km != null && k.jarak_km !== '') ? K.nombor(k.jarak_km) + ' km' : ''],
      ['gear', 'Transmisi', k.transmisi],
      ['enjin', 'Kapasiti enjin', k.cc ? K.nombor(k.cc) + ' cc' : ''],
      ['minyak', 'Bahan api', k.bahan_api],
      ['warna', 'Warna', k.warna],
      ['perisai', 'Gred', k.gred],
      ['pengguna', 'Bilangan pemilik', k.pemilik],
      ['lokasi', 'Lokasi', k.lokasi]
    ];
    return '<dl class="spesifikasi">' + baris.filter(function (b) {
      return b[2] !== undefined && b[2] !== null && b[2] !== '';
    }).map(function (b) {
      return '<div class="spes-item"><span class="spes-ikon">' + ikon(b[0]) + '</span>' +
        '<div><dt>' + esc(b[1]) + '</dt><dd>' + esc(b[2]) + '</dd></div></div>';
    }).join('') + '</dl>';
  }

  /* ---------- Kalkulator pinjaman ---------- */
  function tetapanKalk(k) {
    const t = (K.KEDAI.kalkulator || {})[k.jenis] || {};
    return {
      deposit: t.deposit != null ? t.deposit : 10,
      tempoh: t.tempoh || (k.jenis === 'motor' ? 3 : 7),
      kadar: t.kadar != null ? t.kadar : (k.jenis === 'motor' ? 5.5 : 3.5),
      tempohMaks: t.tempohMaks || (k.jenis === 'motor' ? 5 : 9)
    };
  }

  function kalkulatorHTML(k) {
    const t = tetapanKalk(k);
    let pilihanTempoh = '';
    for (let y = 1; y <= t.tempohMaks; y++) {
      pilihanTempoh += '<option value="' + y + '"' + (y === t.tempoh ? ' selected' : '') + '>' + y + ' tahun (' + (y * 12) + ' bulan)</option>';
    }
    return '' +
      '<section class="kad kalkulator" aria-labelledby="kalk-tajuk">' +
        '<h2 id="kalk-tajuk">' + ikon('kalkulator') + 'Kira bayaran bulanan</h2>' +
        '<div class="kalk-hasil">' +
          '<p class="kalk-hasil-label">Anggaran ansuran bulanan</p>' +
          '<p class="kalk-bulanan" id="k-bulanan" aria-live="polite">RM 0<small>/bulan</small></p>' +
        '</div>' +
        '<div class="medan">' +
          '<label for="k-deposit">Deposit</label>' +
          '<div class="medan-unit"><span class="depan" aria-hidden="true">RM</span>' +
            '<input id="k-deposit" class="ada-depan" type="number" inputmode="numeric" min="0" step="100" aria-describedby="k-deposit-bantu"></div>' +
          '<p class="medan-bantu" id="k-deposit-bantu"></p>' +
          '<div class="cip-deposit" role="group" aria-label="Pilih peratus deposit">' +
            [0, 10, 20, 30].map(function (p) { return '<button type="button" data-peratus="' + p + '" aria-pressed="false">' + p + '%</button>'; }).join('') +
          '</div>' +
        '</div>' +
        '<div class="medan">' +
          '<label for="k-tempoh">Tempoh pinjaman</label>' +
          '<select id="k-tempoh">' + pilihanTempoh + '</select>' +
        '</div>' +
        '<div class="medan">' +
          '<label for="k-kadar">Kadar faedah setahun</label>' +
          '<div class="medan-unit"><input id="k-kadar" class="ada-belakang" type="number" inputmode="decimal" min="0" max="20" step="0.1" value="' + t.kadar + '">' +
            '<span class="belakang" aria-hidden="true">%</span></div>' +
        '</div>' +
        '<dl class="kalk-ringkas">' +
          '<div><dt>Harga kenderaan</dt><dd>' + esc(K.rm(k.harga)) + '</dd></div>' +
          '<div><dt>Jumlah pinjaman</dt><dd id="k-pinjaman">–</dd></div>' +
          '<div><dt>Jumlah faedah</dt><dd id="k-faedah">–</dd></div>' +
          '<div><dt>Jumlah bayaran balik</dt><dd id="k-jumlah">–</dd></div>' +
        '</dl>' +
        '<p class="nota-kecil">Anggaran sahaja, dikira dengan kadar rata (flat rate) seperti amalan sewa beli di Malaysia. ' +
          'Kadar sebenar dan kelulusan tertakluk kepada bank. Belum termasuk insurans dan cukai jalan.</p>' +
      '</section>';
  }

  function initKalkulator(k) {
    const t = tetapanKalk(k);
    const harga = Number(k.harga) || 0;
    const elDeposit = document.getElementById('k-deposit');
    const elTempoh = document.getElementById('k-tempoh');
    const elKadar = document.getElementById('k-kadar');
    const elBantu = document.getElementById('k-deposit-bantu');
    const cip = document.querySelectorAll('.cip-deposit button');

    function depositDariPeratus(p) { return Math.round(harga * p / 100 / 100) * 100; }

    elDeposit.max = String(harga);
    elDeposit.value = depositDariPeratus(t.deposit);

    function kira() {
      let deposit = Math.max(0, Number(elDeposit.value) || 0);
      let ralat = '';
      if (deposit > harga) { deposit = harga; ralat = ' Deposit tidak boleh melebihi harga kenderaan.'; }
      const tahun = Number(elTempoh.value) || 1;
      const kadar = Math.min(30, Math.max(0, Number(elKadar.value) || 0));

      const pinjaman = harga - deposit;
      const faedah = pinjaman * (kadar / 100) * tahun;
      const jumlah = pinjaman + faedah;
      const bulanan = jumlah / (tahun * 12);

      const peratus = harga ? (deposit / harga * 100) : 0;
      elBantu.textContent = (Math.round(peratus * 10) / 10) + '% daripada harga kenderaan.' + ralat;
      elBantu.style.color = ralat ? 'var(--merah)' : '';
      cip.forEach(function (b) {
        b.setAttribute('aria-pressed', String(depositDariPeratus(Number(b.getAttribute('data-peratus'))) === Math.round(deposit)));
      });

      document.getElementById('k-bulanan').innerHTML = esc(K.rm(bulanan)) + '<small>/bulan</small>';
      document.getElementById('k-pinjaman').textContent = K.rm(pinjaman);
      document.getElementById('k-faedah').textContent = K.rm(faedah);
      document.getElementById('k-jumlah').textContent = K.rm(jumlah);

      const sub = document.getElementById('harga-sub');
      if (sub) sub.innerHTML = 'Anggaran <strong>' + esc(K.rm(bulanan)) + '/bulan</strong> · ' + tahun + ' tahun';
    }

    [elDeposit, elTempoh, elKadar].forEach(function (el) {
      el.addEventListener('input', kira);
      el.addEventListener('change', kira);
    });
    cip.forEach(function (b) {
      b.addEventListener('click', function () {
        elDeposit.value = depositDariPeratus(Number(b.getAttribute('data-peratus')));
        kira();
      });
    });
    kira();
  }

  /* ---------- Kongsi ---------- */
  function initKongsi(tajuk) {
    const btn = document.getElementById('btn-kongsi');
    if (!btn) return;
    btn.addEventListener('click', function () {
      const data = { title: tajuk + ' | ' + K.KEDAI.nama, text: tajuk + ' di ' + K.KEDAI.nama, url: location.href };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(location.href).then(function () {
          const asal = btn.innerHTML;
          btn.innerHTML = ikon('semak') + 'Pautan disalin';
          setTimeout(function () { btn.innerHTML = asal; }, 2000);
        });
      } else {
        window.prompt('Salin pautan ini:', location.href);
      }
    });
  }

  /* ---------- Kenderaan lain ---------- */
  function paparLain(k, senarai) {
    // Utamakan model sama, kemudian jenama sama, kemudian jenis sama. Hanya unit yang boleh dibeli.
    const ada = senarai.filter(function (x) { return x.id !== k.id && K.bolehBeli(x); });
    function skor(x) {
      return (x.model === k.model ? 4 : 0) + (x.jenama === k.jenama ? 2 : 0) + (x.jenis === k.jenis ? 1 : 0) +
        (K.status(x) === 'ada' ? 0.5 : 0);
    }
    const pilih = ada.slice().sort(function (a, b) { return skor(b) - skor(a); }).slice(0, 3);
    if (!pilih.length) return;
    document.getElementById('grid-lain').innerHTML = pilih.map(K.kadKenderaan).join('');
    document.getElementById('lain').hidden = false;
  }

  /* ---------- SEO / Open Graph ---------- */
  function kemaskiniMeta(k, tajuk) {
    const harga = K.teksHarga(k);
    const tajukPenuh = tajuk + ' – ' + harga + ' | ' + K.KEDAI.nama;
    const ringkas = [k.tahun, k.jarak_km != null ? K.nombor(k.jarak_km) + ' km' : '', k.jenis === 'motor' ? (k.cc ? k.cc + 'cc' : '') : k.transmisi]
      .filter(Boolean).join(', ');
    const desc = tajuk + ' dijual pada harga ' + harga + ' (' + ringkas + '). ' +
      (!K.bolehBeli(k) ? K.labelStatus(k) + '. ' : '') + 'Lihat gambar, spesifikasi dan kira bayaran bulanan di ' + K.KEDAI.nama + '.';

    document.title = tajukPenuh;
    function tetap(sel, nilai) { const el = document.querySelector(sel); if (el) el.setAttribute('content', nilai); }
    tetap('meta[name="description"]', desc);
    tetap('meta[property="og:title"]', tajukPenuh);
    tetap('meta[property="og:description"]', desc);
    tetap('meta[property="og:url"]', location.href);
    if (k.gambar[0]) tetap('meta[property="og:image"]', new URL(k.gambar[0], location.href).href);

    const ld = {
      '@context': 'https://schema.org',
      '@type': k.jenis === 'motor' ? 'Motorcycle' : 'Car',
      name: tajuk,
      brand: { '@type': 'Brand', name: k.jenama },
      model: k.model,
      vehicleModelDate: String(k.tahun || ''),
      mileageFromOdometer: { '@type': 'QuantitativeValue', value: k.jarak_km, unitCode: 'KMT' },
      color: k.warna,
      fuelType: k.bahan_api,
      vehicleTransmission: k.transmisi,
      image: k.gambar.map(function (g) { return new URL(g, location.href).href; }),
      description: k.penerangan,
      offers: {
        '@type': 'Offer',
        price: k.harga,
        priceCurrency: 'MYR',
        availability: { 'ada': 'https://schema.org/InStock', 'akan-tiba': 'https://schema.org/PreOrder' }[K.status(k)] || 'https://schema.org/SoldOut',
        itemCondition: 'https://schema.org/UsedCondition',
        seller: { '@type': 'AutoDealer', name: K.KEDAI.nama }
      }
    };
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }
})();
