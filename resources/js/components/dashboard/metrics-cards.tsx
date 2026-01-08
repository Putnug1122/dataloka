import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { type ChartData } from "@/lib/indicator-metadata";
import {
  HandCoinsIcon,
  BriefcaseBusiness,
  Frown,
  ChartNoAxesCombined,
} from "lucide-react";

interface MetricsCardsProps {
  latestData: ChartData | undefined;
  previousData: ChartData | undefined;
}

export function MetricsCards({ latestData, previousData }: MetricsCardsProps) {
  // Hitung perubahan untuk metrik
  const changes = {
    poverty:
      latestData && previousData && latestData.angka_kemiskinan && previousData.angka_kemiskinan
        ? (
            ((latestData.angka_kemiskinan - previousData.angka_kemiskinan) /
              previousData.angka_kemiskinan) *
            100
          ).toFixed(1)
        : "0",
    unemployment:
      latestData && previousData && latestData.TPT && previousData.TPT
        ? (
            ((latestData.TPT - previousData.TPT) / previousData.TPT) *
            100
          ).toFixed(1)
        : "0",
    laborForce:
      latestData && previousData && latestData.TPAK && previousData.TPAK
        ? (
            ((latestData.TPAK - previousData.TPAK) / previousData.TPAK) *
            100
          ).toFixed(1)
        : "0",
    growth:
      latestData &&
      previousData &&
      latestData.laju_pdrb &&
      previousData.laju_pdrb
        ? (
            ((latestData.laju_pdrb - previousData.laju_pdrb) /
              Math.abs(previousData.laju_pdrb)) *
            100
          ).toFixed(1)
        : "N/A",
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
    >
      <motion.div variants={item}>
        <Card className="relative overflow-hidden bg-gradient-to-br from-yellow-50 via-yellow-100 to-green-100 border-0 shadow-md">
          <div className="relative">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-semibold text-gray-800">
                Angka Kemiskinan
              </CardTitle>
              <div className="rounded-full bg-green-100 p-2">
                <HandCoinsIcon className="text-green-500" />
              </div>
            </CardHeader>
            <CardContent className="pb-6">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {latestData?.angka_kemiskinan || 0}%
              </div>
              <p
                className={`text-sm font-medium ${
                  Number.parseFloat(changes.poverty) < 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {Number.parseFloat(changes.poverty) < 0 ? "↓" : "↑"}{" "}
                {Math.abs(Number.parseFloat(changes.poverty))}% dari tahun
                sebelumnya
              </p>
            </CardContent>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card className="relative overflow-hidden border-0 shadow-md bg-gradient-to-br from-yellow-50 via-pink-50 to-pink-100">
          <div className="relative">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-semibold text-gray-800">
                Tingkat Pengangguran
              </CardTitle>
              <div className="rounded-full bg-pink-100 p-2">
                <Frown className="text-pink-500" />
              </div>
            </CardHeader>
            <CardContent className="pb-6">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {latestData?.TPT || 0}%
              </div>
              <p
                className={`text-sm font-medium ${
                  Number.parseFloat(changes.unemployment) < 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {Number.parseFloat(changes.unemployment) < 0 ? "↓" : "↑"}{" "}
                {Math.abs(Number.parseFloat(changes.unemployment))}% dari tahun
                sebelumnya
              </p>
            </CardContent>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card className="relative overflow-hidden border-0 shadow-md bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
          <div className="relative">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-semibold text-gray-800">
                Partisipasi Angkatan Kerja
              </CardTitle>
              <div className="rounded-full bg-blue-100 p-2">
                <BriefcaseBusiness className="text-blue-500" />
              </div>
            </CardHeader>
            <CardContent className="pb-6">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {latestData?.TPAK || 0}%
              </div>
              <p
                className={`text-sm font-medium ${
                  Number.parseFloat(changes.laborForce) > 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {Number.parseFloat(changes.laborForce) > 0 ? "↑" : "↓"}{" "}
                {Math.abs(Number.parseFloat(changes.laborForce))}% dari tahun
                sebelumnya
              </p>
            </CardContent>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card className="relative overflow-hidden border-0 shadow-md bg-gradient-to-br from-red-100 via-red-200 to-green-300">
          <div className="relative">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-semibold text-gray-800">
                Pertumbuhan Ekonomi
              </CardTitle>
              <div className="rounded-full bg-green-100 p-2">
                <ChartNoAxesCombined className="text-green-500" />
              </div>
            </CardHeader>
            <CardContent className="pb-6">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {latestData?.laju_pdrb ? `${latestData.laju_pdrb}%` : "N/A"}
              </div>
              <p
                className={`text-sm font-medium ${
                  changes.growth !== "N/A" &&
                  Number.parseFloat(changes.growth) > 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {changes.growth !== "N/A"
                  ? Number.parseFloat(changes.growth) > 0
                    ? "↑"
                    : "↓"
                  : ""}
                {changes.growth !== "N/A"
                  ? `${Math.abs(
                      Number.parseFloat(changes.growth)
                    )}% dari tahun sebelumnya`
                  : "Data tidak tersedia"}
              </p>
            </CardContent>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
