/* =============================================================
   MAKLUMAT KEDAI
   Tukar maklumat di bawah sahaja. Semua butang WhatsApp, alamat,
   waktu operasi dan e-mel di laman web akan ikut nilai ini.
   ============================================================= */
window.KEDAI = {
  nama: 'AFIQ CAR DEALER',

  // Nombor WhatsApp dalam format antarabangsa: 60 + nombor, tanpa "+", ruang atau sengkang.
  whatsapp: '60197292696',
  // Cara nombor dipaparkan kepada pelanggan.
  whatsappPaparan: '+60 19-729 2696',

  alamat: 'Lot I-G-11, Aras Bawah Komersial Conezion, Persiaran IRC 3, IOI Resort City, 62502 Putrajaya',
  waktu: '10.00 pagi – 5.30 petang',
  emel: 'afiqcardealer@gmail.com',

  // Nilai asal kalkulator pinjaman di halaman butiran kenderaan.
  // deposit = peratus daripada harga, tempoh = tahun, kadar = % faedah setahun (kadar rata).
  kalkulator: {
    kereta: { deposit: 10, tempoh: 7, kadar: 3.5, tempohMaks: 9 },
    motor: { deposit: 10, tempoh: 3, kadar: 5.5, tempohMaks: 5 }
  }
};
