# Program sungguhan

## koleksi | Bab 10. Vec, String, dan HashMap

:: Di bab ini
- Menyimpan banyak data dalam satu variabel
- Mengolah teks
- Mencari data lewat nama

Array di Bab 2 jumlahnya tetap. Tipe-tipe di bab ini bisa bertambah dan berkurang selama program berjalan.

| Kamu butuh | Pakai |
|---|---|
| Daftar berurutan | `Vec` |
| Teks yang bisa berubah | `String` |
| Mencari nilai lewat nama atau kode | `HashMap` |
| Kumpulan tanpa kembaran | `HashSet` |

### Vec: daftar yang bisa bertambah

Buat daftar dengan `vec![...]`, tambah isinya dengan `push`, dan hapus dengan `remove`:

```rs
fn main() {
    let mut belanja = vec!["beras", "telur"];
    belanja.push("minyak");
    println!("{} barang: {:?}", belanja.len(), belanja);

    // get mengembalikan Option, jadi aman walau nomornya kelewatan
    println!("{:?}", belanja.get(0));
    println!("{:?}", belanja.get(99));

    let mut nilai = vec![70, 95, 82];
    for n in &mut nilai {
        *n += 1;
    }
    nilai.sort();
    println!("{nilai:?}");

    belanja.remove(0);
    for (i, barang) in belanja.iter().enumerate() {
        println!("{}. {barang}", i + 1);
    }
}
```

Dua bagian yang mungkin terlihat asing:

- `for n in &mut nilai` meminjam setiap isi untuk diubah, jadi `n` adalah pinjaman. Tanda bintang di `*n += 1` membuka pinjaman itu, seperti di Bab 7.
- `enumerate()` menambahkan nomor urut, sehingga setiap putaran memberi dua nilai: nomor `i` dan isinya. Nomornya mulai dari 0, jadi ditambah 1 saat dicetak.

Menulis `belanja[99]` langsung akan menghentikan program jika nomornya tidak ada. Pakai `get` jika kamu tidak yakin.

| Method `Vec` | Gunanya |
|---|---|
| `push(x)` | Menambah di akhir |
| `pop()` | Mengambil yang terakhir, hasilnya `Option` |
| `insert(0, x)` | Menyisipkan di nomor tertentu |
| `remove(0)` | Menghapus nomor tertentu |
| `len()`, `is_empty()` | Jumlah isi, dan apakah kosong |
| `contains(&x)` | Apakah berisi x |
| `sort()`, `reverse()` | Mengurutkan, membalik |

Saat mengulang, perhatikan bentuknya: `for x in &daftar` meminjam, `for x in &mut daftar` meminjam untuk mengubah, dan `for x in daftar` mengambil daftarnya sehingga tidak bisa dipakai lagi.

### String

`push_str` menyambung teks di belakang, dan `format!` merangkai teks baru dari beberapa bagian:

```rs
fn main() {
    let mut teks = String::from("Selamat");
    teks.push_str(" pagi");
    let lengkap = format!("{teks}, {}!", "Indonesia");
    println!("{lengkap}");
    println!("{}", lengkap.to_uppercase());
    println!("{}", lengkap.contains("pagi"));
    println!("{}", lengkap.replace("pagi", "malam"));

    // len() menghitung byte, bukan huruf
    let kafe = "café";
    println!("{} byte, {} karakter", kafe.len(), kafe.chars().count());
}
```

Karena satu huruf bisa memakan lebih dari satu byte, Rust tidak mengizinkan `teks[0]`. Pakai `teks.chars()` untuk menelusuri karakternya.

### HashMap: mencari nilai lewat nama

`HashMap` seperti buku telepon. Kamu menyimpan pasangan **kunci** dan **nilai**, lalu mencari nilainya lewat kunci. Di contoh pertama, kuncinya nama buah dan nilainya jumlah stok.

```rs
use std::collections::HashMap;

fn main() {
    let mut stok = HashMap::new();
    stok.insert("apel", 10);
    stok.insert("pisang", 4);

    if let Some(jumlah) = stok.get("apel") {
        println!("Apel tersisa {jumlah}");
    }

    // Menghitung kemunculan kata
    let kalimat = "satu dua satu tiga satu dua";
    let mut hitung = HashMap::new();
    for kata in kalimat.split_whitespace() {
        *hitung.entry(kata).or_insert(0) += 1;
    }

    // Urutan HashMap tidak tetap, jadi urutkan dulu sebelum dicetak
    let mut urut: Vec<_> = hitung.iter().collect();
    urut.sort();
    println!("{urut:?}");
}
```

Baris `*hitung.entry(kata).or_insert(0) += 1` cukup padat, jadi baca per bagian:

- `entry(kata)` mencari kata itu di dalam map.
- `or_insert(0)` mengisi 0 kalau katanya belum ada, lalu memberi pinjaman ke nilainya.
- `*... += 1` membuka pinjaman itu dan menambah nilainya satu.

`Vec<_>` berarti "daftar, dan tipe isinya tolong tebak sendiri". Hasilnya daftar berisi tuple: kata dan jumlahnya.

@@VIDEO hitung | Animasi: kata masuk satu per satu ke HashMap dan jumlahnya bertambah | Kata yang belum ada dibuatkan tempat dengan nilai 0, lalu ditambah 1. Saat `satu` datang lagi, tempatnya sudah ada, jadi nilainya langsung naik menjadi 2.

### HashSet: tanpa kembaran

`HashSet` hanya menyimpan nilai tanpa pasangan, dan setiap nilai hanya ada satu. `insert` menjawab `true` kalau nilainya baru, atau `false` kalau sudah ada.

```rs
use std::collections::HashSet;

fn main() {
    let mut hadir = HashSet::new();
    println!("{}", hadir.insert("Ani"));
    println!("{}", hadir.insert("Budi"));
    // Sudah ada, jadi tidak ditambahkan
    println!("{}", hadir.insert("Ani"));
    println!("{} orang", hadir.len());
}
```

Ani dimasukkan dua kali, tetapi tetap dihitung satu. Ini cocok untuk daftar hadir atau membuang data kembar.

### Yang sering keliru

- Nomor urut mulai dari 0. Isi terakhir dari daftar berisi 3 ada di nomor 2.
- Memakai daftar setelah `for x in daftar`. Daftarnya sudah pindah, tulis `for x in &daftar`.
- Mengharapkan `HashMap` berurutan. Urutannya acak. Kalau perlu urut, pakai `BTreeMap` atau urutkan sendiri.

?> Dari `vec![4, 9, 2, 7]`, cari angka terbesar tanpa memakai method `max`.

<details><summary>Lihat jawaban</summary>

```rs
fn terbesar(angka: &[i32]) -> Option<i32> {
    // None jika daftarnya kosong
    let mut hasil = *angka.first()?;
    for &n in angka {
        if n > hasil {
            hasil = n;
        }
    }
    Some(hasil)
}

fn main() {
    println!("{:?}", terbesar(&vec![4, 9, 2, 7]));
    println!("{:?}", terbesar(&[]));
}
```

`angka.first()?` mengambil isi pertama, atau langsung mengembalikan `None` kalau daftarnya kosong. Tanda `?` dijelaskan di bab berikutnya. `for &n in angka` membuka pinjamannya sejak awal, jadi `n` sudah berupa angka biasa.

</details>

?> Hitung berapa kali setiap huruf muncul dalam kata `"banana"`, lalu cetak berurutan. Petunjuk: `BTreeMap` dipakai persis seperti `HashMap`, tetapi isinya selalu urut.

<details><summary>Lihat jawaban</summary>

```rs
use std::collections::BTreeMap;

fn main() {
    let mut hitung = BTreeMap::new();
    for huruf in "banana".chars() {
        *hitung.entry(huruf).or_insert(0) += 1;
    }
    for (huruf, jumlah) in &hitung {
        println!("{huruf}: {jumlah}");
    }
}
```

</details>

?? `let v = vec![10, 20, 30];` Apa hasil `v.get(3)`?
( ) `Some(30)` | Itu hasil `v.get(2)`, karena hitungannya mulai dari 0.
(x) `None` | Benar. Nomor yang ada hanya 0, 1, dan 2.
( ) Program berhenti | Itu yang terjadi pada `v[3]`. Dengan `get`, hasilnya `None`.

:: Ringkasan
- `Vec` untuk daftar, `HashMap` untuk mencari lewat nama, `HashSet` untuk data unik.
- `get` mengembalikan `Option` dan aman untuk nomor yang tidak ada.
- Pakai `for x in &daftar` supaya daftarnya masih bisa dipakai.

## error | Bab 11. Menangani kesalahan

:: Di bab ini
- Membuat fungsi yang bisa melaporkan kegagalan
- Meneruskan kesalahan dengan `?`
- Memilih cara yang tepat untuk menangani kesalahan

Berkas bisa hilang, internet bisa putus, pengguna bisa salah ketik. Di bab ini programmu belajar menghadapinya tanpa berhenti mendadak.

Rust membedakan dua jenis kesalahan:

- **Tidak bisa dipulihkan**, biasanya karena kode kita salah. Program berhenti dengan `panic!`.
- **Bisa dipulihkan**, misalnya berkas tidak ditemukan. Fungsi mengembalikan `Result`, yang isinya `Ok(nilai)` atau `Err(kesalahan)`.

`Result` mirip dengan `Option` dari Bab 9. Bedanya, `Result` juga membawa alasan kegagalannya:

