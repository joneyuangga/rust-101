import type React from 'react';
import { Compiler, DaftarPindah, TandaTanya, JalurIterator, SatuKunci } from './films/rust/Rust';
import { PanggilFungsi, Putaran, StackHeap, Cocokkan, HitungKata, SyaratTrait, UmurPinjaman, HitungPemilik } from './films/rust/Rust2';
const u = { fps: 30, width: 960, height: 720 };
export const FILMS: Record<string, { component: React.FC; duration: number; fps: number; width?: number; height?: number }> = {
  compiler: { component: Compiler, duration: 360, ...u },
  vec: { component: DaftarPindah, duration: 360, ...u },
  tanya: { component: TandaTanya, duration: 360, ...u },
  iterator: { component: JalurIterator, duration: 360, ...u },
  mutex: { component: SatuKunci, duration: 330, ...u },
  fungsi: { component: PanggilFungsi, duration: 300, ...u },
  putaran: { component: Putaran, duration: 360, ...u },
  heap: { component: StackHeap, duration: 330, ...u },
  match: { component: Cocokkan, duration: 360, ...u },
  hitung: { component: HitungKata, duration: 360, ...u },
  trait: { component: SyaratTrait, duration: 360, ...u },
  lifetime: { component: UmurPinjaman, duration: 330, ...u },
  rc: { component: HitungPemilik, duration: 330, ...u },
};
