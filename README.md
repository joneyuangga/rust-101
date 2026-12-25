# Belajar Rust dari nol

Panduan Rust berbahasa Indonesia untuk yang belum pernah memprogram. Mulainya dari memasang Rust, dan di bab terakhir pembaca membuat aplikasi daftar tugas yang jalan di terminal.

**[Baca panduannya](https://joneyuangga.github.io/rust-101/)**

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gambar/depan-gelap.png">
  <img src="gambar/depan-terang.png" alt="Halaman depan panduan dengan peraga kepemilikan data">
</picture>
</p>

Isinya 19 bab, 31 latihan, 20 kuis, dan 13 animasi pendek. Ke-108 contoh kodenya diuji dengan Rust 1.100.1, dan hasil serta pesan error di halaman diambil langsung dari compiler.

## Cara membaca

Buka <https://joneyuangga.github.io/rust-101/> di browser, di komputer atau HP.

Untuk membaca tanpa internet, klik **Code**, pilih **Download ZIP**, ekstrak, lalu buka `index.html`. Tombol **Jalankan** tetap perlu internet.

Kalau animasinya tidak muncul, jalankan `python3 -m http.server 8731` dari folder ini, lalu buka <http://localhost:8731>.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gambar/bab-gelap.png">
  <img src="gambar/bab-terang.png" alt="Bab 2 dengan daftar bab, contoh kode, dan hasilnya">
</picture>
</p>

Tombol **Jalankan** membuka contoh kode di Rust Playground, jadi kodenya bisa diubah dan dicoba tanpa memasang apa pun. Bab yang sudah selesai bisa ditandai, dan catatannya tersimpan di browser.

## Daftar bab

| Bagian | Isi |
| --- | --- |
| Mulai | Program dan terminal, memasang Rust (Bab 1) |
| Dasar | Variabel, fungsi, percabangan dan perulangan, proyek tebak angka (Bab 2-5) |
| Inti Rust | Ownership, borrowing, struct, enum dan `match`, proyek kalkulator (Bab 6-9) |
| Program sungguhan | Koleksi, menangani kesalahan, proyek buku kontak, modul, tes (Bab 10-13) |
| Lanjutan | Generic dan trait, lifetime, iterator, smart pointer, thread (Bab 14-18) |
| Berkarya | Proyek daftar tugas (Bab 19), membaca pesan error, contekan, glosarium |

## Mengubah isinya

Naskahnya ada di `materi-1.md` dan `materi-2.md`, tampilannya di `template.html`. Setelah mengubah salah satunya, jalankan:

```sh
python3 build.py
```

Skrip ini menguji semua contoh Rust, lalu menyusun ulang `index.html`. Kalau ada contoh yang bermasalah, `index.html` dibiarkan seperti semula. Yang diperlukan: Python 3 dan Rust, termasuk `cargo` dan `clippy`.

| Folder | Isi |
| --- | --- |
| `video/` | Animasi dan gambar sampulnya |
| `animasi/` | Kode sumber animasi untuk Remotion, tanpa berkas proyeknya |
| `proyek/daftar_tugas/` | Proyek akhir dari Bab 19 |
| `gambar/` | Gambar untuk README ini |

## Penulis

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gambar/logo-gelap.svg">
  <img src="gambar/logo-terang.svg" alt="Logo Experiment One" width="50">
</picture>
</p>

Experiment One
