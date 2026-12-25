# Mulai

## cara-belajar | Cara memakai panduan ini

Rust adalah bahasa pemrograman. Programnya berjalan cepat, dan banyak kesalahan sudah ketahuan sebelum program sempat dijalankan. Orang memakainya untuk membuat alat di terminal, server web, juga sebagian kernel Linux. Kamu tidak perlu pernah memprogram untuk mengikuti panduan ini. Kalau sudah pernah, Bab 2 sampai 4 bisa dibaca cepat, tapi pelan-pelanlah di Bab 6.

Beberapa saran sebelum mulai:

- Ketik sendiri kodenya, jangan disalin. Kamu akan salah ketik, lalu mencari salahnya di mana, dan dari situ banyak hal menempel.
- Baca pesan error sampai habis. Compiler Rust sering langsung menuliskan perbaikannya. Pemrogram berpengalaman pun melihat error setiap hari.
- Setelah sebuah contoh berjalan, ganti satu hal kecil dan tebak hasilnya sebelum menjalankannya lagi.

Kalau kamu punya 4 sampai 5 jam seminggu, kira-kira begini jadwalnya:

| Minggu | Bab | Setelah itu kamu bisa |
|---|---|---|
| 1 | Sebelum mulai, 1 | Menjalankan program buatanmu sendiri |
| 2 | 2 dan 3 | Menghitung dengan variabel dan fungsi |
| 3 | 4 dan 5 | Membuat game tebak angka |
| 4 | 6 dan 7 | Menjelaskan siapa pemilik sebuah data |
| 5 | 8, 9, kalkulator | Memodelkan data sendiri |
| 6 | 10, 11, buku kontak | Menyimpan banyak data dan menangani kesalahan |
| 7 | 12 dan 13 | Merapikan berkas dan menulis tes |
| 8 | 14 sampai 16 | Membaca kode Rust buatan orang lain |
| 9 | 17 dan 18 | Menjalankan beberapa pekerjaan bersamaan |
| 10 | 19 | Menyelesaikan aplikasi daftar tugas |

### Isi setiap bab

Semua bab disusun dengan urutan yang sama, jadi kamu selalu tahu sedang di mana:

- **Di bab ini** memberi tahu apa yang akan kamu bisa.
- Penjelasan dan contoh kode, lengkap dengan hasilnya.
- **Yang sering keliru** berisi kesalahan yang hampir pasti kamu temui.
- **Latihan** untuk dikerjakan sendiri. Jawabannya tersembunyi sampai kamu klik.
- **Cek pemahaman** berupa kuis singkat, lalu **Ringkasan**.

Tombol **Jalankan** di atas contoh kode membuka kode itu di Rust Playground, jadi kamu bisa mengubah dan mencobanya tanpa memasang apa pun. Lingkaran di samping nama bab menandai bab yang sudah selesai. Catatan itu hanya tersimpan di browser yang kamu pakai.

### Kalau macet

Lakukan berurutan, dan berhenti begitu masalahnya selesai:

- Baca pesan error dari baris paling atas.
- Bandingkan kodemu dengan contoh, huruf demi huruf. Cek tanda kurung, titik koma, dan kutip.
- Hapus bagian yang baru kamu tulis sampai program jalan lagi, lalu tambahkan sedikit demi sedikit.
- Istirahat sebentar. Banyak bug ketemu setelah ditinggal minum.

## apa-itu-program | Sebelum mulai: program dan terminal

:: Di bab ini
- Tahu apa itu program, kode, dan compiler
- Bisa berpindah folder lewat terminal

### Apa itu program?

**Program** adalah daftar perintah untuk komputer, mirip resep masakan. Komputer mengerjakannya dari atas ke bawah, persis seperti yang tertulis. Kalau resepnya bilang "masukkan garam 10 kg", komputer akan memasukkan 10 kg. Ia tidak menebak maksudmu.

**Kode** adalah teks resep itu. Karena komputer hanya mengerti angka 0 dan 1, kode harus diterjemahkan dulu. Penerjemahnya disebut **compiler**, dan pekerjaan menerjemahkan itu disebut *mengompilasi*.

Sebelum menerjemahkan, compiler Rust memeriksa kodemu. Kalau ada yang tidak beres, ia berhenti dan menjelaskan masalahnya. Karena itu kamu akan sering melihat error saat menulis, tetapi lebih jarang kena masalah saat programnya dipakai.

@@VIDEO compiler | Animasi: kode ditolak compiler, diperbaiki, lalu menjadi program | Baris pertama kurang titik koma, jadi compiler menolaknya. Setelah ditambahkan, kode lolos dan menjadi program.

### Kenalan dengan terminal

Biasanya kamu membuka folder dengan mengklik. Di **terminal**, kamu mengetik perintahnya lalu menekan Enter. Di macOS buka aplikasi Terminal, di Windows buka PowerShell, di Linux biasanya Ctrl+Alt+T.

Perintah berikut berlaku di ketiganya:

| Ketik | Artinya |
|---|---|
| `pwd` | Saya sedang di folder mana? |
| `ls` | Ada apa saja di folder ini? |
| `cd Documents` | Masuk ke folder Documents |
| `cd ..` | Naik satu folder |
| `mkdir belajar` | Buat folder bernama belajar |

Coba buat folder khusus untuk semua latihanmu:

```sh
mkdir belajar-rust
cd belajar-rust
pwd
```

Baris terakhir seharusnya menampilkan alamat yang berakhiran `belajar-rust`.

Dua hal yang membantu: tombol panah atas memunculkan lagi perintah sebelumnya, dan Ctrl+C menghentikan program yang sedang berjalan.

?? Apa tugas compiler?
( ) Menulis kode untukmu | Bukan. Kodenya kamu yang tulis.
(x) Memeriksa kode dan menerjemahkannya menjadi program | Benar. Kalau pemeriksaannya gagal, program tidak dibuat.
( ) Menyimpan berkas ke folder | Bukan. Menyimpan berkas adalah tugas editor.

:: Ringkasan
- Program adalah perintah yang dijalankan berurutan.
- Compiler memeriksa dan menerjemahkan kode.
- `ls` untuk melihat isi folder, `cd` untuk berpindah folder.

## instalasi | Bab 1. Memasang Rust dan program pertama

:: Di bab ini
- Memasang Rust dan editor
- Membuat, menjalankan, dan mengubah program pertama
- Tahu isi folder sebuah proyek Rust