| | Isinya | Dipakai saat |
|---|---|---|
| `Option` | `Some(nilai)` atau `None` | Nilainya mungkin tidak ada, dan itu wajar |
| `Result` | `Ok(nilai)` atau `Err(alasan)` | Bisa gagal, dan alasannya perlu diketahui |

```rs
fn bagi(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        return Err(String::from("tidak bisa membagi dengan nol"));
    }
    Ok(a / b)
}

fn main() {
    for pembagi in [4.0, 0.0] {
        match bagi(10.0, pembagi) {
            Ok(hasil) => println!("Hasil {hasil}"),
            Err(pesan) => println!("Gagal: {pesan}"),
        }
    }
}
```

Tipe `Result<f64, String>` dibaca "kalau berhasil isinya `f64`, kalau gagal isinya `String`". Pemanggil tidak bisa memakai angkanya sebelum memeriksa mana yang terjadi, jadi kesalahan sulit terlewat.

Banyak fungsi bawaan Rust juga mengembalikan `Result`. Misalnya saat membuka berkas yang ternyata tidak ada:

```rs
use std::fs;

fn main() {
    match fs::read_to_string("catatan.txt") {
        Ok(isi) => println!("Isinya: {isi}"),
        Err(e) => println!("Tidak bisa dibuka: {e}"),
    }
    println!("Program tetap berjalan");
}
```

Berkasnya tidak ditemukan, tetapi program tidak berhenti. Alasan gagalnya masuk ke `e`, dan kamu yang menentukan apa yang dilakukan dengannya.

### Operator tanda tanya

Kalau ada lima langkah yang bisa gagal, kamu perlu lima `match`, dan kodenya jadi panjang. Tanda `?` memendekkannya. Artinya "jika berhasil ambil nilainya, jika gagal langsung kembalikan kesalahannya".

```rs
use std::num::ParseIntError;

fn jumlahkan(a: &str, b: &str) -> Result<i32, ParseIntError> {
    let x: i32 = a.parse()?;
    let y: i32 = b.parse()?;
    Ok(x + y)
}

fn main() {
    println!("{:?}", jumlahkan("20", "22"));
    println!("{:?}", jumlahkan("20", "dua"));
}
```

@@VIDEO tanya | Animasi: jalur berhasil dan jalur gagal pada operator tanda tanya | Kalau `a` dan `b` berisi angka, fungsi berjalan sampai baris terakhir. Kalau `b` bukan angka, `?` mengirim `Err` ke pemanggil dan baris terakhir tidak pernah dijalankan.

Supaya terlihat apa yang dihemat, ini fungsi yang sama tanpa `?`:

```rs
use std::num::ParseIntError;

fn jumlahkan(a: &str, b: &str) -> Result<i32, ParseIntError> {
    let x: i32 = match a.parse() {
        Ok(n) => n,
        Err(e) => return Err(e),
    };
    let y: i32 = match b.parse() {
        Ok(n) => n,
        Err(e) => return Err(e),
    };
    Ok(x + y)
}

fn main() {
    println!("{:?}", jumlahkan("20", "22"));
}
```

`ParseIntError` adalah tipe kesalahan bawaan untuk teks yang gagal diubah menjadi bilangan bulat. Kamu tidak perlu menghafalnya, karena compiler menyebutkan namanya kalau tipe yang kamu tulis tidak cocok.

### Jenis kesalahan sendiri

Bagian ini boleh dilewati dulu kalau terasa berat. Untuk program kecil, `String` sebagai alasan gagal seperti di contoh pertama sudah cukup.

Saat program tumbuh, enum membuat setiap kesalahan punya nama yang jelas.

```rs
use std::fmt;

#[derive(Debug)]
enum GalatUmur {
    BukanAngka,
    TerlaluTua(u32),
}

impl fmt::Display for GalatUmur {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            GalatUmur::BukanAngka => write!(f, "umur harus berupa angka"),
            GalatUmur::TerlaluTua(n) => write!(f, "umur {n} tidak masuk akal"),
        }
    }
}

impl std::error::Error for GalatUmur {}

fn baca_umur(teks: &str) -> Result<u32, GalatUmur> {
    let umur: u32 = teks.parse().map_err(|_| GalatUmur::BukanAngka)?;
    if umur > 130 {
        return Err(GalatUmur::TerlaluTua(umur));
    }
    Ok(umur)
}

fn main() {
    for teks in ["30", "abc", "500"] {
        match baca_umur(teks) {
            Ok(u) => println!("Umur {u}"),
            Err(e) => println!("Gagal: {e}"),
        }
    }
}
```

Potongan yang baru:

- `impl fmt::Display for GalatUmur` mengatur bagaimana kesalahan itu dicetak dengan `{}`. `write!` mirip `println!`, tetapi menulis ke `f`.
- `impl std::error::Error for GalatUmur {}` menandai tipe ini sebagai kesalahan resmi. Isinya boleh kosong.
- `map_err(|_| GalatUmur::BukanAngka)` mengganti kesalahan bawaan dari `parse()` dengan kesalahan buatanmu. Tulisan `|_| ...` adalah fungsi kecil tanpa nama, dibahas di Bab 16.

Kata `impl ... for ...` sendiri dibahas di Bab 14. Kapan memakai apa:

| Pilihan | Pakai saat |
|---|---|
| `?` | Pemanggil yang lebih tahu cara menanganinya |
| `match` | Kamu bisa menanganinya di sini |
| `unwrap_or(nilai)` | Ada nilai cadangan yang wajar |
| `expect("alasan")` | Gagal berarti ada bug, dan kamu ingin pesannya jelas |
| `unwrap()` | Hanya untuk coba-coba dan tes |

### Yang sering keliru

Memakai `?` di fungsi yang tidak mengembalikan `Result` atau `Option`:

```gagal E0277
fn main() {
    let n: i32 = "5".parse()?;
    println!("{n}");
}
```

Beri `main` tipe hasil, dan akhiri dengan `Ok(())`:

```rs
use std::error::Error;

fn main() -> Result<(), Box<dyn Error>> {
    let n: i32 = "5".parse()?;
    println!("{n}");
    Ok(())
}
```

`Ok(())` berarti "berhasil, dan tidak ada nilai yang perlu dikembalikan". `Box<dyn Error>` berarti "kesalahan jenis apa pun".

?> Buat fungsi `akar(x: f64) -> Result<f64, String>` yang menolak angka negatif. Untuk menghitungnya pakai `x.sqrt()`.

<details><summary>Lihat jawaban</summary>

```rs
fn akar(x: f64) -> Result<f64, String> {
    if x < 0.0 {
        Err(format!("{x} negatif"))
    } else {
        Ok(x.sqrt())
    }
}

fn main() {
    println!("{:?}", akar(16.0));
    println!("{:?}", akar(-1.0));
}
```

</details>

?> Buat fungsi `total(teks: &str) -> Result<i32, std::num::ParseIntError>` yang menjumlahkan angka dalam teks seperti `"10 20 30"`. Pakai `?`.

<details><summary>Lihat jawaban</summary>

```rs
use std::num::ParseIntError;

fn total(teks: &str) -> Result<i32, ParseIntError> {
    let mut jumlah = 0;
    for bagian in teks.split_whitespace() {
        let n: i32 = bagian.parse()?;
        jumlah += n;
    }
    Ok(jumlah)
}

fn main() {
    println!("{:?}", total("10 20 30"));
    println!("{}", total("10 dua").is_err());
}
```

</details>

?? Apa yang dilakukan `?` saat bertemu `Err`?
( ) Menghentikan seluruh program | Itu `unwrap()` atau `panic!`.
(x) Keluar dari fungsi dan mengembalikan `Err` itu | Benar. Pemanggil yang memutuskan langkah berikutnya.
( ) Mengabaikan kesalahannya | Kesalahannya tetap diteruskan.

:: Ringkasan
- `Result` berisi `Ok` atau `Err`.
- `?` mengambil isi `Ok`, atau mengembalikan `Err` ke pemanggil.
- Simpan `unwrap()` untuk coba-coba.

## kontak | Proyek latihan: buku kontak

:: Di proyek ini
- Menggabungkan `HashMap`, enum, dan `Result` dalam program yang terus menerima perintah

Rancangannya:

- Kontak disimpan di `HashMap`, dari nama ke nomor telepon.
- Pengguna mengetik `simpan Ani 0812`, `cari Ani`, atau `keluar`.
- Setiap perintah diproses oleh satu fungsi yang mengembalikan `Result`.

```masuk simpan Ani 555-0101|cari Ani|cari Budi|hapus|keluar
use std::collections::HashMap;
use std::io;

type Kontak = HashMap<String, String>;

// Ok berisi pesan berhasil, Err berisi alasan gagal
fn proses(baris: &str, kontak: &mut Kontak) -> Result<String, String> {
    let bagian: Vec<&str> = baris.split_whitespace().collect();
    match bagian.as_slice() {
        ["simpan", nama, nomor] => {
            kontak.insert(nama.to_string(), nomor.to_string());
            Ok(format!("{nama} tersimpan"))
        }
        ["cari", nama] => match kontak.get(*nama) {
            Some(nomor) => Ok(format!("{nama}: {nomor}")),
            None => Err(format!("{nama} belum ada")),
        },
        _ => Err("perintah tidak dikenal".to_string()),
    }
}

fn main() {
    let mut kontak = Kontak::new();
    loop {
        let mut baris = String::new();
        io::stdin().read_line(&mut baris).expect("gagal membaca");
        if baris.trim() == "keluar" {
            break;
        }
        match proses(&baris, &mut kontak) {
            Ok(pesan) => println!("{pesan}"),
            Err(alasan) => println!("Gagal: {alasan}"),
        }
    }
}
```

