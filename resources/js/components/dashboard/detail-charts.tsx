import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  LabelList,
} from "recharts";
import { dataLabels, indicatorGroups, type ChartData } from "@/lib/indicator-metadata";

interface DetailChartsProps {
  selectedGroup: keyof typeof indicatorGroups;
  filteredData: ChartData[];
}

export function DetailCharts({
  selectedGroup,
  filteredData,
}: DetailChartsProps) {
  const group = indicatorGroups[selectedGroup];
  if (!group) return null;

  // Helper to choose chart type based on indicator name
  const isBar = (indicator: string) => {
    // Bar for these indicators, line for others
    return [
      "pertanian_pdrb",
      "laju_pertumbuhan_sektor_pertanian",
      "pdrb_perkapita",
      "UHH_lama",
      "UHH_baru",
      "UHH",
      "RLS",
      "HLS",
      "pengeluaran_perkapita",
      "pendapatan_perkapita",
    ].includes(indicator);
  };

  return (
    <div
      className={`grid gap-4 ${
        group.indicators.length > 2 ? "md:grid-cols-2" : ""
      }`}
    >
      {group.indicators.map((indicator) => (
        <Card key={indicator} className="col-span-1">
          <CardHeader>
            <CardTitle>
              {dataLabels[indicator] ?? indicator}
            </CardTitle>
            {group.subDescriptions &&
              indicator in group.subDescriptions &&
              (group.subDescriptions[indicator as keyof typeof group.subDescriptions] && (
                <div className="text-xs text-muted-foreground mt-1">
                  {group.subDescriptions[indicator as keyof typeof group.subDescriptions]}
                </div>
              ))}
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={300}>
              {isBar(indicator) ? (
                <BarChart data={filteredData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip cursor={false} />
                  <Legend />
                  <Bar
                    dataKey={indicator}
                    name={dataLabels[indicator] ?? indicator}
                    fill="#f97316"
                    radius={4}
                  >
                    <LabelList
                      position="top"
                      offset={12}
                      className="fill-foreground"
                      fontSize={12}
                    />
                  </Bar>
                </BarChart>
              ) : (
                <LineChart data={filteredData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip cursor={false} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey={indicator}
                    name={dataLabels[indicator] ?? indicator}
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
                </LineChart>
              )}
            </ResponsiveContainer>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
