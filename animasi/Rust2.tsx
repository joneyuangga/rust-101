// Delapan loop bisu tambahan. Kanvas 960x720, 30 fps. Komponen dasarnya dari Rust.tsx.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { at, ease, mix } from '../../kit/motion';
import { DATA, JUDUL, Ket, Kotak, Latar, MONO, PINJAM, PUTIH, Panah, TINTA, Tanda, g } from './Rust';

// Muncul di a, pergi di b
const io = (f: number, a: number, b: number, da = 14, db = 16) => at(f, a, da, ease.out) - at(f, b, db, ease.glide);
const Teks: React.FC<{ x: number; y: number; fs?: number; font?: string; o?: number; ink?: string; w?: number; z?: number; children: React.ReactNode }> = ({ x, y, fs = 36, font = JUDUL, o = 1, ink = TINTA, w = 400, z = 3, children }) => (
  <div style={{ position: 'absolute', left: x - w / 2, top: y - 30, width: w, height: 60, lineHeight: '60px', textAlign: 'center', fontFamily: font, fontWeight: 650, fontSize: fs, color: ink, opacity: o, zIndex: z, whiteSpace: 'pre', fontVariantLigatures: 'none' }}>{children}</div>
);
const Gulung: React.FC<{ isi: string[]; p: number; h: number; fs: number }> = ({ isi, p, h, fs }) => (
  <div style={{ height: h, overflow: 'hidden', fontFamily: JUDUL, fontSize: fs, lineHeight: `${h}px`, fontWeight: 650 }}>
    <div style={{ transform: `translateY(${-h * p}px)` }}>{isi.map((d, i) => <div key={i} style={{ height: h, textAlign: 'center' }}>{d}</div>)}</div>
  </div>
);

/* 6. Fungsi: nilai masuk, hasil keluar */
export const PanggilFungsi: React.FC = () => {
  const f = useCurrentFrame(), n = 300;
  const kirim = (i: number) => at(f, 40 + i * 12, 30, ease.glide) - at(f, 262 + i * 5, 28, ease.glide);
  const hitung = io(f, 112, 150), muncul = at(f, 126, 16, ease.out) - at(f, 260, 18, ease.glide), pulang = at(f, 172, 34, ease.glide);
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'main punya dua nilai'], [40, 'Nilainya dikirim ke fungsi'], [108, 'Fungsi menghitungnya'], [170, 'Hasilnya kembali ke main']]} />
      <Kotak x={238} y={420} w={380} h={400} z={1}>{' '}</Kotak>
      <Kotak x={714} y={420} w={420} h={400} z={1} bg={PINJAM}>{' '}</Kotak>
      <Teks x={238} y={262} fs={42}>main</Teks>
      <Teks x={714} y={262} fs={42}>fungsi luas</Teks>
      {[154, 322].map((x) => <Kotak key={x} x={x} y={362} w={136} h={84} putus z={2} />)}
      {[614, 814].map((x) => <Kotak key={x} x={x} y={362} w={136} h={84} putus z={2} />)}
      <Teks x={614} y={436} fs={32}>panjang</Teks>
      <Teks x={814} y={436} fs={32}>lebar</Teks>
      <Kotak x={714} y={540} w={370} h={84} z={2} s={1 + 0.05 * hitung} fs={32}>panjang * lebar</Kotak>
      <Teks x={142} y={540} fs={40} font={MONO} w={190}>luas =</Teks>
      <Kotak x={322} y={540} w={136} h={84} putus z={2} />
      {['4.0', '2.5'].map((t, i) => <Kotak key={t} x={mix(kirim(i), 154 + i * 168, 614 + i * 200)} y={362 - 40 * Math.sin(Math.PI * kirim(i))} w={128} h={76} z={6} bg={DATA}>{t}</Kotak>)}
      <Kotak x={mix(pulang, 714, 322)} y={mix(pulang, 612, 540)} w={128} h={76} z={7} s={muncul} bg={TINTA} ink={PUTIH}>10</Kotak>
    </Latar>
  );
};

