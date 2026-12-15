/* ============================================================
   PENGATURAN BERSAMA MULINTRIP
   Ubah di sini sekali, semua halaman ikut berubah.
   Kosongkan ("") yang belum ada, tombolnya otomatis tidak tampil.
   ============================================================ */
const SITE = {
  name: "Mulintrip",
  tagline: "Enjoy Your Trip",
  waNumber: "6285939080130",            // format 62..., tanpa + atau 0 di depan. Contoh: "628123456789"
  waDisplay: "0859-3908-0130",           // contoh: "0812-3456-789"
  email: "mulintrip@gmail.com",               // contoh: "info@mulintrip.com"
  instagram: "mulin.trip",           // tanpa @
  threads: "mulin.trip",             // tanpa @
  facebook: "mulintrip",            // boleh link lengkap
  tiktok: "mulintrip",              // tanpa @
  hours: "Senin sampai Sabtu, 09.00 sampai 17.00",
  offices: [
    { name:"Head Office: Kantor Graha Raya Bintaro", address:"Ruko Venice Blok JE No.8, Jl. Boulevard Graha Raya Bintaro, Tangerang Selatan", phone:"(021) 5314 0007" },
    { name:"Branch Office: Kantor Bekasi", address:"Ruko Kalimas Blok A 12, Jl. Chairil Anwar, Bekasi Timur", phone:"(021) 8834 1177" }
  ]
};

/* ============================================================
   ITINERARY (teks persis seperti di brosur PDF, tidak diringkas)
   Format hari: [judul hari, isi, hotel]
   ============================================================ */
const H_D1 = "DAY 1 : KUALA LUMPUR (No Meal)";
const H_D2 = "DAY 2 : KUALA LUMPUR - GENTING HIGHLAND - PUTRAJAYA - JOHOR BAHRU (B,L,D)";
const H_D3 = "DAY 3 : JOHOR BAHRU - SINGAPORE CITY TOUR - MELAKA (B,L,D)";

const T_D1 = "Meeting Point bandara KLIA, Peserta berangkat dari masing-masing kota sesuai jadwal penerbangan dan bersiap menuju Kuala Lumpur, tiba di Kuala Lumpur peserta akan di jemput dengan Local guide malaysia dan diantarkan ke hotel di Kuala Lumpur untuk beristirahat (makan siang dan makan malam dilakukan sendiri oleh tamu di sekitar hotel), Acara bebas.";

const T_D2_SINGLE = "Selesai makan pagi, perjalanan dilanjutkan menuju Genting Highland (photo stop) yang merupakan pusat hiburan keluarga dan arena bermain kasino dengan menggunakan Cable Car (free), makan siang dilokal restoran, mengunjungi Batu Cave Temple (photo stop) yang merupakan kuil India terbesar di Malaysia, berbelanja Makanan Lokal Produk Malaysia, lalu mengunjungi Istana Negara (photo stop) yang merupakan tempat kediaman yang dipertuan agung, menuju KLCC Petronas Twin Tower (photo Stop), mengunjungi Chocolate Factory, perjalanan dilanjutkan menuju Putrajaya (photo stop), Putrajaya adalah merupakan pusat pemerintahan Malaysia, lanjut Makan malam di lokal restoran, lanjut menuju Johor Bahru, check in hotel di Johor Bahru, Istirahat & Acara Bebas.";
const T_D2_7D6N = "Selesai makan pagi, perjalanan dilanjutkan menuju Genting Highland (photo stop) yang merupakan pusat hiburan keluarga dan arena bermain kasino dengan menggunakan Cable Car (free), makan siang dilokal restoran, mengunjungi Batu Cave Temple (photo stop) yang merupakan kuil India terbesar di Malaysia,, berbelanja Makanan Lokal Produk Malaysia, lalu mengunjungi Istana Negara (photo stop) yang merupakan tempat kediaman yang dipertuan agung, menuju KLCC Petronas Twin Tower (photo Stop), mengunjungi Chocolate Factory, perjalanan dilanjutkan menuju Putrajaya (photo stop), Putrajaya adalah merupakan pusat pemerintahan Malaysia, lanjut Makan malam di lokal restoran, lanjut menuju Johor Bahru, check in hotel di Johor Bahru, Istirahat & Acara Bebas.";
const T_D2_8D7N = "Selesai makan pagi, perjalanan dilanjutkan menuju Genting Highland (photo stop) yang merupakan pusat hiburan keluarga dan arena bermain kasino dengan menggunakan Cable Car (free), makan siang dilokal restoran, mengunjungi Batu Cave Temple (photo stop) yang merupakan kuil India terbesar di Malaysia,, berbelanja Makanan Lokal Produk Malaysia, lalu mengunjungi IstanaNegara (photo stop) yang merupakan tempat kediaman yang dipertuan agung, menuju KLCC Petronas Twin Tower (photo Stop), mengunjungi Chocolate Factory, perjalanan dilanjutkan menuju Putrajaya (photo stop), Putrajaya adalah merupakan pusat pemerintahan Malaysia, lanjut Makan malam di lokal restoran, lanjut menuju Johor Bahru, check in hotel di Johor Bahru, Istirahat & Acara Bebas.";

