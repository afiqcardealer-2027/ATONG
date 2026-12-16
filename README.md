# AFIQ CAR DEALER — Laman Web Kereta & Motor Terpakai

Laman web jual beli kereta dan motor terpakai. Dibina dengan HTML, CSS dan JavaScript biasa (tanpa framework), jadi boleh dihos percuma di Netlify, GitHub Pages atau Vercel.

## Struktur fail

```
index.html              Laman utama (hero, stok, borang jual kenderaan, footer)
kenderaan.html          Halaman butiran kenderaan (kenderaan.html?id=...)
data/kenderaan.json     SENARAI STOK: tambah / buang kenderaan di sini
js/config.js            Maklumat kedai: nama, no. WhatsApp, alamat, waktu, e-mel
images/kenderaan/       Letak gambar kenderaan di sini
images/og-image.jpg     Gambar yang keluar bila link dikongsi di WhatsApp/Facebook
css/style.css           Gaya (warna, fon, susun atur)
js/common.js, js/main.js, js/detail.js   Kod laman (tak perlu diubah)
```

---

## 1. Buka di komputer

> **Penting:** Kalau anda **double-click** `index.html`, senarai stok **tidak akan keluar**, sebab pelayar tak benarkan laman membaca fail `kenderaan.json` terus dari komputer. Laman perlu dibuka melalui "pelayan web" kecil. Pilih salah satu cara di bawah.

### Cara A: Visual Studio Code (paling mudah)

