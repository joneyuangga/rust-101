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
