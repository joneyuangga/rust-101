// Lima loop bisu untuk tutorial "Belajar Rust dari nol". Kanvas 960x720, 30 fps.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/jetbrains-mono';
import { at, ease, keys, mix } from '../../kit/motion';

export const OREN = '#ff5a1f', TINTA = '#1d0d06', PUTIH = '#ffffff', DATA = '#ffd9c9', PINJAM = '#cfe4ff';
export const JUDUL = '"Archivo Variable", Archivo, sans-serif', MONO = '"JetBrains Mono Variable", monospace';
type K = ReadonlyArray<readonly [number, number]>;
export const g = (f: number, k: K) => keys(f, k, ease.glide);

export const Kotak: React.FC<{
  x: number; y: number; w: number; h: number; s?: number; o?: number; bg?: string; ink?: string; putus?: boolean;
  z?: number; r?: number; font?: string; fs?: number; fw?: number; children?: React.ReactNode; kiri?: boolean; garis?: string;
}> = ({ x, y, w, h, s = 1, o = 1, bg = PUTIH, ink = TINTA, putus, z = 1, r = 14, font = MONO, fs = 40, fw = 650, children, kiri, garis = TINTA }) => (
  <div style={{
    position: 'absolute', left: 0, top: 0, width: w, height: h, transform: `translate(${x - w / 2}px, ${y - h / 2}px) scale(${s})`,
    opacity: o, background: putus ? 'transparent' : bg, color: ink, border: `4px ${putus ? 'dashed' : 'solid'} ${garis}`, borderRadius: r, zIndex: z,
    display: 'flex', flexDirection: 'column', alignItems: kiri ? 'flex-start' : 'center', justifyContent: 'center', padding: kiri ? '0 26px' : 0,
    fontFamily: font, fontSize: fs, fontWeight: fw, lineHeight: 1.35, whiteSpace: 'pre', fontVariantLigatures: 'none', fontVariantNumeric: 'tabular-nums',
  }}>{children}</div>
);

// Satu baris keterangan pada satu waktu. Baris terakhir memberi tempat ke baris pertama di ujung loop.
export const Ket: React.FC<{ n: number; baris: ReadonlyArray<readonly [number, string]> }> = ({ n, baris }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 48, height: 70, overflow: 'hidden' }}>
      {baris.map(([mulai, teks], i) => {
        const akhir = i + 1 < baris.length ? baris[i + 1][0] : n;
        const masuk = i === 0 ? (f < akhir + 14 ? 1 : at(f, n - 14, 14, ease.out)) : at(f, mulai, 14, ease.out);
        const keluar = i === 0 && f > akhir + 14 ? 0 : at(f, i === baris.length - 1 ? n - 14 : akhir, 14, ease.out);
        return (
          <div key={teks} style={{
            position: 'absolute', inset: 0, textAlign: 'center', fontFamily: JUDUL, fontStretch: '108%', fontWeight: 650, fontSize: 43, lineHeight: '70px',
            color: TINTA, transform: `translateY(${mix(masuk, 72, 0) - 72 * keluar}px)`,
          }}>{teks}</div>
        );
      })}
    </div>
  );
};

export const Tanda: React.FC<{ x: number; y: number; p: number; benar?: boolean; besar?: number }> = ({ x, y, p, benar, besar = 84 }) => (
  <div style={{
    position: 'absolute', left: 0, top: 0, width: besar, height: besar, borderRadius: besar, zIndex: 9, background: benar ? PINJAM : TINTA, border: `4px solid ${TINTA}`,
    transform: `translate(${x - besar / 2}px, ${y - besar / 2}px) scale(${p})`,
  }}>
    <svg viewBox="0 0 40 40" style={{ width: '100%', height: '100%' }}>
      <path d={benar ? 'M11 21 L17.5 27.5 L30 13.5' : 'M13 13 L27 27 M27 13 L13 27'} fill="none" stroke={benar ? TINTA : PUTIH} strokeWidth={4.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

export const Panah: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; putus?: boolean }> = ({ x1, y1, x2, y2, p = 1, putus }) => {
  const a = Math.atan2(y2 - y1, x2 - x1), xe = mix(p, x1, x2), ye = mix(p, y1, y2);
  return (
    <svg width={960} height={720} style={{ position: 'absolute', inset: 0, zIndex: 3, opacity: p > 0.02 ? 1 : 0 }}>
      <line x1={x1} y1={y1} x2={xe - Math.cos(a) * 14} y2={ye - Math.sin(a) * 14} stroke={TINTA} strokeWidth={6} strokeDasharray={putus ? '12 10' : undefined} />
      <path d="M-22 -13 L0 0 L-22 13 Z" fill={TINTA} transform={`translate(${xe} ${ye}) rotate(${(a * 180) / Math.PI})`} />
    </svg>
  );
};
export const Latar: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: OREN }}>{children}</AbsoluteFill>;