/* 7. Perulangan: total bertambah di setiap putaran */
export const Putaran: React.FC = () => {
  const f = useCurrentFrame(), n = 360, t0 = (i: number) => 28 + i * 66;
  const reset = at(f, 324, 30, ease.glide);
  const p = [0, 1, 2, 3].reduce((a, i) => a + at(f, t0(i) + 48, 14, ease.glide), 0) + reset;
  const denyut = [0, 1, 2, 3].reduce((a, i) => a + io(f, t0(i) + 46, t0(i) + 56), 0);
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'total mulai dari 0'], [28, 'Putaran 1: tambah 1'], [94, 'Putaran 2: tambah 2'], [160, 'Putaran 3: tambah 3'], [226, 'Putaran 4: tambah 4'], [288, 'Selesai, total jadi 10']]} />
      <Teks x={270} y={196} fs={36}>isi i di setiap putaran</Teks>
      {[0, 1, 2, 3].map((i) => <Kotak key={'k' + i} x={108 + i * 108} y={280} w={92} h={92} putus z={1} />)}
      <Kotak x={740} y={330} w={280} h={300} z={2} s={1 + 0.04 * denyut} font={JUDUL} fs={40}><Gulung isi={['0', '1', '3', '6', '10', '0']} p={p} h={170} fs={140} />total</Kotak>
      <Kotak x={300} y={560} w={476} h={130} z={1} bg={PINJAM}>{' '}</Kotak>
      <Teks x={222} y={560} fs={48} font={MONO} w={300}>total +=</Teks>
      <Kotak x={430} y={560} w={92} h={92} putus z={2} />
      {[0, 1, 2, 3].map((i) => {
        const t = f - t0(i), asal = 108 + i * 108, lewat = t >= 50;
        const x = f >= 322 ? asal : g(t, [[0, asal], [22, 430], [30, 430], [50, 740]]);
        const y = f >= 322 ? 280 : g(t, [[0, 280], [22, 560], [30, 560], [50, 300]]);
        const s = f >= 322 ? at(f, 326 + i * 4, 18, ease.out) : lewat ? 0 : 1 - 0.5 * at(t, 36, 14, ease.glide);
        return <Kotak key={i} x={x} y={y} w={84} h={84} s={s} z={f < 322 && t > 34 ? 1 : 6} bg={DATA} fs={48}>{i + 1}</Kotak>;
      })}
    </Latar>
  );
};

/* 8. Stack dan heap */
export const StackHeap: React.FC = () => {
  const f = useCurrentFrame(), n = 330;
  const teks = at(f, 62, 18, ease.out) - at(f, 292, 18, ease.glide), s = at(f, 104, 18, ease.out) - at(f, 286, 18, ease.glide);
  const panah = at(f, 122, 20, ease.glide) - at(f, 282, 16, ease.glide), besar = at(f, 204, 26, ease.glide) - at(f, 306, 1);
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'Angka muat di stack'], [58, 'Teks disimpan di heap'], [118, 's di stack mencatat alamatnya'], [198, 'Teks bisa membesar di heap']]} />
      <Kotak x={236} y={430} w={350} h={440} z={1}>{' '}</Kotak>
      <Kotak x={690} y={430} w={470} h={440} z={1} bg={PINJAM}>{' '}</Kotak>
      <Teks x={236} y={256} fs={42}>stack</Teks>
      <Teks x={690} y={256} fs={42}>heap</Teks>
      <Kotak x={236} y={362} w={270} h={90} z={3} bg={DATA} s={1 + 0.05 * io(f, 12, 26)} fs={42}>a = 5</Kotak>
      <Kotak x={236} y={510} w={270} h={90} z={3} bg={DATA} s={s} fs={36}>s = alamat</Kotak>
      <Kotak x={mix(besar, 610, 690)} y={510} w={mix(besar, 220, 380)} h={100} z={3} s={teks} bg={PUTIH} fs={42}>
        <div style={{ width: mix(besar, 104, 270), overflow: 'hidden' }}>halo dunia</div>
      </Kotak>
      <Panah x1={371} y1={510} x2={496} y2={510} p={panah} />
    </Latar>
  );
};

