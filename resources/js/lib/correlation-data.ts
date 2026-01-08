// Data korelasi berdasarkan analisis yang diberikan
export const correlationData = {
  relationships: [
    {
      variable1: "Kemiskinan",
      variable2: "PDRB",
      correlation: "Negatif",
      description:
        "Secara umum, semakin tinggi PDRB suatu daerah—yang mencerminkan tingginya aktivitas ekonomi—semakin besar pula potensi penurunan tingkat kemiskinan. Hal ini disebabkan oleh peningkatan ketersediaan lapangan kerja, meningkatnya pendapatan masyarakat, serta membaiknya akses terhadap layanan publik seperti kesehatan dan pendidikan. Namun demikian, dampak ini lebih nyata apabila PDRB ditopang oleh sektor-sektor padat karya, seperti pertanian atau industri ringan, yang mampu menyerap tenaga kerja dalam jumlah besar, dibandingkan sektor padat modal seperti pertambangan.",
      strength: "Sedang",
      coefficient: -0.65,
    },
    {
      variable1: "PDRB",
      variable2: "Pengangguran",
      correlation: "Negatif",
      description:
        "Pertumbuhan PDRB pada umumnya berkontribusi terhadap penurunan tingkat pengangguran terbuka (TPT). Namun, pengaruh tersebut bergantung pada sektor penyumbang pertumbuhan. Sektor padat karya seperti pertanian lebih efektif menyerap tenaga kerja dibandingkan sektor padat modal. Di wilayah seperti Kabupaten Lebong, di mana pertanian menjadi sektor utama, pertumbuhan ekonomi di sektor ini akan mendorong penciptaan lapangan kerja dan menurunkan tingkat pengangguran.",
      strength: "Sedang",
      coefficient: -0.58,
    },
    {
      variable1: "PDRB",
      variable2: "IPM",
      correlation: "Positif",
      description:
        "Semakin tinggi PDRB per kapita suatu daerah, semakin besar potensi peningkatan Indeks Pembangunan Manusia (IPM). Daerah dengan ekonomi yang kuat umumnya memiliki kemampuan lebih baik dalam menyediakan layanan pendidikan dan kesehatan, serta meningkatkan daya beli masyarakat. Namun, tingginya PDRB tidak selalu sejalan dengan IPM yang tinggi, terutama jika pertumbuhan ekonomi terkonsentrasi pada sektor tertentu yang tidak menyerap banyak tenaga kerja, atau jika tidak terjadi pemerataan hasil pembangunan melalui investasi sosial di bidang pendidikan dan kesehatan.",
      strength: "Kuat",
      coefficient: 0.72,
    },
    {
      variable1: "Pengangguran",
      variable2: "Kemiskinan",
      correlation: "Positif",
      description:
        "Pengangguran berarti seseorang tidak memiliki penghasilan tetap. Tanpa pendapatan, individu atau keluarga mengalami kesulitan dalam memenuhi kebutuhan dasar seperti pangan, pendidikan, kesehatan, dan tempat tinggal. Hal ini menyebabkan peningkatan angka kemiskinan. Bahkan ketika seseorang memiliki pekerjaan, jika produktivitasnya sangat rendah, pendapatan yang diperoleh bisa tetap tidak mencukupi untuk keluar dari kondisi kemiskinan.",
      strength: "Kuat",
      coefficient: 0.68,
    },
    {
      variable1: "Pengangguran",
      variable2: "IPM",
      correlation: "Negatif",
      description:
        "Tingginya tingkat pengangguran berkorelasi dengan penurunan IPM. Masyarakat yang tidak memiliki pekerjaan cenderung memiliki pendapatan rendah, sehingga akses terhadap pendidikan dan layanan kesehatan menjadi terbatas. Kondisi ini menurunkan kualitas hidup secara keseluruhan dan berdampak negatif terhadap capaian IPM suatu daerah.",
      strength: "Sedang",
      coefficient: -0.55,
    },
    {
      variable1: "Kemiskinan",
      variable2: "IPM",
      correlation: "Negatif",
      description:
        "Rendahnya IPM dapat memperburuk kemiskinan. Ketika akses terhadap pendidikan dan layanan kesehatan terbatas, masyarakat kesulitan meningkatkan kualitas hidup dan memperoleh pekerjaan yang layak. Namun, dalam beberapa kasus, korelasi antara IPM dan kemiskinan dapat tidak terlihat jelas, terutama jika terdapat kesenjangan ekonomi yang tinggi, pembangunan yang tidak merata, atau perbedaan efektivitas program sosial antardaerah.",
      strength: "Kuat",
      coefficient: -0.74,
    },
  ],
};

// Fungsi untuk mendapatkan data korelasi berdasarkan dua variabel
export function getCorrelationData(var1: string, var2: string) {
  return correlationData.relationships.find(
    (rel) =>
      (rel.variable1.toLowerCase().includes(var1.toLowerCase()) &&
        rel.variable2.toLowerCase().includes(var2.toLowerCase())) ||
      (rel.variable2.toLowerCase().includes(var1.toLowerCase()) &&
        rel.variable1.toLowerCase().includes(var2.toLowerCase()))
  );
}

// Mapping variabel untuk analisis
export const variableMapping: Record<string, string> = {
  angka_kemiskinan: "Kemiskinan",
  laju_pdrb: "PDRB",
  pdrb_pertanian: "PDRB",
  TPT: "Pengangguran",
  IPM_baru: "IPM",
  IPM_lama: "IPM",
};