/* 1. Compiler: ditolak, diperbaiki, jadi program */
export const Compiler: React.FC = () => {
  const f = useCurrentFrame(), n = 360;
  const x = f < 300 ? g(f, [[24, 205], [56, 540], [100, 540], [132, 205], [186, 205], [218, 540]]) : g(f, [[322, -220], [356, 205]]);
  const s = f < 300 ? g(f, [[24, 1], [56, 0.45], [100, 0.45], [132, 1], [186, 1], [218, 0.45]]) : 1;
  const titik = f < 300 ? at(f, 156, 14, ease.out) : 0, kurang = f < 300 ? at(f, 128, 12, ease.out) : 0;
  const kerja = (a: number, b: number) => at(f, a, 10, ease.glide) - at(f, b, 10, ease.glide);
  const sibuk = Math.max(kerja(56, 88), kerja(218, 246));
  const prog = f < 322 ? g(f, [[256, 540], [290, 806]]) : g(f, [[322, 806], [350, 1140]]);
  const progS = f < 322 ? g(f, [[256, 0.4], [290, 1]]) : 1;
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'Kodemu masuk ke compiler'], [92, 'Ada yang kurang, jadi ditolak'], [150, 'Kamu tambahkan titik komanya'], [226, 'Lolos. Programnya jadi']]} />
      <Kotak x={x} y={404} w={330} h={250} s={s} z={1} kiri fs={42}>
        <div style={{ fontFamily: JUDUL, fontSize: 32, marginBottom: 12, color: '#6f5a51' }}>main.rs</div>
        <div>let x = 5<span style={{ display: 'inline-block', borderRadius: 6, background: PINJAM, boxShadow: `0 0 0 ${4 * kurang}px ${mix(titik, 0, 1) > 0.5 ? PINJAM : TINTA}`, width: mix(kurang, 0, 25), opacity: kurang }}><span style={{ opacity: titik }}>;</span>{'\u200b'}</span></div>
        <div>let y = 7;</div>
      </Kotak>
      <Kotak x={540} y={404} w={232} h={300} s={1 + 0.035 * sibuk * Math.sin(f / 2.4)} z={4} bg={TINTA} ink={PUTIH} font={JUDUL} fs={42}>
        compiler
        <div style={{ width: 170, height: 12, borderRadius: 6, background: '#5b463d', marginTop: 24, overflow: 'hidden' }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 6, background: OREN, transformOrigin: 'left', transform: `scaleX(${f < 130 ? at(f, 56, 34, ease.glide) * (1 - at(f, 118, 12, ease.out)) : at(f, 218, 30, ease.glide) * (1 - at(f, 322, 18, ease.out))})` }} />
        </div>
      </Kotak>
      <Tanda x={540} y={568} p={at(f, 90, 14, ease.out) - at(f, 178, 12, ease.glide)} />
      <Tanda x={540} y={568} benar p={at(f, 246, 14, ease.out) - at(f, 322, 14, ease.glide)} />
      <Kotak x={prog} y={404} w={216} h={170} s={progS} o={f < 252 ? 0 : 1} z={2} bg={PINJAM} font={JUDUL} fs={42}>program</Kotak>
    </Latar>
  );
};