const T_D3_A = "Setelah makan pagi melanjutkan perjalanan ke Singapore menyebrang ke perbatasan, Tiba Singapore, mengunjugi Jewels Airport Changi (photo stop), Lanjut mengunjungi Merlion Park (photo stop), Makan Siang dilokal restoran, dilanjutkan menuju Sentosa Island, UniversalStudio (photo Stop), lalu berbelanja di Singapore souvenir center, photo stop di Gardens By The Bay, Orchard Road, menuju Imigrasi keluardari singapore dan selanjutnya menuju Melaka, makan malam dilokal restoran, Tiba di Melaka, check in hotel, Istirahat & Acara Bebas.";
const T_D3_4D3N = "Setelah makan pagi melanjutkan perjalanan ke Singapore menyebrang ke perbatasan, Tiba Singapore, langsung menuju Singapore Jewel Changi Airport (photo stop), lalu mengunjungi Merlion Park (photo stop), Makan Siang dilokal restoran, Lanjut Tour menuju Sentosa Island, Universal Studio (photo Stop), lalu berbelanja di Singapore souvenir center ,Photo Stop Gardens By The Bay, lanjut Orchard Road, perjalanan dilanjutkan menuju Border keluar dari singapore dan selanjutnya menuju Melaka, makan malam dilokal restoran, Tiba di Melaka, check in hotel, Istirahat & Acara Bebas.";
const T_D3_5D4N = "Setelah makan pagi melanjutkan perjalanan ke Singapore menyebrang ke perbatasan, Tiba Singapore, langsung menuju Singapore Jewel Changi Airport (photo stop), lalu mengunjungi Merlion Park (photo stop), Makan Siang dilokal restoran, Lanjut Tour menuju Sentosa Island, Universal Studio (photo Stop), lalu berbelanja di Singapore souvenir center , Photo Stop Gardens By The Bay, lanjut Orchard Road, perjalanan dilanjutkan menuju Border keluar dari singapore dan selanjutnya menuju Melaka, makan malam dilokal restoran, Tiba di Melaka, check in hotel, Istirahat & Acara Bebas.";

const T_MELAKA_KL = "Setelah makan pagi , Tour Melaka (photo stop) mengunjungi Gedung Merah Melaka, Benteng Portugis, Jonker Street, dll. Lanjut perjalanan ke Kuala Lumpur, makan siang dilokal restoran, check in hotel, Istirahat & Acara Bebas.";
const T_PATTAYA = "Sarapan di Hotel, Check out from hotel, berkunjung ke Honey Bee farm, Great and Grand Sweet Destination, Bus tour to The Valley of Dinosaurs (Dinosaurs Park), Nongnooch Village (Include Thai Culture and Elephant Show) makan siang prasmanan di Nongnooch Village, Laser Buddha Hill, Erawadee Herb Shop, Pattaya Beach at Hard Rock Cafe, optional cabaret show, makan malam di Local restaurant, Check in hotel di Pattaya.";

const IT_7D6N = [
  [H_D1, T_D1, "Alamis Hotel / setaraf*3 Kuala Lumpur"],
  [H_D2, T_D2_7D6N, "Millesime Hotel / setaraf*3 Johor Bahru"],
  [H_D3, T_D3_A, "Balik Pulau Hotel / setaraf *3 Melaka"],
  ["DAY 4 : MELAKA - DANNOK (THAILAND) (B,L,D)", "Setelah makan pagi , Tour Melaka (photo stop) mengunjungi Gedung Merah Melaka, Benteng Portugis, Jonker Street,dll. lalu perjalanan dilanjutkan menuju Dannok (Thailand), makan siang & makan malam dilokal restoran, Tiba di Dannok, check in hotel, Istirahat & Acara Bebas.", "M Hotel/ setaraf *3 Dannok Thailand"],
  ["DAY 5 : HATYAI CITY TOUR (THAILAND) (B,L)", "Selesai makan pagi, lalu mengunjungi Erawadee Thai Herbal Shop, lanjut belanja oleh” di Toko Kaos Kaysorn, belanja Lokal Produk di Nora Plaza (Barang Kulit khas Thailand), Makan siang dilokal restoran, lanjut menuju Sleeping Buddha (Wat Phranon Laem Pho), mengunjungi Samila Beach, Mermaid Statue, menuju HATYAI FLOATING MARKET (buka khusus weekend) untuk makan malam masing2, lalu Check in hotel,istirahat & acara bebas.", "ATK Garden Hotel/ setaraf *3 Hatyai Thailand"],
  ["DAY 6 : HATYAI - KUALA LUMPUR (B,L,D)", "Setelah makan pagi, perjalanan menuju Kuala Lumpur , makan siang dilokal restoran, lanjut perjalanan menuju Kuala Lumpur, makan malam dilokal restoran, Check in Hotel, Acara bebas.", "Alamis Hotel / setaraf*3 Kuala Lumpur"],
  ["DAY 7 : TRANSFER OUT (B)", "Free time sambil menunggu schedule keberangkatan ke masing-masing kota peserta dan selanjutnya diantarkan menuju KLIA. Acara Tour Selesai.", ""]
];

const IT_4D3N = [
  [H_D1, T_D1, "Alamis Hotel / setaraf *3 Kuala Lumpur"],
  [H_D2, T_D2_SINGLE, "Millesime Hotel / setaraf *3 Johor Bahru"],
  [H_D3, T_D3_4D3N, "Balik Pulau Hotel / setaraf *3 Melaka"],
  ["DAY 4 : MELAKA - TRANSFER OUT (B,L)", "Setelah makan pagi , Tour Melaka (photo stop) mengunjungi Gedung Merah Melaka, Benteng Portugis, Jonker Street, dll. Lanjut perjalanan ke Kuala Lumpur, makan siang dilokal restoran dan selanjutnya diantarkan menuju KLIA. Acara Tour Selesai.", ""]
];

