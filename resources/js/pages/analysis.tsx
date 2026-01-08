import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import {
  Info,
  LightbulbIcon,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { dataLabels, type ChartData } from "@/lib/indicator-metadata";
import {
  correlationData,
  getCorrelationData,
  variableMapping,
} from "@/lib/correlation-data";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Header } from "@/components/header";

type ScatterDataPoint = {
  x: number;
  y: number;
  year: number;
};

type CorrelationInfo = {
  coefficient: number;
  strength: "Kuat" | "Sedang" | "Lemah";
  correlation: "Positif" | "Negatif" | "Tidak Ada";
  description: string;
};

type AvailableVariables = {
  [key: string]: string;
};

export default function AnalysisPage() {
  const [xMetric, setXMetric] = useState<string>("angka_kemiskinan");
  const [yMetric, setYMetric] = useState<string>("laju_pdrb");
  const [timeRange, setTimeRange] = useState<string>("all");
  const [mounted, setMounted] = useState<boolean>(false);
  const [transformedData, setTransformedData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await fetchEconomicData();
      setTransformedData(data);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter data berdasarkan rentang waktu
  const filteredData = useMemo(() => {
    if (timeRange === "all") return transformedData;
    const currentYear = new Date().getFullYear();
    const yearsToShow = Number.parseInt(timeRange);
    return transformedData.filter(
      (item) => item.year > currentYear - yearsToShow
    );
  }, [timeRange, transformedData]);

  // Persiapkan data scatter plot
  const scatterData = useMemo<ScatterDataPoint[]>(() => {
    return filteredData
      .filter((item) => {
        const xVal = item[xMetric as keyof typeof item];
        const yVal = item[yMetric as keyof typeof item];
        return xVal !== undefined && yVal !== undefined && xVal !== null && yVal !== null;
      })
      .map((item) => ({
        x: item[xMetric as keyof typeof item] as number,
        y: item[yMetric as keyof typeof item] as number,
        year: item.year,
      }));
  }, [filteredData, xMetric, yMetric]);

  // Dapatkan data korelasi dari tabel yang diberikan
  const correlationInfo = useMemo<CorrelationInfo | null>(() => {
    const var1Name =
      variableMapping[xMetric] || xMetric;
    const var2Name =
      variableMapping[yMetric] || yMetric;
    const data = getCorrelationData(var1Name, var2Name);
    return data as CorrelationInfo | null;
  }, [xMetric, yMetric]);

  // Variabel yang tersedia untuk analisis korelasi
  const availableVariables: AvailableVariables = {
    angka_kemiskinan: "Kemiskinan",
    laju_pdrb: "PDRB",
    pertanian_pdrb: "PDRB Pertanian",
    TPT: "Pengangguran",
    IPM_baru: "IPM",
  };

  if (!mounted || loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Memuat data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 mx-auto w-full">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">
            Analisis Data
          </h2>
          <div className="flex items-center gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Pilih rentang waktu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Tahun</SelectItem>
                <SelectItem value="3">3 Tahun Terakhir</SelectItem>
                <SelectItem value="5">5 Tahun Terakhir</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Tabs defaultValue="correlation" className="space-y-4">
          <TabsList className="w-full md:w-auto flex justify-start overflow-x-auto">
            <TabsTrigger value="correlation">Analisis Korelasi</TabsTrigger>
            <TabsTrigger value="trends">Analisis Tren</TabsTrigger>
            <TabsTrigger value="reference">Referensi Korelasi</TabsTrigger>
          </TabsList>
          <TabsContent value="correlation" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              {/* Left Sidebar - Variable Selection + Compact Metrics (25%) */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="md:col-span-1"
              >
                <div className="space-y-4">
                  {/* Variable Selection */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">Pilih Variabel</CardTitle>
                      <CardDescription className="text-sm">
                        Pilih dua metrik untuk menganalisis hubungannya
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <label
                            htmlFor="x-metric"
                            className="text-sm font-medium"
                          >
                            Metrik Sumbu X
                          </label>
                          <Select value={xMetric} onValueChange={setXMetric}>
                            <SelectTrigger id="x-metric" className="h-9">
                              <SelectValue placeholder="Pilih metrik X" />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.keys(availableVariables).map((key) => (
                                <SelectItem key={key} value={key}>
                                  {dataLabels[key] || availableVariables[key]}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="y-metric"
                            className="text-sm font-medium"
                          >
                            Metrik Sumbu Y
                          </label>
                          <Select value={yMetric} onValueChange={setYMetric}>
                            <SelectTrigger id="y-metric" className="h-9">
                              <SelectValue placeholder="Pilih metrik Y" />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.keys(availableVariables).map((key) => (
                                <SelectItem key={key} value={key}>
                                  {dataLabels[key] || availableVariables[key]}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        {!correlationInfo && (
                          <div className="pt-3 border-t">
                            <div className="p-2 bg-muted rounded-md text-xs">
                              <p>
                                Tidak ada data korelasi yang tersedia untuk
                                kombinasi variabel ini.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Compact Key Metrics */}
                  {correlationInfo && (
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">
                          Metrik Korelasi
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="space-y-3">
                          <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                            <div className="text-xl font-bold text-blue-700 mb-1">
                              {correlationInfo.coefficient.toFixed(3)}
                            </div>
                            <div className="text-xs font-medium text-blue-600">
                              Koefisien Korelasi
                            </div>
                          </div>

                          <div className="text-center p-3 bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg border border-amber-200">
                            <div className="text-lg font-bold text-amber-700 mb-1">
                              {correlationInfo.strength}
                            </div>
                            <div className="text-xs font-medium text-amber-600">
                              Kekuatan Hubungan
                            </div>
                          </div>

                          <div className="text-center p-3 bg-gradient-to-br from-red-50 to-red-100 rounded-lg border border-red-200">
                            <div className="text-lg font-bold text-red-700 mb-1">
                              {correlationInfo.correlation}
                            </div>
                            <div className="text-xs font-medium text-red-600">
                              Arah Hubungan
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </motion.div>

              {/* Center - Enhanced Scatter Plot (50%) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="md:col-span-2"
              >
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">
                      Grafik Scatter Korelasi
                    </CardTitle>
                    <CardDescription className="text-sm">
                      Hubungan antara{" "}
                      {dataLabels[xMetric] || xMetric} dan{" "}
                      {dataLabels[yMetric] || yMetric}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="h-[400px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <ScatterChart
                          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis
                            type="number"
                            dataKey="x"
                            name={dataLabels[xMetric] || xMetric}
                            label={{
                              value: dataLabels[xMetric] || xMetric,
                              position: "bottom",
                            }}
                          />
                          <YAxis
                            type="number"
                            dataKey="y"
                            name={dataLabels[yMetric] || yMetric}
                            label={{
                              value: dataLabels[yMetric] || yMetric,
                              angle: -90,
                              position: "left",
                            }}
                          />
                          <Tooltip
                            cursor={false}
                            formatter={(value, name) => [value, name]}
                            labelFormatter={(value, payload) => {
                              const point = scatterData[Number(value)];
                              return point ? `Tahun: ${point.year}` : "N/A";
                            }}
                          />
                          <Scatter
                            name="Data Points"
                            data={scatterData}
                            fill="#f97316"
                          />
                        </ScatterChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Right Panel - Detailed Interpretation (25%) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="md:col-span-1"
              >
                <Card className="h-full">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <LightbulbIcon className="w-5 h-5 text-orange-600" />
                      Interpretasi Detail
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div>
                      {correlationInfo ? (
                        <div className="space-y-4">
                          <div className="p-3 bg-gradient-to-r from-orange-50 to-white rounded-lg border border-orange-200">
                            <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                              Ringkasan Korelasi
                            </h4>
                            <p className="text-sm text-gray-700 mb-2">
                              <span className="font-medium text-gray-900">
                                Koefisien:{" "}
                                {correlationInfo.coefficient.toFixed(3)}
                              </span>
                            </p>
                            <p className="text-sm text-gray-700 mb-2">
                              <span className="font-medium text-gray-900">
                                Kekuatan: {correlationInfo.strength}
                              </span>
                            </p>
                            <p className="text-sm text-gray-700">
                              <span className="font-medium text-gray-900">
                                Arah: {correlationInfo.correlation}
                              </span>
                            </p>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-gray-900 text-sm">
                              Analisis Mendalam
                            </h4>

                            <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                              <h5 className="font-medium text-blue-900 mb-2 text-sm">
                                Makna Statistik
                              </h5>
                              <p className="text-sm text-blue-800">
                                {correlationInfo.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <div className="text-center p-6">
                            <div className="p-3 bg-gray-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                              <Info className="w-8 h-8 text-gray-400" />
                            </div>
                            <h4 className="font-medium text-gray-900 mb-2">
                              Pilih Variabel
                            </h4>
                            <p className="text-sm text-gray-600">
                              Pilih dua variabel di panel kiri untuk melihat
                              interpretasi detail korelasi.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>
          <TabsContent value="trends" className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Analisis Tren</CardTitle>
                  <CardDescription>
                    Analisis bagaimana metrik berubah seiring waktu
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h3 className="text-lg font-medium mb-4">
                        Tren Kemiskinan & Pengangguran
                      </h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={filteredData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip cursor={false} />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="angka_kemiskinan"
                            name={dataLabels.angka_kemiskinan}
                            stroke="#f97316"
                            dot={{ r: 4 }}
                            strokeWidth={2}
                          />
                          <Line
                            type="monotone"
                            dataKey="TPT"
                            name={dataLabels.TPT}
                            stroke="#fb923c"
                            dot={{ r: 4 }}
                            strokeWidth={2}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                      <div className="mt-4 p-3 bg-muted rounded-md text-sm">
                        <p>
                          Baik angka kemiskinan maupun tingkat pengangguran
                          menunjukkan tren penurunan secara umum selama periode
                          yang diamati, dengan beberapa fluktuasi. Peningkatan
                          yang paling signifikan tampaknya terjadi pada
                          tahun-tahun terakhir.
                        </p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-4">
                        Pertumbuhan Ekonomi & Pembangunan
                      </h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={filteredData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip cursor={false} />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="laju_pdrb"
                            name={dataLabels.laju_pdrb}
                            stroke="#f97316"
                            dot={{ r: 4 }}
                            strokeWidth={2}
                          />
                          <Line
                            type="monotone"
                            dataKey="IPM_baru"
                            name={dataLabels.IPM_baru}
                            stroke="#fb923c"
                            dot={{ r: 4 }}
                            strokeWidth={2}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                      <div className="mt-4 p-3 bg-muted rounded-md text-sm">
                        <p>
                          Pertumbuhan ekonomi sangat terdampak pada tahun 2020
                          (0,1%) tetapi telah pulih menjadi sekitar 3%.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8">
                    <h3 className="text-lg font-medium mb-4">Wawasan Utama</h3>
                    <ul className="space-y-2 list-disc pl-5">
                      <li>
                        Angka kemiskinan telah menurun dari 11,77% pada tahun
                        2019 menjadi 10,45% pada tahun 2024, menunjukkan tren
                        positif.
                      </li>
                      <li>
                        Tingkat pengangguran telah membaik dari 3,87% menjadi
                        2,55% selama periode yang sama.
                      </li>
                      <li>
                        Pertumbuhan ekonomi sangat terdampak pada tahun 2020
                        (0,1%) tetapi telah pulih menjadi sekitar 3%.
                      </li>
                      <li>
                        Indeks Pembangunan Manusia telah konsisten meningkat
                        dari tahun ke tahun.
                      </li>
                      <li>
                        Partisipasi angkatan kerja telah berfluktuasi tetapi
                        menunjukkan sedikit tren penurunan secara keseluruhan.
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
          <TabsContent value="reference" className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Tabel Referensi Korelasi</CardTitle>
                  <CardDescription>
                    Hubungan antar variabel berdasarkan analisis yang telah
                    dilakukan
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {correlationData.relationships.map((rel, index) => (
                      <Card key={index}>
                        <CardHeader>
                          <CardTitle className="text-lg">
                            {rel.variable1} ↔ {rel.variable2}
                          </CardTitle>
                          <div className="flex gap-2">
                            <Badge
                              variant={
                                rel.correlation === "Positif"
                                  ? "default"
                                  : rel.correlation === "Negatif"
                                  ? "destructive"
                                  : "outline"
                              }
                            >
                              {rel.correlation}
                            </Badge>
                            <Badge
                              variant={
                                rel.strength === "Kuat"
                                  ? "default"
                                  : rel.strength === "Sedang"
                                  ? "secondary"
                                  : "outline"
                              }
                            >
                              {rel.strength}
                            </Badge>
                            <Badge variant="outline">
                              r = {rel.coefficient.toFixed(3)}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            {rel.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