Kalau belum mau memasang apa pun, buka [play.rust-lang.org](https://play.rust-lang.org), tempel kode, lalu tekan Run. Sebagian besar contoh di sini bisa dicoba di sana.

### Pasang di macOS atau Linux

Buka terminal, tempel perintah ini, lalu tekan Enter:

```sh
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

Perintah itu mengunduh pemasang resmi Rust lalu menjalankannya. Pilih opsi bawaan dengan menekan Enter, lalu tutup dan buka lagi terminalnya. Rust juga butuh *linker*, yaitu alat yang menyatukan hasil kompilasi. Di macOS jalankan `xcode-select --install`. Di Ubuntu atau Debian jalankan `sudo apt install build-essential`.

### Pasang di Windows

Unduh `rustup-init.exe` dari [rustup.rs](https://rustup.rs) dan jalankan. Kalau pemasang meminta Visual Studio C++ Build Tools, setujui, karena itulah linker untuk Windows.

### Periksa hasilnya

Tanyakan nomor versinya ke dua alat yang baru terpasang:

```sh
rustc --version
cargo --version
```

Kalau muncul nomor versi, pemasangan berhasil. Yang baru saja terpasang:

- `rustup` memasang dan memperbarui Rust. Perbarui kapan saja dengan `rustup update`.
- `rustc` adalah **compiler**, penerjemah kode Rust menjadi program yang dimengerti komputer.
- `cargo` mengurus proyek: membuat, menjalankan, menguji, dan mengambil **pustaka**, yaitu kode siap pakai buatan orang lain. Cargo akan kamu pakai terus.

Untuk menulis kode, pakai [VS Code](https://code.visualstudio.com) dengan ekstensi **rust-analyzer**. Ekstensi itu menampilkan error dan saran saat kamu mengetik.

### Program pertama

Pastikan terminalmu ada di folder `belajar-rust`, lalu ketik satu per satu:

```sh
cargo new halo
cd halo
cargo run
```

`cargo new` membuat folder proyek bernama `halo`. Kodenya ada di `src/main.rs`, dan Cargo sudah mengisinya dengan program kecil. Karena itu `cargo run` langsung mencetak `Hello, world!`.

Sekarang ganti isinya. Di VS Code, pilih menu File, lalu Open Folder, dan buka folder `halo`. Klik `src/main.rs`, hapus isinya, lalu ketik:

```rs
fn main() {
    // Baris yang diawali dua garis miring adalah komentar.
    println!("Halo, dunia!");
    println!("Saya sedang belajar Rust.");
}
```

- `fn main()` adalah fungsi utama. Program selalu mulai dari sini.
- Kurung kurawal `{ }` membungkus isi fungsi.
- `println!` mencetak satu baris teks. Tanda seru berarti ini *macro*, sejenis fungsi istimewa. Untuk sekarang cukup ingat tandanya.
- Titik koma `;` mengakhiri sebuah perintah.

Perintah cargo yang akan sering kamu ketik:

| Perintah | Gunanya |
|---|---|
| `cargo run` | Mengompilasi lalu menjalankan |
| `cargo check` | Memeriksa error tanpa membuat program, jadi lebih cepat |
| `cargo build --release` | Membuat versi akhir yang dioptimalkan |

### Apa yang terjadi saat cargo run?

`cargo run` mengerjakan dua hal: menerjemahkan kode, lalu menjalankan hasilnya. Setiap kali kamu mengubah kode, simpan dulu berkasnya (Ctrl+S, atau Cmd+S di macOS), baru jalankan `cargo run` lagi.

Isi folder proyekmu sekarang kira-kira begini:

```text
halo/
  Cargo.toml     nama proyek dan daftar pustaka
  Cargo.lock     catatan versi, diurus oleh cargo
  src/
    main.rs      kode yang kamu tulis
  target/        hasil kompilasi, tidak perlu dibuka
```

Sehari-hari kamu hanya membuka `src/main.rs`. Folder `target/` boleh dihapus kapan saja, karena Cargo akan membuatnya lagi.

### Cara mencoba contoh di bab berikutnya

Kamu tidak perlu membuat proyek baru untuk setiap contoh. Pakai terus proyek `halo`: hapus isi `src/main.rs`, ketik contohnya, simpan, lalu jalankan `cargo run`. Setiap program hanya boleh punya satu `fn main()`, jadi jangan menumpuk dua contoh dalam satu berkas.

Di bawah setiap contoh ada kotak **Hasil** untuk dibandingkan dengan terminalmu. Kalau yang muncul kotak **Pesan compiler**, contoh itu memang sengaja salah supaya kamu mengenali pesannya.

### Yang sering keliru

| Yang muncul | Penyebab dan solusinya |
|---|---|
| `command not found: cargo` | Terminal belum mengenal Rust. Tutup lalu buka lagi terminalnya. |
| `The term 'cargo' is not recognized` | Masalah yang sama di Windows. Tutup lalu buka lagi PowerShell. |
| `linker 'cc' not found` | Alat penyatu belum ada. Pasang sesuai petunjuk sistem operasimu di atas. |
| `could not find Cargo.toml` | Kamu belum berada di folder proyek. Jalankan `cd halo` dulu. |
| `expected ;` | Ada titik koma yang tertinggal di akhir baris sebelumnya. |
| `cannot find macro printn` | Salah ketik. Yang benar `println!`, dengan huruf l sebelum n. |

?> Ubah program supaya mencetak namamu, kotamu, dan alasanmu belajar Rust, masing-masing di baris sendiri.

<details><summary>Lihat jawaban</summary>

```rs
fn main() {
    println!("Nama saya Dimas");
    println!("Saya tinggal di Malang");
    println!("Saya ingin membuat game sendiri");
}
```

</details>

?? Kamu mengubah `main.rs`, tetapi hasil di terminal masih yang lama. Apa yang paling mungkin terjadi?
( ) Rust harus dipasang ulang | Tidak perlu. Pemasangannya sudah benar karena programnya bisa jalan.
( ) Komputer harus dinyalakan ulang | Tidak ada hubungannya.
(x) Berkasnya belum disimpan | Benar. Simpan dulu, lalu jalankan `cargo run` lagi.

:: Ringkasan
- `cargo new nama` membuat proyek, `cargo run` menjalankannya.
- Program mulai dari `fn main()`.
- `println!` mencetak satu baris, dan perintah diakhiri titik koma.

# Dasar

## variabel | Bab 2. Variabel dan tipe data

:: Di bab ini
- Menyimpan nilai dalam variabel
- Mengenal angka, teks, dan benar atau salah
- Berhitung dan mencetak hasilnya dengan rapi

**Variabel** adalah nama untuk sebuah nilai, seperti label yang ditempel di kotak. Labelnya nama variabel, isi kotaknya nilai. Buat dengan `let`.

```rs
fn main() {
    let nama = "Sari";
    let umur = 21;
    println!("{nama} berumur {umur} tahun");
    println!("Tahun depan: {}", umur + 1);
}
```

Nama di dalam `{ }` diganti dengan isinya, jadi `{nama}` tercetak sebagai Sari. Untuk perhitungan, pakai `{}` kosong lalu tulis hitungannya setelah koma. Kalau ada dua `{}`, isinya diambil berurutan dari kiri.

Aturan nama variabel: pakai huruf kecil, pisahkan kata dengan garis bawah, dan jangan diawali angka. Contohnya `harga_total` atau `umur2`. Pilih nama yang menjelaskan isinya, karena `harga_total` lebih mudah dibaca daripada `ht`.

### Variabel tidak bisa diubah, kecuali diminta

Coba jalankan ini:

```gagal E0384
fn main() {
    let skor = 10;
    println!("Skor: {skor}");
    skor = 20;
    println!("Skor: {skor}");
}
```

Compiler menolak dan memberi saran: tambahkan `mut` (dari *mutable*, bisa diubah).

```rs
fn main() {
    let mut skor = 10;
    println!("Skor: {skor}");
    skor = 20;
    // sama dengan skor = skor + 5
    skor += 5;
    println!("Skor: {skor}");
}
```

Awalnya ini terasa cerewet. Gunanya baru terasa saat membaca kode yang panjang: nilai tanpa `mut` pasti tetap sama sampai akhir, jadi tidak perlu dilacak.

### Tipe data dasar

Setiap nilai punya **tipe**. Rust biasanya menebaknya sendiri, tetapi kamu boleh menuliskannya setelah titik dua.

```rs
fn main() {
    // bilangan bulat, boleh negatif
    let jumlah: i32 = -5;
    // bilangan bulat, tidak boleh negatif
    let stok: u32 = 40;
    // bilangan desimal
    let tinggi: f64 = 167.5;
    // benar atau salah
    let aktif: bool = true;
    // satu karakter, kutip tunggal
    let nilai: char = 'A';
    // teks, kutip ganda
    let kota: &str = "Bandung";

    println!("{jumlah} {stok} {tinggi} {aktif} {nilai} {kota}");

    // bulat dibagi bulat hasilnya bulat
    println!("7 / 2 = {}", 7 / 2);
    println!("7.0 / 2.0 = {}", 7.0 / 2.0);
    println!("sisa 7 / 2 = {}", 7 % 2);

    // ubah tipe dengan `as`
    let rata = stok as f64 / 3.0;
    // dua angka di belakang koma
    println!("rata-rata {rata:.2}");
}
```

Nama tipe angka terdiri dari huruf dan ukuran:

- `i` untuk bilangan bulat yang boleh negatif (*integer*).
- `u` untuk bilangan bulat yang tidak boleh negatif (*unsigned*).
- `f` untuk bilangan desimal (*floating point*).
- Angka di belakangnya adalah ukuran tempatnya dalam bit. Makin besar ukurannya, makin besar nilai yang muat.

Untuk belajar, pakai `i32` untuk bilangan bulat dan `f64` untuk desimal. Nanti kamu juga akan melihat `usize`, tipe yang dipakai Rust untuk menghitung banyaknya isi daftar.

Kata `as` di contoh tadi mengubah tipe angka. Kalau desimal diubah menjadi bilangan bulat, angka di belakang komanya dibuang: `2.9 as i32` menjadi 2, bukan 3.

| Tipe | Isinya | Contoh |
|---|---|---|
| `i32` | Bilangan bulat, sekitar -2 miliar sampai 2 miliar | `-5` |
| `i64` | Bilangan bulat yang jauh lebih besar | `8_000_000_000` |
| `u8` | Bilangan bulat 0 sampai 255 | `200` |
| `f64` | Bilangan desimal | `3.14` |
| `bool` | Benar atau salah | `true` |
| `char` | Satu karakter | `'A'` |
| `&str` | Teks | `"halo"` |

Garis bawah di dalam angka hanya untuk memudahkan mata. `8_000_000` sama dengan `8000000`.

### Berhitung

| Tanda | Artinya | Contoh | Hasil |
|---|---|---|---|
| `+` `-` | Tambah, kurang | `7 - 2` | 5 |
| `*` | Kali | `7 * 2` | 14 |
| `/` | Bagi | `7 / 2` | 3 |
| `%` | Sisa bagi | `7 % 2` | 1 |

Kali dan bagi dikerjakan lebih dulu, sama seperti di sekolah. Pakai tanda kurung kalau urutannya perlu diubah. Tanda `%` berguna untuk memeriksa genap atau ganjil: angka genap selalu bersisa 0 jika dibagi 2.

### Mencetak dengan rapi

Titik dua di dalam `{ }` mengatur bentuk cetakan. Sebelum titik dua boleh ada nama variabel, dan sesudahnya ada aturannya:

```rs
fn main() {
    let barang = "Kopi";
    let harga = 12500.0;

    // \n pindah baris, \t memberi jarak
    println!("Nota\n----");
    println!("{barang}\tRp{harga}");

    // .1 berarti satu angka di belakang koma
    println!("Diskon {:.1} persen", 12.345);

    // :>6 rata kanan selebar 6 karakter
    println!("[{:>6}]", 42);
    println!("[{:>6}]", 1234);
}
```

Rata kanan berguna untuk daftar harga, karena angkanya jadi berbaris di sisi yang sama. Kurung siku di contoh hanya untuk memperlihatkan spasinya.

### Konstanta

Untuk nilai yang tidak pernah berubah di seluruh program, pakai `const`. Namanya ditulis dengan huruf besar dan tipenya wajib disebut.

```rs
const JAM_SEHARI: u32 = 24;

fn main() {
    println!("Seminggu ada {} jam", JAM_SEHARI * 7);
}
```

Konstanta boleh ditulis di luar `main`, sehingga semua fungsi bisa memakainya. Variabel `let` tidak bisa ditulis di sana.

### Tuple dan array

Satu variabel juga bisa menyimpan beberapa nilai. **Tuple** ditulis dengan kurung biasa dan **array** dengan kurung siku.

```rs
fn main() {
    // Tuple: beberapa nilai, tipenya boleh berbeda
    let orang = ("Budi", 25);
    let (nama, umur) = orang;
    println!("{nama}, {umur}, {}", orang.0);

    // Array: tipenya sama, jumlahnya tetap
    let suhu = [30, 32, 29];
    // hitungan mulai dari 0
    println!("Hari pertama {} derajat", suhu[0]);
    println!("Ada {} data", suhu.len());
}
```

- `orang.0` mengambil isi pertama tuple, `orang.1` isi kedua.
- `let (nama, umur) = orang;` membongkar tuple menjadi dua variabel sekaligus.
- `suhu[0]` mengambil isi pertama array. Hitungannya mulai dari 0, jadi isi ketiga ada di `suhu[2]`.
- `suhu.len()` menghitung isinya. Tulisan `nilai.nama()` seperti ini berarti "jalankan kemampuan milik nilai itu". Kemampuan semacam itu disebut **method**, dan kamu akan sering memakainya.

Pakai tuple untuk beberapa nilai yang berbeda jenis, misalnya nama dan umur. Pakai array untuk kumpulan yang sejenis, misalnya suhu setiap hari.

### Shadowing

Kamu boleh membuat variabel baru dengan nama yang sama. Yang lama tertutup, dan ini disebut *shadowing*. Bedanya dengan `mut`: variabel `mut` hanya bisa berganti nilai, sedangkan di sini tipenya juga boleh berganti.

```rs
fn main() {
    // teks
    let harga = "15000";
    // sekarang angka
    let harga: i32 = harga.parse().unwrap();
    println!("Dua porsi: {}", harga * 2);
}
```

`parse()` mengubah teks menjadi angka. Tulisan `: i32` wajib ada di sini, karena `parse()` perlu tahu kamu mau angka jenis apa. `unwrap()` berarti "ambil hasilnya, dan hentikan program jika gagal". Cara yang lebih aman ada di Bab 11.

### Yang sering keliru

Rust tidak mau mencampur bilangan bulat dan desimal begitu saja:

```gagal E0277
fn main() {
    let jumlah = 3;
    let harga = 2.5;
    println!("{}", jumlah * harga);
}
```

Ubah dulu tipenya supaya sama:

```rs
fn main() {
    let jumlah = 3;
    let harga = 2.5;
    println!("{}", jumlah as f64 * harga);
}
```

Dua lagi yang sering terjadi:

- Memakai kutip tunggal untuk teks. `'halo'` salah, yang benar `"halo"`. Kutip tunggal hanya untuk satu karakter.
- Heran karena `7 / 2` hasilnya 3. Dua bilangan bulat selalu menghasilkan bilangan bulat. Tulis `7.0 / 2.0` kalau mau 3.5.

?> Simpan suhu 30.0 derajat Celsius dalam variabel, lalu cetak nilainya dalam Fahrenheit. Rumusnya C × 9 / 5 + 32.

<details><summary>Lihat jawaban</summary>

```rs
fn main() {
    let celsius = 30.0;
    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;
    println!("{celsius} C = {fahrenheit} F");
}
```

</details>

?> Kamu membeli 3 roti seharga 8.500 dan 2 susu seharga 6.000. Simpan semuanya dalam variabel, lalu cetak totalnya dan kembalian dari uang 50.000.

<details><summary>Lihat jawaban</summary>

```rs
fn main() {
    let harga_roti = 8_500;
    let harga_susu = 6_000;
    let uang = 50_000;

    let total = 3 * harga_roti + 2 * harga_susu;
    println!("Total: {total}");
    println!("Kembalian: {}", uang - total);
}
```

</details>

?? Mana yang benar untuk membuat variabel yang nilainya nanti akan diubah?
( ) `let poin = 0;` | Belum bisa. Tanpa `mut`, nilainya terkunci.
(x) `let mut poin = 0;` | Benar. `mut` mengizinkan nilainya diubah.
( ) `const POIN: i32 = 0;` | Bukan. Konstanta tidak pernah bisa diubah.

:: Ringkasan
- `let` membuat variabel, `let mut` membuat variabel yang boleh diubah.
- `i32` untuk bilangan bulat, `f64` untuk desimal, `bool` untuk benar atau salah.
- Tipe yang berbeda tidak bisa dihitung bersama sebelum diubah dengan `as`.

## fungsi | Bab 3. Fungsi

:: Di bab ini
- Membuat dan memanggil fungsi
- Mengirim data ke fungsi dan menerima hasilnya
- Tahu mengapa titik koma terakhir itu penting

**Fungsi** adalah potongan kode bernama yang bisa dipakai berulang kali. Data yang masuk disebut **parameter**, dan tipenya wajib ditulis. Tipe hasilnya ditulis setelah `->`.

Kamu sudah membuat satu fungsi, yaitu `main`. Fungsi lain dibuat dengan cara yang sama, lalu dipanggil dari `main`:

```rs
fn sapa(nama: &str) {
    println!("Selamat datang, {nama}!");
}

fn luas_persegi_panjang(panjang: f64, lebar: f64) -> f64 {
    panjang * lebar
}

fn main() {
    sapa("Dewi");
    sapa("Raka");

    let luas = luas_persegi_panjang(4.0, 2.5);
    println!("Luasnya {luas} meter persegi");
}
```

Saat `main` memanggil `luas_persegi_panjang(4.0, 2.5)`, Rust mengisi `panjang` dengan 4.0 dan `lebar` dengan 2.5, menjalankan isi fungsinya, lalu membawa hasilnya kembali ke variabel `luas`. Nilai yang dikirim saat memanggil disebut **argumen**. Fungsi `sapa` tidak punya `->` karena hanya mencetak dan tidak mengembalikan apa pun.

@@VIDEO fungsi | Animasi: dua nilai masuk ke fungsi, dihitung, lalu hasilnya kembali ke main | 4.0 dan 2.5 dikirim ke fungsi dan mengisi `panjang` dan `lebar`. Hasil hitungannya, 10, kembali ke `main` dan disimpan di `luas`.

Bagian-bagian sebuah fungsi:

```text
fn  luas  (panjang: f64, lebar: f64)  ->  f64  { panjang * lebar }
|   |      |                              |      |
|   nama   data yang masuk                |      isi, sekaligus hasilnya
kata kunci                                tipe hasil
```

Baris `panjang * lebar` tidak memakai titik koma, dan itu disengaja. Di Rust, baris terakhir tanpa titik koma menjadi **hasil** fungsi. Kalau diberi titik koma, hasilnya hilang:

```gagal E0308
fn tambah(a: i32, b: i32) -> i32 {
    a + b;
}

fn main() {
    println!("{}", tambah(2, 3));
}
```

Pesannya menunjuk titik koma yang harus dihapus. Tanda `()` di pesan itu berarti "tidak ada nilai".

### Keluar lebih awal dengan return

Kata `return` mengembalikan hasil saat itu juga, dan sisa fungsinya dilewati. Biasanya dipakai untuk menyingkirkan kasus khusus di awal:

```rs
fn ongkos_kirim(berat: f64) -> u32 {
    if berat <= 0.0 {
        return 0;
    }
    // Bagian ini hanya dikerjakan jika beratnya lebih dari 0
    10_000 + (berat * 2_000.0) as u32
}

fn main() {
    println!("{}", ongkos_kirim(0.0));
    println!("{}", ongkos_kirim(1.5));
}
```

Berat 0 langsung keluar dengan hasil 0. Berat 1.5 lanjut ke baris terakhir: 10.000 ditambah 3.000. `as u32` diperlukan karena `berat * 2_000.0` berupa desimal, sedangkan fungsinya berjanji mengembalikan `u32`.

### Variabel hanya hidup di dalam kurungnya

Variabel yang dibuat di dalam `{ }` tidak dikenal di luar. Wilayah hidup ini disebut **scope**.

```gagal E0425
fn hitung() {
    let hasil = 10;
    println!("{hasil}");
}

fn main() {
    hitung();
    println!("{hasil}");
}
```

Kalau `main` membutuhkan nilainya, kembalikan nilai itu sebagai hasil fungsi.

### Yang sering keliru

- Lupa menulis tipe parameter. `fn sapa(nama)` ditolak, yang benar `fn sapa(nama: &str)`.
- Jumlah data yang dikirim tidak sama dengan jumlah parameter.
- Membuat fungsi tetapi lupa memanggilnya. Compiler memberi peringatan `function is never used`.

?> Buat fungsi `rata_rata` yang menerima tiga angka `f64` dan mengembalikan rata-ratanya.

<details><summary>Lihat jawaban</summary>

```rs
fn rata_rata(a: f64, b: f64, c: f64) -> f64 {
    (a + b + c) / 3.0
}

fn main() {
    println!("{:.1}", rata_rata(80.0, 90.0, 75.0));
}
```

</details>

?> Buat fungsi `genap` yang menerima `i32` dan mengembalikan `bool`. Petunjuk: pakai `%`.

<details><summary>Lihat jawaban</summary>

```rs
fn genap(angka: i32) -> bool {
    angka % 2 == 0
}

fn main() {
    println!("8 genap? {}", genap(8));
    println!("7 genap? {}", genap(7));
}
```

`angka % 2 == 0` sudah menghasilkan `true` atau `false`, jadi langsung bisa menjadi hasil fungsi.

</details>

?? Apa hasil fungsi `fn f() -> i32 { 5; }`?
( ) 5 | Hampir. Lihat titik koma setelah angka 5.
(x) Tidak dikompilasi | Benar. Titik koma membuang hasilnya, padahal fungsi berjanji mengembalikan `i32`.
( ) 0 | Rust tidak pernah mengisi nilai bawaan diam-diam.

:: Ringkasan
- Tulis `fn nama(data: Tipe) -> TipeHasil`.
- Baris terakhir tanpa titik koma adalah hasilnya.
- Variabel tidak dikenal di luar kurung kurawalnya.

## alur | Bab 4. Percabangan dan perulangan

:: Di bab ini
- Membuat program mengambil keputusan
- Mengulang pekerjaan tanpa menulis kode berulang

Sampai di sini programmu selalu berjalan lurus dari atas ke bawah. Di bab ini ia belajar memilih jalan dan mengulang.

### Memilih dengan if

`if` menjalankan sebuah blok hanya jika syaratnya benar. `else` menangani sisanya:

```rs
fn main() {
    let nilai = 78;

    if nilai >= 85 {
        println!("Sangat baik");
    } else if nilai >= 70 {
        println!("Baik");
    } else {
        println!("Perlu latihan lagi");
    }

    // if juga menghasilkan nilai
    let status = if nilai >= 60 { "lulus" } else { "mengulang" };
    println!("Status: {status}");
}
```

Syarat diperiksa dari atas. Begitu ada yang benar, isinya dijalankan dan sisanya dilewati. Nilai 78 tidak lolos syarat pertama, lolos yang kedua, jadi yang tercetak "Baik".

Pembandingnya: `==` sama dengan, `!=` tidak sama, `<`, `>`, `<=`, `>=`. Gabungkan syarat dengan `&&` (dan), `||` (atau), dan balikkan dengan `!` (bukan).

| Syarat | Benar jika |
|---|---|
| `umur >= 17 && punya_ktp` | Dua-duanya benar |
| `hari_libur \|\| sakit` | Salah satu atau dua-duanya benar |
| `!hujan` | `hujan` bernilai salah |

```rs
fn main() {
    let umur = 20;
    let punya_ktp = true;

    if umur >= 17 && punya_ktp {
        println!("Boleh masuk");
    }
    if !(umur >= 60) {
        println!("Harga tiket normal");
    }
}
```

Umur 20 dan punya KTP, jadi syarat pertama benar. Syarat kedua dibaca "kalau umurnya bukan 60 ke atas", dan itu juga benar.

### Mengulang

Rust punya tiga cara mengulang:

| Tulis | Mengulang | Pakai saat |
|---|---|---|
| `for` | Sekali untuk setiap isi | Sudah jelas apa yang mau diulang |
| `while` | Selama syaratnya benar | Tidak tahu berapa kali, tetapi tahu syaratnya |
| `loop` | Terus sampai bertemu `break` | Berhentinya ditentukan di tengah jalan |

```rs
fn main() {
    // 1..=3 berarti 1 sampai 3, termasuk 3. Tanpa "=" angka 3 tidak ikut.
    for i in 1..=3 {
        println!("Putaran {i}");
    }

    for buah in ["mangga", "jeruk"] {
        println!("Saya suka {buah}");
    }

    let mut sisa = 3;
    while sisa > 0 {
        println!("Hitung mundur {sisa}");
        sisa -= 1;
    }

    let mut angka = 1;
    let hasil = loop {
        angka *= 2;
        if angka > 50 {
            // berhenti dan bawa nilai keluar
            break angka;
        }
    };
    println!("Pangkat dua pertama di atas 50: {hasil}");
}
```

Di `for i in 1..=3`, variabel `i` berisi 1 di putaran pertama, lalu 2, lalu 3. `sisa -= 1` adalah singkatan dari `sisa = sisa - 1`. Tanpa baris itu, `while` tidak akan pernah selesai. Pada `loop`, `angka` menjadi 2, 4, 8, 16, 32, lalu 64, dan 64 itulah yang dibawa keluar oleh `break`.

`break` menghentikan perulangan, sedangkan `continue` melompat ke putaran berikutnya. Contoh keduanya dalam satu perulangan:

```rs
fn main() {
    for i in 1..=10 {
        if i % 2 == 0 {
            continue; // lewati angka genap
        }
        if i > 7 {
            break; // selesai
        }
        println!("{i}");
    }
}
```

Angka genap dilewati oleh `continue`. Saat `i` bernilai 9, `break` menghentikan perulangan, jadi yang tercetak hanya 1, 3, 5, dan 7.

### Menelusuri perulangan

Kalau bingung apa yang dilakukan sebuah perulangan, jalankan di kepala sambil mencatat isinya di tabel. Misalnya untuk menjumlahkan 1 sampai 4:

```rs
fn main() {
    let mut total = 0;
    for i in 1..=4 {
        total += i;
        println!("i = {i}, total = {total}");
    }
    println!("Hasil akhir {total}");
}
```

| Putaran | `i` | `total` sebelum | `total` sesudah |
|---|---|---|---|
| 1 | 1 | 0 | 1 |
| 2 | 2 | 1 | 3 |
| 3 | 3 | 3 | 6 |
| 4 | 4 | 6 | 10 |

@@VIDEO putaran | Animasi: angka 1 sampai 4 ditambahkan ke total satu per satu | Setiap putaran, `i` berisi angka berikutnya, lalu ditambahkan ke `total`. Isi `total` berubah dari 0 menjadi 1, 3, 6, dan akhirnya 10.

Mencetak isi variabel di tengah perulangan seperti ini juga cara paling mudah untuk mencari kesalahan.

### Yang sering keliru

Syarat `if` harus berupa benar atau salah. Angka tidak otomatis dianggap benar:

```gagal E0308
fn main() {
    let sisa = 3;
    if sisa {
        println!("Masih ada");
    }
}
```

Tulis pertanyaannya dengan lengkap: `if sisa > 0`.

- Memakai `=` untuk membandingkan. Satu `=` mengisi nilai, dua `==` membandingkan.
- Perulangan tidak pernah berhenti karena syaratnya tidak pernah berubah. Tekan Ctrl+C untuk menghentikannya.
- Batas meleset satu. `1..5` berhenti di 4, `1..=5` berhenti di 5.

?> Cetak angka 1 sampai 15. Ganti kelipatan 3 dengan `Fizz`, kelipatan 5 dengan `Buzz`, dan kelipatan keduanya dengan `FizzBuzz`.

<details><summary>Lihat jawaban</summary>

```rs
fn main() {
    for i in 1..=15 {
        if i % 15 == 0 {
            println!("FizzBuzz");
        } else if i % 3 == 0 {
            println!("Fizz");
        } else if i % 5 == 0 {
            println!("Buzz");
        } else {
            println!("{i}");
        }
    }
}
```

Kelipatan 15 harus diperiksa paling dulu. Kalau `i % 3` ditaruh di atas, angka 15 berhenti di sana dan tercetak `Fizz`, karena 15 memang habis dibagi 3.

</details>

?> Cetak tabel perkalian 7, dari 7 x 1 sampai 7 x 10.

<details><summary>Lihat jawaban</summary>

```rs
fn main() {
    let n = 7;
    for i in 1..=10 {
        println!("{n} x {i} = {}", n * i);
    }
}
```

</details>

?> Cetak segitiga bintang setinggi 4 baris. Petunjuk: `print!` mencetak tanpa pindah baris, dan kamu butuh `for` di dalam `for`.

<details><summary>Lihat jawaban</summary>

```rs
fn main() {
    for baris in 1..=4 {
        for _ in 0..baris {
            print!("*");
        }
        println!();
    }
}
```

`for` yang luar mengurus baris, `for` yang dalam mencetak bintangnya. Di baris ke-3, `0..baris` berputar tiga kali, jadi keluar tiga bintang. `println!()` kosong hanya pindah baris. Tanda `_` dipakai karena nomor putarannya tidak kita butuhkan.

</details>

?? Berapa kali `for i in 0..3` berputar?
( ) 2 kali | Kurang satu. Hitungannya mulai dari 0.
(x) 3 kali | Benar, untuk 0, 1, dan 2.
( ) 4 kali | Itu kalau ditulis `0..=3`.

:: Ringkasan
- `if`, `else if`, dan `else` memilih jalan berdasarkan syarat.
- `for` untuk jumlah yang sudah jelas, `while` untuk syarat, `loop` sampai `break`.
- Kalau bingung, cetak isi variabel di setiap putaran.

## tebak-angka | Bab 5. Proyek kecil: tebak angka

:: Di bab ini
- Membaca ketikan pengguna
- Memecah masalah menjadi langkah kecil
- Menyelesaikan game pertamamu

### Membaca ketikan pengguna

Sejauh ini semua data ditulis di dalam kode. Sekarang kita minta dari pengguna:

```masuk Sari
use std::io;

fn main() {
    println!("Siapa namamu?");

    let mut nama = String::new();
    io::stdin().read_line(&mut nama).expect("gagal membaca");

    let nama = nama.trim();
    println!("Halo, {nama}!");
}
```

- `use std::io` mengambil alat untuk membaca dan menulis dari `std`, pustaka bawaan Rust.
- `String::new()` menyiapkan teks kosong.
- `read_line(&mut nama)` menunggu pengguna mengetik lalu menekan Enter, dan menyimpan ketikannya ke `nama`. Arti `&mut` dibahas di Bab 7.
- `expect(...)` menghentikan program dengan pesan itu kalau pembacaan gagal.
- `trim()` membuang tanda Enter yang ikut terbaca.

### Rancang dulu, baru tulis

Pemrogram jarang langsung menulis program utuh. Biasanya dipecah dulu:

- Siapkan angka rahasia.
- Minta tebakan.
- Bandingkan, lalu beri tahu hasilnya.
- Ulangi sampai benar.

### Versi pertama: satu kali tebak

Buat proyek baru. Kalau terminalmu masih di dalam folder `halo`, naik dulu satu folder:

```sh
cd ..
cargo new tebak_angka
cd tebak_angka
```

Angka rahasianya kita tulis langsung supaya mudah diuji. Belum ada perulangan.

```masuk 30
use std::io;

fn main() {
    let rahasia = 42;
    println!("Tebak angkanya!");

    let mut masukan = String::new();
    io::stdin().read_line(&mut masukan).expect("gagal membaca");
    let tebakan: i32 = masukan.trim().parse().expect("harus angka");

    if tebakan < rahasia {
        println!("Terlalu kecil");
    } else if tebakan > rahasia {
        println!("Terlalu besar");
    } else {
        println!("Benar!");
    }
}
```

Baris `let tebakan` dibaca dari kiri ke kanan: ambil ketikannya, buang Enter dengan `trim()`, ubah menjadi angka dengan `parse()`, dan berhenti dengan pesan "harus angka" kalau gagal.

Jalankan beberapa kali dengan angka 30, 50, dan 42. Setelah ketiganya benar, baru lanjut.

### Versi lengkap

Sekarang tambahkan perulangan, angka rahasia yang berubah-ubah, dan penanganan salah ketik. Ganti isi `src/main.rs` menjadi:

```cek
use std::cmp::Ordering;
use std::io;
use std::time::{SystemTime, UNIX_EPOCH};

// Angka acak sederhana dari jam komputer, antara 1 dan 100.
fn angka_rahasia() -> u32 {
    let waktu = SystemTime::now().duration_since(UNIX_EPOCH).unwrap();
    waktu.subsec_micros() % 100 + 1
}

fn main() {
    let rahasia = angka_rahasia();
    let mut percobaan = 0;
    println!("Tebak angka 1 sampai 100!");

    loop {
        let mut masukan = String::new();
        io::stdin().read_line(&mut masukan).expect("gagal membaca");

        let tebakan: u32 = match masukan.trim().parse() {
            Ok(angka) => angka,
            Err(_) => {
                println!("Ketik angka, ya.");
                continue;
            }
        };
        percobaan += 1;

        match tebakan.cmp(&rahasia) {
            Ordering::Less => println!("Terlalu kecil"),
            Ordering::Greater => println!("Terlalu besar"),
            Ordering::Equal => {
                println!("Benar! Kamu butuh {percobaan} kali.");
                break;
            }
        }
    }
}
```

Ada beberapa hal baru di sini. Cukup pahami garis besarnya, karena sebagian dibahas lagi nanti:

- **Angka rahasia.** `SystemTime::now()` membaca jam komputer, dan `subsec_micros()` mengambil bagian mikrodetiknya, yaitu angka yang berganti sangat cepat. `% 100` menyisakan 0 sampai 99, lalu `+ 1` menjadikannya 1 sampai 100.
- **`match`** mencocokkan sebuah nilai dengan beberapa kemungkinan, dan menjalankan yang cocok. Penjelasan lengkapnya di Bab 9.
- **`Ok` dan `Err`.** `parse()` menghasilkan `Ok(angka)` jika berhasil atau `Err` jika gagal. Kalau berhasil, angkanya masuk ke `tebakan`. Kalau gagal, pesannya dicetak dan `continue` mengulang dari awal. Tanda `_` berarti rincian kesalahannya tidak kita pakai.
- **`cmp`** membandingkan dua nilai. Hasilnya salah satu dari `Less` (lebih kecil), `Greater` (lebih besar), atau `Equal` (sama).
- **`String::new()` ada di dalam `loop`** karena `read_line` menambahkan ketikan ke teks yang sudah ada. Kalau `masukan` dibuat sekali di luar, tebakan kedua akan menempel di belakang tebakan pertama.

Angka acak dari jam cukup untuk bermain, tetapi tidak untuk hal penting seperti kata sandi. Untuk angka acak yang sungguhan, pemrogram Rust memakai pustaka `rand`, yang dipasang dengan `cargo add rand`.

?> Batasi pemain menjadi 7 kali tebakan. Jika habis, tampilkan angka rahasianya.

<details><summary>Lihat petunjuk</summary>

Setelah blok `match tebakan.cmp(...)`, periksa `if percobaan == 7`. Di dalamnya, cetak `rahasia` lalu panggil `break`.

</details>

<details><summary>Lihat jawaban lengkap</summary>

Sisipkan ini setelah `match tebakan.cmp(&rahasia) { ... }`, masih di dalam `loop`:

```text
if percobaan == 7 {
    println!("Kesempatan habis. Angkanya {rahasia}.");
    break;
}
```

</details>

?? Pemain mengetik `abc`. Apa yang terjadi di versi lengkap?
( ) Program berhenti dengan error | Itu yang terjadi di versi pertama, karena memakai `expect`.
(x) Muncul pesan, lalu pemain diminta menebak lagi | Benar. Bagian `Err(_)` mencetak pesan, dan `continue` kembali ke awal perulangan.
( ) Dihitung sebagai satu percobaan | Tidak, karena `continue` melompat sebelum `percobaan += 1`.

:: Ringkasan
- `read_line` membaca ketikan, `trim` membersihkannya, `parse` mengubahnya menjadi angka.
- Mulai dari versi paling sederhana yang bisa jalan, lalu tambah sedikit demi sedikit.

# Inti Rust

## ownership | Bab 6. Ownership: siapa pemilik data ini?

:: Di bab ini
- Tahu siapa pemilik sebuah data
- Mengerti mengapa variabel tiba-tiba "tidak boleh dipakai lagi"
- Bisa memperbaiki error E0382

Bab ini biasanya yang paling lama dicerna. Wajar kalau harus dibaca dua kali.

Program menyimpan data di memori, dan memori itu harus dikosongkan setelah tidak dipakai. Di bahasa C, pemrogram mengosongkannya sendiri dan bisa lupa. Di Python atau Java, ada pembersih otomatis (*garbage collector*) yang bekerja sambil program berjalan, dan itu memakan waktu serta memori. Di Rust, **setiap data punya satu pemilik, dan data dibuang saat pemiliknya selesai.**

Bayangkan sebuah buku. Aturannya:

- Setiap buku punya tepat satu pemilik.
- Buku bisa diberikan ke orang lain. Setelah itu kamu tidak memegangnya lagi.
- Saat pemiliknya pergi, bukunya ikut dibuang.

Contoh di bab ini memakai `String::from("halo")`, yang membuat teks milik variabel itu sendiri dan bisa diubah. Teks biasa seperti `"halo"` menempel di dalam program dan tidak bisa diubah. Tipe `String` dipakai di sini karena aturan kepemilikan paling terlihat padanya.

"Pergi" berarti program sampai di kurung kurawal penutup `}` tempat variabel itu dibuat:

```gagal E0425
fn main() {
    {
        let pesan = String::from("sementara");
        println!("{pesan}");
    } // pesan dibuang di sini
    println!("{pesan}");
}
```

Cetakan pertama boleh, karena masih di dalam kurung yang sama. Cetakan kedua ditolak, karena `pesan` sudah tidak ada.

### Stack dan heap

Memori dibagi menjadi dua tempat:

- **Stack** seperti meja kerja: kecil dan cepat dijangkau, tetapi ukuran setiap barangnya harus pasti. Angka disimpan di sini.
- **Heap** seperti gudang: lebih longgar, dan barangnya boleh membesar, tetapi perlu waktu untuk mencari tempat. Isi `String` disimpan di sini, karena teks bisa bertambah panjang.

Variabel `String` sendiri tetap ada di stack. Yang disimpannya adalah alamat teksnya di heap, seperti catatan "barangnya di rak nomor 7".

@@VIDEO heap | Animasi: angka di stack, teks di heap, dan alamat yang menghubungkannya | Angka `a` muat langsung di stack. Isi teks `s` ada di heap, dan stack hanya mencatat alamatnya. Karena itu teksnya bisa bertambah panjang.

### Data berpindah tangan

Sekarang coba berikan data dari satu variabel ke variabel lain, lalu pakai yang lama:

```gagal E0382
fn main() {
    let s1 = String::from("halo");
    let s2 = s1;
    println!("{s1}");
    println!("{s2}");
}
```

`let s2 = s1` tidak menggandakan teksnya. Yang disalin ke `s2` hanya alamatnya, lalu kepemilikannya **pindah** (*move*), sehingga `s1` tidak berlaku lagi. Kalau keduanya tetap menjadi pemilik, teks yang sama akan dibuang dua kali di akhir program, dan itu merusak memori. Klik peraga ini baris demi baris untuk melihatnya:

<div id="tempat-alat"></div>


Kalau diikuti baris demi baris:

| Baris | Pemilik | `s1` | `s2` |
|---|---|---|---|
| `let s1 = String::from("halo");` | `s1` | Aktif | Belum ada |
| `let s2 = s1;` | `s2` | Mati | Aktif |
| `}` di akhir | Teks dibuang | Mati | Mati |

Kalau memang butuh dua salinan, minta terang-terangan dengan `clone()`:

```rs
fn main() {
    let s1 = String::from("halo");
    let s2 = s1.clone();
    println!("{s1} dan {s2}");

    // Angka, bool, dan char kecil sekali, jadi otomatis disalin.
    let a = 5;
    let b = a;
    println!("{a} dan {b}");
}
```

Setelah `clone()` ada dua teks terpisah di heap, masing-masing dengan pemiliknya. Mengubah yang satu tidak mengubah yang lain.

### Fungsi juga mengambil kepemilikan

Mengirim data ke fungsi sama seperti mengisi variabel lain: kepemilikannya ikut pindah.

```rs
fn cetak(teks: String) {
    println!("Isi: {teks}");
} // teks selesai di sini, datanya dibuang

