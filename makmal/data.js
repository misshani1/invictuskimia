/* =========================================================
   DATA KIMIA INTERACTIVE LEARNING HUB
   Tambah kandungan baharu di sini sahaja.
   Halaman dashboard tidak perlu diubah.
   ========================================================= */

/* Bab Kimia KSSM (urutan buku teks)
   pdf: senarai PDF bab buku teks dari Google Drive, [['Label','pautan'], ...]. Kosong [] = belum ada. */
const BAB=[
 {id:'T4B1',t:'Tingkatan 4',n:1,nama:'Pengenalan kepada Kimia',pdf:[['PDF','https://drive.google.com/file/d/1co9xG21W2ajZdUJy21-7txukcRRu-3f7/view']]},
 {id:'T4B2',t:'Tingkatan 4',n:2,nama:'Jirim dan Struktur Atom',pdf:[['PDF','https://drive.google.com/file/d/1FfK08-ww-59kjiEQYCiPCWn-cBxvPmi5/view']]},
 {id:'T4B3',t:'Tingkatan 4',n:3,nama:'Konsep Mol, Formula dan Persamaan Kimia',pdf:[['PDF','https://drive.google.com/file/d/1W3ppUSkQorQgpwGwUMzaa3sJqaasZvOJ/view']]},
 {id:'T4B4',t:'Tingkatan 4',n:4,nama:'Jadual Berkala Unsur',pdf:[['PDF','https://drive.google.com/file/d/1_-jtqUSaK7IqbXBlKqMYWO5M7-LlFYBN/view']]},
 {id:'T4B5',t:'Tingkatan 4',n:5,nama:'Ikatan Kimia',pdf:[['PDF','https://drive.google.com/file/d/1WqjiG3hB2sj2HYjYrBsSMsE511CCdO2J/view']]},
 {id:'T4B6',t:'Tingkatan 4',n:6,nama:'Asid, Bes dan Garam',pdf:[['Bahagian 1: Asid dan Bes','https://drive.google.com/file/d/1s6QXmDVJm-9zFLEXprrlvxz_4gBhrbuN/view'],['Bahagian 2: Garam dan Analisis Kualitatif','https://drive.google.com/file/d/1MzjdZAcJq6WdNYbWFTX_Cq64f1UIIik8/view']]},
 {id:'T4B7',t:'Tingkatan 4',n:7,nama:'Kadar Tindak Balas',pdf:[['PDF','https://drive.google.com/file/d/1KhmIMZWQeEj317UCIjpYZZ3Hdcv85Lzn/view']]},
 {id:'T4B8',t:'Tingkatan 4',n:8,nama:'Bahan Buatan dalam Industri',pdf:[['PDF','https://drive.google.com/file/d/1rdKPiib7rppf8HhVv7WCGOvXWaMWlcHV/view']]},
 {id:'T5B1',t:'Tingkatan 5',n:1,nama:'Keseimbangan Redoks',pdf:[['Bahagian 1','https://drive.google.com/file/d/1e4E6VBgqDbcIvK9IZPjVVQCupOXrQTeB/view'],['Bahagian 2','https://drive.google.com/file/d/1lK2MPyq6DDVrR543xlzZfQUJ1b2VHeV5/view']]},
 {id:'T5B2',t:'Tingkatan 5',n:2,nama:'Sebatian Karbon',pdf:[['Bahagian 1','https://drive.google.com/file/d/1V2rXyGmZstF6R7bgkKJ4w-agaKcEbq6o/view'],['Bahagian 2','https://drive.google.com/file/d/1afu4EvWDIZAwd9L-GHkaRyrGJCaWMYL9/view']]},
 {id:'T5B3',t:'Tingkatan 5',n:3,nama:'Termokimia',pdf:[['PDF','https://drive.google.com/file/d/1E0-UTzuCKVUq68MahWRcrpsCkxmxm3vn/view']]},
 {id:'T5B4',t:'Tingkatan 5',n:4,nama:'Polimer',pdf:[['PDF','https://drive.google.com/file/d/1RKYTKIEIb6fnWvJRH0uSm6vjT5Rpeweo/view']]},
 {id:'T5B5',t:'Tingkatan 5',n:5,nama:'Kimia Konsumer dan Industri',pdf:[['PDF','https://drive.google.com/file/d/1YXQuCZZJfQ-8vqMMNOgr6JeX_9PKNecC/view']]}
];

/* A. SIMULASI KIMIA (animasi dan model zarah)
   Tambah: letak fail dalam sims/, kemudian salin satu baris. */
