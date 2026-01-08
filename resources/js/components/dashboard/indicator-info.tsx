import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { dataLabels, indicatorGroups } from "@/lib/indicator-metadata";

interface IndicatorInfoProps {
  groupKey: keyof typeof indicatorGroups;
}

export function IndicatorInfo({ groupKey }: IndicatorInfoProps) {
  const group = indicatorGroups[groupKey];

  if (!group) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{group.title}</CardTitle>
        <CardDescription>{group.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {group.indicators.map((indicator) => (
            <AccordionItem key={indicator} value={indicator}>
              <AccordionTrigger className="text-sm font-medium">
                {group.subDescriptions?.[indicator]
                  ? dataLabels[indicator] || indicator
                  : indicator}
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground">
                  {group.subDescriptions?.[indicator] || "Tidak ada deskripsi tersedia."}
                </p>

                <p className="text-sm text-muted-foreground">
                  {(() => {
                    const formulaObj = group.formulas?.[indicator];
                    if (formulaObj && formulaObj.formula) {
                      return (
                        <div className="space-y-2">
                          <div className="text-xs text-muted-foreground">
                            Formula: {formulaObj.formula}
                          </div>
                          {formulaObj.formulaDescription && (
                            <div
                              className="text-xs text-muted-foreground"
                              dangerouslySetInnerHTML={{
                                __html: formulaObj.formulaDescription,
                              }}
                            />
                          )}
                        </div>
                      );
                    }
                    return <span>Tidak ada formula tersedia.</span>;
                  })()}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