fn buat_salam(nama: &str) -> String {
    // hasilnya diberikan ke pemanggil
    format!("Halo, {nama}")
}

fn main() {
    let salam = buat_salam("Tono");
    cetak(salam);
    // println!("{salam}"); akan error, karena salam sudah diberikan ke cetak
}
```

Urutan kejadiannya:

- `buat_salam` membuat `String` baru dan menyerahkannya ke variabel `salam`. `format!` bekerja seperti `println!`, tetapi hasilnya menjadi `String`, tidak dicetak.
- `cetak(salam)` menyerahkan teks itu ke parameter `teks`. Sejak saat ini `salam` tidak berlaku.
- `cetak` selesai, `teks` sampai di `}`, dan datanya dibuang.

Repot kalau setiap memanggil fungsi datanya hilang. Bab berikutnya menyelesaikan masalah ini.

### Mana yang pindah, mana yang disalin?

| Disalin otomatis | Berpindah pemilik |
|---|---|
| `i32`, `u8`, `f64`, dan angka lain | `String` |
| `bool` | `Vec` (daftar, Bab 10) |
| `char` | Kebanyakan tipe buatanmu sendiri |
| `&str` dan pinjaman lain dengan `&` | `Box` (Bab 17) |

Cara mengingatnya: data kecil yang ukurannya pasti akan disalin. Data yang isinya bisa membesar akan berpindah.

### Yang sering keliru

Kalau kamu melihat `borrow of moved value` atau `use of moved value`, data itu sudah pindah. Pilih salah satu jalan keluar:

| Pilihan | Kapan dipakai |
|---|---|
| Pinjamkan dengan `&` | Fungsi hanya perlu membaca. Ini pilihan pertama, dan dibahas di Bab 7. |
| Kembalikan dari fungsi | Fungsi mengolah data, lalu menyerahkannya lagi |
| Salin dengan `clone()` | Kamu memang butuh dua data terpisah |

?> Tebak dulu: apakah `let x = 10; let y = x; println!("{x}");` berhasil? Mengapa berbeda dari `String`?

<details><summary>Lihat jawaban</summary>

Berhasil. Angka berukuran tetap dan tersimpan seluruhnya di stack, jadi Rust menyalinnya. Tipe seperti ini disebut punya sifat `Copy`.

</details>

?> Kode `let a = String::from("kopi"); let b = a; println!("{a} {b}");` ditolak. Perbaiki supaya mencetak `kopi kopi`.

<details><summary>Lihat jawaban</summary>

```rs
fn main() {
    let a = String::from("kopi");
    let b = a.clone();
    println!("{a} {b}");
}
```

</details>

?? Setelah `let x = String::from("a"); let y = x;`, siapa pemilik teksnya?
( ) `x` dan `y` berdua | Tidak mungkin. Pemiliknya selalu satu.
( ) `x` | Tadinya iya, tetapi sudah diserahkan.
(x) `y` | Benar, dan `x` tidak bisa dipakai lagi.

?? Mengapa Rust tidak langsung menyalin saja setiap kali?
(x) Data di heap bisa sangat besar | Benar. Menyalin diam-diam bisa membuat program lambat, jadi kamu harus memintanya dengan `clone()`.
( ) Karena teks tidak bisa disalin | Bisa, dengan `clone()`.
( ) Karena variabel hanya boleh dibuat sekali | Tidak ada aturan seperti itu.

:: Ringkasan
- Setiap data punya tepat satu pemilik.
- Mengisi variabel lain atau mengirim ke fungsi memindahkan kepemilikan.
- Data dibuang saat pemiliknya sampai di `}`.
- Angka, `bool`, dan `char` disalin, bukan dipindah.

## borrowing | Bab 7. Borrowing: meminjam tanpa memiliki

:: Di bab ini
- Meminjamkan data ke fungsi tanpa kehilangan data itu
- Mengubah data lewat pinjaman
- Mengerti aturan "banyak pembaca atau satu pengubah"

Di dunia nyata, teman bisa membaca bukumu tanpa menjadi pemiliknya. Setelah selesai, bukunya tetap milikmu.

Tanda `&` berarti "pinjam". Kamu boleh membaca datanya, tetapi pemiliknya tetap sama. Pinjaman ini disebut **reference**.

```rs
fn panjang(teks: &String) -> usize {
    teks.len()
}