const IT_5D4N = [
  [H_D1, T_D1, "Alamis Hotel / setaraf *3 Kuala Lumpur"],
  [H_D2, T_D2_SINGLE, "Millesime Hotel / setaraf *3 Johor Bahru"],
  [H_D3, T_D3_5D4N, "Balik Pulau Hotel / setaraf *3 Melaka"],
  ["DAY 4 : MELAKA - KUALA LUMPUR (B,L)", T_MELAKA_KL, "Alamis Hotel / setaraf *3 Kuala Lumpur"],
  ["DAY 5 : TRANSFER OUT (B)", "Free time sambil menunggu schedule keberangkatan ke masing-masing kota peserta. Acara Tour Selesai.", ""]
];

const IT_8D7N = [
  [H_D1, T_D1, "Kingston 20 Hotel / setaraf *3 Kuala Lumpur"],
  [H_D2, T_D2_8D7N, "Millesime Hotel / setaraf*3 Johor Bahru"],
  [H_D3, T_D3_A, "Kingston 17 Hotel/ setaraf *3Melaka"],
  ["DAY 4 : MELAKA –KUALA LUMPUR (B,L)", T_MELAKA_KL, "Kingston 05 Hotel / setaraf *3 Kuala Lumpur"],
  ["DAY 5 : KUALA LUMPUR - BANGKOK(THAILAND) (B)", "Selesai makan pagi, lalu sampai waktunya di antarkan ke bandara untuk penerbangan menuju Bangkok, Tiba di Bangkok peserta akan di jemput oleh Guide, lalu Check in hotel,istirahat & acara bebas.", "Thomson Hotel / setaraf *3 Bangkok (Thailand)"],
  ["DAY 6 : BANGKOK - PATTAYA (B,L,D)", T_PATTAYA, "The Season Hotel / setaraf *3 Pattaya (Thailand)"],
  ["DAY 7 : PATTAYA - BANGKOK (B/LUNCH COUPON)", "Setelah sarapan di hotel, check out dari hotel, Kembali ke Bangkok, Gems Gallery Museum of The Stone with Train Ride, back Bangkok, Dried Food local Product Center, Platinum Fashion Mall, Lunch at Platinum Mall by Coupon THB150/pax, Wat Arun (Kuil Fajar), wisata Chaophraya River dengan perahu wisata ke Icon Siam Mall & Sook Siam Floating Market in The Mall, makan malam dengan biaya sendiri di Asia Tique the Riverfront Night Market, lalu check in hotel di Bangkok.", "Thomson Hotel / setaraf *3 Bangkok (Thailand)"],
  ["DAY 8 : DEPARTURES (BREAKFAST)", "Setelah sarapa di Hotel, menunggu penjemputan ke Bandara.", ""]
];

const IT_BP = [
  ["DAY 1 : ARR - BANGKOK (NO MEALS)", "Penjemputan di Bandara, lalu check in hotel, bermalam at Bangkok.", ""],
  ["DAY 2 : BANGKOK - PATTAYA (BREAKFAST/LUNCH/DINNER)", T_PATTAYA, ""],
  ["DAY 3 : PATTAYA - BANGKOK (BREAKFAST/LUNCH COUPON)", "Setelah sarapan di hotel, check out dari hotel, Kembali ke Bangkok, Gems Gallery Museum of The Stone with Train Ride, back Bangkok, Dried Food local Product Center, Platinum Fashion Mall, Lunch at Platinum Mall by Coupon THB150/pax, Wat Arun (Kuil Fajar), wisata Chaophraya River dengan perahu wisata ke Icon Siam Mall & Sook Siam Floating Market in The Mall, an malam dengan biaya sendiri di Asia Tique the Riverfront Night Market, lalu check in hotel di Bangkok.", ""],
  ["DAY 4 : DEPARTURES (BREAKFAST)", "Setelah sarapa di Hotel, menunggu penjemputan ke Bandara.", ""]
];

const IT_DAMNOEN = [
  ["DAY 1 : ARR - BANGKOK (NO MEALS)", "Penjemputan dari airport, Transfer untuk check in hotel, bermalam di Bangkok.", ""],
  ["DAY 2 : BANGKOK - DAMNOEN (BREAKFAST/LUNCH/DINNER CRUISE)", "Makan pagi di Hotel, pengantaran ke Damnoen Saduak Floating Market (include Boat Canal Tour sekitar 45-60 Menit), Meaklong Railway Market, Makan siang di Local Restaurant, Kembali ke Bangkok, Erawadee Herb Shop, Icon Siam & Sook Siam Floating Market di mall, including Chaophraya Dinner Cruise, Kembali ke hotel.", ""],
  ["DAY 3 : BANGKOK CITY TOUR (BREAKFAST/LUNCH COUPON/DINNER)", "Makan Pagi di Hotel, Gems Gallery Museum, Chaophraya River sightseeing with tourist boat, Wat Arun (Istana Kerajaan pertama di Bangkok), Wat Pak Nam (Patung Buddha Terbesar di Bangkok) additional boat activity Untuk pengambilan dokumentasi Foto sebesar THB300/pax, Khlong Bang Luang Baan Silapin (Floating Market Kuno), Lunch at local restaurant, Dried Food, Honey Bee Farm, Platinum Fashion Mall, Makan Malam di Local Restaurant, Free Calypso Cabaret Show di Asiatique the Riverfront Night Market, Kembali ke Hotel.", ""],
  ["DAY 4 : DEPARTURES (BREAKFAST)", "Setelah makan pagi di Hotel, Acara bebas sampai pengantaran ke airport.", ""]
];

/* ============================================================
   FASILITAS, BIAYA, DAN SYARAT
   Sumber: brosur itinerary dan dokumen Syarat dan Ketentuan
   Konsorsium Nasional (update 2 dan 5 November 2026).
   ============================================================ */