1. Muat turun dan pasang [Visual Studio Code](https://code.visualstudio.com/) (percuma).
2. Buka VS Code, pergi ke **Extensions** (ikon empat petak di kiri), cari **Live Server** dan tekan **Install**.
3. **File → Open Folder…** dan pilih folder laman web ini.
4. Klik kanan `index.html` dan pilih **Open with Live Server**. Laman akan terbuka di pelayar.
   Bila anda simpan perubahan (contohnya dalam `kenderaan.json`), laman akan dimuat semula sendiri.

### Cara B: Python (jika sudah ada Python)

1. Buka **Command Prompt** (Windows) atau **Terminal** (Mac).
2. Pergi ke folder laman web, contohnya:
   ```
   cd Desktop\ATONG
   ```
3. Jalankan:
   ```
   python -m http.server 8000
   ```
   (Di Mac, guna `python3` jika `python` tak berfungsi.)
4. Buka pelayar dan pergi ke **http://localhost:8000**
5. Untuk berhenti, tekan `Ctrl + C` dalam tetingkap tadi.

**Tengok di telefon:** Pastikan telefon dan komputer guna Wi-Fi yang sama, kemudian buka `http://<alamat-IP-komputer>:8000` di telefon. Cara lebih mudah: publish ke Netlify (bahagian 4), kemudian buka link Netlify di telefon.

---

## 2. Tambah, ubah atau buang kenderaan

Semua stok ada dalam **`data/kenderaan.json`**. Buka fail ini dengan VS Code atau Notepad.

### Tambah kenderaan baru

Salin satu blok `{ ... }` yang sedia ada, tampal selepas blok terakhir, kemudian ubah nilainya:

```json
{
  "id": "perodua-axia-2021",
  "no_stok": "WM 200",
  "status": "ada",
  "jenis": "kereta",
  "jenama": "Perodua",
  "model": "Axia 1.0 GXtra",
  "tahun": 2021,
  "harga": 28500,
  "jarak_km": 42000,
  "transmisi": "Auto",
  "cc": 998,
  "bahan_api": "Petrol",
  "warna": "Putih",
  "pemilik": 1,
  "lokasi": "Putrajaya",
  "gambar": ["images/kenderaan/axia-2021-1.jpg", "images/kenderaan/axia-2021-2.jpg"],
  "penerangan": "Ayat pertama.\n\nPerenggan kedua.",
  "ciri": ["Rekod servis penuh", "Kamera undur"],
  "sold": false
}
```

| Medan | Keterangan |
|---|---|
| `id` | Kod unik untuk kenderaan ini. Huruf kecil, nombor dan sengkang sahaja, **tiada ruang**. Ia menjadi link: `kenderaan.html?id=perodua-axia-2021`. |
| `no_stok` | No. stok kedai (pilihan). Dipapar di halaman butiran dan dimasukkan dalam mesej WhatsApp pelanggan, supaya anda tahu unit mana yang ditanya. |
| `status` | `"ada"` = sedia ada, `"akan-tiba"` = dalam perjalanan (label oren **AKAN TIBA**), `"ditempah"` = sudah ditempah (label **DITEMPAH**, kalkulator disembunyikan). Kenderaan sedia ada dipapar dahulu, diikuti akan tiba dan ditempah. |
| `jenis` | `"kereta"` atau `"motor"` |
| `jenama`, `model` | Contoh: `"Perodua"`, `"Axia 1.0 GXtra"` |
| `tahun`, `harga`, `jarak_km`, `cc`, `pemilik` | **Nombor sahaja**, tanpa tanda petik, tanpa "RM" dan tanpa koma. Contoh: `28500`, bukan `"RM 28,500"`. Masukkan **harga jualan** (harga yang pelanggan nampak). |
| `harga_teks` | Pilihan. Teks harga khas yang menggantikan paparan harga, contohnya `"RM 275,000 – RM 285,000"`. `harga` tetap perlu diisi (untuk susunan dan kalkulator). |
| `gred` | Pilihan. Gred kenderaan, contohnya `"5"` atau `"4.5"`. Dipapar sebagai "Gred 5" pada kad motor yang tiada `cc`. |
| `transmisi` | Contoh: `"Auto"`, `"Manual"`. Untuk kereta, ini dipapar pada kad. Untuk motor, kad papar `cc`. |
| `bahan_api`, `warna`, `lokasi` | Teks biasa |
| `gambar` | Senarai gambar (lihat bahagian 3). Guna `[]` jika belum ada gambar; ikon kereta/motor akan dipaparkan. |
| `penerangan` | Teks penerangan. Guna `\n\n` untuk mula perenggan baru. |
| `ciri` | Senarai ciri-ciri utama (boleh dibiarkan `[]`) |
| `sold` | `false` = masih ada, `true` = **TERJUAL** (label "TERJUAL" dipapar dan kad dialih ke belakang) |

Medan yang tak diperlukan boleh dibuang. Contohnya, jika tiada maklumat warna, buang baris `"warna"`.

### Peraturan penting JSON (supaya laman tak rosak)

- Setiap blok `{ ... }` dipisahkan dengan **koma**, tetapi **tiada koma selepas blok terakhir**.
- Setiap baris dalam blok berakhir dengan koma, **kecuali baris terakhir** (biasanya `"sold"`).
- Teks mesti dalam tanda petik `"..."`. Nombor dan `true`/`false` tanpa tanda petik.
- Selepas ubah, semak fail di [jsonlint.com](https://jsonlint.com): tampal isi fail dan tekan **Validate JSON**. Kalau stok tak keluar di laman, biasanya sebabnya ialah koma yang tertinggal atau terlebih.

### Tanda terjual / buang kenderaan

- **Terjual:** tukar `"sold": false` kepada `"sold": true`.
- **Ditempah / akan tiba:** tukar `"status"` kepada `"ditempah"` atau `"akan-tiba"`. Bila unit dah sampai, tukar kepada `"ada"`.
- **Buang terus:** padam seluruh blok `{ ... }` kenderaan itu (dan semak koma).

### Nota keselamatan

Fail `data/kenderaan.json` dan README ini **boleh dibaca oleh sesiapa** yang melawat laman web. Jangan masukkan maklumat dalaman seperti harga kos, no. casis, nama pelanggan atau nota bayaran.

Jika anda tambah `"contoh": true` pada mana-mana kenderaan, laman akan papar notis "Senarai ini ialah data contoh".

---

## 3. Letak gambar kenderaan

1. Simpan gambar dalam folder **`images/kenderaan/`**.
2. Beri nama ringkas tanpa ruang, contohnya `myvi-2020-1.jpg`, `myvi-2020-2.jpg`.
3. Masukkan laluan gambar dalam `"gambar"`:
   ```json
   "gambar": ["images/kenderaan/myvi-2020-1.jpg", "images/kenderaan/myvi-2020-2.jpg"]
   ```
   - Gambar **pertama** menjadi gambar utama pada kad di laman utama.
   - Semua gambar dipapar dalam galeri halaman butiran (boleh leret di telefon).

**Tip gambar:**
- Ambil gambar secara **melintang (landscape)**, nisbah 4:3 paling sesuai.
- Kecilkan saiz sebelum muat naik, sebaiknya bawah **300 KB** setiap satu (lebar ~1200px), supaya laman laju di telefon. Guna laman percuma seperti [squoosh.app](https://squoosh.app).
- Format `.jpg` atau `.webp`. Nama fail sensitif huruf besar/kecil: `Myvi.JPG` tidak sama dengan `myvi.jpg`.

---

## 4. Publish ke Netlify (percuma)

### Cara paling cepat: Netlify Drop (tanpa GitHub)

1. Daftar akaun percuma di [netlify.com](https://www.netlify.com).
2. Pergi ke [app.netlify.com/drop](https://app.netlify.com/drop).
3. **Seret (drag) seluruh folder laman web** ke kotak di halaman itu.
4. Dalam beberapa saat, laman anda live di alamat seperti `https://nama-rawak-123.netlify.app`.
5. Tukar nama: **Site configuration → Change site name**, contohnya `afiq-car-dealer`, jadi alamatnya `https://afiq-car-dealer.netlify.app`.

**Untuk kemas kini stok:** ubah `kenderaan.json` dalam komputer, kemudian pergi ke tab **Deploys** di Netlify dan seret folder sekali lagi.

### Cara automatik: sambung dengan GitHub

1. Di Netlify: **Add new site → Import an existing project → GitHub**, pilih repositori ini.
2. Biarkan **Build command** kosong. **Publish directory**: `.` (titik).
3. Tekan **Deploy**. Setiap kali anda kemas kini fail di GitHub (contohnya edit `data/kenderaan.json` terus di github.com), Netlify akan publish versi baru secara automatik.

### Selepas publish: kemas kini alamat laman (untuk perkongsian WhatsApp/Facebook)

Kod ini menggunakan alamat **`https://afiq-car-dealer.netlify.app`**. Jika alamat laman anda berbeza (atau anda guna domain sendiri, contohnya `afiqcardealer.com.my`), cari dan gantikan alamat ini dalam **`index.html`** dan **`kenderaan.html`** (dalam VS Code: `Ctrl + Shift + H`). Alamat ini digunakan untuk gambar pratonton bila link dikongsi.

> WhatsApp dan Facebook menyimpan pratonton link untuk beberapa waktu. Untuk paksa Facebook ambil yang baru, guna [Sharing Debugger](https://developers.facebook.com/tools/debug/).

---

## 5. Tukar maklumat kedai

Buka **`js/config.js`** dan ubah nama kedai, nombor WhatsApp (format `60xxxxxxxxx`, tanpa `+` atau sengkang), alamat, waktu operasi, e-mel dan nilai asal kalkulator pinjaman. Semua butang WhatsApp dan footer akan ikut nilai ini.

Untuk enjin carian (Google) dan pratonton perkongsian, maklumat yang sama juga ditulis terus dalam `<head>` dan footer `index.html` dan `kenderaan.html`. Kemas kini di sana juga jika maklumat berubah.

Untuk tukar gambar pratonton perkongsian, gantikan `images/og-image.jpg` dengan gambar anda sendiri bersaiz **1200 × 630 piksel**.

---

## Nota kalkulator pinjaman

Kalkulator di halaman butiran guna **kadar rata (flat rate)** seperti amalan sewa beli kenderaan di Malaysia:

```
Pinjaman       = Harga − Deposit
Jumlah faedah  = Pinjaman × Kadar% × Tempoh (tahun)
Bulanan        = (Pinjaman + Jumlah faedah) ÷ (Tempoh × 12)
```

Ia ialah anggaran sahaja. Nilai asal (deposit 10%, tempoh, kadar) boleh diubah dalam `js/config.js`.