fn main() {
    let kata = String::from("belajar");
    // dipinjamkan
    let n = panjang(&kata);
    // masih bisa dipakai
    println!("{kata} punya {n} huruf");
}
```

Tanda `&` ditulis di dua tempat: di tipe parameternya, dan saat memanggil fungsinya. `len()` sebenarnya menghitung byte. Untuk kata tanpa huruf beraksen, jumlahnya sama dengan jumlah huruf (lihat Bab 10).

Untuk mengubah data pinjaman, pakai `&mut`. Pemiliknya juga harus `mut`.

```rs
fn tambah_seru(teks: &mut String) {
    teks.push('!');
}

fn main() {
    let mut kata = String::from("Semangat");
    tambah_seru(&mut kata);
    tambah_seru(&mut kata);
    println!("{kata}");
}
```

`tambah_seru` mengubah `kata` yang asli, bukan salinannya. Karena dipanggil dua kali, tanda serunya ada dua.

### Aturan peminjaman

| Ditulis | Artinya | Boleh mengubah? | Pemilik kehilangan data? |
|---|---|---|---|
| `teks: String` | Diserahkan | Ya, sekarang miliknya | Ya |
| `teks: &String` | Dipinjam untuk dibaca | Tidak | Tidak |
| `teks: &mut String` | Dipinjam untuk diubah | Ya | Tidak |

Pada satu waktu, pilih salah satu:

- banyak pinjaman untuk membaca (`&`), atau
- tepat satu pinjaman untuk mengubah (`&mut`).

Bayangkan papan tulis di kelas. Semua orang boleh membacanya bersama, tetapi kalau ada yang sedang menghapus dan menulis ulang, yang lain menunggu dulu. Contoh yang melanggar:

```gagal E0502
fn main() {
    let mut daftar = vec![1, 2, 3];
    let pertama = &daftar[0];
    daftar.push(4);
    println!("{pertama}");
}
```

`vec![1, 2, 3]` membuat `Vec`, yaitu daftar yang bisa bertambah panjang, dan `push(4)` menambahkan 4 di ujungnya. Masalahnya ada di `pertama`, yang masih meminjam isi daftar saat daftarnya diubah.

Menambah isi bisa membuat daftar dipindah ke tempat lain di memori, sehingga `pertama` menunjuk ke alamat kosong. Rust mencegahnya sebelum program sempat berjalan.

@@VIDEO vec | Animasi: isi daftar pindah tempat sehingga pinjaman menunjuk tempat kosong | Daftar yang penuh pindah ke tempat lebih luas. `pertama` masih menunjuk alamat lama yang sudah kosong. Di Rust ini tidak pernah terjadi, karena kodenya ditolak lebih dulu.

Solusinya, selesaikan dulu pemakaian pinjaman:

```rs
fn main() {
    let mut daftar = vec![1, 2, 3];
    let pertama = &daftar[0];
    // pinjaman terakhir dipakai di sini
    println!("{pertama}");
    // jadi sekarang boleh diubah
    daftar.push(4);
    println!("{daftar:?}");
}
```

`{:?}` dipakai untuk mengintip isi data. Daftar seperti `Vec` tidak bisa dicetak dengan `{}` biasa.

### Tanda bintang: membuka pinjaman

Pinjaman hanyalah penunjuk ke data. Untuk menyentuh nilai yang ditunjuknya, tulis `*` di depannya:

```rs
fn main() {
    let mut poin = 10;
    let p = &mut poin;
    // ubah nilai yang ditunjuk p
    *p += 5;
    println!("{poin}");
}
```

`p` adalah pinjamannya, `*p` adalah nilainya. Saat memanggil method dengan titik, Rust membuka pinjaman itu untukmu. Karena itu `teks.push('!')` di atas tidak butuh bintang.

### Slice: meminjam sebagian

**Slice** adalah pinjaman ke sebagian data, misalnya empat huruf pertama sebuah teks. Rentangnya ditulis `[awal..akhir]`, dan nomor akhirnya tidak ikut.

```rs
fn kata_pertama(teks: &str) -> &str {
    teks.split(' ').next().unwrap_or("")
}

