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
          {group.indicators.map((indicator) => {
            const subDescription = group.subDescriptions && indicator in group.subDescriptions
              ? (group.subDescriptions[indicator as keyof typeof group.subDescriptions] as string)
              : undefined;
            const formulaObj = group.formulas && indicator in group.formulas
              ? (group.formulas[indicator as keyof typeof group.formulas] as { formula: string; formulaDescription?: string })
              : undefined;

            return (
              <AccordionItem key={indicator} value={indicator}>
                <AccordionTrigger className="text-sm font-medium">
                  {subDescription
                    ? dataLabels[indicator] ?? indicator
                    : indicator}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-muted-foreground">
                    {subDescription || "Tidak ada deskripsi tersedia."}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    {formulaObj && formulaObj.formula ? (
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
                    ) : (
                      <span>Tidak ada formula tersedia.</span>
                    )}
                  </p>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
    </Card>
  );
}
