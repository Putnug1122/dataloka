// Type definitions for chart data
export type ChartData = {
  year: number;
  angka_kemiskinan?: number;
  TPT?: number;
  TPAK?: number;
  laju_pdrb?: number;
  pertanian_pdrb?: number;
  gini_ratio?: number;
  IPM_lama?: number;
  IPM_baru?: number;
  UHH_lama?: number;
  UHH_baru?: number;
  RLS?: number;
  HLS?: number;
  pengeluaran_perkapita?: number;
  laju_pertumbuhan_sektor_pertanian?: number;
  pdrb_perkapita?: number;
  [key: string]: any;
};

// Data labels for display
export const dataLabels: Record<string, string> = {
  angka_kemiskinan: "Angka Kemiskinan",
  TPT: "Tingkat Pengangguran Terbuka",
  TPAK: "Tingkat Partisipasi Angkatan Kerja",
  laju_pdrb: "Laju PDRB",
  pertanian_pdrb: "Distribusi Pertanian Terhadap PDRB",
  gini_ratio: "Rasio Gini",
  IPM_lama: "IPM (Metode Lama)",
  IPM_baru: "IPM (Metode Baru)",
  pengeluaran_perkapita: "Pengeluaran Riil per Kapita yang Disesuaikan",
  UHH_lama: "Umur Harapan Hidup (Metode Lama)",
  UHH_baru: "Umur Harapan Hidup (Metode Baru)",
  RLS: "Rata-rata Lama Sekolah",
  HLS: "Harapan Lama Sekolah",
  laju_pertumbuhan_sektor_pertanian: "Laju Pertumbuhan Sektor Pertanian",
  pdrb_perkapita: "PDRB Per Kapita",
};