/* 9. match: diperiksa dari atas, yang pertama cocok dipakai */
export const Cocokkan: React.FC = () => {
  const f = useCurrentFrame(), n = 360, ys = [250, 410, 570];
  const x85 = f < 260 ? g(f, [[162, 150], [184, -120]]) : g(f, [[336, -120], [358, 150]]), y85 = f < 260 ? g(f, [[56, ys[0]], [76, ys[1]]]) : ys[0];
  const x50 = g(f, [[168, -120], [192, 150], [324, 150], [346, -120]]), y50 = g(f, [[222, ys[0]], [242, ys[1]], [266, ys[1]], [286, ys[2]]]);
  const hasil = [0, io(f, 100, 158), io(f, 306, 326)];
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'Diperiksa mulai dari atas'], [86, '85 cocok di baris kedua'], [166, 'Sekarang nilainya 50'], [292, 'Tanda _ menampung sisanya']]} />
      {['100', '80..=99', '_'].map((t, i) => <Kotak key={t} x={440} y={ys[i]} w={236} h={110} z={2} fs={44}>{t}</Kotak>)}
      {ys.map((y) => <Panah key={y} x1={566} y1={y} x2={632} y2={y} />)}
      {['Sempurna', 'Bagus', 'Terus berlatih'].map((t, i) => <Kotak key={t} x={782} y={ys[i]} w={284} h={110} z={2} s={1 + 0.05 * hasil[i]} bg={PUTIH} font={JUDUL} fs={36}><div style={{ position: 'absolute', inset: 0, borderRadius: 9, background: TINTA, opacity: hasil[i] }} /><div style={{ position: 'relative', color: hasil[i] > 0.5 ? PUTIH : TINTA }}>{t}</div></Kotak>)}
      <Kotak x={x85} y={y85} w={136} h={110} z={5} bg={DATA} fs={54}>85</Kotak>
      <Kotak x={x50} y={y50} w={136} h={110} z={5} bg={DATA} fs={54}>50</Kotak>
      <Tanda x={270} y={ys[0]} besar={68} p={io(f, 30, 158) + io(f, 204, 324)} />
      <Tanda x={270} y={ys[1]} besar={68} benar p={io(f, 88, 158)} />
      <Tanda x={270} y={ys[1]} besar={68} p={io(f, 250, 324)} />
      <Tanda x={270} y={ys[2]} besar={68} benar p={io(f, 294, 324)} />
    </Latar>
  );
};

/* 10. HashMap: menghitung kata */
export const HitungKata: React.FC = () => {
  const f = useCurrentFrame(), n = 360, kata = ['satu', 'dua', 'satu', 'tiga'], baris = [0, 1, 0, 2], t0 = (i: number) => 26 + i * 68;
  const yk = (i: number) => 236 + i * 118, yb = (b: number) => 332 + b * 112;
  const buka = [t0(0) + 24, t0(1) + 24, t0(3) + 24];
  const jumlah = [at(f, t0(0) + 46, 14, ease.glide) + at(f, t0(2) + 34, 14, ease.glide), at(f, t0(1) + 46, 14, ease.glide), at(f, t0(3) + 46, 14, ease.glide)];
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'Hitung kemunculan tiap kata'], [26, 'satu belum ada, mulai dari 0'], [94, 'dua juga belum ada'], [162, 'satu sudah ada, tambah 1'], [230, 'tiga belum ada'], [298, 'Selesai dihitung']]} />
      <Kotak x={660} y={426} w={500} h={430} z={1} bg={PINJAM}>{' '}</Kotak>
      <Teks x={560} y={254} fs={36} w={220}>kunci</Teks>
      <Teks x={800} y={254} fs={36} w={200}>nilai</Teks>
      {[0, 1, 2].map((b) => (
        <React.Fragment key={b}>
          <Kotak x={560} y={yb(b)} w={216} h={92} putus z={2} />
          <Kotak x={800} y={yb(b)} w={120} h={92} z={3} s={(at(f, buka[b], 14, ease.out) - at(f, 322, 18, ease.glide)) * (1 + 0.08 * (b === 0 ? io(f, t0(2) + 34, t0(2) + 46) : 0))}><Gulung isi={['0', '1', '2']} p={jumlah[b]} h={80} fs={56} /></Kotak>
        </React.Fragment>
      ))}
      {kata.map((k, i) => {
        const p = at(f, t0(i), 28, ease.glide) - at(f, 324 + i * 3, 26, ease.glide);
        return <Kotak key={i} x={mix(p, 170, 560)} y={mix(p, yk(i), yb(baris[i]))} w={200} h={80} z={i === 2 ? 5 : 4} bg={DATA} fs={42}>{k}</Kotak>;
      })}
    </Latar>
  );
};

