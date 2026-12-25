"""Uji semua contoh Rust di materi-*.md, lalu susun index.html dari template.html."""
import re, html, subprocess, pathlib, shutil, sys, itertools
from concurrent.futures import ThreadPoolExecutor
R=pathlib.Path(__file__).parent; T=R/'.uji'; T.mkdir(exist_ok=True)
src='\n'.join((R/f).read_text() for f in('materi-1.md','materi-2.md'))
masalah=[]; nomor=itertools.count(1); n_uji=0
def rc(kode,*opt):
    global n_uji; n=next(nomor); n_uji=max(n_uji,n)
    d=T/f'c{n}'; (d/'src').mkdir(parents=True,exist_ok=True); (d/'src/main.rs').write_text(kode)
    p=subprocess.run(['rustc','--edition','2024','src/main.rs','-o','prog',*opt],cwd=d,capture_output=True,text=True)
    return d,p
def jalan(d,*a):
    p=subprocess.run([str(d/'prog'),*a],cwd=d,capture_output=True,text=True,timeout=20); return p
KW=set('as async await break const continue crate else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while dyn'.split())
TOK=re.compile(r'''(?P<c>//[^\n]*)|(?P<s>"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])')|(?P<l>'[a-z]+\b)|(?P<m>\b[a-z_]+!(?!=))|(?P<a>\#\[[^\]]*\])|(?P<n>\b\d[\d_]*(?:\.\d+)?\b)|(?P<w>[A-Za-z_]\w*)|(?P<x>.|\n)''')
def warna(k):
    o=[]
    for m in TOK.finditer(k):
        g,t=m.lastgroup,html.escape(m[0],quote=False)
        if g=='w': g='k' if m[0] in KW else 't' if m[0][0].isupper() else None
        o.append(f'<i class={g}>{t}</i>' if g and g!='x' else t)
    return ''.join(o)
COBA='<a class="coba" href="https://play.rust-lang.org/" target="_blank" rel="noopener" title="Buka di Rust Playground">Jalankan<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M4 10l6-6M5 4h5v5"/></svg></a>'
def blok(k,cls='rs',judul='src/main.rs',coba=False):
    isi=warna(k) if cls!='sh' else html.escape(k)
    return f'<figure class="{cls}"><figcaption><span>{judul}</span><button type="button" class="salin">Salin</button>{COBA if coba else ''}</figcaption><pre tabindex="0"><code>{isi}</code></pre>'
def out(t,j='Hasil',c='hasil'): return f'<div class="{c}"><b>{j}</b><pre tabindex="0">{html.escape(t.rstrip(),quote=False)}</pre></div>'
def pagar(jenis,k):
    kode=k+'\n'
    if jenis=='rs':
        d,p=rc(kode)
        if p.returncode or p.stderr.strip(): masalah.append(('rs',k[:80],p.stderr)); return ''
        q=jalan(d)
        if q.returncode: masalah.append(('jalan',k[:80],q.stderr))
        return blok(k,coba=True)+out(q.stdout+q.stderr)+'</figure>'
    if jenis.startswith('gagal'):
        kd=jenis.split()[1]; d,p=rc(kode)
        if f'error[{kd}]' not in p.stderr: masalah.append((jenis,k[:80],p.stderr)); return ''
        e=p.stderr[p.stderr.index(f'error[{kd}]'):].split('\n\n')[0]
        return blok(k,'rs galat','src/main.rs, sengaja salah',True)+out(e,'Pesan compiler','hasil err')+'</figure>'
    if jenis.startswith('masuk '):
        ketik=jenis[6:].split('|'); d,p=rc(kode)
        if p.returncode or p.stderr.strip(): masalah.append((jenis,k[:80],p.stderr)); return ''
        q=subprocess.run([str(d/'prog')],input='\n'.join(ketik)+'\n',capture_output=True,text=True,timeout=20)
        if q.returncode: masalah.append((jenis,'jalan',q.stderr))
        return blok(k)+out(q.stdout,'Hasil jika kamu mengetik: '+', '.join(ketik))+'</figure>'
    if jenis=='tesgagal':
        d,p=rc(kode,'--test'); q=jalan(d,'--test-threads=1')
        if p.returncode or not q.returncode: masalah.append((jenis,p.stderr,q.stdout))
        t=re.sub(r"(thread '[^']+') \(\d+\)",r'\1',re.sub(r'; finished in.*','',q.stdout.strip()))
        t=re.sub(r'note: run with.*\n','',t).replace('src/main.rs','src/lib.rs')
        return blok(k,'rs galat','src/lib.rs, sengaja salah',True)+out(t,'Hasil cargo test','hasil err')+'</figure>'
    if jenis=='cek':
        d,p=rc(kode)
        if p.returncode or p.stderr.strip(): masalah.append((jenis,'',p.stderr))
        q=subprocess.run([str(d/'prog')],input='abc\n'+''.join(f'{i}\n' for i in range(1,101)),capture_output=True,text=True,timeout=20)
        if 'Ketik angka' not in q.stdout or 'Benar!' not in q.stdout: masalah.append(('main',q.stdout[-300:],q.stderr))
        return blok(k)+'</figure>'
    if jenis=='tes':
        d,p=rc(kode,'--test'); q=jalan(d,'--test-threads=1')
        if p.returncode or p.stderr.strip() or q.returncode: masalah.append((jenis,p.stderr,q.stdout))
        t=re.sub(r'; finished in.*','',q.stdout.strip())
        return blok(k,judul='src/lib.rs',coba=True)+out(t,'Hasil cargo test')+'</figure>'
    if jenis=='proyek':
        d=R/'proyek/daftar_tugas'; (d/'src').mkdir(parents=True,exist_ok=True); (d/'src/main.rs').write_text(kode)
        (d/'Cargo.toml').write_text('[package]\nname = "daftar_tugas"\nversion = "0.1.0"\nedition = "2024"\n\n[dependencies]\n')
        (d/'.gitignore').write_text('/target\ntugas.txt\n')
        for c in(['cargo','test','-q'],['cargo','clippy','-q','--','-D','warnings'],['cargo','build','-q']):
            p=subprocess.run(c,cwd=d,capture_output=True,text=True)
            if p.returncode or 'warning' in p.stderr: masalah.append((' '.join(c),p.stdout,p.stderr))
        return blok(k)+'</figure>'
    if jenis=='sh': return blok(k,'sh','Terminal')+'</figure>'
    return f'<figure class="sh"><pre tabindex="0"><code>{html.escape(k)}</code></pre></figure>'