/* 2. Vec penuh, isinya pindah, pinjaman menunjuk tempat kosong */
export const DaftarPindah: React.FC = () => {
  const f = useCurrentFrame(), n = 360, c = 104;
  const lama = (i: number) => 376 + i * c, baru = (i: number) => 220 + i * c, yl = 270, yb = 590;
  const blok = at(f, 104, 24, ease.out) - at(f, 330, 22, ease.glide);
  const pindah = (i: number) => at(f, 134 + i * 12, 26, ease.glide) - at(f, 318 + i * 3, 28, ease.glide);
  const kosong = pindah(0);
  const e = f < 318 ? g(f, [[44, 1080], [68, 790], [76, 700], [90, 790], [170, 790], [198, baru(3)]]) : g(f, [[326, baru(3)], [352, 1080]]);
  const ey = f < 318 ? g(f, [[170, yl], [198, yb]]) : yb;
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'pertama meminjam angka 1'], [66, 'Mau tambah 4, tapi sudah penuh'], [122, 'Isinya pindah ke tempat lebih luas'], [208, 'pertama menunjuk tempat kosong'], [264, 'Rust menolak sebelum ini terjadi']]} />
      {[0, 1, 2].map((i) => <Kotak key={'l' + i} x={lama(i)} y={yl} w={c + 4} h={c} r={6} putus={pindah(i) > 0.5} bg={PUTIH} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <Kotak key={'b' + i} x={baru(i)} y={yb} w={c + 4} h={c} r={6} s={blok} bg={PUTIH} o={blok > 0.02 ? 1 : 0} />)}
      {[0, 1, 2].map((i) => <Kotak key={'n' + i} x={mix(pindah(i), lama(i), baru(i))} y={mix(pindah(i), yl, yb)} w={74} h={74} r={8} z={5} bg={DATA} fs={46}>{i + 1}</Kotak>)}
      <Kotak x={e} y={ey} w={74} h={74} r={8} z={5} bg={DATA} fs={46}>4</Kotak>
      <Panah x1={lama(0) - 118} y1={430} x2={lama(0) - 22} y2={yl + 62} putus={kosong > 0.5} />
      <Kotak x={190} y={440} w={250} h={84} bg={PINJAM} z={4} fs={42}>pertama</Kotak>
      <Tanda x={lama(0)} y={yl} p={at(f, 212, 14, ease.out) - at(f, 318, 12, ease.glide)} besar={78} />
    </Latar>
  );
};

/* 3. Operator ?: lanjut kalau Ok, keluar kalau Err */
export const TandaTanya: React.FC = () => {
  const f0 = useCurrentFrame(), n = 360, dua = f0 >= 176, f = dua ? f0 - 176 : f0;
  const yy = [366, 446, 526];
  const sorot = dua ? g(f, [[34, yy[0]], [52, yy[1]], [150, yy[1]], [176, yy[0]]]) : g(f, [[34, yy[0]], [52, yy[1]], [74, yy[1]], [92, yy[2]], [150, yy[2]], [172, yy[0]]]);
  const mulai = dua ? 78 : 104, dari = dua ? yy[1] : yy[2];
  const p = at(f, mulai, 32, ease.glide), pergi = at(f, 154, 18, ease.glide), tampil = at(f, mulai - 14, 14, ease.out);
  const masukB = dua ? at(f, 0, 18, ease.out) - at(f, 164, 18, ease.glide) : 0;
  const redup = dua ? at(f, 70, 14, ease.out) - at(f, 158, 18, ease.glide) : 0;
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'Dua-duanya angka: jalan terus'], [94, 'Sampai akhir, hasilnya Ok'], [172, 'Sekarang b bukan angka'], [250, 'Tanda ? langsung keluar']]} />
      <Kotak x={185} y={212} w={270} h={76} bg={DATA} fs={40}>a = "20"</Kotak>
      <div style={{ position: 'absolute', left: 345, top: 174, width: 320, height: 76, overflow: 'hidden', borderRadius: 14 }}>
        <Kotak x={160} y={38 - 84 * masukB} w={320} h={76} bg={DATA} fs={40}>b = "22"</Kotak>
        <Kotak x={160} y={122 - 84 * masukB} w={320} h={76} bg={TINTA} ink={PUTIH} fs={40}>b = "dua"</Kotak>
      </div>
      <Kotak x={358} y={446} w={616} h={300} z={1}>{' '}</Kotak>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 580, height: 70, borderRadius: 8, background: PINJAM, zIndex: 2, transform: `translate(68px, ${sorot - 35}px)` }} />
      {['let x = a.parse()?;', 'let y = b.parse()?;', 'Ok(x + y)'].map((t, i) => (
        <div key={t} style={{ position: 'absolute', left: 92, top: yy[i] - 35, lineHeight: '70px', fontFamily: MONO, fontWeight: 650, fontSize: 42, zIndex: 3, color: TINTA, opacity: i === 2 ? 1 - 0.72 * redup : 1, fontVariantLigatures: 'none', whiteSpace: 'pre' }}>{t}</div>
      ))}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 34, height: 58, borderRadius: 8, border: `5px solid ${TINTA}`, zIndex: 4, transform: `translate(${92 + 17 * 25.2 - 5}px, ${yy[1] - 29}px) scale(${redup})` }} />
      <Kotak x={818} y={446} w={228} h={230} font={JUDUL} fs={36} bg={PUTIH} z={1}><div style={{ marginTop: 118 }}>pemanggil</div></Kotak>
      <Kotak x={mix(p, dua ? 662 : 560, 818)} y={mix(p, dari, 414) + 240 * pergi} w={180} h={78} s={tampil * (1 - pergi)} z={6} bg={dua ? TINTA : DATA} ink={dua ? PUTIH : TINTA} fs={40}>{dua ? 'Err' : 'Ok(42)'}</Kotak>
    </Latar>
  );
};

