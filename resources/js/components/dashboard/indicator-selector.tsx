import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { IndicatorInfo } from "@/components/dashboard/indicator-info";
import { indicatorGroups } from "@/lib/indicator-metadata";

interface IndicatorSelectorProps {
  selectedGroup: keyof typeof indicatorGroups;
  onGroupChange: (group: keyof typeof indicatorGroups) => void;
}

export function IndicatorSelector({
  selectedGroup,
  onGroupChange,
}: IndicatorSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Kelompok Indikator</CardTitle>
          <CardDescription>
            Pilih kelompok indikator untuk dilihat
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {Object.keys(indicatorGroups).map((group) => (
              <Button
                key={group}
                variant={selectedGroup === group ? "default" : "outline"}
                className="w-full justify-start"
                onClick={() =>
                  onGroupChange(group as keyof typeof indicatorGroups)
                }
              >
                {indicatorGroups[group as keyof typeof indicatorGroups].title}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="mt-4">
        <IndicatorInfo groupKey={selectedGroup} />
      </div>
    </motion.div>
  );
}