fn main() {
    let kalimat = String::from("Rust itu menyenangkan");
    println!("{}", kata_pertama(&kalimat));
    println!("{}", &kalimat[0..4]);

    let angka = [10, 20, 30, 40];
    println!("{:?}", &angka[1..3]);
}
```

Isi `kata_pertama` dibaca dari kiri ke kanan:

- `split(' ')` memotong teks di setiap spasi.
- `next()` mengambil potongan pertama. Potongannya mungkin tidak ada, jadi hasilnya terbungkus `Option` (Bab 9).
- `unwrap_or("")` mengambil isinya, atau memakai teks kosong kalau tidak ada.

`&kalimat[0..4]` mengambil nomor 0, 1, 2, dan 3, yaitu `Rust`.

`String` adalah teks yang kamu miliki dan bisa kamu ubah. `&str` adalah pinjaman ke teks. Kebiasaan yang baik: terima `&str` di parameter fungsi, simpan `String` di data milikmu.

| | `String` | `&str` |
|---|---|---|
| Dibuat dengan | `String::from("a")` atau `"a".to_string()` | `"a"` |
| Bisa bertambah panjang? | Ya, jika `mut` | Tidak |
| Cocok untuk | Data yang disimpan | Parameter fungsi, teks tetap |

Mengubah `String` menjadi `&str` cukup dengan menambahkan `&` di depannya.

### Yang sering keliru

Lupa `mut` di pemiliknya:

```gagal E0596
fn main() {
    let kata = String::from("Halo");
    let r = &mut kata;
    r.push('!');
    println!("{r}");
}
```

Pemilik harus lebih dulu mengizinkan perubahan: `let mut kata`.

Dua pinjaman `&mut` pada saat yang sama:

```gagal E0499
fn main() {
    let mut kata = String::from("Halo");
    let a = &mut kata;
    let b = &mut kata;
    a.push('!');
    b.push('?');
}
```

Selesaikan pemakaian `a` dulu, baru buat `b`:

```rs
fn main() {
    let mut kata = String::from("Halo");
    let a = &mut kata;
    a.push('!');
    let b = &mut kata;
    b.push('?');
    println!("{kata}");
}
```

?> Buat fungsi `gandakan(angka: &mut i32)` yang mengalikan angka dengan dua. Ingat tanda bintang untuk mengubah nilai di balik pinjaman.

<details><summary>Lihat jawaban</summary>

```rs
fn gandakan(angka: &mut i32) {
    *angka *= 2;
}