- `type Kontak = ...` memberi nama pendek untuk tipe yang panjang.
- `nama.to_string()` membuat `String` baru. `nama` hanya meminjam dari `baris`, dan `baris` dibuang di akhir putaran, jadi yang disimpan di kontak harus salinannya.
- `as_slice()` mengubah `Vec` menjadi slice supaya isinya bisa dicocokkan dengan pola.
- Pola `["cari", nama]` cocok dengan daftar berisi dua kata yang kata pertamanya `cari`.
- `proses` tidak mencetak apa pun. Ia hanya mengembalikan hasil, sehingga mudah diuji di Bab 13.

?> Tambahkan perintah `hapus <nama>`. Petunjuk: `kontak.remove(*nama)` mengembalikan `Option`.

<details><summary>Lihat jawaban</summary>

Tambahkan cabang ini sebelum `_`:

```text
["hapus", nama] => match kontak.remove(*nama) {
    Some(_) => Ok(format!("{nama} dihapus")),
    None => Err(format!("{nama} belum ada")),
},
```

</details>

## modul | Bab 12. Modul dan pustaka

:: Di bab ini
- Membagi kode ke dalam beberapa bagian dan berkas
- Memakai pustaka buatan orang lain

Selama kodemu di bawah seratusan baris, satu berkas sudah cukup. Setelah itu, kode yang dibagi per bagian lebih mudah dicari.

**Modul** mengelompokkan kode. Isinya tertutup dari luar, kecuali diberi `pub`.

```rs
mod kasir {
    // angka contoh, hanya terlihat di dalam modul
    const PAJAK_PERSEN: u32 = 11;

    pub fn total(harga: u32) -> u32 {
        harga + pajak(harga)
    }

    fn pajak(harga: u32) -> u32 {
        harga * PAJAK_PERSEN / 100
    }
}

use kasir::total;

fn main() {
    println!("{}", total(20_000));
}
```

`main` boleh memanggil `total` karena ada `pub`. Fungsi `pajak` tidak punya `pub`, jadi hanya kode di dalam modul `kasir` yang bisa memakainya. Dengan begitu kamu bebas mengubah `pajak` tanpa merusak kode di luar modul.

`use kasir::total;` membuatmu cukup menulis `total(...)`. Tanpa baris itu, kamu tetap bisa memanggilnya dengan nama lengkap: `kasir::total(...)`.

Saat modul membesar, pindahkan isinya ke berkas sendiri. Tulis `mod kasir;` di `main.rs`, lalu simpan isinya di `src/kasir.rs`. Di berkas itu langsung tulis fungsinya, tanpa dibungkus `mod kasir { }` lagi:

```text
toko/
  Cargo.toml
  src/
    main.rs      berisi: mod kasir;
    kasir.rs     berisi: pub fn total(...) { ... }
```

Nama berkas harus sama dengan nama modulnya, karena dari situlah Rust mencarinya.

### Memakai pustaka orang lain