// Indicator groups
export const indicatorGroups = {
  PDRB: {
    title: "PDRB",
    description:
      "Produk Domestik Regional Bruto (PDRB) adalah total nilai tambah yang dihasilkan oleh semua kegiatan ekonomi pada suatu daerah.",
    indicators: [
      "laju_pdrb",
      "pertanian_pdrb",
      "laju_pertumbuhan_sektor_pertanian",
      "pdrb_perkapita",
    ],
    subDescriptions: {
      laju_pdrb:
        "Laju pertumbuhan PDRB menunjukkan perkembangan agregat pendapatan yang dihasilkan oleh seluruh kegiatan ekonomi.",
      pertanian_pdrb:
        "Pertanian merupakan lapangan usaha utama di Kabupaten Lebong, dimana pertanian menyumbang 43% dari total PDRB di Kabupaten Lebong.",
      laju_pertumbuhan_sektor_pertanian:
        "Laju pertumbuhan sektor pertanian adalah laju pertumbuhan produksi pertanian dalam suatu periode tertentu.",
      pdrb_perkapita:
        "Total produksi nilai ekonomi di kabupaten Lebong dibagi dengan jumlah penduduk tahun berjalan",
    },
    formulas: {
      laju_pdrb: {
        formula: "\\frac{PDRB_{t} - PDRB_{t-1}}{PDRB_{t-1}} \\times 100\\%",
        formulaDescription: `
        <ul>
          <li><strong>PDRB<sub>t</sub></strong>: PDRB tahun berjalan</li>
          <li><strong>PDRB<sub>t-1</sub></strong>: PDRB tahun sebelumnya</li>
        </ul>
        `,
      },
      pertanian_pdrb: {
        formula: `\\text{Distribusi PDRB} = \\frac{PDRB_i}{\\sum PDRB} \\times 100\\%`,
        formulaDescription: `
          <ul>
            <li><strong>PDB<sub>i</sub></strong>: Nominal PDB atas dasar harga berlaku sektor ke-i</li>
            <li><strong>PDRB<sub>i</sub></strong>: Nominal PDRB atas dasar harga berlaku sektor ke-i</li>
          </ul>
        `,
      },
      laju_pertumbuhan_sektor_pertanian: {
        formula: "",
        formulaDescription: "",
      },
      pdrb_perkapita: {
        formula: "\\frac{PDRB_{Total}}{\\sum Penduduk}",
        formulaDescription: "PDRB total dibagi jumlah penduduk.",
      },
    },
  },
  Kemiskinan: {
    title: "Kemiskinan",
    description:
      "Ketidakmampuan dari sisi ekonomi untuk memenuhi kebutuhan dasar makanan dan bukan makanan, yang diukur berdasarkan garis kemiskinan.",
    indicators: ["angka_kemiskinan", "gini_ratio"],
    subDescriptions: {
      angka_kemiskinan:
        "Penduduk dikategorikan miskin apabila memiliki rata-rata pengeluaran per kapita per bulan di bawah garis kemiskinan.",
      gini_ratio:
        "Gini Ratio (Koefisien Gini) adalah sebuah ukuran statistik yang digunakan untuk mengukur tingkat ketimpangan distribusi pendapatan atau kekayaan dalam suatu negara atau wilayah.",
    },
    formulas: {
      angka_kemiskinan: {
        formula: `P_0 = \\frac{1}{n} \\sum_{i=1}^{q} \\left( \\frac{z - y_i}{z} \\right)^0`,
        formulaDescription: `
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>P<sub>0</sub></strong>: Headcount Index atau persentase penduduk miskin</li>
          <li><strong>z</strong>: Garis Kemiskinan</li>
          <li><strong>y<sub>i</sub></strong>: Pengeluaran per kapita penduduk ke-i yang berada di bawah garis kemiskinan (y<sub>i</sub> &lt; z)</li>
          <li><strong>q</strong>: Jumlah penduduk miskin</li>
          <li><strong>n</strong>: Jumlah penduduk</li>
        </ul>
      `,
      },
      gini_ratio: {
        formula: `GR = 1 - \\sum_{i=1}^{t} f(p)_i \\times \\left(F(c)_i + F(c)_{i-1}\\right)`,
        formulaDescription: `
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>GR</strong>: Koefisien Gini</li>
          <li><strong>fpi</strong>: Frekuensi penduduk dalam kelas pengeluaran ke-i</li>
          <li><strong>Fci</strong>: Frekuensi kumulatif dari total pengeluaran dalam kelas pengeluaran ke-i</li>
          <li><strong>Fc<sub>i-1</sub></strong>: Frekuensi kumulatif dari total pengeluaran dalam kelas pengeluaran ke-(i-1)</li>
        </ul>
      `,
      },
    },
  },
  Ketenagakerjaan: {
    title: "Ketenagakerjaan",
    description:
      "Indikator yang menunjukkan kondisi ketenagakerjaan di suatu wilayah.",
    indicators: ["TPAK", "TPT"],
    subDescriptions: {
      TPAK: "Tingkat Partisipasi Angkatan Kerja (TPAK) adalah persentase jumlah angkatan kerja terhadap jumlah penduduk usia kerja (biasanya usia 15 tahun ke atas).",
      TPT: "Tingkat Pengangguran Terbuka (TPT) adalah indikator yang menunjukkan persentase angkatan kerja yang tidak bekerja namun sedang aktif mencari pekerjaan atau sedang mempersiapkan usaha.",
    },
    formulas: {
      TPAK: {
        formula: `TPAK = \\frac{AK}{P_{15+}} \\times 100`,
        formulaDescription: `
          <ul>
            <li><strong>AK</strong>: Jumlah angkatan kerja (bekerja dan menganggur)</li>
            <li><strong>P<sub>15+</sub></strong>: Jumlah penduduk usia 15 tahun ke atas</li>
          </ul>
        `,
      },
      TPT: {
        formula:
          "\\frac{Jumlah Pengangguran}{Jumlah Angkatan Kerja} \\times 100\\%",
        formulaDescription: "",
      },
    },
  },
  IPM: {
    title: "IPM",
    description:
      "Indeks Pembangunan Manusia adalah indeks komposit yang digunakan untuk mengukur tingkat pembangunan manusia berdasarkan tiga dimensi utama.",
    indicators: [
      "IPM_lama",
      "IPM_baru",
      "UHH_lama",
      "UHH_baru",
      "RLS",
      "HLS",
      "pengeluaran_perkapita",
    ],
    subDescriptions: {
      IPM_lama:
        "Indeks Pembangunan Manusia dengan metode lama yang digunakan sejak tahun 2000.",
      IPM_baru:
        "Metode baru IPM menggunakan perhitungan UHH hasil dari pendataan Long Form Sensus Penduduk 2020 (SP2020-LF)",
      UHH_lama:
        "Mengukur berapa tahun bayi yang baru lahir diharapkan dapat hidup jika pola mortalitas saat ini terus berlaku. Menggunakan perhitungan hasil SP-2010",
      UHH_baru:
        "Mengukur berapa tahun bayi yang baru lahir diharapkan dapat hidup jika pola mortalitas saat ini terus berlaku. Menggunakan perhitungan hasil SP-2020",
      RLS: "Jumlah tahun rata-rata yang telah dijalani oleh penduduk usia 25 tahun ke atas dalam pendidikan formal.",
      HLS: "Perkiraan jumlah tahun sekolah yang akan ditempuh anak usia 7 tahun ke depan.",
      pengeluaran_perkapita:
        "Menggambarkan kemampuan masyarakat dalam memenuhi kebutuhan hidup (makan, pakaian, perumahan, dan lainnya).",
    },
    formulas: {
      IPM_baru: {
        formula: `IPM_j = \\frac{1}{3} \\sum_{i} \\text{Indeks } X_{(i,j)}`,
        formulaDescription: `
          <p><strong>Indeks&nbsp;X<sub>(i,j)</sub></strong>: Indeks komponen ke-i untuk wilayah ke-j</p>
        `,
      },
      IPM_lama: {
        formula: `IPM_j = \\frac{1}{3} \\sum_{i} \\text{Indeks } X_{(i,j)}`,
        formulaDescription: `
          <p><strong>Indeks&nbsp;X<sub>(i,j)</sub></strong>: Indeks komponen ke-i untuk wilayah ke-j</p>
        `,
      },
      UHH_lama: {
        formula: "",
        formulaDescription: "",
      },
      UHH_baru: {
        formula: "",
        formulaDescription: "",
      },
      RLS: {
        formula: "",
        formulaDescription: "",
      },
      HLS: {
        formula: "",
        formulaDescription: "",
      },
      pengeluaran_perkapita: {
        formula: "",
        formulaDescription: "",
      },
    },
  },
};