/* 11. Trait: hanya yang punya method nama() yang diterima */
export const SyaratTrait: React.FC = () => {
  const f = useCurrentFrame(), n = 360, ys = [236, 414, 592], t0 = [26, 126, 226], nama = ['Kucing', 'Robot', 'Batu'];
  const keluar = (i: number) => at(f, t0[i] + 54, 24, ease.out) - at(f, 318, 22, ease.glide);
  const terima = io(f, t0[0] + 32, t0[0] + 78) + io(f, t0[1] + 32, t0[1] + 78);
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'Syaratnya: punya nama()'], [56, 'Kucing punya, jadi diterima'], [156, 'Robot juga punya'], [254, 'Batu tidak punya, ditolak']]} />
      <Kotak x={500} y={414} w={236} h={360} z={4} bg={TINTA} ink={PUTIH} fs={38} font={JUDUL}>kenalkan<div style={{ marginTop: 26, padding: '6px 18px', border: `4px dashed ${PUTIH}`, borderRadius: 12, fontFamily: MONO, fontSize: 32 }}>nama()</div></Kotak>
      {['Saya kucing', 'BIP. robot 7'].map((t, i) => <Kotak key={t} x={mix(keluar(i), 500, 782)} y={mix(keluar(i), 414, 326 + i * 176)} w={270} h={110} z={2} s={mix(keluar(i), 0.5, 1)} o={keluar(i) > 0.01 ? 1 : 0} font={JUDUL} fs={38}>{t}</Kotak>)}
      {nama.map((s, i) => {
        const t = f - t0[i], balik = at(f, 328 + i * 4, 22, ease.out), masuk = i < 2;
        const x = masuk ? (f >= 326 ? mix(balik, -130, 160) : g(t, [[0, 160], [30, 490]])) : g(t, [[0, 160], [26, 268], [56, 268], [82, 160]]);
        const y = masuk ? (f >= 326 ? ys[i] : g(t, [[0, ys[i]], [30, 414]])) : g(t, [[0, ys[2]], [26, 414], [56, 414], [82, ys[2]]]);
        return <Kotak key={s} x={x} y={y} w={216} h={144} z={masuk ? 3 : 5} s={masuk && f < 326 ? 1 - 0.45 * at(t, 4, 26, ease.glide) : 1} bg={DATA} font={JUDUL} fs={40}>{s}{masuk ? <div style={{ marginTop: 6, padding: '2px 14px', borderRadius: 10, background: PUTIH, border: `3px solid ${TINTA}`, fontFamily: MONO, fontSize: 28 }}>nama()</div> : null}</Kotak>;
      })}
      <Tanda x={500} y={594} benar p={terima} />
      <Tanda x={500} y={594} p={io(f, 256, 318)} />
    </Latar>
  );
};