const INC_MY = n => ["Tiket pesawat pulang pergi", "Bus pariwisata AC", n + " hotel bintang 3 setaraf, sekamar berdua/bertiga (twin/triple)", "Makan pagi, siang, dan malam sesuai jadwal", "Tiket masuk wisata yang tercantum", "Pemandu wisata yang ramah dan berpengalaman"];
const EXC_MY = (tip, ins) => ["Bagasi pesawat pulang pergi", "Optional tour", "Single supplement (jika ingin 1 kamar sendiri)", "Tipping pemandu wisata dan driver Rp " + tip + "/orang", ins, "Makan dan minum di luar program", "Biaya pengeluaran pribadi selama tour"];
const INS_COVID = "Asuransi perjalanan cover Covid-19 Rp 170.000/orang (opsional)";

const DP_MY = [
  "DP per orang (low season / peak season), berangkat dari JKT, MES, PDG, BTJ (Jakarta, Medan, Padang, Banda Aceh): Rp 3.500.000 / Rp 5.500.000",
  "DP berangkat dari SUB, JOG (Surabaya, Yogyakarta): Rp 4.500.000 / Rp 6.500.000",
  "DP berangkat dari kota lainnya: Rp 5.500.000 / Rp 7.500.000",
  "DP Land Tour Only: Rp 2.500.000 / Rp 3.500.000",
  "Pelunasan 20 hari (low season) atau 25 hari (peak season) sebelum tanggal keberangkatan"
];

const TERMS_BASE = [
  "Nama yang didaftarkan harus sesuai paspor. Paspor wajib berlaku minimal 7 bulan saat berangkat, dan salinan paspor dikirim saat pendaftaran.",
  "Wajib vaksin booster.",
  "Pesawat AirAsia atau setaraf. Bagasi kabin 7 kg, koper maksimal ukuran 20 inci.",
  "Jadwal keberangkatan ditentukan oleh Konsorsium Nasional. Grup WhatsApp keberangkatan dibuat H-4, dan tersedia tim handling khusus untuk keberangkatan dari Jakarta.",
  "Wajib mengunjungi dan masuk toko program pemerintah.",
  "Peserta harus sehat jasmani dan rohani. Peserta yang sedang hamil wajib membawa surat keterangan dokter.",
  "Petugas imigrasi berhak menolak atau tidak mengizinkan peserta melakukan perjalanan. Seluruh biaya akibat penolakan menjadi tanggung jawab peserta. Jika visa ditolak, tidak ada pengembalian biaya visa, asuransi, DP, dan biaya lain yang sudah dibayarkan ke maskapai, hotel, dan mitra.",
  "Keterlambatan, perubahan jadwal, dan pembatalan oleh maskapai mengikuti kebijakan maskapai. Biaya reschedule akibat force majeure, bandara tutup, atau penyakit menjadi tanggungan peserta.",
  "Konsorsium Nasional tidak bertanggung jawab atas transportasi penghubung dari dan ke bandara. Untuk transportasi penghubung dari atau ke Jakarta, disarankan membeli tiket yang bisa refund penuh atau dipindah tanggal.",
  "Jika peserta batal sebelum 30 hari keberangkatan, DP hangus. Jika sudah masuk 30 hari sebelum keberangkatan, wajib pelunasan.",
  "Seluruh pembayaran, baik DP maupun pelunasan, tidak dapat dikembalikan dengan alasan apa pun, termasuk meninggal dunia dan kecelakaan medis. Pembayaran tidak dapat dipindahtangankan atau dipindah jadwal. Paket harga promo tidak bisa cancel maupun refund.",
  "Pengaturan kamar mempertimbangkan jenis kelamin dan hubungan keluarga. Jika jumlah akhir ganjil, peserta sekamar bertiga (triple room).",
  "Itinerary dapat berubah tanpa pemberitahuan terlebih dahulu mengikuti kondisi lapangan, cuaca, atau force majeure demi keamanan rombongan. Harga dapat berubah sebelum ada transaksi.",
  "Tour leader berhak meminta peserta keluar dari rombongan jika membuat kerusuhan atau dianggap merugikan negara yang dikunjungi, tanpa pengembalian biaya.",
  "Alur pendaftaran: pilih periode keberangkatan, pilih kota berangkat, kirim paspor, terima invoice dari Konsorsium, bayar DP atau pelunasan, terima tiket pesawat, masuk grup WhatsApp H-4, lalu terima itinerary final.",
  "Dengan membayar DP atau pelunasan, peserta dianggap sudah membaca dan menyetujui seluruh syarat dan ketentuan."
];
const TERMS_MY = [
  "Tour gabungan dengan peserta lain dalam satu kendaraan. Peserta berangkat dan check in mandiri, lalu bertemu tim Konsorsium di Bandara KLIA, Kuala Lumpur.",
  "Pendaftar 1 orang bersedia digabung dengan tamu lain berjenis kelamin sama, sekamar maksimal 3 orang."
].concat(TERMS_BASE);
const TERMS_8D = [
  "Tour gabungan dengan peserta lain dalam satu kendaraan. Peserta berangkat dan check in mandiri, lalu bertemu tim Konsorsium di Bandara KLIA (Kuala Lumpur) dan Bandara BKK (Bangkok).",
  "Makanan sesuai itinerary (tanpa babi dan lard)."
].concat(TERMS_BASE);
const TERMS_TH = [
  "Tour SIC (Seat in Coach), yaitu tour gabungan, minimal 2 orang. Peserta berangkat dan check in mandiri, lalu bertemu tim Konsorsium atau local guide di Bandara Don Mueang atau Suvarnabhumi, Bangkok.",
  "Nama yang didaftarkan harus sesuai paspor. Paspor wajib berlaku minimal 8 bulan saat berangkat, dan peserta wajib mengirim paspor serta sertifikat vaksin booster.",
  "Makanan sesuai program (tanpa babi dan lard). Wajib mengunjungi dan masuk toko program pemerintah.",
  "Tiket pesawat pulang pergi dikirim 20 hari sebelum keberangkatan. Kontak local guide melalui WhatsApp H-2, dan itinerary final dikirim 2 hari sebelum keberangkatan.",
  "Peserta harus sehat jasmani dan rohani.",
  "Petugas imigrasi berhak menolak atau tidak mengizinkan peserta melakukan perjalanan. Seluruh biaya akibat penolakan menjadi tanggung jawab peserta.",
  "Konsorsium tidak bertanggung jawab atas transportasi penghubung dari dan ke bandara. Untuk transportasi dari atau ke Jakarta, disarankan membeli tiket yang bisa refund penuh atau dipindah tanggal.",
  "Pembatalan atau pergantian peserta tidak diperkenankan. Jika peserta batal sebelum 30 hari keberangkatan, DP hangus. Jika sudah masuk 30 hari sebelum keberangkatan, wajib pelunasan.",
  "Seluruh pembayaran, baik DP maupun pelunasan, tidak dapat dikembalikan dengan alasan apa pun, termasuk meninggal dunia dan kecelakaan medis.",
  "Dalam keadaan force majeure (cuaca, bencana alam, kerusuhan, keterlambatan atau pembatalan maskapai, kehilangan koper, dan lainnya), susunan dan jadwal perjalanan dapat berubah tanpa pemberitahuan. Biaya layanan yang tidak terpakai tidak dikembalikan.",
  "Harga tidak berlaku untuk periode high season. Itinerary dapat berubah tanpa pemberitahuan terlebih dahulu.",
  "Alur pendaftaran: pilih periode keberangkatan, pilih bandara kedatangan di Bangkok, kirim paspor dan sertifikat vaksin booster, terima invoice, bayar DP atau pelunasan, terima tiket pesawat, hubungi local guide, lalu terima itinerary final.",
  "Dengan membayar DP atau pelunasan, peserta dianggap sudah membaca dan menyetujui seluruh syarat dan ketentuan."
];
const EXC_TH = ["Bagasi pesawat pulang pergi", "Tips driver dan guide Rp 380.000/orang (dibayar saat pelunasan)", "Asuransi perjalanan", "Biaya pribadi (obat-obatan, laundry, minibar, telepon, layanan kamar, dan lainnya)", "Optional tour"];
const COSTS_TH = ["DP paket tour (Land Tour + tiket pesawat): Rp 3.000.000 per orang. Pelunasan 20 hari sebelum tanggal keberangkatan.", "Pembelian Land Tour Only langsung pelunasan.", "Tips driver dan guide Rp 380.000/orang dibayarkan saat pelunasan."];

