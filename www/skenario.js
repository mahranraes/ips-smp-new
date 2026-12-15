/* IPS Guru SMP – Bank Skenario Pembelajaran & Prompt Visual (oleh MHRN_KI) */
(function(){
const hs=s=>{let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h};
const L=s=>s.charAt(0).toLowerCase()+s.slice(1);
/* tiap model: n=nama, d=deskripsi, st=tahap [nama,porsi waktu,[kegiatan guru],[kegiatan murid]], alat, aman, asm */
const MODEL=[
{n:'Inkuiri terbimbing',d:'Murid menyelidiki fenomena IPS dengan pertanyaan, sumber, dan bukti, lalu menarik simpulan yang proporsional.',
 st:[['Memunculkan pertanyaan',.2,['menampilkan peta/foto/data/kasus singkat tentang {nm}','memandu murid membedakan fakta dan tafsiran'],['mengamati dan mencatat dua hal yang terlihat','menulis satu pertanyaan penyelidikan']],
 ['Menyelidiki sumber',.3,['menyediakan 2–3 sumber berbeda (teks, peta, data, wawancara)','memodelkan pencatatan sumber: judul, pembuat, tahun'],['memilih informasi relevan dan mencatatnya dalam tabel','memeriksa asal dan tahun sumber']],
 ['Mengolah dan menafsirkan',.3,['mengajukan pertanyaan penuntun tanpa memberi simpulan jadi','memantau kelompok dan memberi umpan balik'],['mencari pola, sebab–akibat, persamaan–perbedaan','menyusun simpulan sementara dengan bukti']],
 ['Mengomunikasikan dan merefleksi',.2,['memfasilitasi presentasi singkat','mengajak murid menilai batas bukti'],['menyampaikan temuan, bukti, dan keterbatasan','menulis refleksi: apa yang berubah dari dugaan awal']]],
 alat:'peta/atlas, teks atau data terpilih, foto, kertas plano, alat tulis, perangkat digital bila ada',aman:'verifikasi sumber, catat sumber dan tahun, tidak menampilkan data pribadi',asm:'catatan pengamatan, cek sumber, dan kualitas simpulan berbukti (rubrik analisis IPS)'},
{n:'Pembelajaran berbasis masalah (PBL)',d:'Murid memecahkan masalah kontekstual lingkungan sekitar melalui analisis penyebab dan rancangan solusi.',
 st:[['Orientasi masalah',.2,['menyajikan masalah kontekstual terkait {nm} di lingkungan desa/sekolah','menyepakati pertanyaan masalah bersama murid'],['mengidentifikasi apa yang sudah diketahui dan perlu dicari','merumuskan masalah dengan kalimat sendiri']],
 ['Menganalisis penyebab',.3,['menyediakan data/kasus pendukung','mendorong murid memeriksa lebih dari satu penyebab'],['mengelompokkan penyebab dan dampak','menyusun diagram sebab–akibat']],
 ['Merancang solusi',.3,['menanyakan kelayakan, biaya, dan dampak tiap pilihan','mengingatkan bahwa solusi harus berbasis bukti'],['membandingkan opsi solusi dengan kriteria','memilih dan membenarkan satu solusi']],
 ['Menyajikan dan merefleksi',.2,['memfasilitasi umpan balik antarkelompok','merangkum konsep kunci'],['mempresentasikan solusi dan buktinya','merefleksi kekuatan dan kelemahan solusi']]],
 alat:'kasus/data singkat, kertas plano, spidol, lembar analisis masalah, perangkat digital bila ada',aman:'gunakan kasus nyata secara etis atau kasus fiktif; hindari menyebut nama pribadi',asm:'diagram sebab–akibat, kualitas solusi, dan presentasi (rubrik produk dan presentasi)'},
{n:'Pembelajaran berbasis proyek (PjBL)',d:'Murid membuat produk IPS (peta, infografis, poster, video, laporan) yang bermakna bagi lingkungan sekolah/desa.',
 st:[['Menentukan proyek',.2,['menjelaskan produk dan kriteria keberhasilan terkait {nm}','membagi peran dan jadwal kerja'],['menyepakati rencana proyek dan pembagian tugas','menentukan sumber dan data yang dibutuhkan']],
 ['Mengumpulkan dan mengolah data',.3,['memantau pengumpulan data dan pencatatan sumber','memberi contoh pengolahan sederhana (tabel/grafik/peta)'],['mengumpulkan data dari sumber yang disepakati','mengolah data menjadi bahan produk']],
 ['Membuat produk',.3,['memberi umpan balik pada draf','mengingatkan kriteria dan etika penggunaan sumber'],['menyusun draf produk dan merevisinya','mencantumkan sumber dan penyusun']],
 ['Memamerkan dan merefleksi',.2,['mengatur pameran/gallery walk','memandu umpan balik teman sebaya'],['menjelaskan produk kepada kelompok lain','menulis refleksi proses dan rencana perbaikan']]],
 alat:'kertas plano/kertas HVS, alat tulis dan warna, data dari guru, perangkat digital bila ada',aman:'izin sebelum mengamati/mewawancarai, tidak merekam tanpa persetujuan, jaga keselamatan di luar kelas',asm:'produk dan proses kerja (rubrik produk dan presentasi) serta refleksi'},
{n:'Studi kasus dan diskusi',d:'Murid menganalisis kasus nyata atau kasus fiktif, membandingkan perspektif, dan merumuskan argumen berbukti.',
 st:[['Membaca kasus',.2,['membagikan kasus singkat tentang {nm}','memodelkan cara menandai fakta, pendapat, dan pertanyaan'],['membaca kasus dan menandai informasi penting','menulis satu pertanyaan analisis']],
 ['Diskusi kelompok',.35,['membagikan lembar analisis (apa, siapa, mengapa, dampak)','berkeliling dan mengajukan pertanyaan pemantik'],['menganalisis kasus berdasarkan bukti','mencatat perbedaan sudut pandang']],
 ['Berbagi dan menguji argumen',.25,['mengatur giliran bicara yang santun','menantang argumen dengan pertanyaan bukti'],['menyampaikan argumen dan menanggapi kelompok lain','merevisi pendapat bila bukti baru muncul']],
 ['Menyimpulkan dan merefleksi',.2,['merangkum konsep dan menghubungkan ke kehidupan sehari-hari','memberi tindak lanjut'],['menulis simpulan pribadi yang proporsional','merefleksi apa yang belum terwakili dalam kasus']]],
 alat:'teks kasus, lembar analisis, kertas catatan, papan tulis',aman:'hindari kasus yang mengidentifikasi orang tertentu; hormati perbedaan pendapat',asm:'lembar analisis kasus, partisipasi diskusi, dan kualitas argumen'},
{n:'Kooperatif model jigsaw',d:'Murid menjadi ahli untuk satu subtopik lalu mengajarkannya kepada kelompok asal.',
 st:[['Pembagian subtopik',.15,['membagi {nm} menjadi 3–4 subtopik bacaan','membentuk kelompok asal'],['menerima subtopik dan menyusun pertanyaan awal','membaca bahan secara mandiri']],
 ['Kelompok ahli',.3,['membimbing kelompok ahli mengurai konsep dan contoh','memastikan semua anggota memahami'],['berdiskusi dengan murid yang memegang subtopik sama','menyiapkan penjelasan singkat dan visual sederhana']],
 ['Mengajar kelompok asal',.35,['memantau penjelasan tiap ahli','menyiapkan pertanyaan klarifikasi'],['mengajarkan subtopik kepada kelompok asal','mencatat penjelasan teman dan bertanya']],
 ['Penguatan dan refleksi',.2,['mengajukan pertanyaan integratif','menyimpulkan peta konsep bersama'],['menyusun peta konsep gabungan','menulis refleksi kerja sama']]],
 alat:'bacaan bertopik (dibagi), lembar ahli, kertas plano, spidol',aman:'pastikan bahan tiap subtopik setara; peran bergilir agar adil',asm:'peta konsep, penjelasan ahli, dan pengamatan kerja sama'},
{n:'Observasi lingkungan dan wawancara',d:'Murid mengamati lingkungan sekolah/desa atau mewawancarai narasumber untuk data primer.',
 st:[['Menyiapkan observasi',.25,['menjelaskan tujuan, instrumen, dan etika terkait {nm}','menentukan area atau narasumber yang aman'],['menyusun daftar pertanyaan/lembar observasi','membagi peran pengamat dan pencatat']],
 ['Melakukan observasi/wawancara',.3,['mengawasi dan memastikan keselamatan','mengingatkan izin dan privasi'],['mengamati/mewawancarai sesuai instrumen','mencatat fakta, waktu, dan tempat']],
 ['Mengolah data lapangan',.25,['membimbing penyajian data (tabel, peta, grafik)','mengingatkan pemisahan fakta dan pendapat'],['mengolah dan memeriksa kelengkapan data','menafsirkan pola dari temuan']],
 ['Melaporkan dan merefleksi',.2,['memfasilitasi pelaporan singkat','menekankan keterbatasan data lapangan'],['mempresentasikan temuan dengan bukti','merefleksi proses dan etika pengumpulan data']]],
 alat:'lembar observasi/wawancara, papan jalan, alat tulis, kamera (dengan izin), denah/peta',aman:'minta izin sekolah dan narasumber, hindari lokasi berbahaya, jangan merekam tanpa persetujuan, tidak mengumpulkan data pribadi yang tidak perlu',asm:'lembar observasi, laporan singkat, dan sikap etis (rubrik keterampilan proses)'},
{n:'Analisis sumber dan literasi data',d:'Murid menilai kredibilitas sumber, membaca data (tabel, grafik, peta), dan menyusun simpulan berbukti.',
 st:[['Memeriksa sumber',.25,['menyajikan dua sumber tentang {nm} dengan sudut pandang berbeda','memodelkan pertanyaan: siapa, kapan, untuk apa, dari mana datanya'],['menilai asal, tahun, dan tujuan tiap sumber','menandai bagian yang perlu diverifikasi']],
 ['Membaca dan mengolah data',.3,['membagikan tabel/grafik/peta sederhana','menunjukkan cara membaca judul, satuan, dan skala'],['membaca data dan menyebut tiga temuan','membandingkan dua sumber dan mencatat perbedaannya']],
 ['Menyimpulkan secara proporsional',.25,['menanyakan apa yang tidak dapat disimpulkan dari data ini','mengoreksi simpulan yang berlebihan'],['menulis simpulan sesuai batas bukti','menyebut keterbatasan data']],
 ['Mengomunikasikan dan merefleksi',.2,['memfasilitasi presentasi ringkas','memberi umpan balik berbasis bukti'],['menyampaikan temuan dengan visual sederhana','merefleksi kebiasaan memeriksa sumber']]],
 alat:'dua sumber pembanding, tabel/grafik/peta, lembar kredibilitas sumber, perangkat digital bila ada',aman:'gunakan data simulasi dengan label SIMULASI bila data nyata tidak ada; waspadai hoaks dan data pribadi',asm:'lembar analisis sumber, ketepatan membaca data, dan simpulan berbukti'},
{n:'Simulasi dan bermain peran',d:'Murid memerankan pelaku (pedagang, pembeli, warga, tokoh, pemerintah desa) untuk memahami keputusan dan dampaknya.',
 st:[['Menyiapkan skenario',.2,['menjelaskan situasi dan aturan simulasi tentang {nm}','membagikan kartu peran dan data awal'],['memahami peran, kepentingan, dan batasan','menyiapkan strategi atau argumen']],
 ['Menjalankan simulasi',.3,['mengatur putaran simulasi dan waktu','memantau agar peran tetap sopan dan relevan'],['menjalankan peran dan mengambil keputusan','mencatat keputusan, alasan, dan hasilnya']],
 ['Debrief dan analisis',.3,['mengajukan pertanyaan: apa yang terjadi, mengapa, apa dampaknya','mengaitkan hasil simulasi dengan konsep'],['menganalisis hubungan keputusan dan dampak','membandingkan hasil simulasi dengan kenyataan']],
 ['Menyimpulkan dan merefleksi',.2,['merangkum konsep kunci','menegaskan batas simulasi dibanding kenyataan'],['menulis simpulan dan pelajaran','merefleksi sudut pandang pihak lain']]],
 alat:'kartu peran, uang/kartu simulasi, papan skor, lembar catatan keputusan',aman:'peran tidak merendahkan kelompok tertentu; tegaskan bahwa ini simulasi; data keluarga tidak dipakai',asm:'catatan keputusan, partisipasi, dan analisis debrief'},
{n:'Peta konsep dan dialog sokratik',d:'Murid membangun dan memperbaiki peta konsep melalui dialog pertanyaan terbuka dan contoh lokal.',
 st:[['Membangun pengetahuan awal',.2,['mengajukan pertanyaan pembuka tentang {nm}','mencatat gagasan murid di papan'],['menuliskan apa yang diketahui dan ingin diketahui','menyebut contoh dari lingkungan sekitar']],
 ['Dialog dan klarifikasi konsep',.3,['mengajukan pertanyaan bertahap: apa, mengapa, bagaimana buktinya','memodelkan penjelasan konsep dengan contoh'],['menjelaskan dan menguji gagasan sendiri','menjawab dengan alasan dan contoh']],
 ['Menyusun peta konsep',.3,['membagikan kerangka peta konsep','memeriksa hubungan antarkonsep'],['menyusun peta konsep berkelompok','menambahkan contoh lokal dan bukti']],
 ['Meninjau dan merefleksi',.2,['mengajak kelompok saling meninjau peta','menyimpulkan konsep bersama'],['memperbaiki peta berdasarkan masukan','menulis refleksi perubahan pemahaman']]],
 alat:'kertas plano, kartu konsep, spidol, papan tulis',aman:'hargai pendapat berbeda; luruskan kekeliruan konsep dengan santun dan berbukti',asm:'peta konsep, penjelasan lisan, dan refleksi (rubrik analisis IPS)'}
];
function pick(nm,tk,k,n,seed,sel){
 if(sel!==undefined&&sel!==null&&sel!==''&&sel!=='auto'&&!isNaN(+sel))return +sel;
 const base=hs(nm+tk+(seed||0))%MODEL.length,step=[3,5,7,1][(hs(nm)+(seed||0))%4];return(base+k*step)%MODEL.length}
function build(o){
 const m=MODEL[((o.mi%MODEL.length)+MODEL.length)%MODEL.length],nm=L(o.nm||'materi'),fill=a=>a.map(x=>x.replace(/\{nm\}/g,nm));
 const rows=m.st.map(s=>[s[0],s[1],fill(s[2]),fill(s[3])]);
 if(o.first)rows[0]=[rows[0][0],rows[0][1],['melakukan asesmen diagnostik singkat (pertanyaan awal atau peta konsep) tentang '+nm,...rows[0][2]],rows[0][3]];
 if(o.last)rows[rows.length-1]=[rows[rows.length-1][0],rows[rows.length-1][1],[...rows[rows.length-1][2],'melaksanakan asesmen sumatif (produk/presentasi atau tes tertulis) dan menyepakati tindak lanjut'],rows[rows.length-1][3]];
 if(!o.first&&!o.last&&o.k>0)rows[0]=[rows[0][0],rows[0][1],['mengulas temuan dan pertanyaan pertemuan sebelumnya',...rows[0][2]],rows[0][3]];
 return{n:m.n,d:m.d,rows,alat:m.alat,aman:m.aman,asm:'Asesmen: '+m.asm+'.'}}
const VIS={
 Geografi:{kunci:['judul, skala, legenda, dan arah utara','letak dan bentuk wilayah','hubungan lokasi dengan aktivitas manusia','sumber dan tahun data'],vis:['peta sederhana desa dan sekitarnya dengan sungai, jalan, sawah, dan sekolah','peta dengan simbol, legenda, dan skala','alur barang dan orang antara desa dan kota'],en:['a simple village map with river, road, rice fields, and school','a map with symbols, legend, and scale','flows of goods and people between village and city']},
 Sejarah:{kunci:['urutan waktu (kronologi)','pelaku dan tempat peristiwa','sebab dan akibat','sumber sejarah dan sudut pandangnya'],vis:['garis waktu peristiwa dengan penanda tahun','suasana masa lampau Nusantara secara akurat','peta jalur perdagangan dan pelayaran kuno'],en:['a timeline with year markers','an accurate scene of past Nusantara life','a map of ancient trade and sailing routes']},
 Ekonomi:{kunci:['kebutuhan dan kelangkaan','pelaku dan kegiatan ekonomi','harga, permintaan, dan penawaran','keputusan memilih dan dampaknya'],vis:['pasar tradisional desa dengan penjual dan pembeli','diagram alur produksi–distribusi–konsumsi','kurva permintaan dan penawaran sederhana'],en:['a traditional village market with sellers and buyers','a production–distribution–consumption flow diagram','a simple demand and supply curve']},
 Sosiologi:{kunci:['interaksi dan norma','kelompok dan lembaga sosial','keberagaman dan toleransi','perubahan sosial dan penyebabnya'],vis:['gotong royong warga desa','keragaman budaya Banjar dan Nusantara dalam satu kelas','diagram interaksi antarkelompok dalam masyarakat'],en:['villagers doing gotong royong','cultural diversity in one classroom','a diagram of interaction among social groups']},
 Terpadu:{kunci:['permasalahan desa dan sumber daya','data dan bukti','rekomendasi bersama','kolaborasi warga'],vis:['desa masa depan yang lestari dengan pertanian, sekolah, dan jalan','peta potensi desa dengan ikon','infografis rekomendasi untuk desa'],en:['a sustainable future village with farms, school and roads','a village potential map with icons','an infographic of village recommendations']}};
const packFor=(nm,grp)=>{const g=Object.keys(VIS).find(k=>(grp||'').toLowerCase().startsWith(k.toLowerCase()))||'Terpadu';const v=VIS[g];return{kunci:v.kunci,vis:v.vis,en:v.en,aman:'hindari wajah murid dan nama sebenarnya; gunakan ilustrasi umum'}};
function prompts(o){const pk=packFor(o.nm,o.grp),en=o.lang==='en',st=o.style||'flat',
 ST={id:{flat:'ilustrasi vektor datar (flat vector) dengan warna cerah',cartoon:'ilustrasi kartun ramah siswa dengan garis tegas',sketch:'sketsa cat air yang lembut dengan garis pensil',photo:'gaya foto realistis dengan cahaya alami',infog:'infografis bersih bergaya buku pelajaran'},
 en:{flat:'flat vector illustration with bright colors',cartoon:'student-friendly cartoon illustration with bold outlines',sketch:'soft watercolor sketch with pencil lines',photo:'realistic photo style with natural light',infog:'clean textbook-style infographic'}},
 s=(en?ST.en:ST.id)[st]||(en?ST.en.flat:ST.id.flat),V3=en?pk.en:pk.vis,K=pk.kunci.map((x,i)=>(i+1)+') '+x).join('; ');
 if(en)return[
 {j:'Cover illustration',p:'Create a '+s+': '+V3[0]+'. Diverse Indonesian junior high school students in modest school uniforms, curious and cheerful atmosphere. Landscape composition with empty space on top for a title. No text, no logos, no brand names.'},
 {j:'Key concept poster',p:'Create a vertical '+s+' poster showing '+pk.kunci.length+' key points for "'+o.nm+'" (Indonesian social studies lesson). Use one simple icon per point, clean layout, high contrast, leave empty label areas (text will be added later). Key points: '+K+'.'},
 {j:'Diagram or map',p:'Create a clean '+s+' diagram: '+V3[1]+'. White background, simple symbols, arrows where needed, textbook style, no text.'},
 {j:'Context scene',p:'Create an '+s+' scene: '+V3[2]+'. Accurate and respectful depiction, natural proportions, no text.'},
 {j:'Discussion poster',p:'Create a friendly '+s+' poster inviting students to discuss "'+o.nm+'" with evidence and respect for different views. Show students working in groups. No text; leave space for captions.'}];
 return[
 {j:'Ilustrasi sampul',p:'Buat '+s+': '+V3[0]+'. Siswa SMP Indonesia beragam berseragam sopan, suasana ingin tahu dan ceria. Komposisi lanskap dengan ruang kosong di bagian atas untuk judul. Tanpa teks, tanpa logo, tanpa merek.'},
 {j:'Poster konsep kunci',p:'Buat poster vertikal bergaya '+s+' yang menampilkan '+pk.kunci.length+' konsep kunci pada materi "'+o.nm+'" (pembelajaran IPS SMP). Satu ikon sederhana untuk tiap poin, tata letak rapi, warna kontras, sisakan area label kosong (teks akan ditambahkan sendiri). Konsep: '+K+'.'},
 {j:'Diagram atau peta',p:'Buat diagram bersih bergaya '+s+': '+V3[1]+'. Latar putih, simbol sederhana, panah bila perlu, seperti buku teks, tanpa teks.'},
 {j:'Ilustrasi konteks',p:'Buat ilustrasi bergaya '+s+': '+V3[2]+'. Penggambaran akurat dan hormat, proporsi wajar, tanpa teks.'},
 {j:'Poster diskusi',p:'Buat poster ramah dalam gaya '+s+' yang mengajak siswa berdiskusi tentang "'+o.nm+'" dengan bukti dan menghargai perbedaan pendapat. Tampilkan siswa bekerja dalam kelompok. Tanpa teks; sisakan ruang untuk keterangan.'}]}
window.SKN={MODEL,build,pick,prompts,packFor,count:MODEL.length};
})();