/* 12. Lifetime: pinjaman hidup lebih lama daripada datanya */
export const UmurPinjaman: React.FC = () => {
  const f = useCurrentFrame(), n = 330, y = (i: number) => 236 + i * 76;
  const kode = ['let pinjaman;', '{', '  let data = String::new();', '  pinjaman = &data;', '}', 'println!("{pinjaman}");'];
  const pos = g(f, [[18, 0], [34, 1], [44, 1], [60, 2], [92, 2], [108, 3], [140, 3], [156, 4], [204, 4], [222, 5], [292, 5], [322, 0]]);
  const Batang = ({ x, dari, sampai, bg }: { x: number; dari: number; sampai: number; bg: string }) => {
    const h = Math.max(0, Math.min(pos, sampai) - dari) * 76;
    return <div style={{ position: 'absolute', left: x - 40, top: y(dari) - 24, width: 80, height: h + 48, borderRadius: 14, border: `4px solid ${TINTA}`, background: bg, zIndex: 3, transformOrigin: 'top', transform: `scaleY(${Math.max(0, Math.min(1, (pos - dari + 0.35) / 0.35))})` }} />;
  };
  const lewat = Math.max(0, Math.min(1, pos - 4)), buang = Math.max(0, Math.min(1, (pos - 3.8) / 0.2));
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'Seberapa lama data hidup?'], [56, 'data mulai hidup di sini'], [104, 'pinjaman menunjuk ke data'], [152, 'data dibuang di kurung tutup'], [216, 'pinjaman masih dipakai: ditolak']]} />
      <Kotak x={304} y={426} w={540} h={490} z={1}>{' '}</Kotak>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 512, height: 62, borderRadius: 8, background: PINJAM, zIndex: 2, transform: `translate(48px, ${y(pos) - 31}px)` }} />
      {kode.map((t, i) => <div key={i} style={{ position: 'absolute', left: 64, top: y(i) - 31, lineHeight: '62px', fontFamily: MONO, fontWeight: 650, fontSize: 30, zIndex: 3, color: TINTA, whiteSpace: 'pre', fontVariantLigatures: 'none' }}>{t}</div>)}
      <Teks x={672} y={210} fs={36} w={160}>data</Teks>
      <Teks x={840} y={210} fs={36} w={200}>pinjaman</Teks>
      <Batang x={672} dari={2} sampai={4} bg={DATA} />
      <Batang x={840} dari={3} sampai={5} bg={PINJAM} />
      <Tanda x={672} y={y(5)} besar={70} p={buang * (1 - at(f, 288, 14, ease.glide))} />
      <div style={{ position: 'absolute', left: 804, top: y(4) + 26, width: 72, height: 72 * lewat, background: TINTA, borderRadius: '0 0 10px 10px', zIndex: 4 }} />
    </Latar>
  );
};

/* 13. Rc: data dibuang saat jumlah pemiliknya nol */
export const HitungPemilik: React.FC = () => {
  const f = useCurrentFrame(), n = 330;
  const teman = at(f, 26, 26, ease.out) - at(f, 126, 26, ease.glide), film = 1 - at(f, 200, 26, ease.glide) + at(f, 294, 28, ease.glide);
  const pt = at(f, 50, 18, ease.glide) - at(f, 120, 14, ease.glide), pf = 1 - at(f, 194, 14, ease.glide) + at(f, 308, 18, ease.glide);
  const isi = 1 - at(f, 236, 20, ease.glide) + at(f, 288, 22, ease.out);
  // urutan angka: 1, 2, 1, 0, 1
  const p = at(f, 62, 14, ease.glide) + at(f, 138, 14, ease.glide) + at(f, 212, 14, ease.glide) + at(f, 306, 16, ease.glide);
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'Satu data, satu pemilik'], [40, 'Rc::clone menambah pemilik'], [122, 'teman pergi, datanya tetap ada'], [204, 'Pemilik habis, data dibuang']]} />
      <Kotak x={340} y={286} w={320} h={170} putus z={1} />
      <Kotak x={340} y={286} w={320} h={170} z={2} s={isi} font={JUDUL} fs={50}>Film A</Kotak>
      <Kotak x={730} y={286} w={260} h={230} z={2} bg={PINJAM} font={JUDUL} fs={38}><Gulung isi={['1', '2', '1', '0', '1']} p={p} h={132} fs={116} />pemilik</Kotak>
      <Panah x1={240} y1={536} x2={290} y2={378} p={pf} />
      <Panah x1={520} y1={536} x2={420} y2={378} p={pt} />
      <Kotak x={230} y={mix(film, 800, 582)} w={230} h={92} z={4} bg={DATA} fs={42}>film</Kotak>
      <Kotak x={540} y={mix(teman, 800, 582)} w={230} h={92} z={4} bg={DATA} fs={42}>teman</Kotak>
    </Latar>
  );
};