const SIMULASI=[
 {bab:'T4B3',tajuk:'Konsep Mol Asas: Dozen kepada Mol',sub:'3.1 Konsep Mol, 3.2 Bilangan Zarah dan Jisim Molar',
  ringkas:'Bandingkan dozen dengan mol. Tambah mol dan lihat bilangan atom, unit formula dan molekul bagi 18 bahan. Kira jisim molar, tukar mol dan jisim dengan penimbang maya, dan jawab kuiz berperingkat.',
  fail:'sims/konsep-mol.html',warna:'#0b6b63',simbol:'6.02 × 10²³',kuiz:'sims/konsep-mol.html#kuiz'},
 {bab:'T4B3',tajuk:'Molecule Builder: Pilih Atom, Bina Molekul, Temui Formula',sub:'3.3 Formula Kimia',
  ringkas:'Pilih atom dan bina molekul. Kira atom, tulis formula molekul, fahami subskrip dan pekali, putar model 3D, dan jawab cabaran tiga tahap serta kuiz 10 soalan.',
  fail:'sims/molecule-builder.html',warna:'#0b6b63',simbol:'H₂O CO₂',kuiz:'sims/molecule-builder.html'},
 {bab:'T4B3',tajuk:'Formula Builder: Bina Formula Ion daripada Cas',sub:'3.3 Formula Kimia',
  ringkas:'Pilih kation dan anion. Seimbangkan cas dan lihat mengapa nisbah ion diperlukan. Bina formula dengan kurungan, kesan kesilapan, dan jawab cabaran tiga tahap.',
  fail:'sims/formula-builder.html',warna:'#1f3a82',simbol:'Al₂O₃',kuiz:'sims/formula-builder.html#s5'},
 {bab:'T4B3',tajuk:'Equation Builder: Dari Reaktan kepada Produk',sub:'3.4 Persamaan Kimia',
  ringkas:'Kenal pasti reaktan dan produk. Susun persamaan perkataan, pilih formula untuk membina persamaan kimia, kesan kesilapan dan kenal pasti jenis tindak balas.',
  fail:'sims/equation-builder.html',warna:'#5b3aa8',simbol:'Mg + O₂ → MgO',kuiz:'sims/equation-builder.html'},
 {bab:'T5B1',tajuk:'Tindak Balas Penyesaran Logam',sub:'1.1 Pengoksidaan dan Penurunan',
  ringkas:'Pilih logam dan larutan garam. Lihat pemindahan elektron, perubahan warna dan persamaan kimia.',
  fail:'sims/penyesaran-logam.html',warna:'#1c6ce6',simbol:'Zn + Cu²⁺',kuiz:'sims/penyesaran-logam.html#cabaran'},
 {bab:'T4B2',tajuk:'Lengkung Pemanasan dan Penyejukan Naftalena',sub:'2.1 Konsep Jirim',
  ringkas:'Panaskan dan sejukkan naftalena. Lihat zarah, termometer dan graf suhu melawan masa. Fahami mengapa suhu malar pada 80 °C.',
  fail:'sims/lengkung-naftalena.html',warna:'#c2410c',simbol:'C₁₀H₈',kuiz:'sims/lengkung-naftalena.html#kuiz'},
 {bab:'T5B1',tajuk:'Redox Electron Transfer Lab: Pemindahan Elektron pada Suatu Jarak',sub:'1.1 Pengoksidaan dan Penurunan',
  ringkas:'Pilih agen pengoksidaan dan agen penurunan. Lihat elektron bergerak melalui dawai dan ion bergerak dalam tiub-U.',
  fail:'sims/redoks-jarak.html',warna:'#6d4fc2',simbol:'I⁻ → MnO₄⁻',kuiz:'sims/redoks-jarak.html#kuiz'},
 {bab:'T4B2',tajuk:'Atom Evolution: The Journey of Atomic Discovery',sub:'2.2 Perkembangan Model Atom',
  ringkas:'Tonton model atom berubah dari Dalton hingga Chadwick. Lihat zarah subatom muncul, kenali saintis dan main ATOM QUEST.',
  fail:'sims/atom-evolution.html',warna:'#0b1f3a',simbol:'p⁺ n⁰ e⁻',kuiz:'sims/atom-evolution.html#kuiz'},
 {bab:'T4B2',tajuk:'Isotope Mission: Bagaimana Isotop Mengubah Kehidupan Kita?',sub:'2.4 Isotop dan Penggunaannya',
  ringkas:'Selesaikan 8 misi dunia sebenar, kenali 8 isotop, padankan isotop dengan aplikasi, tonton animasi dan jawab cabaran berpemasa.',
  fail:'sims/isotope-mission.html',warna:'#0b1f3a',simbol:'⁶⁰₂₇Co ¹³¹₅₃I',kuiz:'sims/isotope-mission.html#cabaran'},
 {bab:'T4B4',tajuk:'Peneroka Kumpulan 1: Mengapakah Kereaktifan Meningkat?',sub:'Sifat Fizik dan Sifat Kimia Unsur Kumpulan 1',
  ringkas:'Terokai saiz atom, elektron valens, ikatan logam, takat lebur dan takat didih Li, Na dan K. Panaskan logam, lihat tindak balas dengan air, oksigen dan klorin, dan jawab Misi Kumpulan 1.',
  fail:'sims/peneroka-kumpulan1.html',warna:'#0b6b63',simbol:'Li  Na  K',kuiz:'sims/peneroka-kumpulan1.html'},
 {bab:'T4B4',tajuk:'Peneroka Sifat Fizik Kumpulan 1',sub:'Jadual 4.3: Sifat Fizik Beberapa Unsur Kumpulan 1',
  ringkas:'Terokai jejari atom, takat lebur, takat didih, ikatan logam, ketumpatan dan kelembutan Li, Na dan K. Panaskan logam, putar model 3D, kumpul data dan jawab Cabaran Akhir.',
  fail:'sims/sifat-fizik-k1.html',warna:'#0b6b63',simbol:'Li  Na  K',kuiz:'sims/sifat-fizik-k1.html'},
 {bab:'T4B4',tajuk:'S.A.JA.DA.MU: Rahsia Elektropositif',sub:'Perubahan Kereaktifan Unsur Menuruni Kumpulan 1 (Rajah 4.9)',
  ringkas:'Putar model atom 3D Li, Na dan K. Lihat saiz atom, jarak elektron valens dan daya tarikan nukleus, bebaskan elektron, susun SA.JA.DA.MU dan jawab 10 soalan.',
  fail:'sims/sajadamu.html',warna:'#0b6b63',simbol:'Li  Na  K',kuiz:'sims/sajadamu.html'},
 {bab:'T4B4',tajuk:'Peneroka Kumpulan 17: Dunia Halogen',sub:'Sifat Fizik dan Sifat Kimia Unsur Kumpulan 17',
  ringkas:'Terokai saiz atom, molekul dwiatom, keadaan fizik, takat lebur, takat didih dan kereaktifan Cl, Br dan I. Lihat tindak balas dengan air, logam dan alkali, dan jawab Misi Halogen.',
  fail:'sims/peneroka-kumpulan17.html',warna:'#0b6b63',simbol:'F₂  Cl₂  Br₂  I₂',kuiz:'sims/peneroka-kumpulan17.html'},
 {bab:'T4B2',tajuk:'Struktur Atom: Lukis 20 Unsur Pertama',sub:'2.3 Struktur Atom (Aktiviti 2.6)',
  ringkas:'Pilih unsur, tulis perwakilan piawai dan susunan elektron, kemudian lukis rajah struktur atom dengan proton, neutron dan elektron. Semak jawapan dan lihat semua 20 unsur.',
  fail:'sims/struktur-atom.html',warna:'#1b4fb8',simbol:'²³₁₁Na  2.8.1',kuiz:'sims/struktur-atom.html'}
];