/* ============================================================
   JADWAL KEBERANGKATAN
   departures: daftar tanggal "TAHUN-BULAN-TANGGAL", contoh ["2026-12-02","2026-12-16"]
   atau pakai weekly(hari, dari, sampai, [tanggal yang dilewati])
   hari: 0=Minggu, 1=Senin, 2=Selasa, 3=Rabu, 4=Kamis, 5=Jumat, 6=Sabtu
   Tanggal yang sudah lewat otomatis disembunyikan di halaman detail.
   ============================================================ */
const isoOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parseISO = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const weekly = (weekday, from, to, skip = []) => {
  const out = [], end = parseISO(to);
  for (let d = parseISO(from); d <= end; d.setDate(d.getDate() + 1)) {
    if (d.getDay() === weekday && !skip.includes(isoOf(d))) out.push(isoOf(d));
  }
  return out;
};
const departureDates = p => {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return (p.departures || [])
    .map(s => ({ date: parseISO(s.replace("*", "")), peak: s.endsWith("*") }))
    .filter(x => x.date >= today)
    .sort((a, b) => a.date - b.date);
};
// sched: tulis per bulan. Tanda * = periode high season (tanggal merah di flyer).
const sched = obj => Object.entries(obj).flatMap(([ym, list]) =>
  list.trim().split(/\s+/).map(t => `${ym}-${t.replace("*", "").padStart(2, "0")}${t.endsWith("*") ? "*" : ""}`));

// Jadwal dari flyer "Jadwal Keberangkatan 2026 dan 2027" (tanggal = tanggal berangkat)
const SCH_7D6N = {
  "2026-10":"7 14 21 28", "2026-11":"4 11 18 25", "2026-12":"2 9 16* 23* 24* 27* 28* 29* 30*",
  "2027-01":"6 13 20 27", "2027-02":"1", "2027-03":"6* 7* 8* 9* 10* 11* 12* 17* 24 31",
  "2027-04":"7 14 21 28", "2027-05":"5 12 19 26", "2027-06":"2 9 16 23* 24* 25* 30*",
  "2027-07":"1* 2* 3* 7 14 21 28", "2027-08":"4 11 18 25", "2027-09":"1 8 15 22 29",
  "2027-10":"6 13 20 27", "2027-11":"3 10 17 24", "2027-12":"1 8 15 22* 23* 24* 27* 28* 29* 30* 31*"
};
// Dipakai paket 8D7N, 4D3N, dan 5D4N (tanggal berangkatnya sama di flyer)
const SCH_STD = {
  "2026-10":"7 14 21 28", "2026-11":"4 11 18 25", "2026-12":"2 9 16* 23* 24* 27* 31*",
  "2027-01":"6 13 20 27", "2027-03":"6* 7* 8* 9* 10* 11* 12* 17 24 31",
  "2027-04":"7 14 21 28", "2027-05":"5 19 26", "2027-06":"9 16 23* 24* 25* 30*",
  "2027-07":"1* 2* 3* 7 14 21 28", "2027-08":"4 11 18 25", "2027-09":"1 8 15 22 29",
  "2027-10":"6 13 20 27", "2027-11":"3 10 17 24", "2027-12":"1 8 15 22* 23* 24* 27* 28* 29* 30* 31*"
};