/* 4. Iterator: satu per satu lewat filter, map, collect */
export const JalurIterator: React.FC = () => {
  const f = useCurrentFrame(), n = 360, nama = ['ani', 'budi', 'citra'], ys = [270, 380, 490], t0 = [36, 116, 206];
  const pos = (i: number) => {
    const t = f - t0[i], balik = at(f, 330 + i * 4, 22, ease.out);
    if (f >= 326) return i === 0 ? { x: mix(balik, -120, 122), y: ys[i], o: 1 } : f < 330 + i * 4 ? { x: 826, y: 336 + 100 * (i - 1), o: 1 } : { x: mix(balik, -120, 122), y: ys[i], o: 1 };
    if (i === 0) return { x: g(t, [[0, 122], [26, 366]]), y: g(t, [[0, ys[0]], [26, 400], [44, 400], [70, 800]]), o: 1 };
    return { x: g(t, [[0, 122], [26, 366], [38, 366], [58, 596], [72, 596], [92, 826]]), y: g(t, [[0, ys[i]], [26, 400], [72, 400], [92, 336 + 100 * (i - 1)]]), o: 1 };
  };
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'Datanya lewat satu per satu'], [66, 'ani terlalu pendek, disaring'], [138, 'budi lolos, lalu diubah'], [228, 'citra juga lolos'], [292, 'collect mengumpulkan hasilnya']]} />
      {[['filter', '> 3 huruf', 366], ['map', 'huruf besar', 596]].map(([a, b, x]) => (
        <Kotak key={a} x={x as number} y={400} w={202} h={400} z={1} bg={a === 'filter' ? PINJAM : DATA} font={JUDUL} fs={42}>
          <div style={{ marginTop: -270 }}>{a}</div>
          <div style={{ position: 'absolute', bottom: 24, fontSize: 31 }}>{b}</div>
        </Kotak>
      ))}
      <Kotak x={826} y={400} w={216} h={400} z={1} font={JUDUL} fs={42}><div style={{ marginTop: -270 }}>collect</div><div style={{ position: 'absolute', bottom: 24, fontSize: 32 }}>Vec</div></Kotak>
      {nama.map((s, i) => {
        const p = pos(i), t = f - t0[i], besar = i > 0 && t >= 64 && f < 330 + i * 4, pop = i > 0 ? at(t, 58, 8, ease.out) - at(t, 66, 10, ease.glide) : 0;
        const keluar = i > 0 && f >= 312 && f < 330 + i * 4 ? at(f, 312, 14 + i * 4, ease.in) : 0;
        return <Kotak key={s} x={p.x} y={p.y + 420 * keluar} w={168} h={80} z={5} s={1 + 0.12 * pop} fs={40} bg={PUTIH}>{besar ? s.toUpperCase() : s}</Kotak>;
      })}
      <Tanda x={366} y={476} besar={68} p={at(f, 62, 12, ease.out) - at(f, 100, 12, ease.glide)} />
      <Tanda x={366} y={476} besar={68} benar p={at(f, 142, 10, ease.out) - at(f, 166, 12, ease.glide) + at(f, 232, 10, ease.out) - at(f, 256, 12, ease.glide)} />
    </Latar>
  );
};