def sesi():
    d=R/'proyek/daftar_tugas'; (d/'tugas.txt').unlink(missing_ok=True); o=[]
    for a in(['tambah','Belajar','ownership'],['tambah','Beli kopi'],['selesai','1'],['hapus','9']):
        p=subprocess.run(['cargo','run','-q','--',*a],cwd=d,capture_output=True,text=True)
        tampil=' '.join(f'"{x}"' if ' ' in x else x for x in a)
        o.append(f'$ cargo run -q -- {tampil}\n{(p.stdout+p.stderr).rstrip()}')
    (d/'tugas.txt').unlink(missing_ok=True); print('\n'.join(o))
    return '<figure class="sh">'+out('\n\n'.join(o),'Terminal')+'</figure>'
def inl(t):
    simpan=[]
    def c(m): simpan.append('<code>'+html.escape(m[1],quote=False)+'</code>'); return f'\0{len(simpan)-1}\0'
    t=re.sub(r'`([^`]+)`',c,t); t=html.escape(t,quote=False)
    t=re.sub(r'\[([^\]]+)\]\((https?:[^)]+)\)',r'<a href="\2" target="_blank" rel="noopener">\1</a>',t)
    t=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',t); t=re.sub(r'\*(.+?)\*',r'<em>\1</em>',t)
    return re.sub('\0(\\d+)\0',lambda m:simpan[int(m[1])],t)
