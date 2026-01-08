import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { dataLabels, type ChartData } from "@/lib/indicator-metadata";

interface OverviewChartsProps {
  filteredData: ChartData[];
  latestData: ChartData | undefined;
}

export function OverviewCharts({
  filteredData,
  latestData,
}: OverviewChartsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Indikator Ekonomi Seiring Waktu</CardTitle>
        </CardHeader>
        <CardContent className="pl-2">
          <ResponsiveContainer width="100%" height={350}>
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
                activeDot={{ r: 8 }}
                dot={{ r: 4 }}
                strokeWidth={2}
              >
                <LabelList
                  position="top"
                  offset={12}
                  className="fill-foreground"
                  fontSize={12}
                />
              </Line>
              <Line
                type="monotone"
                dataKey="TPT"
                name={dataLabels.TPT}
                stroke="#fb923c"
                dot={{ r: 4 }}
                strokeWidth={2}
              >
                <LabelList
                  position="top"
                  offset={12}
                  className="fill-foreground"
                  fontSize={12}
                />
              </Line>
              <Line
                type="monotone"
                dataKey="laju_pdrb"
                name={dataLabels.laju_pdrb}
                stroke="#fdba74"
                dot={{ r: 4 }}
                strokeWidth={2}
              >
                <LabelList
                  position="bottom"
                  offset={12}
                  className="fill-foreground"
                  fontSize={12}
                />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