fn main() {
    let mut poin = 21;
    gandakan(&mut poin);
    println!("{poin}");
}
```

</details>

?> Buat fungsi `jumlah(angka: &[i32]) -> i32` yang menjumlahkan semua isi slice dengan `for`.

<details><summary>Lihat jawaban</summary>

```rs
fn jumlah(angka: &[i32]) -> i32 {
    let mut total = 0;
    for n in angka {
        total += n;
    }
    total
}

fn main() {
    let data = [5, 10, 15];
    println!("{}", jumlah(&data));
    println!("{}", jumlah(&data[1..]));
}
```

`&data[1..]` berarti mulai dari nomor 1 sampai akhir.

</details>

?? Fungsimu hanya perlu mencetak sebuah nama. Parameter mana yang paling cocok?
( ) `nama: String` | Bisa, tetapi pemanggil kehilangan datanya.
( ) `nama: &mut String` | Berlebihan. Fungsi ini tidak mengubah apa pun.
(x) `nama: &str` | Benar. Cukup membaca, dan menerima `String` yang dipinjam maupun teks biasa.

:: Ringkasan
- `&` meminjam untuk membaca, `&mut` meminjam untuk mengubah.
- Boleh banyak `&`, atau satu `&mut`, tidak keduanya bersamaan.
- Pinjaman selesai setelah terakhir kali dipakai.

## struct | Bab 8. Struct: membuat tipe sendiri

:: Di bab ini
- Mengelompokkan data yang berhubungan
- Menambahkan kemampuan (method) ke data itu

Misalkan kamu menyimpan data siswa: nama, umur, nilai. Tiga variabel terpisah mudah tertukar kalau siswanya banyak. **Struct** mengelompokkan data yang berhubungan menjadi satu paket, seperti formulir dengan beberapa kolom.

```rs
struct Siswa {
    nama: String,
    umur: u32,
    nilai: f64,
}