Pustaka Rust disebut **crate** dan dikumpulkan di [crates.io](https://crates.io). Tambahkan ke proyek dengan satu perintah:

```sh
cargo add rand
```

Cargo mencatatnya di `Cargo.toml` dan mengunduhnya saat kamu menjalankan `cargo run`. Setelah perintah itu, `Cargo.toml` punya bagian seperti ini (nomor versinya bisa berbeda):

```text
[dependencies]
rand = "0.9"
```

Cara memakainya berbeda untuk setiap crate. Bacalah dokumentasinya di [docs.rs](https://docs.rs), yang biasanya dibuka dengan contoh singkat. Beberapa crate yang akan sering kamu temui:

| Crate | Untuk apa |
|---|---|
| `rand` | Angka acak |
| `serde` | Mengubah data ke dan dari JSON atau format lain |
| `clap` | Membaca argumen baris perintah |
| `anyhow`, `thiserror` | Menyederhanakan penanganan kesalahan |
| `tokio` | Program jaringan dengan banyak pekerjaan serentak |
| `axum` | Server web |

### Yang sering keliru

- Lupa `pub`. Fungsi di dalam modul tidak bisa dipanggil dari luar tanpa itu, dan compiler menyebutnya `private`.
- Membuat berkas `kasir.rs` tetapi lupa menulis `mod kasir;` di `main.rs`. Berkasnya tidak akan ikut dikompilasi.
- Menambah pustaka untuk hal kecil. Cek dulu apakah `std` sudah menyediakannya.

?> Buat modul `suhu` dengan fungsi publik `ke_fahrenheit`, lalu panggil dari `main`.

<details><summary>Lihat jawaban</summary>

```rs
mod suhu {
    pub fn ke_fahrenheit(c: f64) -> f64 {
        c * 9.0 / 5.0 + 32.0
    }
}

fn main() {
    println!("{}", suhu::ke_fahrenheit(100.0));
}
```

</details>

?? Apa arti `use kasir::total;`?
( ) Memasang pustaka kasir | Memasang pustaka dilakukan dengan `cargo add`.
(x) Supaya `total` bisa dipanggil tanpa menulis `kasir::` di depannya | Benar. Ini hanya jalan pintas nama.
( ) Membuat fungsi total | Fungsinya sudah harus ada di modul itu.

:: Ringkasan
- `mod` mengelompokkan kode, `pub` membukanya untuk luar, `use` memendekkan nama.
- `cargo add nama` menambahkan pustaka dari crates.io.

## tes | Bab 13. Menulis tes

:: Di bab ini
- Menulis tes otomatis
- Membaca laporan tes yang gagal

Tes adalah kode yang memeriksa kode lain. Kalau perubahanmu merusak sesuatu, tes yang gagal memberi tahu bagian mana.

Untuk mencobanya, buat proyek pustaka dengan `cargo new --lib toko`. Kodenya ditulis di `src/lib.rs`, dan proyek ini diuji, bukan dijalankan.

```tes
pub fn diskon(harga: u32, persen: u32) -> u32 {
    assert!(persen <= 100, "diskon melebihi 100 persen");
    harga - harga * persen / 100
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn diskon_biasa() {
        assert_eq!(diskon(50_000, 10), 45_000);
    }

    #[test]
    fn tanpa_diskon() {
        assert_eq!(diskon(50_000, 0), 50_000);
    }

    #[test]
    #[should_panic]
    fn diskon_berlebihan_ditolak() {
        diskon(50_000, 150);
    }
}
```

Jalankan dengan `cargo test`. Setiap fungsi bertanda `#[test]` dijalankan sendiri-sendiri, lalu dilaporkan lolos atau gagal.

- `#[cfg(test)]` membuat bagian ini hanya ikut saat pengujian, jadi tidak terbawa ke program akhirnya.
- `use super::*;` mengambil semua yang ada di luar modul `tests`, termasuk fungsi `diskon`.
- `assert_eq!(a, b)` gagal jika kedua nilainya berbeda.
- `#[should_panic]` membalik aturannya: tes ini lolos kalau kodenya berhenti dengan panic. Di sini `diskon` memang harus menolak 150 persen.

Tes juga bisa ditulis di proyek biasa. Taruh modul `tests` di bagian bawah `src/main.rs`, seperti nanti di Bab 19.

### Saat tes gagal

Misalkan ada yang salah menulis rumus diskon:

```tesgagal
pub fn diskon(harga: u32, persen: u32) -> u32 {
    harga - persen
}

#[test]
fn diskon_biasa() {
    assert_eq!(diskon(50_000, 10), 45_000);
}
```

`left` adalah hasil fungsimu, `right` adalah yang kamu harapkan. Dari situ terlihat fungsi mengurangi 10 rupiah, padahal seharusnya 10 persen.

| Pemeriksaan | Lolos jika |
|---|---|
| `assert!(x > 0)` | Syaratnya benar |
| `assert_eq!(a, b)` | Keduanya sama |
| `assert_ne!(a, b)` | Keduanya berbeda |

Untuk setiap fungsi, mulai dari satu kasus biasa, satu kasus di batas (nol, kosong, seratus persen), dan satu masukan yang salah.

Biasakan juga menjalankan ini:

```sh
cargo fmt
cargo clippy
```

`cargo fmt` merapikan bentuk kode. `cargo clippy` menunjukkan kode yang bisa ditulis lebih sederhana atau yang tampaknya keliru.

?> Tulis dua tes untuk fungsi `akar` dari Bab 11: satu untuk masukan benar, satu untuk angka negatif. Petunjuk: `assert!(akar(-1.0).is_err())`.

<details><summary>Lihat jawaban</summary>

```tes
pub fn akar(x: f64) -> Result<f64, String> {
    if x < 0.0 {
        Err(format!("{x} negatif"))
    } else {
        Ok(x.sqrt())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn akar_angka_positif() {
        assert_eq!(akar(16.0), Ok(4.0));
    }

    #[test]
    fn akar_angka_negatif_ditolak() {
        assert!(akar(-1.0).is_err());
    }
}
```

</details>

?? `assert_eq!(tambah(2, 2), 5)` akan membuat tes...
( ) Lolos | Kalau `tambah` benar, hasilnya 4, dan 4 tidak sama dengan 5.
(x) Gagal, dan menampilkan kedua nilainya | Benar. Laporannya menunjukkan `left: 4` dan `right: 5`.
( ) Tidak dikompilasi | Kodenya sah. Kesalahannya baru terlihat saat tes dijalankan.

:: Ringkasan
- Tandai fungsi tes dengan `#[test]`, jalankan dengan `cargo test`.
- `left` hasilmu, `right` harapanmu.
- Jalankan `cargo fmt` dan `cargo clippy` sebelum menganggap kode selesai.

# Lanjutan

## trait | Bab 14. Generic dan trait

:: Di bab ini
- Menulis satu fungsi untuk banyak tipe
- Memberi kemampuan yang sama ke tipe yang berbeda

Bagian Lanjutan ini boleh dibaca pelan-pelan. Kamu sudah bisa membuat program berguna tanpa menguasai semuanya.

### Generic: satu fungsi untuk banyak tipe

Di contoh ini, `pertama_angka` dan `pertama_teks` isinya sama. Hanya tipenya yang berbeda. **Generic** menggabungkan keduanya menjadi satu fungsi, yaitu `pertama`:

```rs
fn pertama_angka(daftar: &[i32]) -> Option<&i32> {
    daftar.first()
}

fn pertama_teks(daftar: &[String]) -> Option<&String> {
    daftar.first()
}

// Satu fungsi untuk semua tipe. T adalah tipe yang ditentukan saat dipanggil.
fn pertama<T>(daftar: &[T]) -> Option<&T> {
    daftar.first()
}

fn main() {
    let angka = [7, 8];
    let teks = [String::from("a"), String::from("b")];
    println!("{:?} {:?}", pertama_angka(&angka), pertama_teks(&teks));
    println!("{:?} {:?}", pertama(&angka), pertama(&teks));
}
```

Huruf `T` di dalam `<T>` hanyalah nama, singkatan dari *type*. Saat kamu memanggil `pertama(&angka)`, Rust mengganti `T` dengan `i32`. Saat memanggil `pertama(&teks)`, `T` menjadi `String`.

### Trait: kemampuan yang dijanjikan sebuah tipe

**Trait** adalah daftar method yang harus dipunyai sebuah tipe, seperti syarat di lowongan kerja. Siapa pun boleh melamar asalkan bisa mengerjakan yang diminta. Di contoh ini, tipe apa pun yang `Bersuara` wajib punya method `nama`:

```rs
trait Bersuara {
    fn nama(&self) -> String;

    // Isi bawaan, boleh diganti
    fn perkenalan(&self) -> String {
        format!("Saya {}", self.nama())
    }
}

struct Kucing;
struct Robot { seri: u32 }

impl Bersuara for Kucing {
    fn nama(&self) -> String { String::from("kucing") }
}

impl Bersuara for Robot {
    fn nama(&self) -> String { format!("robot seri {}", self.seri) }
    fn perkenalan(&self) -> String { format!("BIP. {}", self.nama()) }
}

// Menerima tipe apa pun yang Bersuara
fn kenalkan(x: &impl Bersuara) {
    println!("{}", x.perkenalan());
}

// Generic dengan syarat: T harus bisa dibandingkan
fn lebih_besar<T: PartialOrd>(a: T, b: T) -> T {
    if a > b { a } else { b }
}

fn main() {
    kenalkan(&Kucing);
    kenalkan(&Robot { seri: 7 });
    println!("{} {}", lebih_besar(3, 8), lebih_besar(2.5, 1.5));

    // dyn: menyimpan tipe yang berbeda dalam satu daftar
    let semua: Vec<Box<dyn Bersuara>> = vec![Box::new(Kucing), Box::new(Robot { seri: 9 })];
    println!("{}", semua.len());
}
```

Bagian demi bagian:

- `trait Bersuara` menuliskan syaratnya. `nama` tidak punya isi, jadi setiap tipe harus mengisinya sendiri. `perkenalan` sudah punya isi bawaan, dan boleh diganti seperti yang dilakukan `Robot`.
- `impl Bersuara for Kucing` memasang kemampuan itu ke `Kucing`. `struct Kucing;` adalah struct tanpa field.
- `x: &impl Bersuara` berarti "pinjaman ke tipe apa pun yang `Bersuara`".
- `<T: PartialOrd>` adalah generic dengan syarat. Tanpa syarat itu, Rust menolak `a > b`, karena tidak semua tipe bisa dibandingkan.
- `Vec<Box<dyn Bersuara>>` dipakai kalau satu daftar berisi tipe yang berbeda-beda. `Vec` biasa hanya bisa memuat satu tipe. `Box` dibahas di Bab 17.

@@VIDEO trait | Animasi: Kucing dan Robot diterima fungsi, Batu ditolak | Fungsi `kenalkan` hanya menerima tipe yang punya method `nama`. `Kucing` dan `Robot` punya, jadi diterima. `Batu` tidak punya, jadi compiler menolaknya.

Kamu sebenarnya sudah memakai generic: `Vec<T>`, `Option<T>`, dan `Result<T, E>`. Kamu juga sudah memasang trait, karena `#[derive(Debug, Clone)]` adalah cara cepat melakukannya. Trait bawaan yang sering muncul:

| Trait | Kemampuan |
|---|---|
| `Debug` | Dicetak dengan `{:?}` |
| `Display` | Dicetak dengan `{}` |
| `Clone`, `Copy` | Disalin, secara eksplisit atau otomatis |
| `PartialEq`, `PartialOrd` | Dibandingkan dengan `==` atau `<` |
| `Default` | Punya nilai awal |
| `From`, `Into` | Diubah dari atau ke tipe lain |

### Membuat tipemu bisa dicetak

`Display` adalah trait bawaan yang paling sering kamu pasang sendiri. Dengan itu, `{}` bisa dipakai untuk tipemu:

```rs
use std::fmt;

struct Uang(u32);

impl fmt::Display for Uang {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "Rp{}", self.0)
    }
}

fn main() {
    let harga = Uang(15_000);
    println!("Harganya {harga}");
}
```

`struct Uang(u32)` adalah struct dengan satu isi tanpa nama, dan isinya diambil dengan `.0`.

### Yang sering keliru

Memanggil fungsi dengan tipe yang belum punya kemampuannya:

```gagal E0277
trait Bersuara {
    fn nama(&self) -> String;
}

struct Batu;

fn kenalkan(x: &impl Bersuara) {
    println!("{}", x.nama());
}

fn main() {
    kenalkan(&Batu);
}
```

`the trait bound ... is not satisfied` berarti tipe itu belum punya `impl` untuk trait yang diminta.

?> Buat trait `Luas` dengan method `luas`, lalu pasang untuk `Persegi` dan `Lingkaran`.

<details><summary>Lihat jawaban</summary>

```rs
trait Luas {
    fn luas(&self) -> f64;
}

struct Persegi(f64);
struct Lingkaran(f64);

impl Luas for Persegi {
    fn luas(&self) -> f64 {
        self.0 * self.0
    }
}

impl Luas for Lingkaran {
    fn luas(&self) -> f64 {
        std::f64::consts::PI * self.0 * self.0
    }
}

fn cetak_luas(bentuk: &impl Luas) {
    println!("{:.1}", bentuk.luas());
}

fn main() {
    cetak_luas(&Persegi(3.0));
    cetak_luas(&Lingkaran(2.0));
}
```

</details>

?? Apa arti `fn cetak<T: Display>(x: T)`?
( ) Fungsi ini hanya menerima teks | Angka juga punya `Display`, jadi bisa masuk.
(x) Fungsi ini menerima tipe apa pun yang bisa dicetak dengan `{}` | Benar. `T: Display` adalah syaratnya.
( ) Fungsi ini membuat trait baru | Trait dibuat dengan kata `trait`.

:: Ringkasan
- `<T>` membuat fungsi atau struct bekerja untuk banyak tipe.
- `trait` adalah daftar method, `impl Trait for Tipe` memasangnya.
- `T: Trait` berarti T wajib punya kemampuan itu.

## lifetime | Bab 15. Lifetime

:: Di bab ini
- Mengerti maksud tanda `'a`
- Tahu kapan harus menulisnya dan kapan bisa menghindarinya

Ingat aturan Bab 6: data dibuang saat pemiliknya sampai di `}`. Pinjaman tidak boleh hidup lebih lama daripada datanya. Kalau boleh, pinjaman itu akan menunjuk ke tempat yang sudah kosong.

```gagal E0597
fn main() {
    let pinjaman;
    {
        let data = String::from("sebentar");
        pinjaman = &data;
    } // data dibuang di sini
    println!("{pinjaman}");
}
```

`data` dibuang di kurung penutup yang dalam, padahal `pinjaman` masih mau dipakai di bawahnya.

@@VIDEO lifetime | Animasi: umur data berakhir di kurung tutup sementara pinjaman masih dipakai | Batang menunjukkan berapa lama masing-masing berlaku. Umur `data` habis di `}`, tetapi `pinjaman` masih dipakai satu baris sesudahnya. Bagian hitam itulah yang ditolak Rust.

**Lifetime** adalah rentang waktu sebuah pinjaman berlaku. Hampir selalu Rust mengaturnya sendiri. Kamu baru perlu menuliskannya saat compiler tidak bisa menebak pinjaman hasil berasal dari mana:

```gagal E0106
fn terpanjang(a: &str, b: &str) -> &str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    println!("{}", terpanjang("pagi", "malam"));
}
```

Hasilnya bisa dari `a`, bisa dari `b`. Kita beri tanda `'a`, yang dibaca "hasil ini berlaku selama kedua masukannya masih ada":

```rs
fn terpanjang<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

// Struct yang menyimpan pinjaman juga perlu tanda ini
struct Kutipan<'a> {
    isi: &'a str,
}

fn main() {
    println!("{}", terpanjang("pagi", "malam"));

    let naskah = String::from("Pelan-pelan saja. Nanti juga paham.");
    let k = Kutipan { isi: naskah.split('.').next().unwrap() };
    println!("{}", k.isi);
}
```

Tanda itu muncul di tiga tempat:

- `<'a>` setelah nama fungsi memperkenalkan namanya. Nama `a` boleh diganti, tetapi hampir semua orang memakai `'a`.
- `&'a str` di parameter berarti "pinjaman ini berlaku selama `'a`".
- `&'a str` di hasil berarti "hasilnya juga hanya berlaku selama `'a`", jadi compiler tahu hasil itu terikat pada `a` dan `b`.

Menulis `'a` tidak membuat data hidup lebih lama. Compiler hanya memakainya untuk memeriksa. Kalau masih bingung, simpan saja `String` di dalam struct. Dengan begitu kamu jarang perlu menulis lifetime.

### Kapan harus ditulis?

| Situasi | Tulis `'a`? |
|---|---|
| Fungsi menerima satu pinjaman dan mengembalikan pinjaman | Tidak, Rust sudah bisa menebak |
| Fungsi menerima dua pinjaman dan mengembalikan salah satunya | Ya |
| Struct menyimpan pinjaman | Ya |
| Fungsi mengembalikan `String` atau angka | Tidak |

?> Ubah fungsi `terpanjang` supaya tidak butuh `'a` sama sekali. Petunjuk: kembalikan `String`.

<details><summary>Lihat jawaban</summary>

```rs
fn terpanjang(a: &str, b: &str) -> String {
    if a.len() >= b.len() {
        a.to_string()
    } else {
        b.to_string()
    }
}

fn main() {
    println!("{}", terpanjang("pagi", "malam"));
}
```

Teksnya disalin, jadi sedikit lebih boros memori. Untuk program belajar, itu tidak masalah.

</details>

?? Apa yang dilakukan `'a`?
( ) Membuat data hidup lebih lama | Tidak. Umur data tetap ditentukan pemiliknya.
(x) Memberi tahu compiler pinjaman mana yang saling berhubungan | Benar. Compiler memakainya untuk memeriksa.
( ) Menyalin data | Menyalin dilakukan dengan `clone()` atau `to_string()`.

:: Ringkasan
- Pinjaman tidak boleh hidup lebih lama daripada datanya.
- `'a` hanya keterangan untuk compiler.
- Menyimpan `String` alih-alih `&str` menghindari sebagian besar masalah ini.

## iterator | Bab 16. Closure dan iterator

:: Di bab ini
- Menulis fungsi kecil tanpa nama
- Menyaring, mengubah, dan menjumlahkan daftar

**Closure** adalah fungsi kecil tanpa nama, ditulis dengan garis tegak: `|x| x * 2`. Yang di antara garis tegak adalah parameternya, dan sisanya adalah isinya. Closure bisa memakai variabel di sekitarnya, sedangkan fungsi biasa tidak bisa.

**Iterator** menghasilkan nilai satu per satu, seperti ban berjalan di pabrik. Setiap nilai lewat di depan beberapa pekerja: ada yang menyaring, ada yang mengubah, dan yang terakhir mengumpulkan.

Bandingkan dua cara menjumlahkan angka genap berikut. Hasilnya sama:

```rs
fn main() {
    let angka = [1, 2, 3, 4];

    // Dengan for
    let mut total = 0;
    for n in angka {
        if n % 2 == 0 {
            total += n;
        }
    }
    println!("{total}");

    // Dengan iterator
    let total: i32 = angka.iter().filter(|n| *n % 2 == 0).sum();
    println!("{total}");
}
```

Versi iterator dibaca dari kiri ke kanan:

- `angka.iter()` mengeluarkan isi daftar satu per satu.
- `filter(|n| *n % 2 == 0)` hanya meloloskan angka genap.
- `sum()` menjumlahkan yang lolos. Tipe `i32` ditulis di `total` karena `sum` perlu tahu tipe hasilnya.

Kalau versi `for` lebih mudah kamu baca, pakai itu dulu. Tidak ada yang salah dengannya.

Contoh berikut memakai `map` untuk mengubah isi dan `collect` untuk mengumpulkan hasilnya:

```rs
fn main() {
    let batas = 75;
    // memakai batas dari luar
    let lulus = |n: &i32| *n >= batas;
    println!("{}", lulus(&80));

    let nilai = vec![60, 75, 90, 82];

    let ditambah: Vec<i32> = nilai.iter().map(|n| n + 5).collect();
    println!("{ditambah:?}");

    let yang_lulus: Vec<&i32> = nilai.iter().filter(|n| **n >= batas).collect();
    println!("{yang_lulus:?}");

    let total: i32 = nilai.iter().sum();
    println!("total {total}, tertinggi {:?}", nilai.iter().max());

    // Dibaca seperti kalimat: ambil, saring, ubah, gabungkan
    let nama = ["ani", "budi", "citra"];
    let hasil: Vec<String> = nama
        .iter()
        .filter(|n| n.len() > 3)
        .map(|n| n.to_uppercase())
        .collect();
    println!("{}", hasil.join(", "));
}
```

Iterator bersifat malas (*lazy*): `map` dan `filter` belum bekerja sampai ada yang meminta hasilnya, misalnya `collect`, `sum`, atau `for`. Hasil kompilasinya umumnya secepat perulangan biasa.

@@VIDEO iterator | Animasi: tiga nama melewati filter, map, lalu collect satu per satu | `ani` disaring karena hanya 3 huruf. `budi` dan `citra` lolos, diubah menjadi huruf besar, lalu dikumpulkan ke dalam `Vec`.

| Method | Gunanya |
|---|---|
| `map(\|x\| ...)` | Mengubah setiap isi |
| `filter(\|x\| ...)` | Menyimpan yang memenuhi syarat |
| `sum()`, `count()` | Menjumlahkan, menghitung banyaknya |
| `max()`, `min()` | Terbesar, terkecil, hasilnya `Option` |
| `any(\|x\| ...)`, `all(\|x\| ...)` | Apakah ada yang cocok, apakah semua cocok |
| `find(\|x\| ...)` | Yang pertama cocok, hasilnya `Option` |
| `enumerate()` | Menambahkan nomor urut |
| `collect()` | Mengumpulkan hasil ke `Vec` atau koleksi lain |

Awal rangkaian menentukan siapa yang memegang datanya:

| Mulai dengan | Setiap isi | Daftar aslinya |
|---|---|---|
| `iter()` | Dipinjam | Masih bisa dipakai |
| `iter_mut()` | Dipinjam untuk diubah | Masih bisa dipakai |
| `into_iter()` | Diambil | Tidak bisa dipakai lagi |

### Yang sering keliru

- Lupa menulis tipe untuk `collect()`. Rust perlu tahu mau dikumpulkan ke apa: `let v: Vec<i32> = ...`.
- Bingung dengan `**n`. `iter()` memberi pinjaman, dan `filter` meminjamnya sekali lagi, jadi ada dua lapis yang dibuka. Kalau ragu, coba jalankan `cargo check` dan ikuti saran compiler soal jumlah bintangnya.
- Menulis `map` tanpa akhir. Tanpa `collect`, `sum`, atau sejenisnya, tidak ada yang dikerjakan.

?> Hitung jumlah kuadrat semua bilangan genap dari 1 sampai 10 dalam satu rangkaian iterator.

<details><summary>Lihat jawaban</summary>

```rs
fn main() {
    let hasil: i32 = (1..=10).filter(|n| n % 2 == 0).map(|n| n * n).sum();
    println!("{hasil}");
}
```

Rentang `1..=10` sudah berupa iterator, jadi tidak perlu `iter()`. Hitungannya 4 + 16 + 36 + 64 + 100.

</details>

?> Dari `["apel", "kopi", "alpukat", "teh"]`, kumpulkan kata yang diawali huruf a. Petunjuk: `starts_with('a')`.

<details><summary>Lihat jawaban</summary>

```rs
fn main() {
    let kata = ["apel", "kopi", "alpukat", "teh"];
    let hasil: Vec<&str> = kata
        .into_iter()
        .filter(|k| k.starts_with('a'))
        .collect();
    println!("{hasil:?}");
}
```

</details>

?? Apa hasil `[1, 2, 3].iter().map(|n| n * 10).max()`?
( ) `30` | Hampir. `max` dibungkus sesuatu, karena daftarnya bisa saja kosong.
(x) `Some(30)` | Benar. Kalau daftarnya kosong, hasilnya `None`.
( ) `[10, 20, 30]` | Itu hasil `map` jika diakhiri `collect`.

:: Ringkasan
- Closure ditulis `|x| x + 1`.
- Polanya: ambil dengan `iter()`, olah dengan `map` atau `filter`, akhiri dengan `collect` atau `sum`.

## pointer | Bab 17. Smart pointer

:: Di bab ini
- Mengenal `Box`, `Rc`, dan `RefCell`
- Tahu kapan membutuhkannya

Kebanyakan program pemula tidak memerlukan bab ini. Baca sekali supaya kenal namanya, lalu kembali lagi saat butuh.

Ada data yang memang butuh lebih dari satu pemilik, atau harus ditaruh di heap. Untuk itu pustaka standar punya beberapa pembungkus:

| Tipe | Pakai saat |
|---|---|
| `Box<T>` | Data perlu disimpan di heap, misalnya struktur yang memuat dirinya sendiri |
| `Rc<T>` | Data punya beberapa pemilik, dalam satu thread |
| `RefCell<T>` | Isi perlu diubah lewat pinjaman baca, dan aturannya diperiksa saat program berjalan |
| `Arc<T>` | Seperti `Rc`, tetapi aman untuk banyak thread |

Huruf `T` di tabel itu berarti "tipe apa pun", seperti di Bab 14.

### Box: satu pemilik, data di heap

`Box` menaruh data di heap, dan pemiliknya tetap satu. Ini diperlukan saat sebuah tipe memuat dirinya sendiri. Contohnya rantai: setiap mata rantai berisi angka dan sambungan ke mata rantai berikutnya.

```rs
enum Rantai {
    Mata(i32, Box<Rantai>),
    Ujung,
}

fn jumlah(r: &Rantai) -> i32 {
    match r {
        Rantai::Mata(n, sisa) => n + jumlah(sisa),
        Rantai::Ujung => 0,
    }
}

fn main() {
    let kotak = Box::new(5);
    println!("Isi kotak {}", *kotak + 1);

    // 1 -> 2 -> ujung
    let r = Rantai::Mata(1, Box::new(Rantai::Mata(2, Box::new(Rantai::Ujung))));
    println!("Jumlah {}", jumlah(&r));
}
```

Tanpa `Box`, Rust harus menyediakan tempat untuk rantai di dalam rantai di dalam rantai, tanpa akhir. Dengan `Box`, yang disimpan hanya alamat mata rantai berikutnya, dan ukuran alamat selalu sama.

Fungsi `jumlah` memanggil dirinya sendiri untuk sisa rantai. Teknik ini disebut *rekursi*. Panggilannya berhenti saat bertemu `Ujung`.

### Rc: beberapa pemilik

`Rc` mencatat jumlah pemilik, dan datanya baru dibuang saat jumlah itu menjadi nol. `Rc::clone` menambah satu pemilik tanpa menyalin isinya:

```rs
use std::rc::Rc;

fn main() {
    let film = Rc::new(String::from("Film A"));
    println!("Pemilik: {}", Rc::strong_count(&film));
    {
        let teman = Rc::clone(&film);
        println!("{teman}, pemilik: {}", Rc::strong_count(&film));
    } // teman pergi, filmnya tetap ada
    println!("Pemilik: {}", Rc::strong_count(&film));
}
```

Jumlahnya naik menjadi 2 saat `teman` ikut memiliki, lalu turun lagi ke 1 setelah `teman` selesai.

@@VIDEO rc | Animasi: jumlah pemilik naik menjadi dua, lalu turun sampai nol dan data dibuang | Setiap pemilik menambah hitungan. Saat `teman` pergi, datanya tetap ada karena `film` masih memilikinya. Saat hitungannya nol, datanya dibuang.

### RefCell: mengubah data yang dimiliki bersama

Isi `Rc` hanya bisa dibaca, karena beberapa pemilik memegangnya sekaligus. Kalau perlu diubah, bungkus isinya dengan `RefCell`:

```rs
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    // Dua pemilik untuk satu papan skor
    let papan = Rc::new(RefCell::new(vec![10]));
    let papan_lain = Rc::clone(&papan);

    papan_lain.borrow_mut().push(20);
    println!("{:?}, pemilik {}", papan.borrow(), Rc::strong_count(&papan));
}
```

`borrow()` meminjam isinya untuk dibaca, dan `borrow_mut()` meminjam untuk diubah. Skor 20 ditambahkan lewat `papan_lain`, tetapi terlihat juga dari `papan`, karena keduanya memegang papan yang sama.

Jangan buru-buru memakai `Rc<RefCell<T>>` untuk menghindari error borrowing. Sering kali menyusun ulang siapa memiliki apa memberi kode yang lebih sederhana.

`RefCell` memindahkan pemeriksaan aturan pinjaman ke saat program berjalan. Kalau aturannya dilanggar, misalnya dua `borrow_mut()` bersamaan, programmu berhenti dengan `panic`.

?> Buat `Rc<String>` dengan tiga pemilik, lalu cetak jumlah pemiliknya.

<details><summary>Lihat jawaban</summary>

```rs
use std::rc::Rc;

fn main() {
    let a = Rc::new(String::from("bersama"));
    let b = Rc::clone(&a);
    let c = Rc::clone(&a);
    println!("{a} {b} {c}");
    println!("{} pemilik", Rc::strong_count(&a));
}
```

</details>

?? Apa yang dilakukan `Rc::clone(&a)`?
( ) Menyalin seluruh isinya | Isinya tetap satu.
(x) Menambah satu pemilik untuk data yang sama | Benar, dan itu sangat murah.
( ) Memindahkan data ke pemilik baru | `a` tetap menjadi pemilik.

:: Ringkasan
- `Box` untuk satu pemilik di heap, `Rc` untuk beberapa pemilik.
- `RefCell` mengizinkan perubahan, tetapi pelanggarannya baru ketahuan saat program berjalan.

## thread | Bab 18. Mengerjakan beberapa hal sekaligus

:: Di bab ini
- Menjalankan beberapa pekerjaan bersamaan
- Mengerti mengapa ada `move`, `Arc`, dan `Mutex`

**Thread** adalah jalur kerja yang berjalan bersamaan. Masalah muncul kalau dua thread mengubah data yang sama pada saat yang sama, karena hasilnya bisa berbeda setiap kali dijalankan. Masalah ini disebut *data race*, dan Rust menolaknya saat kompilasi.

Bayangkan dapur. Satu juru masak mengerjakan semuanya berurutan. Dengan dua juru masak, nasi dan lauk bisa dimasak bersamaan. Mulai dari contoh terkecil:

```rs
use std::thread;

fn main() {
    let pekerja = thread::spawn(|| {
        let mut total = 0;
        for i in 1..=100 {
            total += i;
        }
        total
    });

    println!("main tetap jalan");
    // join menunggu pekerja selesai dan mengambil hasilnya
    println!("Hasil pekerja {}", pekerja.join().unwrap());
}
```

`thread::spawn` menerima closure berisi pekerjaannya. Garis tegak kosong `||` berarti closure itu tidak punya parameter. Hasil terakhirnya, yaitu `total`, diambil dengan `join()`. `unwrap()` diperlukan karena thread bisa saja berhenti karena panic.

Kalau pekerja memakai data dari `main`, data itu harus diserahkan dengan `move`. Tanpa itu:

```gagal E0373
use std::thread;

fn main() {
    let nama = String::from("Ani");
    let p = thread::spawn(|| {
        println!("{nama}");
    });
    p.join().unwrap();
}
```

Pekerja bisa saja masih berjalan saat `main` sudah selesai dan `nama` sudah dibuang. Dengan `move`, datanya menjadi milik pekerja:

```rs
use std::thread;

fn main() {
    let nama = String::from("Ani");
    let p = thread::spawn(move || {
        println!("Halo dari pekerja, {nama}");
    });
    p.join().unwrap();
}
```

Setelah itu `main` tidak bisa memakai `nama` lagi, sama seperti kepemilikan yang pindah di Bab 6.

### Mengubah data bersama

Untuk data yang dipakai bersama, dua alat ini hampir selalu berpasangan:

- `Arc` memberi data banyak pemilik, seperti `Rc` tetapi aman untuk thread.
- `Mutex` seperti kamar dengan satu kunci. Yang mau masuk harus mengambil kunci dengan `lock()`, dan yang lain menunggu.

@@VIDEO mutex | Animasi: dua thread bergantian memegang satu kunci untuk mengubah data | Hanya thread yang memegang kunci yang boleh mengubah data. Yang lain menunggu sampai kuncinya dikembalikan.


Di contoh ini, empat pekerja masing-masing menambah 1 sebanyak seribu kali ke penghitung yang sama:

```rs
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let penghitung = Arc::new(Mutex::new(0));
    let mut pekerja = vec![];

    for _ in 0..4 {
        let penghitung = Arc::clone(&penghitung);
        // move memindahkan kepemilikan ke dalam thread
        pekerja.push(thread::spawn(move || {
            for _ in 0..1000 {
                *penghitung.lock().unwrap() += 1;
            }
        }));
    }
    for p in pekerja {
        // tunggu sampai selesai
        p.join().unwrap();
    }
    println!("Total {}", *penghitung.lock().unwrap());
}
```

Baris `*penghitung.lock().unwrap() += 1` dibaca begini:

- `lock()` menunggu giliran, lalu mengambil kuncinya.
- `unwrap()` membuka hasilnya. `lock()` hanya gagal kalau thread lain panic saat memegang kunci.
- `* ... += 1` mengubah angka di dalamnya.

Kuncinya kembali otomatis setelah baris itu selesai, jadi kamu tidak perlu menulis perintah untuk mengembalikannya. Totalnya selalu 4000, siapa pun yang mendapat giliran duluan.

### Mengirim pesan antar-thread

Cara lain adalah tidak berbagi data sama sekali. Satu thread mengirim pesan lewat *channel*, dan yang lain menerimanya, seperti pipa satu arah:

```rs
use std::sync::mpsc;
use std::thread;

fn main() {
    let (kirim, terima) = mpsc::channel();
    thread::spawn(move || {
        for i in 1..=3 {
            kirim.send(i * 10).unwrap();
        }
    });
    for pesan in terima {
        println!("Diterima {pesan}");
    }
}
```

`channel()` memberi dua ujung pipa: `kirim` dan `terima`. Perulangan `for pesan in terima` menunggu setiap pesan, dan selesai sendiri setelah pengirimnya selesai.

Kamu juga akan bertemu `async` dan `.await`. Itu cara menangani ribuan pekerjaan yang lebih banyak **menunggu**, seperti permintaan jaringan, tanpa membuat ribuan thread. `async` butuh crate tambahan seperti `tokio`. Pelajari setelah kamu nyaman dengan bab-bab sebelumnya.

### Yang sering keliru

- Lupa `join()`. Kalau `main` selesai, semua thread ikut berhenti walau belum rampung.
- Memakai `Rc` di dalam thread. Compiler menolaknya, pakai `Arc`.
- Mengharapkan urutan tertentu. Thread mana yang selesai duluan bisa berbeda setiap kali dijalankan.

?> Hitung jumlah 1 sampai 50 di satu thread dan 51 sampai 100 di thread lain, lalu gabungkan hasilnya di `main`.

<details><summary>Lihat jawaban</summary>

```rs
use std::thread;

fn main() {
    let a = thread::spawn(|| (1..=50).sum::<i32>());
    let b = thread::spawn(|| (51..=100).sum::<i32>());
    let total = a.join().unwrap() + b.join().unwrap();
    println!("{total}");
}
```

</details>

?? Mengapa data bersama dibungkus `Mutex`?
( ) Supaya program lebih cepat | Justru ada waktu tunggu. Tujuannya keamanan.
(x) Supaya hanya satu thread yang mengubahnya pada satu waktu | Benar. Yang lain menunggu giliran.
( ) Supaya datanya disalin ke setiap thread | Datanya tetap satu.

:: Ringkasan
- `thread::spawn` menjalankan pekerjaan, `join` menunggunya.
- `move` menyerahkan data ke thread.
- `Arc<Mutex<T>>` untuk data yang diubah bersama, *channel* untuk mengirim pesan.

# Berkarya

## proyek | Bab 19. Proyek akhir: daftar tugas

:: Di bab ini
- Membuat aplikasi utuh yang menyimpan data ke berkas
- Melihat bagaimana semua bab saling terhubung

Aplikasi ini menyimpan daftar tugas ke berkas `tugas.txt`. Hampir semua bab terpakai: struct, enum, `match`, `Result`, `Vec`, iterator, dan tes.

### Rancangan

| Bagian | Tugasnya | Dari bab |
|---|---|---|
| `struct Tugas` | Satu tugas: judul dan statusnya | 8 |
| `enum Perintah` | Pilihan perintah pengguna | 9 |
| `muat`, `simpan` | Membaca dan menulis berkas | 10, 11 |
| `jalankan` | Mengubah daftar sesuai perintah | 7, 9 |
| `main` | Menyambungkan semuanya | 3 |

### Kerjakan bertahap

Kode lengkapnya sekitar 125 baris. Jangan ditulis sekaligus. Jalankan `cargo check` setelah setiap langkah:

- Tulis `struct Tugas`, lalu buat dua tugas di `main` dan cetak.
- Tambahkan `simpan`, jalankan, dan buka `tugas.txt` untuk melihat hasilnya.
- Tambahkan `muat`, dan pastikan tugas yang tersimpan muncul lagi.
- Tambahkan `enum Perintah` dengan `Tambah` dan `Daftar` saja.
- Lengkapi dengan `Selesai` dan `Hapus`, lalu tulis tesnya.

### Kode lengkap

Kalau terminalmu masih di dalam proyek lain, naik dulu dengan `cd ..`.

```sh
cargo new daftar_tugas
cd daftar_tugas
```

Isi `src/main.rs`:

```proyek
use std::error::Error;
use std::{env, fs, io};

const BERKAS: &str = "tugas.txt";

#[derive(Debug, PartialEq)]
struct Tugas {
    judul: String,
    selesai: bool,
}

impl Tugas {
    // Satu tugas disimpan sebagai satu baris: "x|judul" atau "-|judul"
    fn ke_baris(&self) -> String {
        let tanda = if self.selesai { "x" } else { "-" };
        format!("{tanda}|{}", self.judul)
    }

    fn dari_baris(baris: &str) -> Option<Self> {
        let (tanda, judul) = baris.split_once('|')?;
        Some(Self { judul: judul.to_string(), selesai: tanda == "x" })
    }
}

#[derive(Debug, PartialEq)]
enum Perintah {
    Tambah(String),
    Daftar,
    Selesai(usize),
    Hapus(usize),
}

impl Perintah {
    fn dari_argumen(arg: &[String]) -> Result<Self, String> {
        // Ubah argumen menjadi &str supaya mudah dicocokkan
        let arg: Vec<&str> = arg.iter().map(|a| a.as_str()).collect();
        match arg.as_slice() {
            [] | ["daftar"] => Ok(Self::Daftar),
            ["tambah", kata @ ..] if !kata.is_empty() => Ok(Self::Tambah(kata.join(" "))),
            ["selesai", n] => Ok(Self::Selesai(baca_nomor(n)?)),
            ["hapus", n] => Ok(Self::Hapus(baca_nomor(n)?)),
            _ => Err("pakai: daftar | tambah <judul> | selesai <nomor> | hapus <nomor>".into()),
        }
    }
}

fn baca_nomor(teks: &str) -> Result<usize, String> {
    match teks.parse() {
        Ok(n) if n > 0 => Ok(n),
        _ => Err(format!("'{teks}' bukan nomor tugas")),
    }
}

fn muat() -> io::Result<Vec<Tugas>> {
    match fs::read_to_string(BERKAS) {
        Ok(isi) => Ok(isi.lines().filter_map(Tugas::dari_baris).collect()),
        // Belum ada berkas berarti daftarnya masih kosong
        Err(e) if e.kind() == io::ErrorKind::NotFound => Ok(Vec::new()),
        Err(e) => Err(e),
    }
}

fn simpan(tugas: &[Tugas]) -> io::Result<()> {
    let baris: Vec<String> = tugas.iter().map(Tugas::ke_baris).collect();
    fs::write(BERKAS, baris.join("\n"))
}

fn jalankan(perintah: Perintah, tugas: &mut Vec<Tugas>) -> Result<(), String> {
    match perintah {
        Perintah::Tambah(judul) => tugas.push(Tugas { judul, selesai: false }),
        Perintah::Daftar => {}
        Perintah::Selesai(n) => {
            let t = tugas.get_mut(n - 1).ok_or(format!("tugas {n} tidak ada"))?;
            t.selesai = true;
        }
        Perintah::Hapus(n) => {
            if n > tugas.len() {
                return Err(format!("tugas {n} tidak ada"));
            }
            tugas.remove(n - 1);
        }
    }
    Ok(())
}

fn main() -> Result<(), Box<dyn Error>> {
    // lewati nama program
    let arg: Vec<String> = env::args().skip(1).collect();
    let perintah = Perintah::dari_argumen(&arg)?;

    let mut tugas = muat()?;
    jalankan(perintah, &mut tugas)?;
    simpan(&tugas)?;

    for (i, t) in tugas.iter().enumerate() {
        let kotak = if t.selesai { "[x]" } else { "[ ]" };
        println!("{} {kotak} {}", i + 1, t.judul);
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn baris_bolak_balik() {
        let t = Tugas { judul: "Beli susu".into(), selesai: true };
        assert_eq!(Tugas::dari_baris(&t.ke_baris()), Some(t));
    }

    #[test]
    fn nomor_salah_ditolak() {
        let arg = ["selesai".to_string(), "nol".to_string()];
        assert!(Perintah::dari_argumen(&arg).is_err());
    }

    #[test]
    fn menandai_selesai() {
        let mut tugas = vec![Tugas { judul: "Tidur".into(), selesai: false }];
        jalankan(Perintah::Selesai(1), &mut tugas).unwrap();
        assert!(tugas[0].selesai);
        assert!(jalankan(Perintah::Selesai(5), &mut tugas).is_err());
    }
}
```

Tanda `--` memisahkan argumen untuk cargo dari argumen untuk programmu. Begini sesi pemakaiannya:

@@SESI@@

Kodenya cukup panjang, jadi bacalah mulai dari `main`. Di sana program membaca perintah, memuat berkas, menjalankan perintahnya, lalu menyimpan dan mencetak daftar. Setelah itu baru buka fungsi-fungsi yang dipanggil.

Beberapa potongan belum pernah muncul di bab sebelumnya:

| Potongan | Artinya |
|---|---|
| `env::args().skip(1)` | Kata-kata yang diketik setelah nama program. Yang pertama dilewati karena berisi nama programnya sendiri. |
| `split_once('\|')` | Memotong teks menjadi dua di tanda `\|` pertama |
| `["tambah", kata @ ..]` | Cocok dengan `tambah` diikuti kata apa pun, dan sisa katanya disebut `kata` |
| `.into()` | Mengubah ke tipe yang diminta, di sini dari `&str` ke `String` |
| `lines()` | Membaca teks baris demi baris |
| `filter_map(...)` | Mengubah setiap isi, dan membuang yang hasilnya `None` |
| `get_mut(n - 1)` | Meminjam satu tugas untuk diubah. Dikurangi 1 karena pengguna menghitung dari 1. |
| `ok_or(...)` | Mengubah `None` menjadi `Err` dengan alasan yang kamu tulis |

`muat` memperlakukan berkas yang belum ada sebagai daftar kosong, karena begitulah keadaannya saat program pertama kali dijalankan. Kesalahan lain, misalnya berkas tidak boleh dibaca, tetap dilaporkan.

Kalau sudah jalan, coba tambahkan sesuatu. Urutannya dari yang mudah:

- Tambahkan perintah `bersihkan` untuk menghapus semua tugas yang selesai. Petunjuk: `tugas.retain(|t| !t.selesai)`.
- Tambahkan prioritas tinggi, sedang, dan rendah dengan enum.
- Pindahkan `Tugas` ke `src/tugas.rs`.
- Ganti format berkas menjadi JSON dengan crate `serde` dan `serde_json`.
- Ganti pembacaan argumen dengan crate `clap`.

## membaca-error | Membaca pesan error

Pesan error Rust selalu berpola sama. Ini contoh dari Bab 6:

```gagal E0382
fn main() {
    let s1 = String::from("halo");
    let s2 = s1;
    println!("{s1} {s2}");
}
```

Cara membacanya dari atas ke bawah:

- Baris pertama berisi kode dan ringkasannya, misalnya `error[E0382]: borrow of moved value`.
- Tanda `-->` menunjuk berkas, baris, dan kolomnya.
- Garis bawah `^^^` menandai letak masalah, dan `---` menandai penyebabnya.
- `help:` berisi saran perbaikan. Sering kali tinggal diikuti.

Untuk penjelasan yang lebih panjang, minta langsung ke compiler:

```sh
rustc --explain E0382
```

Selalu perbaiki error **paling atas** dulu, karena yang di bawahnya sering hanya akibat.

| Kode | Artinya | Yang biasanya menolong |
|---|---|---|
| E0382 | Memakai data yang sudah pindah | Pinjam dengan `&`, atau `clone()` |
| E0384 | Mengubah variabel tanpa `mut` | Tambahkan `mut` |
| E0308 | Tipe tidak cocok | Periksa titik koma di akhir fungsi, atau ubah tipenya |
| E0502 | Mengubah data yang masih dipinjam | Selesaikan pemakaian pinjaman dulu |
| E0499 | Dua pinjaman `&mut` bersamaan | Pakai bergantian |
| E0596 | Meminjam `&mut` dari variabel tanpa `mut` | Tulis `let mut` di pemiliknya |
| E0597 | Pinjaman hidup lebih lama daripada datanya | Pindahkan pembuatan datanya ke luar `{ }` |
| E0373 | Closure di thread hanya meminjam data | Tambahkan `move` |
| E0106 | Lifetime belum ditulis | Tambahkan `'a`, atau kembalikan `String` |
| E0004 | `match` belum lengkap | Tangani sisanya, atau pakai `_` |
| E0277 | Tipe tidak punya trait yang diminta | Tambahkan `derive` atau `impl` |
| E0425 | Nama tidak dikenal | Periksa ejaan atau `use` |

### Mengintip isi program

Kadang program berjalan tanpa error, tetapi hasilnya salah. Cari tahu di mana nilainya mulai meleset dengan `dbg!`:

```rs
fn main() {
    let harga = 20_000;
    let jumlah = dbg!(harga * 3);
    let diskon = dbg!(jumlah / 10);
    println!("Bayar {}", jumlah - diskon);
}
```

`dbg!` mencetak nomor baris, rumusnya, dan nilainya, lalu mengembalikan nilai itu supaya program tetap jalan. Hapus lagi setelah masalahnya ketemu.

## contekan | Contekan

Buka bagian ini saat lupa cara menulis sesuatu.

| Mau apa | Tulis |
|---|---|
| Variabel tetap | `let x = 5;` |
| Variabel yang bisa diubah | `let mut x = 5;` |
| Mencetak | `println!("{x}");` |
| Mencetak daftar atau struct | `println!("{x:?}");` |
| Fungsi dengan hasil | `fn f(a: i32) -> i32 { a + 1 }` |
| Memilih | `if a > b { ... } else { ... }` |
| Mengulang 1 sampai 10 | `for i in 1..=10 { ... }` |
| Mengulang isi daftar | `for x in &daftar { ... }` |
| Membuat daftar | `let mut v = vec![1, 2];` |
| Menambah ke daftar | `v.push(3);` |
| Teks menjadi `String` | `"halo".to_string()` |
| `String` menjadi angka | `teks.trim().parse::<i32>()`, hasilnya `Result` |
| Angka menjadi `String` | `angka.to_string()` |
| Menggabungkan teks | `format!("{a} {b}")` |
| Meminjam, meminjam untuk mengubah | `&x`, `&mut x` |
| Menyalin | `x.clone()` |
| Isi `Option` atau nilai cadangan | `x.unwrap_or(0)` |
| Meneruskan kesalahan | `fungsi()?` |

| Perintah | Gunanya |
|---|---|
| `cargo new nama` | Membuat proyek |
| `cargo run` | Menjalankan |
| `cargo check` | Memeriksa dengan cepat |
| `cargo test` | Menjalankan tes |
| `cargo add nama` | Menambah pustaka |
| `cargo fmt` | Merapikan kode |
| `cargo clippy` | Meminta saran |
| `cargo doc --open` | Membuka dokumentasi proyek dan pustakanya |

## glosarium | Glosarium

Istilah Rust hampir selalu berbahasa Inggris, jadi ada baiknya kamu hafal bentuk aslinya.

| Istilah | Artinya |
|---|---|
| Argument | Nilai yang dikirim saat memanggil fungsi |
| Array | Kumpulan nilai sejenis yang jumlahnya tetap |
| Borrow | Meminjam data tanpa memilikinya |
| Bug | Kesalahan dalam program |
| Cargo | Alat untuk mengurus proyek Rust |
| Channel | Saluran untuk mengirim pesan antar-thread |
| Closure | Fungsi kecil tanpa nama |
| Compiler | Pemeriksa dan penerjemah kode |
| Crate | Pustaka atau program Rust |
| Dereference | Membuka pinjaman dengan `*` untuk menyentuh nilainya |
| Enum | Tipe yang nilainya salah satu dari beberapa pilihan |
| Field | Satu bagian data di dalam struct |
| Function | Potongan kode bernama yang bisa dipanggil |
| Generic | Kode yang bekerja untuk banyak tipe |
| Heap | Memori untuk data yang ukurannya bisa berubah |
| Index | Nomor urut isi daftar, mulai dari 0 |
| Iterator | Penghasil nilai satu per satu |
| Library | Pustaka, kode siap pakai buatan orang lain |
| Lifetime | Rentang berlakunya sebuah pinjaman |
| Loop | Perulangan |
| Macro | Perintah bertanda seru, seperti `println!` |
| Method | Fungsi yang menempel pada sebuah tipe |
| Module | Kelompok kode |
| Move | Perpindahan kepemilikan |
| Mutable | Bisa diubah |
| Ownership | Aturan kepemilikan data |
| Panic | Program berhenti karena kesalahan yang tidak ditangani |
| Parameter | Data yang diterima fungsi |
| Pattern | Pola yang dicocokkan di `match` |
| Reference | Pinjaman, ditulis dengan `&` |
| Scope | Wilayah tempat variabel dikenal |
| Slice | Pinjaman ke sebagian data |
| Stack | Memori untuk data yang ukurannya pasti |
| Struct | Sekelompok data dalam satu paket |
| Thread | Jalur kerja yang berjalan bersamaan |
| Trait | Daftar kemampuan yang bisa dipasang ke tipe |
| Tuple | Beberapa nilai dalam satu paket, tipenya boleh berbeda |
| Type | Jenis data, misalnya angka atau teks |
| Variable | Nama untuk sebuah nilai |

## lanjut | Setelah ini

Pilih satu sumber saja dulu, lalu kerjakan satu proyek sambil jalan.

| Sumber | Cocok untuk |
|---|---|
| [The Rust Programming Language](https://doc.rust-lang.org/book/) | Buku resmi, gratis, dan paling lengkap |
| [Rustlings](https://rustlings.rust-lang.org) | Latihan kecil memperbaiki kode di komputermu |
| [Rust by Example](https://doc.rust-lang.org/rust-by-example/) | Belajar dari contoh singkat |
| [Exercism](https://exercism.org/tracks/rust) | Soal bertingkat |
| [Dokumentasi std](https://doc.rust-lang.org/std/) | Mencari method `Vec`, `String`, dan lainnya |
| [Forum pengguna Rust](https://users.rust-lang.org) | Bertanya saat buntu |

Sumber di atas berbahasa Inggris. Ide proyek berikutnya menurut minat:

- **Alat baris perintah:** penghitung kata, pengganti nama banyak berkas, atau pencari teks. Pakai `clap`.
- **Web:** API daftar tugas dari Bab 19 dengan `axum` dan `tokio`.
- **Game:** ular atau pong dengan `macroquad` atau `bevy`.
- **Perangkat kecil:** lampu berkedip di ESP32 atau Raspberry Pi Pico. Mulai dari [The Embedded Rust Book](https://docs.rust-embedded.org/book/).

Sebelum lanjut, coba jawab tanpa membuka catatan. Kalau ada yang macet, kembali ke babnya:

- Apa yang terjadi pada `s1` setelah `let s2 = s1`?
- Kapan memakai `&`, `&mut`, dan `clone()`?
- Apa beda `Option` dan `Result`?
- Apa yang dilakukan operator `?` di akhir sebuah baris?
- Mengapa `match` harus lengkap?
