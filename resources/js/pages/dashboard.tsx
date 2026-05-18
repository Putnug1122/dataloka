import { useState, useEffect, lazy, Suspense } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Header } from "@/components/header";
import { MetricsCards } from "@/components/dashboard/metrics-cards";
import { IndicatorSelector } from "@/components/dashboard/indicator-selector";

const OverviewCharts = lazy(() =>
  import("@/components/dashboard/overview-charts").then((m) => ({ default: m.OverviewCharts }))
);
const HDIChart = lazy(() =>
  import("@/components/dashboard/hdi-chart").then((m) => ({ default: m.HDIChart }))
);
const DetailCharts = lazy(() =>
  import("@/components/dashboard/detail-charts").then((m) => ({ default: m.DetailCharts }))
);
import {
  indicatorGroups,
  type ChartData,
} from "@/lib/indicator-metadata";

interface DashboardProps {
  chartData: ChartData[];
  error?: string;
}

export default function DashboardPage({ chartData, error }: DashboardProps) {
  const [timeRange, setTimeRange] = useState("all");
  const [selectedGroup, setSelectedGroup] =
    useState<keyof typeof indicatorGroups>("PDRB");
  const [mounted, setMounted] = useState(false);
  const [selectedTab, setSelectedTab] = useState("overview");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Use chartData from Inertia props
  const transformedData = chartData || [];

  // Filter data berdasarkan rentang waktu
  const filteredData: ChartData[] = (() => {
    if (timeRange === "all") return transformedData;
    const currentYear = new Date().getFullYear();
    const yearsToShow = Number.parseInt(timeRange);
    return transformedData.filter(
      (item) => item.year > currentYear - yearsToShow
    );
  })();

  // Nilai terbaru untuk metrik
  const latestData = transformedData[transformedData.length - 1];
  const previousData = transformedData[transformedData.length - 2];

  if (!mounted) return null;

  if (error) {
    return (
      <div className="flex min-h-screen">
        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <Header />
          <div className="flex flex-1 items-center justify-center p-4">
            <div className="text-center">
              <p className="text-destructive">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Header />
        <div className="mx-auto w-full flex-1 space-y-4 p-4 pt-6 md:p-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">
              Dashboard Data Strategis Kabupaten Lebong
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
          <div className="grid gap-4 md:grid-cols-4">
          {selectedTab === "detail" ? (
            <div className="md:col-span-4 space-y-4">
              <Tabs
                value={selectedTab}
                onValueChange={setSelectedTab}
                className="space-y-4"
              >
                <TabsList className="w-full md:w-auto flex justify-start overflow-x-auto">
                  <TabsTrigger value="overview">Ikhtisar</TabsTrigger>
                  <TabsTrigger value="detail">Detail</TabsTrigger>
                </TabsList>
                <TabsContent
                  value="detail"
                  className="space-y-4 grid grid-cols-1 md:grid-cols-4 gap-4"
                >
                  <div className="md:col-span-1">
                    <IndicatorSelector
                      selectedGroup={selectedGroup}
                      onGroupChange={setSelectedGroup}
                    />
                  </div>
                  <div className="md:col-span-3">
                    <Suspense fallback={null}>
                      <DetailCharts
                        selectedGroup={selectedGroup}
                        filteredData={filteredData}
                      />
                    </Suspense>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
            <div className="md:col-span-4 space-y-4">
              <Tabs
                value={selectedTab}
                onValueChange={setSelectedTab}
                className="space-y-4"
              >
                <TabsList className="w-full md:w-auto flex justify-start overflow-x-auto">
                  <TabsTrigger value="overview">Ikhtisar</TabsTrigger>
                  <TabsTrigger value="detail">Detail</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="space-y-4">
                  <MetricsCards
                    latestData={latestData}
                    previousData={previousData}
                  />
                  <Suspense fallback={null}>
                    <OverviewCharts
                      filteredData={filteredData}
                      latestData={latestData}
                    />
                  </Suspense>
                  <Suspense fallback={null}>
                    <HDIChart filteredData={filteredData} />
                  </Suspense>
                </TabsContent>
              </Tabs>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