/* B. EKSPERIMEN MAYA (radas, bahan, prosedur, pemerhatian)
   Tambah: letak fail dalam eksperimen/, kemudian salin contoh ini:
   {bab:'T4B6',tajuk:'Pentitratan Asid-Bes',sub:'6.x ...',ringkas:'...',fail:'eksperimen/pentitratan.html',warna:'#6d4fc2',simbol:'HCl + NaOH'}, */
const EKSPERIMEN=[
 {bab:'T5B1',tajuk:'Eksperimen Maya 3D: Pemindahan Elektron pada Suatu Jarak',sub:'1.1 Pengoksidaan dan Penurunan',ringkas:'Tiub-U 3D (Rajah 1.2): KI, KMnO₄ dan H₂SO₄. Ikut 6 langkah, lihat elektron dalam wayar, ujian kanji dan kuiz 8 soalan.',fail:'eksperimen/redoks-3d.html',warna:'#6d4fc2',simbol:'I⁻ → MnO₄⁻',kuiz:'eksperimen/redoks-3d.html#kuiz'},
 {bab:'T4B4',tajuk:'Mengkaji Sifat Kimia Unsur Kumpulan 1',sub:'Eksperimen 4.1 · Group 1 Virtual Lab',
  ringkas:'Uji litium, natrium dan kalium dengan air, oksigen dan klorin. Rekod pemerhatian, bandingkan kereaktifan, kaitkan dengan susunan elektron dan jawab kuiz.',
  fail:'eksperimen/kumpulan1.html',warna:'#0b6b63',simbol:'Li Na K'},
 {bab:'T4B4',tajuk:'Makmal Tindak Balas Halogen',sub:'Aktiviti 4.6 · Tindak balas Kumpulan 17 dengan air, logam dan alkali',
  ringkas:'Jalankan tiga stesen: klorin dengan air, ferum dengan bromin, iodin dengan natrium hidroksida. Bina persamaan, rekod pemerhatian, jawab analisis, kuiz dan laporan.',
  fail:'eksperimen/halogen-lab.html',warna:'#0b6b63',simbol:'Cl₂ Br₂ I₂'}
];

/* VIDEO PEMBELAJARAN
   Tambah: salin contoh ini (pautan YouTube atau Google Drive):
   {bab:'T5B1',tajuk:'Apa itu redoks?',sub:'1.1',pautan:'https://...'}, */
const VIDEO=[
 {bab:'T4B2',tajuk:'Kenali Keluarga Zarah dalam 4 Minit!',sub:'2.1',pautan:'https://youtu.be/bNLu4b73At8'}
];
