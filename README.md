# Birthday Surprise — For You, Sayang ♡

Website kartu ulang tahun personal dengan HTML, CSS, dan JavaScript murni.

## Menjalankan secara lokal
1. Extract folder project.
2. Buka folder `birthday-surprise` di VS Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server, atau buka file tersebut di browser.

## Personalisasi sebelum dikirim
### 1. Foto kalian
Masukkan foto ke `assets/images/` dengan nama:
- `our-photo-1.jpg`
- `our-photo-2.jpg`
- `our-photo-3.jpg`
- `our-photo-4.jpg`

Gunakan foto milik kalian sendiri. Foto akan otomatis menggantikan placeholder.

### 2. Lagu Gerua
Jika kamu memiliki file audio yang boleh kamu gunakan, letakkan file tersebut di:
`assets/music/gerua.mp3`

Player baru memutar musik setelah tombol **Our song** ditekan karena browser biasanya memblokir autoplay. Jangan mengambil atau mengunggah salinan lagu tanpa hak/izin yang diperlukan. Jika file belum ada, website tetap berfungsi tanpa musik.

### 3. Ubah isi surat dan pesan
Edit teks di `index.html`:
- Bagian `letter-body` untuk surat.
- `memoryNotes` di `js/main.js` untuk pesan saat foto diklik.
- Teks pada kartu `reason-card` untuk alasan personal.
- `secretNote` untuk easter egg Gerua.

## Deploy gratis ke internet
Cara sederhana:
1. Upload folder project ke repository GitHub.
2. Buka Vercel dan import repository tersebut, atau gunakan GitHub Pages.
3. Untuk Vercel, tidak perlu build command khusus: pilih framework **Other** dan deploy static files.
4. Bagikan URL hasil deploy kepada pacarmu.

## Catatan
- Website tidak memerlukan database atau backend.
- Sudah responsif untuk desktop dan HP.
- Musik tidak autoplay; pengunjung perlu menekan tombol musik.
- Isi surat, alasan cinta, dan pesan kenangan saat ini adalah contoh awal. Ubah agar benar-benar sesuai cerita kalian.