/* ============================================================
   DATA PAKET
   price : angka rupiah tanpa titik, atau null untuk "Hubungi kami"
   slug  : nama unik untuk alamat detail (huruf kecil, pakai strip)
   type  : "3 Negara", "2 Negara", atau "Thailand" (dipakai untuk label dan filter)
   image : nama file gambar di folder website. Kosongkan ("") untuk memakai warna gradasi
   ============================================================ */
const PACKAGES = [
  { slug:"3-negara-7d6n", name:"Tour 3 Negara Asia 7D6N", dest:"Malaysia Singapore Thailand", type:"3 Negara", days:7, nights:6, color:"#073b6e,#1b7fd0", price:6990000, tag:"", image:"tour-3-negara-asia-7d6n.png",
    items:["Malaysia, Singapore, Thailand (Hatyai)","Jadwal Okt 2026 sampai Des 2027","Bisa berangkat dari kota lain"],
    schedule:["Keberangkatan mingguan, umumnya setiap Rabu. Di periode high season ada tambahan tanggal","Periode Okt 2026 sampai Des 2027","Bisa berangkat dari seluruh kota/airport di Indonesia","Meeting point: Bandara KLIA, Kuala Lumpur"],
    departures: sched(SCH_7D6N),
    bonus:["Free cable car Genting Highland","Bisa daftar 1 orang tanpa biaya tambahan"],
    itinerary: IT_7D6N,
    included: INC_MY("6 malam").map((x,i) => i===2 ? "6 malam hotel bintang 3/4 setaraf, sekamar berdua/bertiga (twin/triple)" : x),
    excluded: EXC_MY("650.000", INS_COVID),
    costs: ["Single supplement: Rp 1.950.000 (low season) / Rp 2.750.000 (peak season)"].concat(DP_MY),
    terms: TERMS_MY },

  { slug:"3-negara-bangkok-pattaya-8d7n", name:"Tour 3 Negara Asia 8D7N Bangkok Pattaya", dest:"Malaysia Singapore Thailand", type:"3 Negara", days:8, nights:7, color:"#0b64b0,#2f9be0", price:13200000, tag:"", image:"tour-3-negara-asia-bangkok-pattaya-8d7n.png",
    items:["Malaysia, Singapore, Bangkok, Pattaya","Jadwal Okt 2026 sampai Des 2027","Itinerari 8 hari lengkap"],
    schedule:["Keberangkatan mingguan, umumnya setiap Rabu. Di periode high season ada tambahan tanggal","Periode Okt 2026 sampai Des 2027","Bisa berangkat dari kota lainnya","Meeting point: Bandara KLIA (Kuala Lumpur) dan Bandara BKK (Bangkok)"],
    departures: sched(SCH_STD),
    bonus:["Free cable car Genting Highland"],
    itinerary: IT_8D7N,
    included: INC_MY("7 malam"),
    excluded: EXC_MY("700.000", "Asuransi perjalanan"),
    costs: ["Single supplement: Rp 3.000.000 (low season) / Rp 4.000.000 (peak season)", "DP per orang (low season): berangkat dari Jakarta Rp 6.500.000, dari Surabaya Rp 8.500.000, Land Tour Only Rp 3.500.000", "Pelunasan 20 hari sebelum tanggal keberangkatan"],
    terms: TERMS_8D },

  { slug:"2-negara-4d3n", name:"Tour 2 Negara Malaysia Singapore 4D3N", dest:"Malaysia Singapore", type:"2 Negara", days:4, nights:3, color:"#073b6e,#0b64b0", price:6390000, tag:"", image:"tour-2-negara-asia-4d3n.png",
    items:["Malaysia dan Singapore","Jadwal Okt 2026 sampai Des 2027","Cocok untuk liburan singkat"],
    schedule:["Keberangkatan mingguan, umumnya setiap Rabu. Di periode high season ada tambahan tanggal","Periode Okt 2026 sampai Des 2027","Bisa berangkat dari seluruh kota/airport di Indonesia","Meeting point: Bandara KLIA, Kuala Lumpur"],
    departures: sched(SCH_STD),
    bonus:["Free cable car Genting Highland","Bisa daftar 1 orang tanpa biaya tambahan"],
    itinerary: IT_4D3N,
    included: ["Tiket pesawat pulang pergi", "Bagasi kabin 7 kg"].concat(INC_MY("3 malam").slice(1)),
    excluded: EXC_MY("550.000", INS_COVID),
    costs: ["Single supplement: Rp 1.450.000 (low season) / Rp 2.200.000 (peak season)"].concat(DP_MY),
    terms: TERMS_MY },

  { slug:"2-negara-5d4n", name:"Tour 2 Negara Malaysia Singapore 5D4N", dest:"Malaysia Singapore", type:"2 Negara", days:5, nights:4, color:"#1b7fd0,#6cc0f2", price:6590000, tag:"", image:"tour-2-negara-asia-5d4n.png",
    items:["Malaysia dan Singapore","Waktu lebih longgar di tiap kota","Jadwal Okt 2026 sampai Des 2027"],
    schedule:["Keberangkatan mingguan, umumnya setiap Rabu. Di periode high season ada tambahan tanggal","Periode Okt 2026 sampai Des 2027","Bisa berangkat dari kota lainnya","Meeting point: Bandara KLIA, Kuala Lumpur"],
    departures: sched(SCH_STD),
    bonus:["Free cable car Genting Highland","Bisa daftar 1 orang tanpa biaya tambahan"],
    itinerary: IT_5D4N,
    included: ["Tiket pesawat pulang pergi", "Bagasi kabin 7 kg"].concat(INC_MY("4 malam").slice(1)),
    excluded: EXC_MY("550.000", INS_COVID),
    costs: ["Single supplement: Rp 1.700.000 (low season) / Rp 2.450.000 (peak season)"].concat(DP_MY),
    terms: TERMS_MY },

  { slug:"bangkok-pattaya-4d3n", name:"Tour Bangkok Pattaya 4D3N", dest:"Thailand", type:"Thailand", days:4, nights:3, color:"#0b64b0,#f0a82b", price:6450000, tag:"", image:"tour-bangkok-pattaya-4d3n.png",
    items:["Bangkok dan Pattaya","Berangkat setiap hari, minimal 2 orang (SIC)","Periode Nov 2026 sampai Mar 2027"],
    schedule:["Berangkat setiap hari, bebas pilih tanggal","Keberangkatan SIC (tour gabungan), minimal 2 orang","Periode Nov 2026 sampai Mar 2027","Meeting point: Bandara Don Mueang atau Suvarnabhumi, Bangkok"],
    daily:["2026-11-01","2027-03-31"],
    itinerary: IT_BP,
    included: ["Tiket pesawat pulang pergi", "Akomodasi hotel sesuai pilihan", "Transportasi", "Driver/guide berbahasa Indonesia", "Makan dan tour sesuai program", "Air mineral 1 botol (600 ml) per hari", "Tiket masuk objek wisata"],
    excluded: EXC_TH,
    costs: COSTS_TH,
    terms: TERMS_TH },

  { slug:"bangkok-damnoen-dinner-cruise-4d3n", name:"Bangkok Damnoen Dinner Cruise 4D3N", dest:"Thailand", type:"Thailand", days:4, nights:3, color:"#073b6e,#f0a82b", price:6850000, tag:"", image:"tour-bangkok-damnoen-dinner-cruise-4d3n.png",
    items:["Bangkok dan Damnoen Saduak","Makan malam di kapal pesiar","Berangkat setiap hari, bebas pilih tanggal"],
    schedule:["Berangkat setiap hari, bebas pilih tanggal","Keberangkatan SIC (tour gabungan), minimal 2 orang","Periode Nov 2026 sampai Mar 2027","Meeting point: Bandara Don Mueang atau Suvarnabhumi, Bangkok"],
    bonus:["Free Calypso Cabaret Show di Asiatique the Riverfront Night Market"],
    daily:["2026-11-01","2027-03-31"],
    itinerary: IT_DAMNOEN,
    included: ["Tiket pesawat pulang pergi", "Akomodasi hotel bintang 3 / setaraf", "Transportasi", "Driver/guide berbahasa Indonesia", "Makan dan tour sesuai program", "Makan malam di cruise (hari ke-2)", "Air mineral 1 botol (600 ml) per hari", "Tiket masuk objek wisata"],
    excluded: EXC_TH.concat(["Aktivitas perahu tambahan di Wat Pak Nam untuk foto dokumentasi THB 300/orang (opsional)"]),
    costs: COSTS_TH,
    terms: TERMS_TH }
];

