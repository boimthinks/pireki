// Data kota untuk halaman /kontak/<kota>/.
//
// ATURAN: hanya kota yang punya alamat resmi di SUMBER-PENGETAHUAN.md yang
// boleh mengisi field `address`. Field address inilah yang dipakai untuk
// structured data LocalBusiness. Kota tanpa alamat resmi tetap punya halaman
// sebagai area layanan, tetapi `address` dikosongkan supaya tidak terjadi
// NAP fiktif atau alamat pinjaman dari kota lain.
//
// Alamat resmi per SUMBER-PENGETAHUAN.md (tabel Lokasi):
//   Kantor Pusat      : Jl. Bangkingan Gadung No. 168 RT 001 RW 002, Lakarsantri, Surabaya
//   Workshop 1        : Driyorejo, Gresik
//   Workshop 2        : Jl. Lidah Kulon Sepat No 221, Lakarsantri, Surabaya
//   Perwakilan        : Semarang, Bandung, Jakarta, Yogyakarta
export const cities = [
  // Punya alamat resmi di SUMBER-PENGETAHUAN.
  { slug: 'surabaya', name: 'Surabaya', address: 'Jl. Bangkingan Gadung No. 168 RT 001 RW 002, Lakarsantri – Surabaya, Jawa Timur' },
  { slug: 'gresik', name: 'Gresik', address: 'Jl. Alpukat, Dusun Mojokopek, Desa Mulung RT 001 RW 001, Driyorejo – Gresik' },
  { slug: 'semarang', name: 'Semarang', address: 'Jl. Ratu Ratih IV No 30 Tlogosari, Semarang' },
  { slug: 'bandung', name: 'Bandung', address: 'Jl. Dr. Djunjunan No. 34 Pasteur, Bandung' },
  { slug: 'jakarta', name: 'Jakarta', address: 'Jl. Raya Lenteng Agung 38, Jakarta Selatan' },
  { slug: 'yogyakarta', name: 'Yogyakarta', address: 'Jl. Mangga No. 34 Sambilegi Kidul, RT.02/56 Maguwoharjo, Depok, Sleman, Yogyakarta' },
  // Area layanan tanpa alamat resmi tercatat. Halaman tetap ada, schema alamat kosong.
  { slug: 'bekasi', name: 'Bekasi', address: '' },
  { slug: 'denpasar', name: 'Denpasar', address: '' },
  { slug: 'depok', name: 'Depok', address: '' },
  { slug: 'lampung', name: 'Lampung', address: '' },
  { slug: 'makassar', name: 'Makassar', address: '' },
  { slug: 'medan', name: 'Medan', address: '' },
  { slug: 'palembang', name: 'Palembang', address: '' },
  { slug: 'sidoarjo', name: 'Sidoarjo', address: '' },
  { slug: 'mojokerto', name: 'Mojokerto', address: '' },
  { slug: 'malang', name: 'Malang', address: '' },
  { slug: 'solo', name: 'Solo', address: '' },
  { slug: 'pontianak', name: 'Pontianak', address: '' }
];