pagar_semua=re.findall(r'^```(.+)\n([\s\S]*?)\n```$',src,re.M)
with ThreadPoolExecutor(4) as ex: siap=iter(list(ex.map(lambda x:pagar(x[0].strip(),x[1]),pagar_semua)))
L=src.split('\n'); i=0; O=[]; nav=[]; buka=False
while i<len(L):
    b=L[i]
    if b.startswith('```'):
        j=b[3:].strip(); a=i+1; i=a
        while L[i]!='```': i+=1
        O.append(next(siap))
    elif b.startswith('@@VIDEO '):
        n,ar,ket=[x.strip() for x in b[8:].split('|',2)]
        for e in('mp4','jpg'):
            if not (R/f'video/{n}.{e}').exists(): masalah.append(('video',n,e))
        O.append(f'<figure class="video"><video src="video/{n}.mp4" poster="video/{n}.jpg" width="960" height="720" muted loop playsinline preload="none" aria-label="{html.escape(ar)}"></video><div class="pemutar"><button type="button" aria-label="Putar animasi"><svg class="i-putar" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z"/></svg><svg class="i-jeda" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button><input type="range" id="geser-{n}" min="0" max="1000" value="0" aria-label="Geser posisi animasi"></div><figcaption>{inl(ket)}</figcaption></figure>')
    elif b=='@@SESI@@': O.append(sesi())
    elif b.startswith('# '):
        if buka: O.append('</section>'); buka=False
        O.append(f'<p class="bagian">{b[2:]}</p>'); nav.append((None,b[2:]))
    elif b.startswith('## '):
        if buka: O.append('</section>')
        id_,j=[x.strip() for x in b[3:].split('|',1)]; nav.append((id_,j)); buka=True
        O.append(f'<section id="{id_}"><h2>{inl(j)}</h2>')
    elif b.startswith('### '): O.append(f'<h3>{inl(b[4:])}</h3>')
    elif b.startswith('?> '): O.append(f'<div class="latihan"><b>Latihan</b><p>{inl(b[3:])}</p></div>')
    elif b.startswith(':: '):
        O.append(f'<div class="kotak"><b>{inl(b[3:])}</b><ul>'); i+=1
        while i<len(L) and L[i].startswith('- '): O.append(f'<li>{inl(L[i][2:])}</li>'); i+=1
        O.append('</ul></div>'); i-=1
    elif b.startswith('?? '):
        O.append(f'<div class="kuis"><b>Cek pemahaman</b><p>{inl(b[3:])}</p>'); i+=1; benar=0
        while i<len(L) and re.match(r'\([x ]\) ',L[i]):
            m,(j,u)=L[i][1],L[i][4:].rsplit(' | ',1); benar+=m=='x'
            O.append(f'<button type="button" data-ok="{int(m=="x")}" aria-expanded="false"><span>{inl(j)}</span></button><p class="balas" hidden>{inl(u)}</p>'); i+=1
        O.append('</div>'); i-=1
        if benar!=1: masalah.append(('kuis',b))
    elif b.startswith('<'): O.append(b)
    elif b.startswith('- '):
        O.append('<ul>')
        while i<len(L) and L[i].startswith('- '): O.append(f'<li>{inl(L[i][2:])}</li>'); i+=1
        O.append('</ul>'); i-=1
    elif b.startswith('|'):
        br=[]
        while i<len(L) and L[i].startswith('|'): br.append([c.strip().replace('\\|','|') for c in re.split(r'(?<!\\)\|',L[i].strip('|'))]); i+=1
        i-=1
        O.append('<div class="scroll"><table><thead><tr>'+''.join(f'<th>{inl(c)}</th>' for c in br[0])+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{inl(c)}</td>' for c in r)+'</tr>' for r in br[2:])+'</tbody></table></div>')
    elif b.strip():
        p=[b]
        while i+1<len(L) and L[i+1].strip() and not re.match(r'[-#|<]|```|\?>|\?\? |:: |@@',L[i+1]): i+=1; p.append(L[i])
        O.append(f'<p>{inl(" ".join(p))}</p>')
    i+=1
if buka: O.append('</section>')
bab=[x for x in nav if x[0]]; k=0
for q,x in enumerate(O):
    if x!='</section>': continue
    t=''
    if k: t+=f'<a href="#{bab[k-1][0]}"><small>Sebelumnya</small>{html.escape(bab[k-1][1])}</a>'
    if k+1<len(bab): t+=f'<a class="maju-bab" href="#{bab[k+1][0]}"><small>Selesai, lanjut ke</small>{html.escape(bab[k+1][1])}</a>'
    else: t+='<button type="button" class="maju-bab tamat"><small>Bagian terakhir</small><span>Tandai selesai</span></button>'
    O[q]=f'<div class="antar">{t}</div></section>'; k+=1
shutil.rmtree(T)
for m in masalah: print('MASALAH',*m,sep='\n  ')
print(n_uji,'contoh diuji,',len(masalah),'masalah')
if masalah: sys.exit(1)
if (R/'template.html').exists():
    nv=''
    for a,j in nav:
        if not a: nv+=('</div></div></div>' if nv else '')+f'<div class="grup"><button type="button" aria-expanded="false">{j}<span></span></button><div class="lipat"><div>'; continue
        m=re.match(r'Bab (\d+)\. (.*)',j); no,nm=(m[1],m[2]) if m else ('',j)
        nv+=f'<div class="brs"><a href="#{a}" data-j="{html.escape(j)}"><i>{no}</i>{html.escape(nm)}</a><button type="button" class="cek" data-id="{a}" aria-pressed="false" aria-label="Tandai selesai: {html.escape(j)}"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.25"/><path d="M6.4 10.3l2.5 2.5 4.8-5.2"/></svg></button></div>'
    nv+='</div></div></div>'
    (R/'index.html').write_text((R/'template.html').read_text().replace('@@NAV@@',nv).replace('@@ISI@@','\n'.join(O)))
    print('index.html',(R/'index.html').stat().st_size)
