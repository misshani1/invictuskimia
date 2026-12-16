/* =========================================================
   DATA KIMIA INTERACTIVE LEARNING HUB
   Tambah kandungan baharu di sini sahaja.
   Halaman dashboard tidak perlu diubah.
   ========================================================= */

/* Bab Kimia KSSM (urutan buku teks)
   pdf: pautan PDF bab buku teks (contoh pautan Google Drive). Kosong = belum ada. */
const BAB=[
 {id:'T4B1',t:'Tingkatan 4',n:1,nama:'Pengenalan kepada Kimia',pdf:''},
 {id:'T4B2',t:'Tingkatan 4',n:2,nama:'Jirim dan Struktur Atom',pdf:''},
 {id:'T4B3',t:'Tingkatan 4',n:3,nama:'Konsep Mol, Formula dan Persamaan Kimia',pdf:''},
 {id:'T4B4',t:'Tingkatan 4',n:4,nama:'Jadual Berkala Unsur',pdf:''},
 {id:'T4B5',t:'Tingkatan 4',n:5,nama:'Ikatan Kimia',pdf:''},
 {id:'T4B6',t:'Tingkatan 4',n:6,nama:'Asid, Bes dan Garam',pdf:''},
 {id:'T4B7',t:'Tingkatan 4',n:7,nama:'Kadar Tindak Balas',pdf:''},
 {id:'T4B8',t:'Tingkatan 4',n:8,nama:'Bahan Buatan dalam Industri',pdf:''},
 {id:'T5B1',t:'Tingkatan 5',n:1,nama:'Keseimbangan Redoks',pdf:''},
 {id:'T5B2',t:'Tingkatan 5',n:2,nama:'Sebatian Karbon',pdf:''},
 {id:'T5B3',t:'Tingkatan 5',n:3,nama:'Termokimia',pdf:''},
 {id:'T5B4',t:'Tingkatan 5',n:4,nama:'Polimer',pdf:''},
 {id:'T5B5',t:'Tingkatan 5',n:5,nama:'Kimia Konsumer dan Industri',pdf:''}
];

/* A. SIMULASI KIMIA (animasi dan model zarah)
   Tambah: letak fail dalam sims/, kemudian salin satu baris. */
const SIMULASI=[
 {bab:'T5B1',tajuk:'Tindak Balas Penyesaran Logam',sub:'1.1 Pengoksidaan dan Penurunan',
  ringkas:'Pilih logam dan larutan garam. Lihat pemindahan elektron, perubahan warna dan persamaan kimia.',
  fail:'sims/penyesaran-logam.html',warna:'#1c6ce6',simbol:'Zn + Cu²⁺',kuiz:'sims/penyesaran-logam.html#cabaran'}
];

/* B. EKSPERIMEN MAYA (radas, bahan, prosedur, pemerhatian)
   Tambah: letak fail dalam eksperimen/, kemudian salin contoh ini:
   {bab:'T4B6',tajuk:'Pentitratan Asid-Bes',sub:'6.x ...',ringkas:'...',fail:'eksperimen/pentitratan.html',warna:'#6d4fc2',simbol:'HCl + NaOH'}, */
const EKSPERIMEN=[
];

/* VIDEO PEMBELAJARAN
   Tambah: salin contoh ini (pautan YouTube atau Google Drive):
   {bab:'T5B1',tajuk:'Apa itu redoks?',sub:'1.1',pautan:'https://...'}, */
const VIDEO=[
];
