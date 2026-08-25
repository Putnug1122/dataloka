import { useEffect, useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Target, Save, Loader2 } from 'lucide-react';
import { csrfFetch, laravelJsonFetchHeaders } from '@/lib/utils';

interface IkuIndicatorValue {
  id: string;
  year: number;
  type: 'realization' | 'target';
  value: number;
}

interface IkuIndicator {
  id: string;
  name: string;
  unit: string | null;
  values: IkuIndicatorValue[];
}

interface IkuObjective {
  id: string;
  number: string;
  title: string;
  description: string | null;
  indicators: IkuIndicator[];
}

interface IkuMission {
  id: string;
  number: string;
  title: string;
  description: string;
  objectives: IkuObjective[];
}

interface IkuPayload {
  vision: { id: string; name: string; description: string } | null;
  missions: IkuMission[];
  years: number[];
}

interface DraftValue {
  indicator_id: string;
  year: number;
  type: 'realization' | 'target';
  value: string;
}

export default function SuperAdminIkuPage() {
  const [payload, setPayload] = useState<IkuPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectedMissionId, setSelectedMissionId] = useState('');
  const [selectedObjectiveId, setSelectedObjectiveId] = useState('');

  // Drafts: key = `${indicatorId}|${year}|${type}`
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [originals, setOriginals] = useState<Record<string, string>>({});

  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/super-admin/iku/data', {
        headers: { Accept: 'application/json' },
      });
      const json: IkuPayload = await res.json();
      setPayload(json);
      if (json.missions.length > 0) {
        const firstMission = json.missions[0];
        setSelectedMissionId(firstMission.id);
        if (firstMission.objectives.length > 0) {
          setSelectedObjectiveId(firstMission.objectives[0].id);
        }
      }
    } catch (e) {
      console.error('Failed to load IKU data', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const currentMission = useMemo(
    () => payload?.missions.find((m) => m.id === selectedMissionId) ?? null,
    [payload, selectedMissionId],
  );

  const currentObjective = useMemo(
    () =>
      currentMission?.objectives.find((o) => o.id === selectedObjectiveId) ??
      null,
    [currentMission, selectedObjectiveId],
  );

  // Hydrate drafts whenever the active objective changes.
  useEffect(() => {
    if (!currentObjective) {
      setDrafts({});
      setOriginals({});
      return;
    }
    const newDrafts: Record<string, string> = {};
    const newOriginals: Record<string, string> = {};
    for (const ind of currentObjective.indicators) {
      for (const v of ind.values) {
        const key = `${ind.id}|${v.year}|${v.type}`;
        const str = String(v.value);
        newDrafts[key] = str;
        newOriginals[key] = str;
      }
    }
    setDrafts(newDrafts);
    setOriginals(newOriginals);
    setErrors({});
    setSuccessMessage(null);
  }, [currentObjective]);

  // Build the "year x type" matrix for the active objective.
  const years = useMemo(() => {
    const set = new Set<number>();
    currentObjective?.indicators.forEach((ind) =>
      ind.values.forEach((v) => set.add(v.year)),
    );
    if (payload?.years) payload.years.forEach((y) => set.add(y));
    return Array.from(set).sort((a, b) => a - b);
  }, [currentObjective, payload]);

  const valueFor = (
    indicatorId: string,
    year: number,
    type: 'realization' | 'target',
  ) => {
    const key = `${indicatorId}|${year}|${type}`;
    if (key in drafts) return drafts[key];
    return '';
  };

  const setValueFor = (
    indicatorId: string,
    year: number,
    type: 'realization' | 'target',
    raw: string,
  ) => {
    const key = `${indicatorId}|${year}|${type}`;
    setDrafts((prev) => ({ ...prev, [key]: raw }));
  };

  const dirtyEntries = useMemo<DraftValue[]>(() => {
    const out: DraftValue[] = [];
    for (const key of Object.keys(drafts)) {
      if (drafts[key] !== originals[key]) {
        const [indicator_id, yearStr, type] = key.split('|');
        out.push({
          indicator_id,
          year: Number(yearStr),
          type: type as 'realization' | 'target',
          value: drafts[key],
        });
      }
    }
    return out;
  }, [drafts, originals]);

  const resetChanges = () => {
    setDrafts({ ...originals });
    setErrors({});
    setSuccessMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (dirtyEntries.length === 0) return;
    setSubmitting(true);
    setErrors({});
    setSuccessMessage(null);
    try {
      const res = await csrfFetch('/super-admin/iku/values', {
        method: 'PUT',
        headers: laravelJsonFetchHeaders(),
        body: JSON.stringify({ values: dirtyEntries }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        if (err.errors) setErrors(err.errors);
        else alert(err.message || 'Failed to save IKU values');
        return;
      }
      setOriginals({ ...drafts });
      setSuccessMessage('Perubahan berhasil disimpan.');
    } catch (e) {
      console.error('Save failed', e);
      alert('Failed to save IKU values');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout>
      <Head title="IKU Management" />
      <div className="space-y-6 p-4 md:p-6 lg:p-8">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-bold">
            <Target className="size-7" />
            IKU Management
          </h1>
          <p className="text-muted-foreground">
            Update yearly target and realization values for each IKU indicator.
            Vision, missions, objectives, and indicators are read-only here.
          </p>
        </div>

        {payload?.vision && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Active Vision</CardTitle>
              <CardDescription>{payload.vision.name}</CardDescription>
            </CardHeader>
          </Card>
        )}

        {loading ? (
          <Card>
            <CardContent className="flex items-center justify-center gap-2 py-10 text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Loading IKU data...
            </CardContent>
          </Card>
        ) : !payload || payload.missions.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center text-muted-foreground">
              No IKU missions found. Please run the IkuSeeder first.
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="mission-select">Misi</Label>
                <Select
                  value={selectedMissionId}
                  onValueChange={(v) => {
                    setSelectedMissionId(v);
                    const m = payload.missions.find((x) => x.id === v);
                    setSelectedObjectiveId(m?.objectives[0]?.id ?? '');
                  }}
                >
                  <SelectTrigger id="mission-select">
                    <SelectValue placeholder="Pilih Misi" />
                  </SelectTrigger>
                  <SelectContent>
                    {payload.missions.map((m) => (
                      <SelectItem key={m.id} value={m.id}>
                        {m.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="objective-select">Tujuan / Sasaran</Label>
                <Select
                  value={selectedObjectiveId}
                  onValueChange={setSelectedObjectiveId}
                  disabled={!currentMission}
                >
                  <SelectTrigger id="objective-select">
                    <SelectValue placeholder="Pilih Tujuan" />
                  </SelectTrigger>
                  <SelectContent>
                    {currentMission?.objectives.map((o) => (
                      <SelectItem key={o.id} value={o.id}>
                        {o.number} — {o.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {currentObjective ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {currentObjective.number} — {currentObjective.title}
                    </CardTitle>
                    {currentObjective.description && (
                      <CardDescription>
                        {currentObjective.description}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {currentObjective.indicators.map((indicator) => (
                        <div key={indicator.id} className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-medium">{indicator.name}</h3>
                            {indicator.unit && (
                              <Badge variant="secondary">{indicator.unit}</Badge>
                            )}
                          </div>

                          <div className="overflow-x-auto rounded-md border">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead className="w-[120px]">
                                    Tahun
                                  </TableHead>
                                  <TableHead>Target</TableHead>
                                  <TableHead>Realisasi</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {years.length === 0 ? (
                                  <TableRow>
                                    <TableCell
                                      colSpan={3}
                                      className="text-center text-muted-foreground"
                                    >
                                      Belum ada data nilai untuk indikator ini.
                                    </TableCell>
                                  </TableRow>
                                ) : (
                                  years.map((year) => (
                                    <TableRow key={year}>
                                      <TableCell className="font-medium">
                                        {year}
                                      </TableCell>
                                      <TableCell>
                                        <Input
                                          type="number"
                                          step="any"
                                          value={valueFor(
                                            indicator.id,
                                            year,
                                            'target',
                                          )}
                                          onChange={(e) =>
                                            setValueFor(
                                              indicator.id,
                                              year,
                                              'target',
                                              e.target.value,
                                            )
                                          }
                                          className="max-w-[180px]"
                                          aria-label={`Target ${indicator.name} ${year}`}
                                        />
                                      </TableCell>
                                      <TableCell>
                                        <Input
                                          type="number"
                                          step="any"
                                          value={valueFor(
                                            indicator.id,
                                            year,
                                            'realization',
                                          )}
                                          onChange={(e) =>
                                            setValueFor(
                                              indicator.id,
                                              year,
                                              'realization',
                                              e.target.value,
                                            )
                                          }
                                          className="max-w-[180px]"
                                          aria-label={`Realisasi ${indicator.name} ${year}`}
                                        />
                                      </TableCell>
                                    </TableRow>
                                  ))
                                )}
                              </TableBody>
                            </Table>
                          </div>

                          {errors[`values.${indicator.id}.value`] && (
                            <p className="text-sm text-destructive">
                              {
                                errors[`values.${indicator.id}.value`][0]
                              }
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {successMessage && (
                  <div className="rounded-md border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-800 dark:border-green-900 dark:bg-green-950/40 dark:text-green-200">
                    {successMessage}
                  </div>
                )}

                {Object.keys(errors).length > 0 && (
                  <div className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-2 text-sm text-destructive">
                    Ada kesalahan validasi. Periksa input Anda.
                  </div>
                )}

                <div className="flex items-center justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetChanges}
                    disabled={
                      dirtyEntries.length === 0 || submitting
                    }
                  >
                    Reset
                  </Button>
                  <Button
                    type="submit"
                    disabled={
                      dirtyEntries.length === 0 || submitting
                    }
                  >
                    {submitting ? (
                      <Loader2 className="mr-2 size-4 animate-spin" />
                    ) : (
                      <Save className="mr-2 size-4" />
                    )}
                    {submitting ? 'Saving...' : 'Save changes'}
                  </Button>
                </div>
              </form>
            ) : (
              <Card>
                <CardContent className="py-10 text-center text-muted-foreground">
                  No objectives available for the selected mission.
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
}
