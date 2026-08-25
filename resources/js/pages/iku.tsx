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

interface IKUIndicator {
  id: string;
  name: string;
  unit?: string;
  realizationValues: number[];
  targetValues: number[];
  realizationYears: number[];
  targetYears: number[];
}

interface IKUObjective {
  id: string;
  number: string;
  title: string;
  description: string;
  indicators: IKUIndicator[];
}

interface IKUMission {
  id: string;
  title: string;
  description: string;
  objectives: IKUObjective[];
}

interface IKUData {
  vision: string;
  missions: IKUMission[];
}

export default function IKUDaerahPage({
  vision,
  missions,
}: IKUData) {
  const [showTarget, setShowTarget] = useState(true);
  const [chartType, setChartType] = useState("line");
  const [selectedMission, setSelectedMission] = useState(
    missions[0]?.id ?? "",
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (missions.length > 0 && !missions.some((m) => m.id === selectedMission)) {
      setSelectedMission(missions[0].id);
    }
  }, [missions, selectedMission]);

  const currentMission = missions.find((m) => m.id === selectedMission);
  const allIndicators =
    currentMission?.objectives.flatMap((obj) => obj.indicators) || [];

  const chartData = (() => {
    const allYears = [
      ...new Set([
        ...(allIndicators[0]?.realizationYears || []),
        ...(allIndicators[0]?.targetYears || []),
      ]),
    ].sort();

    return allYears.map((year) => {
      const dataPoint: Record<string, number | string> = { year };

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

  const getColorPalette = (count: number) => {
    const baseColors = [
      "#f97316",
      "#3b82f6",
      "#10b981",
      "#f59e0b",
      "#ef4444",
      "#8b5cf6",
      "#06b6d4",
      "#84cc16",
      "#f43f5e",
      "#6366f1",
    ];
    return baseColors.slice(0, Math.max(1, count));
  };

  const colors = getColorPalette(allIndicators.length);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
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

        <section className="py-8 bg-muted/30">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row gap-4 items-center justify-between"
            >
              <Select
                value={selectedMission}
                onValueChange={setSelectedMission}
                disabled={missions.length === 0}
              >
                <SelectTrigger className="w-[200px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Pilih Misi" />
                </SelectTrigger>
                <SelectContent>
                  {missions.map((mission) => (
                    <SelectItem key={mission.id} value={mission.id}>
                      {mission.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center space-x-2">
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
                    Lebong Maju, Berkeadilan dan Berdaya Saing Berwawasan Lingkungan
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        <section className="py-8">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            {currentMission ? (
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
                      {currentMission.objectives.map((objective) => (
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

                          {objective.indicators.map((indicator) => (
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

                              <div className="h-32 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                  {(() => {
                                    const yearMap = new Map<
                                      number,
                                      { target?: number; realization?: number }
                                    >();
                                    indicator.targetYears.forEach((year, i) => {
                                      yearMap.set(year, {
                                        ...yearMap.get(year),
                                        target: indicator.targetValues[i],
                                      });
                                    });
                                    indicator.realizationYears.forEach(
                                      (year, i) => {
                                        yearMap.set(year, {
                                          ...yearMap.get(year),
                                          realization:
                                            indicator.realizationValues[i],
                                        });
                                      },
                                    );
                                    const mergedData = Array.from(
                                      yearMap.entries(),
                                    )
                                      .sort(([a], [b]) => a - b)
                                      .map(([year, values]) => ({
                                        year,
                                        ...values,
                                      }));

                                    return chartType === "line" ? (
                                      <LineChart data={mergedData}>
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
                                      <BarChart data={mergedData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="year" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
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
                                    );
                                  })()}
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
            ) : (
              <Card>
                <CardContent className="py-10 text-center text-muted-foreground">
                  Data IKU belum tersedia.
                </CardContent>
              </Card>
            )}
          </div>
        </section>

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