/* 5. Mutex: satu kunci, bergantian */
export const SatuKunci: React.FC = () => {
  const f = useCurrentFrame(), n = 330;
  const giliran = [{ a: 34, kiri: true }, { a: 170, kiri: false }];
  let kx = 480, ky = 250, xa = 150, xb = 810;
  const angka = at(f, 88, 16, ease.glide) + at(f, 224, 16, ease.glide) + at(f, 300, 24, ease.glide);
  for (const { a, kiri } of giliran) {
    const ambil = at(f, a, 26, ease.glide) - at(f, a + 86, 26, ease.glide);
    const maju = at(f, a + 26, 24, ease.glide) - at(f, a + 72, 26, ease.glide);
    const xt = kiri ? 150 + 92 * maju : 810 - 92 * maju;
    kx += (xt - 480) * ambil; ky += (306 - 250) * ambil;
    if (kiri) xa = xt; else xb = xt;
  }
  const tunggu = (kiri: boolean) => { const a = kiri ? 170 : 34; return at(f, a + 14, 14, ease.out) - at(f, a + 100, 14, ease.glide); };
  const ubah = at(f, 88, 10, ease.out) - at(f, 98, 16, ease.glide) + at(f, 224, 10, ease.out) - at(f, 234, 16, ease.glide);
  const Th = ({ x, t, w }: { x: number; t: string; w: number  }) => (
    <>
      <Kotak x={x} y={420} w={210} h={130} z={4} bg={PINJAM} font={JUDUL} fs={42}>{t}</Kotak>
      <div style={{ position: 'absolute', left: x - 120, width: 240, top: 506, height: 56, overflow: 'hidden', textAlign: 'center', fontFamily: JUDUL, fontWeight: 600, fontSize: 36, lineHeight: '56px', color: TINTA }}>
        <div style={{ transform: `translateY(${mix(w, -58, 0)}px)` }}>menunggu</div>
      </div>
    </>
  );
  return (
    <Latar>
      <Ket n={n} baris={[[0, 'Kuncinya cuma satu'], [60, 'Yang pegang kunci boleh mengubah'], [132, 'Kunci dikembalikan, ganti giliran'], [222, 'Tidak pernah berebut']]} />
      <Kotak x={480} y={420} w={250} h={290} s={1 + 0.04 * ubah} z={2} font={JUDUL} fs={36}>
        <div style={{ height: 150, overflow: 'hidden', fontSize: 132, lineHeight: '150px', fontWeight: 650 }}>
          <div style={{ transform: `translateY(${-150 * angka}px)` }}>{['0', '1', '2', '0'].map((d, i) => <div key={i} style={{ height: 150, textAlign: 'center' }}>{d}</div>)}</div>
        </div>
        data
      </Kotak>
      <Th x={xa} t="thread 1" w={tunggu(true)} />
      <Th x={xb} t="thread 2" w={tunggu(false)} />
      <div style={{ position: 'absolute', left: 0, top: 0, zIndex: 8, transform: `translate(${kx - 62}px, ${ky - 34}px)` }}>
        <svg width={124} height={68} viewBox="0 0 124 68"><rect x={2} y={2} width={120} height={64} rx={32} fill={PUTIH} stroke={TINTA} strokeWidth={4} /><circle cx={42} cy={34} r={13} fill="none" stroke={TINTA} strokeWidth={7} /><path d="M55 34 H94 M82 34 V46 M92 34 V44" fill="none" stroke={TINTA} strokeWidth={7} strokeLinecap="round" /></svg>
      </div>
    </Latar>
  );
};
