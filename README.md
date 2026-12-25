# Belajar Rust dari nol

Panduan Rust berbahasa Indonesia untuk yang belum pernah memprogram. Ada 19 bab, dari memasang Rust sampai membuat aplikasi daftar tugas di terminal.

Ditulis oleh Experiment One.

## Membaca panduannya

Buka `index.html` di browser. Kalau animasinya tidak muncul, jalankan server lokal dari folder ini:

```sh
python3 -m http.server 8731
```

Lalu buka <http://localhost:8731>.

## Isi folder

| Berkas | Isi |
| --- | --- |
| `index.html` | Halaman jadi, dibuat oleh `build.py` |
| `materi-1.md`, `materi-2.md` | Naskah semua bab |
| `template.html` | Tampilan dan interaksi halaman |
| `build.py` | Menguji contoh kode, lalu menyusun `index.html` |
| `video/` | 13 animasi pendek dan gambar sampulnya |
| `animasi/` | Kode sumber animasi (Remotion), tanpa proyek Remotion-nya |
| `proyek/daftar_tugas/` | Proyek akhir dari Bab 19 |

## Mengubah isi

Edit naskah atau template, lalu jalankan:

```sh
python3 build.py
```

Perlu Python 3 dan Rust, termasuk `cargo` dan `clippy`. Skrip ini menjalankan semua contoh Rust di naskah dan mengambil hasil serta pesan error langsung dari compiler. Kalau ada contoh yang bermasalah, `index.html` tidak diperbarui.

Hasil terakhir dibuat dengan Rust 1.100.1, edisi 2024.