fn main() {
    let mut siswa = Siswa {
        nama: String::from("Rina"),
        umur: 15,
        nilai: 88.5,
    };

    // Ambil dan ubah isinya dengan titik
    siswa.nilai = 90.0;
    println!("{}, {} tahun", siswa.nama, siswa.umur);
    println!("Nilai {}", siswa.nilai);
}
```

Blok `struct Siswa` di atas hanya bentuk formulirnya. Data sungguhannya baru dibuat di `main` lewat `Siswa { ... }`. Setiap kolom disebut **field**, dan semuanya harus diisi saat data dibuat.

### Method: fungsi milik struct

Struct juga bisa punya fungsi sendiri. Fungsi itu ditulis di blok `impl` dan disebut **method**. Contoh ini mencatat kemajuan membaca buku:

```rs
#[derive(Debug, Clone)]
struct Buku {
    judul: String,
    halaman: u32,
    dibaca: u32,
}

impl Buku {
    // Tanpa self: dipanggil lewat Buku::baru(...)
    fn baru(judul: &str, halaman: u32) -> Self {
        Self { judul: judul.to_string(), halaman, dibaca: 0 }
    }

    // &self: hanya membaca
    fn persen(&self) -> u32 {
        self.dibaca * 100 / self.halaman
    }

    // &mut self: mengubah isinya
    fn baca(&mut self, jumlah: u32) {
        self.dibaca = (self.dibaca + jumlah).min(self.halaman);
    }
}

fn main() {
    let mut buku = Buku::baru("Laskar Pelangi", 500);
    buku.baca(120);
    println!("{}: {}%", buku.judul, buku.persen());
    println!("{buku:?}");
}
```

- Saat kamu menulis `buku.baca(120)`, Rust mengisi `self` dengan `buku`. Jadi `self.dibaca` berarti "field `dibaca` milik buku ini".
- `Self` dengan huruf besar adalah singkatan untuk tipe yang sedang dibahas, di sini `Buku`.
- `halaman` ditulis sekali saja karena nama field dan nama variabelnya sama. Itu singkatan dari `halaman: halaman`.
- `.min(self.halaman)` memilih angka yang lebih kecil, supaya halaman yang dibaca tidak melebihi tebal buku.
- `#[derive(Debug, Clone)]` meminta Rust membuatkan kemampuan otomatis. `Debug` memungkinkan `{:?}`, dan `Clone` memungkinkan `.clone()`.
- Bentuk `self` mengikuti aturan Bab 7: `&self` meminjam, `&mut self` meminjam untuk mengubah, `self` mengambil kepemilikan.

Kalau ragu memilih `self` yang mana, mulai dari `&self`. Ganti menjadi `&mut self` hanya kalau method itu mengubah isi.

Ada dua cara memanggil, tergantung fungsinya punya `self` atau tidak:

| Memanggil | Dipakai untuk |
|---|---|
| `Buku::baru("...", 500)` | Fungsi milik tipe, biasanya untuk membuat data baru |
| `buku.persen()` | Method milik satu data yang sudah ada |

### Yang sering keliru

Struct tidak bisa langsung dicetak:

```gagal E0277
struct Titik {
    x: i32,
    y: i32,
}

fn main() {
    let t = Titik { x: 1, y: 2 };
    println!("{} {}", t.x, t.y);
    println!("{t:?}");
}
```

Tambahkan `#[derive(Debug)]` tepat di atas `struct Titik`.

- Lupa `mut`. Untuk memanggil method `&mut self`, variabelnya harus dibuat dengan `let mut`.
- Ingin satu field saja yang bisa diubah. Itu tidak bisa, karena `mut` berlaku untuk seluruh struct.

?> Buat struct `Rekening` berisi `pemilik` dan `saldo`, dengan method `setor` dan `tarik`. `tarik` mengembalikan `false` jika saldo kurang.

<details><summary>Lihat jawaban</summary>

```rs
struct Rekening {
    pemilik: String,
    saldo: u64,
}

impl Rekening {
    fn setor(&mut self, jumlah: u64) {
        self.saldo += jumlah;
    }

    fn tarik(&mut self, jumlah: u64) -> bool {
        if jumlah > self.saldo {
            return false;
        }
        self.saldo -= jumlah;
        true
    }
}

fn main() {
    let mut r = Rekening { pemilik: String::from("Ani"), saldo: 0 };
    r.setor(100_000);
    println!("Tarik 30000: {}", r.tarik(30_000));
    println!("Tarik 90000: {}", r.tarik(90_000));
    println!("Saldo {}: {}", r.pemilik, r.saldo);
}
```

</details>

?> Buat struct `Persegi` dengan field `sisi`, lalu method `luas` dan `perbesar(kali)`.

<details><summary>Lihat jawaban</summary>

```rs
#[derive(Debug)]
struct Persegi {
    sisi: u32,
}

impl Persegi {
    fn luas(&self) -> u32 {
        self.sisi * self.sisi
    }

    fn perbesar(&mut self, kali: u32) {
        self.sisi *= kali;
    }
}

fn main() {
    let mut p = Persegi { sisi: 3 };
    println!("Luas {}", p.luas());
    p.perbesar(2);
    println!("{p:?}, luas {}", p.luas());
}
```

</details>

?? Method `ganti_nama` mengubah field `nama`. Apa parameter pertamanya?
( ) `&self` | Itu hanya untuk membaca.
(x) `&mut self` | Benar, karena isinya berubah.
( ) `self` | Bisa mengubah, tetapi datanya diambil dan pemanggil tidak bisa memakainya lagi.

:: Ringkasan
- `struct` mengelompokkan data, `impl` menambahkan method.
- `&self` membaca, `&mut self` mengubah.
- `#[derive(Debug)]` membuat struct bisa dicetak dengan `{:?}`.

## enum | Bab 9. Enum, match, dan Option

:: Di bab ini
- Membuat tipe yang nilainya salah satu dari beberapa pilihan
- Memeriksa semua kemungkinan dengan `match`
- Menangani nilai yang mungkin kosong dengan `Option`

Beberapa hal hanya punya pilihan yang terbatas. Hari ada tujuh, lampu lalu lintas ada tiga warna. Untuk itu kita pakai enum:

```rs
enum Lampu {
    Merah,
    Kuning,
    Hijau,
}

fn perintah(lampu: Lampu) -> &'static str {
    match lampu {
        Lampu::Merah => "Berhenti",
        Lampu::Kuning => "Hati-hati",
        Lampu::Hijau => "Jalan",
    }
}

fn main() {
    println!("{}", perintah(Lampu::Merah));
    println!("{}", perintah(Lampu::Kuning));
    println!("{}", perintah(Lampu::Hijau));
}
```

Setiap pilihan ditulis dengan nama enumnya, dipisah dua titik dua: `Lampu::Merah`. `match` dibaca begini: "kalau nilainya Merah, hasilnya Berhenti; kalau Kuning, Hati-hati", dan seterusnya. Tulisan `&'static str` berarti teks tetap yang sudah ada di dalam program. Abaikan dulu detailnya.

### Pilihan yang membawa data

Struct berarti "punya ini **dan** itu". **Enum** berarti "salah satu: ini **atau** itu". Setiap pilihan boleh membawa data.

```rs
enum Pembayaran {
    Tunai,
    Transfer { bank: String },
    Dompet(String),
}

fn jelaskan(p: &Pembayaran) -> String {
    match p {
        Pembayaran::Tunai => String::from("bayar di kasir"),
        Pembayaran::Transfer { bank } => format!("transfer lewat {bank}"),
        Pembayaran::Dompet(nama) => format!("dompet digital {nama}"),
    }
}

fn main() {
    let semua = [
        Pembayaran::Tunai,
        Pembayaran::Transfer { bank: String::from("Bank A") },
        Pembayaran::Dompet(String::from("Dompet B")),
    ];
    for p in &semua {
        println!("{}", jelaskan(p));
    }
}
```

Ketiga pilihan itu punya bentuk berbeda:

- `Tunai` tidak membawa data.
- `Transfer { bank: String }` membawa data bernama, seperti struct kecil.
- `Dompet(String)` membawa data tanpa nama.

Di dalam `match`, data itu diambil dengan memberinya nama. `Pembayaran::Dompet(nama)` berarti "kalau ini Dompet, sebut isinya `nama`", lalu `nama` bisa dipakai di sebelah kanan `=>`.

`match` wajib menangani semua kemungkinan. Lupa satu saja, program tidak dikompilasi:

```gagal E0004
enum Lampu {
    Merah,
    Kuning,
    Hijau,
}

fn main() {
    let lampu = Lampu::Kuning;
    match lampu {
        Lampu::Merah => println!("Berhenti"),
        Lampu::Hijau => println!("Jalan"),
    }
}
```

Manfaatnya terasa saat program membesar. Begitu kamu menambah pilihan baru, compiler menunjukkan setiap `match` yang belum menanganinya, kecuali yang memakai `_` untuk menampung sisanya.

### Pola yang bisa dipakai di match

