import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LineChart,
  BarChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Target,
  TrendingUp,
  CheckCircle,
  Filter,
  ArrowLeft,
} from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BatikPattern } from "@/components/batik-pattern";
import { Link } from "@inertiajs/react";

// Types for IKU data
interface IKUIndicator {
  id: string;
  name: string;
  objective: string;
  objectiveNumber: string;
  realizationValues: number[];
  targetValues: number[];
  realizationYears: number[];
  targetYears: number[];
  unit?: string;
}

interface IKUData {
  vision: string;
  missions: {
    id: string;
    title: string;
    description: string;
    objectives: {
      id: string;
      number: string;
      title: string;
      description: string;
      indicators: IKUIndicator[];
    }[];
  }[];
}

export default function IKUDaerahPage() {
  const [showTarget, setShowTarget] = useState(true);
  const [chartType, setChartType] = useState("line");
  const [selectedMission, setSelectedMission] = useState("1");
  const [mounted, setMounted] = useState(false);

  // Mock data based on the image with all 5 missions
  const [ikuData, setIkuData] = useState<IKUData>({
    vision: "Lebong Maju, Berkeadilan dan Berdaya Saing Berwawasan Lingkungan",
    missions: [
      {
        id: "1",
        title: "Misi 1",
        description:
          "Membangun birokrasi yang bersih, professional dan melayani",
        objectives: [
          {
            id: "1.1",
            number: "1.1",
            title:
              "Mewujudkan tata kelola pemerintahan yang bersih, profesional, transparan, dan berorientasi pada pelayanan publik yang efektif dan efisien",
            description:
              "Realizing clean, professional, transparent, and public service-oriented governance that is effective and efficient",
            indicators: [
              {
                id: "1.1.0",
                name: "Indeks Reformasi Birokrasi",
                objective: "1.1",
                objectiveNumber: "1.1",
                realizationValues: [51.57, 64.92, 66.88, 70],
                targetValues: [72, 74, 76, 78, 80],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
            ],
          },
          {
            id: "1.1.1",
            number: "1.1.1",
            title:
              "Terwujudnya tata kelola pemerintahan yang profesional, bersih dari KKN dan berbasis digital",
            description:
              "Realizing professional governance, free from corruption, collusion, and nepotism, and digitally-based",
            indicators: [
              {
                id: "1.1.1.1",
                name: "Indeks Persepsi Korupsi Daerah (IPKD)",
                objective: "1.1.1",
                objectiveNumber: "1.1.1",
                realizationValues: [71, 78, 63.09, 63.09],
                targetValues: [73, 74, 75, 76, 77],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
              {
                id: "1.1.1.2",
                name: "Nilai Kepatuhan Penyelenggaraan Pelayanan Publik",
                objective: "1.1.1",
                objectiveNumber: "1.1.1",
                realizationValues: [84.23, 92, 93.76, 93.76],
                targetValues: [94.5, 95, 95.5, 96, 96.5],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Score",
              },
            ],
          },
          {
            id: "1.1.2",
            number: "1.1.2",
            title:
              "Terwujudnya keterbukaan, akuntabilitas dan transparansi informasi penyelenggaraan pemerintahan dan pembangunan",
            description:
              "Realizing openness, accountability, and transparency of information in government and development administration",
            indicators: [
              {
                id: "1.1.2.1",
                name: "Nilai SAKIP Daerah",
                objective: "1.1.2",
                objectiveNumber: "1.1.2",
                realizationValues: [61.6, 62.58, 63.33, 66],
                targetValues: [72, 72, 73, 74, 75],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Score",
              },
              {
                id: "1.1.2.2",
                name: "Opini atas Laporan Keuangan Pemerintah Daerah",
                objective: "1.1.2",
                objectiveNumber: "1.1.2",
                realizationValues: [1, 1, 0, 1],
                targetValues: [1, 1, 1, 1, 1],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Opinion",
              },
            ],
          },
          {
            id: "1.1.3",
            number: "1.1.3",
            title:
              "Meningkatnya kualitas aparatur pemerintah berbasis sistem merit",
            description:
              "Improving the quality of government apparatus based on a merit system",
            indicators: [
              {
                id: "1.1.3.1",
                name: "Indeks Sistem Merit ASN",
                objective: "1.1.3",
                objectiveNumber: "1.1.3",
                realizationValues: [75, 88, 0, 250],
                targetValues: [260, 270, 280, 290, 300],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
            ],
          },
        ],
      },
      {
        id: "2",
        title: "Misi 2",
        description:
          "Mewujudkan sumber daya manusia yang berkualitas, berdaya saing, serta berkarakter berdasarkan nilai-nilai agama dan budaya lokal",
        objectives: [
          {
            id: "2.1.1",
            number: "2.1.1",
            title:
              "Terwujudnya pemerataan pendidikan yang unggul dan berkualitas",
            description:
              "Achieving equitable and quality education",
            indicators: [
              {
                id: "2.1.1.1",
                name: "Indeks Pembangunan Manusia (IPM)",
                objective: "2.1.1",
                objectiveNumber: "2.1.1",
                realizationValues: [72.35, 73.5, 74.8, 75.5],
                targetValues: [76, 76.5, 77, 77.5, 76.43],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
              {
                id: "2.1.1.2",
                name: "Harapan Lama Sekolah",
                objective: "2.1.1",
                objectiveNumber: "2.1.1",
                realizationValues: [12.5, 12.8, 13.1, 13.4],
                targetValues: [13.7, 14, 14.3, 14.5, 14.8],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Tahun",
              },
              {
                id: "2.1.1.3",
                name: "Angka Partisipasi Sekolah",
                objective: "2.1.1",
                objectiveNumber: "2.1.1",
                realizationValues: [95.2, 95.5, 95.8, 96.1],
                targetValues: [96.5, 97, 97.3, 97.6, 98],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
            ],
          },
          {
            id: "2.1.2",
            number: "2.1.2",
            title:
              "Meningkatnya kualitas kehidupan beragama yang harmonis",
            description:
              "Improving the quality of harmonious religious life",
            indicators: [
              {
                id: "2.1.2.1",
                name: "Indeks Kerukunan Umat Beragama (IKUB)",
                objective: "2.1.2",
                objectiveNumber: "2.1.2",
                realizationValues: [75, 76, 77, 78],
                targetValues: [79, 80, 81, 82, 83],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
            ],
          },
          {
            id: "2.1.3",
            number: "2.1.3",
            title:
              "Meningkatnya pengembangan potensi seni budaya, kepemudaan dan olahraga",
            description:
              "Increasing the development of cultural arts, youth, and sports potential",
            indicators: [
              {
                id: "2.1.3.1",
                name: "Indeks Pembangunan Kebudayaan (IPK)",
                objective: "2.1.3",
                objectiveNumber: "2.1.3",
                realizationValues: [65, 67, 69, 71],
                targetValues: [73, 75, 77, 79, 81],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
            ],
          },
        ],
      },
      {
        id: "3",
        title: "Misi 3",
        description:
          "Memperkuat ekonomi kerakyatan berdasarkan potensi lokal yang berorientasi pada partisipasi, efisiensi dan keunggulan bersaing",
        objectives: [
          {
            id: "3.1",
            number: "3.1",
            title:
              "Meningkatkan ekonomi kerakyatan berbasis potensi lokal dengan pemberdayaan masyarakat, penguatan infrastruktur, dan peningkatan daya saing produk lokal",
            description:
              "Strengthening the local potential-based people's economy through community empowerment, infrastructure strengthening, and increasing local product competitiveness",
            indicators: [
              {
                id: "3.1.1",
                name: "Pertumbuhan Ekonomi",
                objective: "3.1",
                objectiveNumber: "3.1",
                realizationValues: [2.98, 3.2, 3.5, 3.8],
                targetValues: [4.2, 4.5, 4.7, 4.9, 5.3],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
              {
                id: "3.1.1.2",
                name: "Persentase pertumbuhan sektor unggulan terhadap PDRB",
                objective: "3.1",
                objectiveNumber: "3.1",
                realizationValues: [45, 47, 49, 51],
                targetValues: [53, 55, 57, 59, 61],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
            ],
          },
          {
            id: "3.1.2",
            number: "3.1.2",
            title: "Berkurangnya Ketimpangan antar Wilayah",
            description: "Reducing regional disparities",
            indicators: [
              {
                id: "3.1.2.1",
                name: "Tingkat Pengangguran Terbuka (TPT)",
                objective: "3.1.2",
                objectiveNumber: "3.1.2",
                realizationValues: [5.2, 5.0, 4.8, 4.6],
                targetValues: [4.4, 4.2, 4.0, 3.8, 3.6],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
              {
                id: "3.1.2.2",
                name: "Rasio Gini",
                objective: "3.1.2",
                objectiveNumber: "3.1.2",
                realizationValues: [0.38, 0.37, 0.36, 0.35],
                targetValues: [0.34, 0.33, 0.32, 0.31, 0.30],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Ratio",
              },
            ],
          },
          {
            id: "3.1.3",
            number: "3.1.3",
            title: "Meningkatnya Nilai Investasi Daerah",
            description: "Increasing regional investment value",
            indicators: [
              {
                id: "3.1.3.1",
                name: "Nilai Investasi",
                objective: "3.1.3",
                objectiveNumber: "3.1.3",
                realizationValues: [0, 450, 500, 550],
                targetValues: [600, 625, 650, 675, 700],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Milyar Rupiah",
              },
            ],
          },
        ],
      },
      {
        id: "4",
        title: "Misi 4",
        description: "Meningkatkan kesejahteraan sosial dan pemberdayaan Masyarakat",
        objectives: [
          {
            id: "4.1",
            number: "4.1",
            title: "Meningkatnya Kualitas Kesejahteraan Masyarakat",
            description: "Improving community welfare",
            indicators: [
              {
                id: "4.1.1",
                name: "Angka Kemiskinan",
                objective: "4.1",
                objectiveNumber: "4.1",
                realizationValues: [12.03, 11.5, 10.5, 10],
                targetValues: [9.5, 9, 8.5, 8, 9],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
              {
                id: "4.1.1.2",
                name: "Pendapatan per kapita",
                objective: "4.1",
                objectiveNumber: "4.1",
                realizationValues: [18, 19, 20, 21],
                targetValues: [22, 23, 24, 25, 26],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Juta Rupiah",
              },
              {
                id: "4.1.1.3",
                name: "Prevalansi stunting",
                objective: "4.1",
                objectiveNumber: "4.1",
                realizationValues: [25, 23, 21, 19],
                targetValues: [17, 15, 13, 11, 9],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
              {
                id: "4.1.1.4",
                name: "Usia Harapan Hidup (UHH)",
                objective: "4.1",
                objectiveNumber: "4.1",
                realizationValues: [68, 68.5, 69, 69.5],
                targetValues: [70, 70.5, 71, 71.5, 72],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Tahun",
              },
            ],
          },
          {
            id: "4.1.2",
            number: "4.1.2",
            title:
              "Terwujudnya Layanan Kesehatan yang Berkualitas dan inklusif",
            description:
              "Realizing quality and inclusive health services",
            indicators: [
              {
                id: "4.1.2.1",
                name: "Cakupan kepesertaan Jaminan Sosial Ketenagakerjaan Kabupaten",
                objective: "4.1.2",
                objectiveNumber: "4.1.2",
                realizationValues: [45, 50, 55, 60],
                targetValues: [65, 70, 75, 80, 85],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
              {
                id: "4.1.2.2",
                name: "Cakupan kepersertaan Jaminan Kesehatan",
                objective: "4.1.2",
                objectiveNumber: "4.1.2",
                realizationValues: [85, 87, 89, 91],
                targetValues: [93, 95, 96, 97, 98],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
            ],
          },
          {
            id: "4.1.3",
            number: "4.1.3",
            title: "Terwujudnya Pelayanan Perlindungan Sosial",
            description: "Realizing social protection services",
            indicators: [
              {
                id: "4.1.3.1",
                name: "Cakupan Program Perlindungan Sosial",
                objective: "4.1.3",
                objectiveNumber: "4.1.3",
                realizationValues: [60, 65, 70, 75],
                targetValues: [80, 85, 88, 90, 92],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
            ],
          },
          {
            id: "4.1.4",
            number: "4.1.4",
            title:
              "Terwujudnya Perlindungan dan pemberdayaan Perempuan dan Anak",
            description:
              "Realizing protection and empowerment of women and children",
            indicators: [
              {
                id: "4.1.4.1",
                name: "Indeks Pemenuhan Hak Anak (IPHA)",
                objective: "4.1.4",
                objectiveNumber: "4.1.4",
                realizationValues: [70, 72, 74, 76],
                targetValues: [78, 80, 82, 84, 86],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
            ],
          },
          {
            id: "4.1.5",
            number: "4.1.5",
            title:
              "Terwujudnya Kualitas Hidup Keluarga dan pemberdayaan gender (iBangga)",
            description:
              "Realizing quality family life and gender empowerment (iBangga)",
            indicators: [
              {
                id: "4.1.5.1",
                name: "Indeks Pembangunan Keluarga (iBangga)",
                objective: "4.1.5",
                objectiveNumber: "4.1.5",
                realizationValues: [65, 67, 69, 71],
                targetValues: [73, 75, 77, 79, 81],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
            ],
          },
        ],
      },
      {
        id: "5",
        title: "Misi 5",
        description:
          "Mempercepat pertumbuhan dan pemerataan pembangunan infrastruktur yang berkelanjutan dan berwawasan lingkungan",
        objectives: [
          {
            id: "5.1",
            number: "5.1",
            title:
              "Mempercepat pertumbuhan dan pemerataan Pembangunan infrastruktur yang berkelanjutan dan berwawasan lingkungan",
            description:
              "Accelerating sustainable and environmentally sound infrastructure development and equity",
            indicators: [
              {
                id: "5.1.0",
                name: "Indeks Pembangunan Infrastruktur (IPI)",
                objective: "5.1",
                objectiveNumber: "5.1",
                realizationValues: [65, 67, 69, 71],
                targetValues: [73, 75, 77, 79, 81],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
            ],
          },
          {
            id: "5.1.1",
            number: "5.1.1",
            title:
              "Meningkatnya Kuantitas dan Kualitas Pembangunan Jalan dan Jembatan",
            description:
              "Increasing the quantity and quality of road and bridge construction",
            indicators: [
              {
                id: "5.1.1.1",
                name: "Tingkat Kemantapan Jalan Kabupaten/Kota",
                objective: "5.1.1",
                objectiveNumber: "5.1.1",
                realizationValues: [75, 77, 79, 81],
                targetValues: [83, 85, 87, 88, 90],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
              {
                id: "5.1.1.2",
                name: "Persentase Kelengkapan Jalan Yang Telah Terpasang Terhadap Kondisi Ideal",
                objective: "5.1.1",
                objectiveNumber: "5.1.1",
                realizationValues: [60, 65, 70, 75],
                targetValues: [80, 85, 88, 90, 92],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
            ],
          },
          {
            id: "5.1.2",
            number: "5.1.2",
            title:
              "Terwujudnya pembangunan dan perbaikan Infrastruktur Irigasi dan Drainase",
            description:
              "Realizing irrigation and drainage infrastructure development and improvement",
            indicators: [
              {
                id: "5.1.2.1",
                name: "Persentase Kondisi irigasi kewenangan kab/kota",
                objective: "5.1.2",
                objectiveNumber: "5.1.2",
                realizationValues: [70, 73, 76, 79],
                targetValues: [82, 85, 87, 89, 91],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
              {
                id: "5.1.2.2",
                name: "Persentase Cakupan Drainase dalam Kondisi baik",
                objective: "5.1.2",
                objectiveNumber: "5.1.2",
                realizationValues: [65, 68, 71, 74],
                targetValues: [77, 80, 83, 85, 87],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
            ],
          },
          {
            id: "5.1.3",
            number: "5.1.3",
            title:
              "Meningkatnya Pemenuhan Kebutuhan Infrastuktur Perhubungan",
            description:
              "Increasing the fulfillment of transportation infrastructure needs",
            indicators: [
              {
                id: "5.1.3.1",
                name: "Indeks Aksesibilitas Transportasi",
                objective: "5.1.3",
                objectiveNumber: "5.1.3",
                realizationValues: [60, 63, 66, 69],
                targetValues: [72, 75, 78, 80, 82],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
            ],
          },
          {
            id: "5.1.4",
            number: "5.1.4",
            title:
              "Terwujudnya peyediaan dan perbaikan Pengadaan Air Bersih dan Air Minum yang Layak bagi Masyarakat",
            description:
              "Realizing the provision and improvement of clean water and decent drinking water for the community",
            indicators: [
              {
                id: "5.1.4.1",
                name: "Persentase rumah tangga yang memiliki akses air minum layak",
                objective: "5.1.4",
                objectiveNumber: "5.1.4",
                realizationValues: [75, 78, 81, 84],
                targetValues: [87, 90, 92, 94, 96],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
            ],
          },
          {
            id: "5.1.5",
            number: "5.1.5",
            title:
              "Terwujudnya peyediaan dan perbaikan Hunian denagn Akses sanitasi Layak",
            description:
              "Realizing the provision and improvement of housing with decent sanitation access",
            indicators: [
              {
                id: "5.1.5.1",
                name: "Persentase rumah tangga yang menempati hunian dengan akses sanitasi layak",
                objective: "5.1.5",
                objectiveNumber: "5.1.5",
                realizationValues: [70, 73, 76, 79],
                targetValues: [82, 85, 88, 90, 92],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
            ],
          },
          {
            id: "5.1.6",
            number: "5.1.6",
            title: "Terwujudnya Masyarakat Tangguh Bencana",
            description: "Realizing a disaster-resilient society",
            indicators: [
              {
                id: "5.1.6.1",
                name: "Indeks Risiko Bencana",
                objective: "5.1.6",
                objectiveNumber: "5.1.6",
                realizationValues: [113.09, 105, 95, 85],
                targetValues: [75, 72, 70, 70, 70],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "Index",
              },
            ],
          },
          {
            id: "5.1.7",
            number: "5.1.7",
            title:
              "Terwujudnya lingkungan hidup yang berkualitas dan berketahanan iklim",
            description:
              "Realizing a quality and climate-resilient living environment",
            indicators: [
              {
                id: "5.1.7.1",
                name: "Penurunan Intensitas Emisi GRK",
                objective: "5.1.7",
                objectiveNumber: "5.1.7",
                realizationValues: [100, 98, 96, 94],
                targetValues: [92, 90, 88, 86, 84],
                realizationYears: [2022, 2023, 2024, 2025],
                targetYears: [2026, 2027, 2028, 2029, 2030],
                unit: "%",
              },
            ],
          },
        ],
      },
    ],
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Get current mission data
  const currentMission = ikuData.missions.find((m) => m.id === selectedMission);
  const allIndicators =
    currentMission?.objectives.flatMap((obj) => obj.indicators) || [];

  // Prepare chart data
  const chartData = (() => {
    const allYears = [
      ...new Set([
        ...(allIndicators[0]?.realizationYears || []),
        ...(allIndicators[0]?.targetYears || []),
      ]),
    ].sort();

    return allYears.map((year) => {
      const dataPoint: any = { year };

      allIndicators.forEach((indicator) => {
        const realizationIndex = indicator.realizationYears.indexOf(year);
        const targetIndex = indicator.targetYears.indexOf(year);

        if (realizationIndex !== -1) {
          dataPoint[`${indicator.name}_realization`] =
            indicator.realizationValues[realizationIndex];
        }
        if (targetIndex !== -1) {
          dataPoint[`${indicator.name}_target`] =
            indicator.targetValues[targetIndex];
        }
      });

      return dataPoint;
    });
  })();

  // Color palette for charts
  const getColorPalette = (count: number) => {
    const baseColors = [
      "#f97316", // Orange (primary)
      "#3b82f6", // Blue
      "#10b981", // Emerald
      "#f59e0b", // Amber
      "#ef4444", // Red
      "#8b5cf6", // Violet
      "#06b6d4", // Cyan
      "#84cc16", // Lime
      "#f43f5e", // Rose
      "#6366f1", // Indigo
    ];
    return baseColors.slice(0, Math.max(1, count));
  };

  const colors = getColorPalette(allIndicators.length);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 text-white overflow-hidden">
          <BatikPattern className="text-orange-300" opacity={0.06} />

          <div className="relative z-10 container px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-6"
            >
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                IKU Daerah
              </h1>
              <p className="text-orange-100 md:text-xl max-w-3xl mx-auto">
                Indikator Kinerja Utama Kabupaten Lebong - Target dan Realisasi
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-muted/30">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row gap-4 items-center justify-between"
            >
              {/* Mission Filter */}
              <Select
                value={selectedMission}
                onValueChange={setSelectedMission}
              >
                <SelectTrigger className="w-[200px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Pilih Misi" />
                </SelectTrigger>
                <SelectContent>
                  {ikuData.missions.map((mission) => (
                    <SelectItem key={mission.id} value={mission.id}>
                      {mission.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center space-x-2">
                {/* Chart Type */}
                <Select value={chartType} onValueChange={setChartType}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Jenis Grafik" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="line">Grafik Garis</SelectItem>
                    <SelectItem value="bar">Grafik Batang</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Vision Card */}
        <section className="py-8">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-900 dark:text-blue-100">
                    <Target className="h-5 w-5" />
                    Visi Kabupaten Lebong
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-medium text-blue-800 dark:text-blue-200 leading-relaxed">
                    {ikuData.vision}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Selected Mission Card */}
        <section className="py-8">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            {currentMission && (
              <motion.div
                key={selectedMission}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      {currentMission.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {currentMission.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {currentMission.objectives.map((objective, objIndex) => (
                        <div key={objective.id} className="space-y-4">
                          <div className="bg-muted/50 p-4 rounded-lg">
                            <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                              {objective.number}
                            </h4>
                            <p className="font-medium mb-2">
                              {objective.title}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {objective.description}
                            </p>
                          </div>

                          {objective.indicators.map((indicator, indIndex) => (
                            <div key={indicator.id} className="ml-4 space-y-2">
                              <div className="flex items-center justify-between">
                                <h5 className="font-medium text-sm">
                                  {indicator.name}
                                  {indicator.unit && (
                                    <span className="text-muted-foreground ml-2">
                                      ({indicator.unit})
                                    </span>
                                  )}
                                </h5>
                                <div className="flex items-center gap-2 text-xs">
                                  <div className="flex items-center gap-1">
                                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                                    <span>Target</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                    <span>Realisasi</span>
                                  </div>
                                </div>
                              </div>

                              {/* Mini chart for this indicator */}
                              <div className="h-32 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                  {chartType === "line" ? (
                                    <LineChart
                                      data={[
                                        ...indicator.realizationYears.map(
                                          (year, i) => ({
                                            year,
                                            realization:
                                              indicator.realizationValues[i],
                                          })
                                        ),
                                        ...indicator.targetYears.map(
                                          (year, i) => ({
                                            year,
                                            target: indicator.targetValues[i],
                                          })
                                        ),
                                      ]}
                                    >
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="year" />
                                      <YAxis />
                                      <Tooltip />
                                      <Line
                                        type="monotone"
                                        dataKey="target"
                                        stroke="#f97316"
                                        strokeWidth={2}
                                        dot={{ r: 3 }}
                                      />
                                      <Line
                                        type="monotone"
                                        dataKey="realization"
                                        stroke="#3b82f6"
                                        strokeWidth={2}
                                        dot={{ r: 3 }}
                                      />
                                    </LineChart>
                                  ) : (
                                    <BarChart
                                      data={[
                                        ...indicator.realizationYears.map(
                                          (year, i) => ({
                                            year,
                                            realization:
                                              indicator.realizationValues[i],
                                          })
                                        ),
                                        ...indicator.targetYears.map(
                                          (year, i) => ({
                                            year,
                                            target: indicator.targetValues[i],
                                          })
                                        ),
                                      ]}
                                    >
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="year" />
                                      <YAxis />
                                      <Tooltip />
                                      <Bar
                                        dataKey="target"
                                        fill="#f97316"
                                        radius={2}
                                      />
                                      <Bar
                                        dataKey="realization"
                                        fill="#3b82f6"
                                        radius={2}
                                      />
                                    </BarChart>
                                  )}
                                </ResponsiveContainer>
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </section>

        {/* Summary Chart */}
        {allIndicators.length > 0 && (
          <section className="py-8">
            <div className="container px-4 md:px-6 max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Grafik Ringkasan {currentMission?.title}
                    </CardTitle>
                    <CardDescription>
                      Menampilkan semua indikator dalam satu grafik -{" "}
                      {showTarget ? "Target" : "Realisasi"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[500px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        {chartType === "line" ? (
                          <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="year" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            {allIndicators.map((indicator, index) => (
                              <Line
                                key={indicator.id}
                                type="monotone"
                                dataKey={
                                  showTarget
                                    ? `${indicator.name}_target`
                                    : `${indicator.name}_realization`
                                }
                                name={indicator.name}
                                stroke={colors[index % colors.length]}
                                strokeWidth={2}
                                dot={{ r: 4 }}
                              />
                            ))}
                          </LineChart>
                        ) : (
                          <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="year" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            {allIndicators.map((indicator, index) => (
                              <Bar
                                key={indicator.id}
                                dataKey={
                                  showTarget
                                    ? `${indicator.name}_target`
                                    : `${indicator.name}_realization`
                                }
                                name={indicator.name}
                                fill={colors[index % colors.length]}
                                radius={4}
                              />
                            ))}
                          </BarChart>
                        )}
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </section>
        )}

        {/* Back to Home */}
        <section className="py-8 bg-muted/30">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto text-center">
            <Link href="/">
              <Button
                variant="outline"
                className="inline-flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