/* ============================================================
   Bagian di bawah ini tidak perlu diubah
   ============================================================ */
const wa = msg => SITE.waNumber ? `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
const rupiah = n => "Rp " + n.toLocaleString("id-ID");
const findPackage = slug => PACKAGES.find(p => p.slug === slug);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));

const NAV = [
  ["home","./","Beranda"],
  ["paket","paket","Paket Wisata"],
  ["layanan","layanan","Layanan"],
  ["dokumentasi","dokumentasi","Dokumentasi"],
  ["kontak","kontak","Kontak"]
];

function packageCard(p){
  const msg = `Halo Mulintrip, saya tertarik paket ${p.name} (${p.days} hari ${p.nights} malam). Boleh minta jadwal dan harga terbaru?`;
  const detail = `detail?p=${p.slug}`;
  const price = p.price
    ? `<small>Mulai dari</small><strong>${rupiah(p.price)}</strong>/orang`
    : `<small>Harga</small><strong>Hubungi kami</strong>`;
  const bg = p.image
    ? `linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.45)),url('${p.image}') center/cover no-repeat`
    : `linear-gradient(135deg,${p.color})`;
  return `
    <article class="card">
      <a href="${detail}" aria-label="Lihat detail ${esc(p.name)}" style="display:block">
        <div class="card-top${p.image ? " has-img" : ""}" style="background:${bg}">
          <span class="emoji" aria-hidden="true">${p.emoji || ""}</span>
          ${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}
        </div>
      </a>
      <div class="card-body">
        <h3><a href="${detail}">${esc(p.name)}</a></h3>
        <div class="meta"><span>${p.days} hari ${p.nights} malam</span><span>${p.type === "Thailand" ? "1 Negara" : esc(p.type)}</span></div>
        <ul>${p.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
        <div class="price">${price}</div>
        <a class="btn btn-outline" href="${detail}">Lihat detail paket</a>
        <a class="btn btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">Pesan lewat WhatsApp</a>
      </div>
    </article>`;
}

function renderHeader(active){
  const links = NAV.map(([k,href,label]) =>
    `<li><a href="${href}"${k===active ? ' class="active" aria-current="page"' : ""}>${label}</a></li>`).join("");
  return `
  <header>
    <div class="wrap nav">
      <a href="./" class="brand" aria-label="${SITE.name}">
        <img src="logo.png" alt="Logo Mulintrip" width="50" height="50" onerror="this.style.display='none'">
        <div>MULINTRIP<small>${SITE.tagline.toUpperCase()}</small></div>
      </a>
      <nav id="menu" aria-label="Menu utama"><ul>${links}</ul></nav>
      <a class="btn btn-wa nav-cta" data-wa="Halo Mulintrip, saya ingin konsultasi paket wisata." href="#">Chat WhatsApp</a>
      <button class="menu-toggle" id="menuToggle" aria-label="Buka menu" aria-expanded="false" aria-controls="menu">☰</button>
    </div>
  </header>`;
}

function renderFooter(){
  const fb = SITE.facebook ? (/^https?:/.test(SITE.facebook) ? SITE.facebook : "https://facebook.com/" + SITE.facebook) : "";
  const offices = (SITE.offices || []).map(o => `<div class="office"><strong>${esc(o.name)}</strong><span>${esc(o.address)}</span>${o.phone ? `<a href="tel:${o.phone.replace(/[^\d+]/g,"")}">☎ ${esc(o.phone)}</a>` : ""}</div>`).join("");
  return `
  <footer>
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <div class="foot-brand"><img src="logo.png" alt="" width="52" height="52" onerror="this.style.display='none'">${SITE.name}</div>
          <p>${SITE.tagline}. Paket wisata, tiket pesawat, dan perjalanan custom untuk liburan yang nyaman.</p>
        </div>
        <div>
          <h3>Menu</h3>
          <ul>${NAV.slice(1).map(([k,href,label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h3>Kontak</h3>
          <ul>
            <li>WhatsApp: <a data-wa="Halo Mulintrip" href="#">${SITE.waDisplay || "Chat sekarang"}</a></li>
            ${SITE.email ? `<li>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></li>` : ""}
            ${SITE.instagram ? `<li>Instagram: <a href="https://instagram.com/${SITE.instagram}" target="_blank" rel="noopener">@${SITE.instagram}</a></li>` : ""}
            ${SITE.threads ? `<li>Threads: <a href="https://www.threads.com/@${SITE.threads}" target="_blank" rel="noopener">@${SITE.threads}</a></li>` : ""}
            ${fb ? `<li>Facebook: <a href="${fb}" target="_blank" rel="noopener">Mulintrip</a></li>` : ""}
            <li>Jam layanan: ${SITE.hours}</li>
          </ul>
        </div>
      </div>
      ${offices ? `<div class="foot-offices"><h3>Kantor Kami</h3><div class="office-grid">${offices}</div></div>` : ""}
      <p class="copy">© ${new Date().getFullYear()} ${SITE.name}. Semua hak dilindungi.</p>
    </div>
  </footer>
  <a class="wa-float" data-wa="Halo Mulintrip, saya ingin bertanya tentang paket wisata." href="#" aria-label="Chat WhatsApp">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5zM12 21.9c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.9 9.9 0 0 1 2.1 12C2.1 6.5 6.5 2.1 12 2.1S21.9 6.5 21.9 12 17.5 21.9 12 21.9zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>
    <span>Chat WhatsApp</span>
  </a>`;
}

function renderSocial(){
  const at = s => s.replace(/^@/, "");
  const list = [
    SITE.instagram && { n:"Instagram", u:`https://instagram.com/${at(SITE.instagram)}`, h:`@${at(SITE.instagram)}` },
    SITE.tiktok && { n:"TikTok", u:`https://www.tiktok.com/@${at(SITE.tiktok)}`, h:`@${at(SITE.tiktok)}` },
    SITE.threads && { n:"Threads", u:`https://www.threads.com/@${at(SITE.threads)}`, h:`@${at(SITE.threads)}` },
    SITE.facebook && { n:"Facebook", u:/^https?:/.test(SITE.facebook) ? SITE.facebook : `https://facebook.com/${SITE.facebook}`, h:"Mulintrip" }
  ].filter(Boolean);
  if (!list.length) return "";
  const share = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';
  return `<div class="sc-float" id="scFloat">
    <div class="sc-menu">${list.map(x => `<a href="${x.u}" target="_blank" rel="noopener"><span>${x.n}<small>${x.h}</small></span></a>`).join("")}</div>
    <button type="button" class="sc-btn" id="scBtn" aria-expanded="false" aria-label="Sosial media ${SITE.name}">${share}<span>Sosial Media</span></button>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const active = document.body.dataset.page;
  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  if (h) h.outerHTML = renderHeader(active);
  if (f) f.outerHTML = renderFooter();
  document.body.insertAdjacentHTML("beforeend", renderSocial());

  const sc = document.getElementById("scFloat"), scBtn = document.getElementById("scBtn");
  if (sc && scBtn) {
    scBtn.addEventListener("click", e => { e.stopPropagation(); const o = sc.classList.toggle("open"); scBtn.setAttribute("aria-expanded", o); });
    document.addEventListener("click", e => { if (!sc.contains(e.target)) { sc.classList.remove("open"); scBtn.setAttribute("aria-expanded", "false"); } });
  }

  document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });

  const toggle = document.getElementById("menuToggle"), menu = document.getElementById("menu");
  if (toggle && menu) toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open"); toggle.setAttribute("aria-expanded", open);
  });
});