`match` juga bisa mencocokkan angka, rentang, dan syarat tambahan:

```rs
fn komentar(nilai: u32) -> &'static str {
    match nilai {
        100 => "Sempurna",
        80..=99 => "Bagus",
        0 | 1 => "Kosong ya?",
        n if n > 100 => "Tidak mungkin",
        _ => "Terus berlatih",
    }
}

fn main() {
    for n in [100, 85, 1, 120, 50] {
        println!("{n}: {}", komentar(n));
    }
}
```

| Pola | Cocok dengan |
|---|---|
| `100` | Tepat 100 |
| `80..=99` | 80 sampai 99 |
| `0 \| 1` | 0 atau 1 |
| `n if n > 100` | Apa pun yang memenuhi syarat tambahan |
| `_` | Semua sisanya |

Pola diperiksa dari atas, dan yang pertama cocok akan dipakai.

@@VIDEO match | Animasi: nilai 85 dan 50 dicocokkan dengan pola dari atas ke bawah | Nilai 85 tidak sama dengan 100, lalu cocok dengan `80..=99`. Nilai 50 tidak cocok dengan keduanya, jadi ditampung oleh `_`. Beberapa pola di tengah tidak digambar.

### Option: nilai yang mungkin tidak ada

Di banyak bahasa, "kosong" ditulis `null`, dan program berhenti mendadak kalau kamu lupa memeriksanya. Rust memakai `Option`, enum bawaan yang isinya `Some(nilai)` atau `None`. Tipe `Option<u32>` dibaca "mungkin ada `u32`, mungkin kosong". Tulisan di dalam `< >` adalah tipe isinya.

```rs
fn cari_harga(menu: &str) -> Option<u32> {
    match menu {
        "nasi goreng" => Some(18_000),
        "teh manis" => Some(5_000),
        _ => None, // garis bawah berarti "selain itu"
    }
}

fn main() {
    match cari_harga("teh manis") {
        Some(harga) => println!("Harganya {harga}"),
        None => println!("Tidak ada di menu"),
    }

    // if let: saat hanya satu kemungkinan yang menarik
    if let Some(harga) = cari_harga("nasi goreng") {
        println!("Nasi goreng {harga}");
    }

    // Nilai cadangan jika None
    println!("{}", cari_harga("sate").unwrap_or(0));
}
```

Method `Option` yang paling sering dipakai:

| Method | Hasilnya |
|---|---|
| `is_some()` | `true` kalau ada isinya |
| `unwrap_or(0)` | Isinya, atau 0 kalau kosong |
| `map(\|x\| x + 1)` | Mengubah isinya kalau ada, membiarkan `None` |
| `unwrap()` | Isinya, tetapi program berhenti kalau `None` |

`if let Some(harga) = ...` dibaca "kalau ada isinya, sebut isinya `harga`, lalu jalankan blok ini". Kalau `None`, bloknya dilewati.

Ada juga `let ... else`. Kalau polanya cocok, isinya langsung bisa dipakai di baris-baris berikutnya. Kalau tidak, blok `else` dijalankan dan harus keluar dari fungsi:

```rs
fn cetak_umur(teks: &str) {
    let Ok(umur) = teks.parse::<u32>() else {
        println!("'{teks}' bukan umur yang benar");
        return;
    };
    println!("Umur {umur}");
}

fn main() {
    cetak_umur("17");
    cetak_umur("tujuh belas");
}
```

`parse::<u32>()` adalah cara lain memberi tahu `parse` tipe yang diinginkan, langsung di tempatnya. Hasil `parse` bukan `Option`, melainkan `Ok(angka)` atau `Err`, seperti di game tebak angka. Bab 11 membahasnya.

### Yang sering keliru

- Menganggap `Option<u32>` sama dengan `u32`. Buka dulu isinya dengan `match`, `if let`, atau `unwrap_or`.
- Memakai `unwrap()` di mana-mana. Program akan berhenti begitu bertemu `None`.
- Menaruh `_` di urutan pertama, sehingga pola di bawahnya tidak pernah diperiksa.

?> Buat enum `Bentuk` dengan pilihan `Lingkaran(f64)` dan `Persegi(f64)`, lalu fungsi `luas` yang memakai `match`.

<details><summary>Lihat jawaban</summary>

```rs
enum Bentuk {
    Lingkaran(f64),
    Persegi(f64),
}

fn luas(b: &Bentuk) -> f64 {
    match b {
        Bentuk::Lingkaran(r) => std::f64::consts::PI * r * r,
        Bentuk::Persegi(sisi) => sisi * sisi,
    }
}

fn main() {
    println!("{:.2}", luas(&Bentuk::Lingkaran(2.0)));
    println!("{:.2}", luas(&Bentuk::Persegi(3.0)));
}
```

</details>

?> Buat fungsi `bagi(a: i32, b: i32) -> Option<i32>` yang mengembalikan `None` kalau `b` bernilai 0.

<details><summary>Lihat jawaban</summary>

```rs
fn bagi(a: i32, b: i32) -> Option<i32> {
    if b == 0 {
        None
    } else {
        Some(a / b)
    }
}

fn main() {
    println!("{:?}", bagi(10, 2));
    println!("{:?}", bagi(10, 0));
}
```

</details>

?? Kapan kamu memakai struct, dan kapan enum?
(x) Struct untuk data yang punya beberapa bagian sekaligus, enum untuk salah satu dari beberapa pilihan | Benar. Siswa punya nama dan umur. Lampu merah atau hijau.
( ) Struct untuk angka, enum untuk teks | Keduanya bisa menyimpan tipe apa pun.
( ) Sama saja | Keduanya memodelkan hal yang berbeda.

:: Ringkasan
- Enum berarti salah satu dari beberapa pilihan, dan pilihannya boleh membawa data.
- `match` harus menangani semua kemungkinan.
- `Option` adalah `Some(isi)` atau `None`.

## kalkulator | Proyek latihan: kalkulator

:: Di proyek ini
- Memakai fungsi, struct, enum, `match`, dan `Option` bersama-sama

Program menerima tulisan seperti `12 + 5` lalu mencetak hasilnya. Pecah dulu masalahnya:

- Baca satu baris dari pengguna.
- Potong menjadi tiga bagian: angka, tanda, angka.
- Kenali tandanya.
- Hitung, dan tangani pembagian dengan nol.

Buat proyek dengan `cargo new kalkulator`, lalu coba tulis sendiri dulu sebelum melihat kode ini:

```masuk 12 + 5|9 / 0|halo|selesai
use std::io;

enum Tanda {
    Tambah,
    Kurang,
    Kali,
    Bagi,
}

struct Hitungan {
    kiri: f64,
    tanda: Tanda,
    kanan: f64,
}

// Mengubah teks "12 + 5" menjadi Hitungan
fn baca(teks: &str) -> Option<Hitungan> {
    let bagian: Vec<&str> = teks.split_whitespace().collect();
    if bagian.len() != 3 {
        return None;
    }
    let tanda = match bagian[1] {
        "+" => Tanda::Tambah,
        "-" => Tanda::Kurang,
        "*" => Tanda::Kali,
        "/" => Tanda::Bagi,
        _ => return None,
    };
    Some(Hitungan {
        kiri: bagian[0].parse().ok()?,
        tanda,
        kanan: bagian[2].parse().ok()?,
    })
}

impl Hitungan {
    fn hasil(&self) -> Option<f64> {
        match self.tanda {
            Tanda::Tambah => Some(self.kiri + self.kanan),
            Tanda::Kurang => Some(self.kiri - self.kanan),
            Tanda::Kali => Some(self.kiri * self.kanan),
            Tanda::Bagi if self.kanan == 0.0 => None,
            Tanda::Bagi => Some(self.kiri / self.kanan),
        }
    }
}

fn main() {
    println!("Contoh: 12 + 5. Ketik selesai untuk keluar.");
    loop {
        let mut baris = String::new();
        io::stdin().read_line(&mut baris).expect("gagal membaca");
        let baris = baris.trim();
        if baris == "selesai" {
            break;
        }

        match baca(baris) {
            None => println!("Saya tidak mengerti itu"),
            Some(h) => match h.hasil() {
                Some(n) => println!("= {n}"),
                None => println!("Tidak bisa dibagi nol"),
            },
        }
    }
}
```

Begini perjalanan `12 + 5` di dalam program:

- `baca` memotong teks di setiap spasi dengan `split_whitespace()`, dan `collect()` mengumpulkan potongannya menjadi daftar `["12", "+", "5"]`. Tipenya `Vec<&str>`, daftar berisi potongan teks.
- Kalau potongannya tidak tepat tiga, `baca` langsung mengembalikan `None`.
- `bagian[1]` adalah tandanya, dan `match` mengubahnya menjadi `Tanda::Tambah`.
- `bagian[0].parse().ok()?` mengubah teks menjadi angka. Artinya "kalau gagal, langsung kembalikan `None`". Tanda `?` dibahas lengkap di Bab 11.
- `hasil` menghitung sesuai tandanya. Cabang `Tanda::Bagi if self.kanan == 0.0` ditaruh lebih dulu, supaya pembagian dengan nol tertangkap sebelum cabang `Tanda::Bagi` biasa.

?> Tambahkan tanda `%` untuk sisa bagi. Tambahkan dulu pilihannya di `enum Tanda`, jalankan `cargo check`, dan lihat bagian mana yang ditunjuk compiler.

<details><summary>Lihat petunjuk</summary>

Ada tiga tempat yang berubah:

- `enum Tanda`: tambahkan `Sisa`.
- Method `hasil`: tambahkan `Tanda::Sisa => Some(self.kiri % self.kanan)`. Compiler menunjuk bagian ini karena `match`-nya belum lengkap.
- Fungsi `baca`: tambahkan `"%" => Tanda::Sisa`. Compiler **tidak** menunjuk bagian ini, karena `_ => return None` sudah menampung semua tanda lain. Kalau lupa, programmu hanya menjawab "Saya tidak mengerti itu".

</details>
