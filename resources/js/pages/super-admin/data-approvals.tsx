import { useCallback, useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { csrfFetch, laravelJsonFetchHeaders } from '@/lib/utils';
import { AlertCircle, Check, ClipboardList, RefreshCw, Users, XCircle } from 'lucide-react';

type ApprovalStatus = 'approved' | 'pending' | 'rejected';

interface Submitter {
  id: number;
  name: string;
}

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  display_order: number;
  is_active: boolean;
  approval_status: ApprovalStatus;
  pending_changes: Record<string, unknown> | null;
  submitter?: Submitter | null;
  updated_at: string;
}

interface IndicatorRow {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  unit: string | null;
  data_type: string | null;
  display_order: number;
  is_active: boolean;
  approval_status: ApprovalStatus;
  pending_changes: Record<string, unknown> | null;
  submitter?: Submitter | null;
  category?: { id: string; name: string } | null;
  updated_at: string;
}

interface ValueRow {
  id: string;
  indicator_id: string;
  year: number;
  value: string | number;
  approval_status: ApprovalStatus;
  pending_changes: Record<string, unknown> | null;
  submitter?: Submitter | null;
  indicator?: {
    id: string;
    name: string;
    category?: { name: string } | null;
  } | null;
  updated_at: string;
}

type QueueKind = 'category' | 'indicator' | 'value';

type QueueItem =
  | { kind: 'category'; updated_at: string; data: CategoryRow }
  | { kind: 'indicator'; updated_at: string; data: IndicatorRow }
  | { kind: 'value'; updated_at: string; data: ValueRow };

function reviewLabel(
  approval_status: ApprovalStatus,
  pending_changes: Record<string, unknown> | null,
): { text: string; variant: 'default' | 'secondary' | 'outline' } {
  if (approval_status === 'pending') {
    return { text: 'New — pending approval', variant: 'secondary' };
  }
  if (pending_changes && Object.keys(pending_changes).length > 0) {
    return { text: 'Edit — pending approval', variant: 'outline' };
  }
  return { text: 'Review', variant: 'default' };
}

function formatVal(v: unknown): string {
  if (v === null || v === undefined) return '—';
  if (typeof v === 'boolean') return v ? 'Yes' : 'No';
  return String(v);
}

function DiffTable({
  rows,
}: {
  rows: { label: string; current: unknown; proposed: unknown }[];
}) {
  return (
    <div className="mt-3 overflow-x-auto rounded-md border text-sm">
      <table className="w-full">
        <thead>
          <tr className="border-b bg-muted/50 text-left">
            <th className="p-2 font-medium">Field</th>
            <th className="p-2 font-medium">Current (live)</th>
            <th className="p-2 font-medium">Proposed</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b last:border-0">
              <td className="p-2 text-muted-foreground">{r.label}</td>
              <td className="p-2 font-mono text-xs">{formatVal(r.current)}</td>
              <td className="p-2 font-mono text-xs font-medium text-primary">
                {formatVal(r.proposed)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function buildCategoryDiff(row: CategoryRow) {
  const pc = row.pending_changes;
  if (!pc) return null;
  return (
    <DiffTable
      rows={[
        { label: 'Name', current: row.name, proposed: pc.name },
        { label: 'Description', current: row.description, proposed: pc.description },
        { label: 'Display order', current: row.display_order, proposed: pc.display_order },
        { label: 'Active', current: row.is_active, proposed: pc.is_active },
      ]}
    />
  );
}

function buildIndicatorDiff(row: IndicatorRow) {
  const pc = row.pending_changes;
  if (!pc) return null;
  return (
    <DiffTable
      rows={[
        { label: 'Category ID', current: row.category_id, proposed: pc.category_id },
        { label: 'Name', current: row.name, proposed: pc.name },
        { label: 'Description', current: row.description, proposed: pc.description },
        { label: 'Unit', current: row.unit, proposed: pc.unit },
        { label: 'Data type', current: row.data_type, proposed: pc.data_type },
        { label: 'Display order', current: row.display_order, proposed: pc.display_order },
        { label: 'Active', current: row.is_active, proposed: pc.is_active },
      ]}
    />
  );
}

function buildValueDiff(row: ValueRow) {
  const pc = row.pending_changes;
  if (!pc) return null;
  return (
    <DiffTable
      rows={[
        {
          label: 'Indicator',
          current: row.indicator?.name ?? row.indicator_id,
          proposed: pc.indicator_id,
        },
        { label: 'Year', current: row.year, proposed: pc.year },
        { label: 'Value', current: row.value, proposed: pc.value },
      ]}
    />
  );
}

export default function SuperAdminDataApprovalsPage() {
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [indicators, setIndicators] = useState<IndicatorRow[]>([]);
  const [values, setValues] = useState<ValueRow[]>([]);
  const [counts, setCounts] = useState({ categories: 0, indicators: 0, values: 0, total: 0 });

  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectTarget, setRejectTarget] = useState<{
    kind: QueueKind;
    id: string;
    title: string;
  } | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [actionBusy, setActionBusy] = useState<string | null>(null);

  // Approve confirmation dialog
  const [approveOpen, setApproveOpen] = useState(false);
  const [approveTarget, setApproveTarget] = useState<{
    kind: QueueKind;
    id: string;
    title: string;
  } | null>(null);

  // Notification dialog (replaces browser alert)
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [notifyMessage, setNotifyMessage] = useState('');

  const fetchPending = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/super-admin/data-approvals/pending', {
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('Failed to load pending items');
      const json = await res.json();
      setCategories(json.categories ?? []);
      setIndicators(json.indicators ?? []);
      setValues(json.values ?? []);
      setCounts(
        json.counts ?? {
          categories: (json.categories ?? []).length,
          indicators: (json.indicators ?? []).length,
          values: (json.values ?? []).length,
          total: 0,
        },
      );
    } catch (e) {
      console.error(e);
      showNotify('Could not load pending approvals.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPending();
  }, [fetchPending]);

  const mergedQueue: QueueItem[] = [
    ...categories.map((data) => ({ kind: 'category' as const, updated_at: data.updated_at, data })),
    ...indicators.map((data) => ({ kind: 'indicator' as const, updated_at: data.updated_at, data })),
    ...values.map((data) => ({ kind: 'value' as const, updated_at: data.updated_at, data })),
  ].sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());

  const adminPath = (kind: QueueKind, id: string, action: 'approve' | 'reject') => {
    const segment = kind === 'category' ? 'categories' : kind === 'indicator' ? 'indicators' : 'values';
    return `/super-admin/${segment}/${id}/${action}`;
  };

  const showNotify = (msg: string) => {
    setNotifyMessage(msg);
    setNotifyOpen(true);
  };

  const openApprove = (kind: QueueKind, id: string, title: string) => {
    setApproveTarget({ kind, id, title });
    setApproveOpen(true);
  };

  const confirmApprove = async () => {
    if (!approveTarget) return;
    const { kind, id } = approveTarget;
    setApproveOpen(false);
    const key = `${kind}:${id}:approve`;
    setActionBusy(key);
    try {
      const res = await csrfFetch(adminPath(kind, id, 'approve'), {
        method: 'POST',
        headers: laravelJsonFetchHeaders(),
        body: '{}',
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Approve failed');
      }
      await fetchPending();
    } catch (e) {
      showNotify(e instanceof Error ? e.message : 'Approve failed');
    } finally {
      setActionBusy(null);
      setApproveTarget(null);
    }
  };

  const openReject = (kind: QueueKind, id: string, title: string) => {
    setRejectTarget({ kind, id, title });
    setRejectReason('');
    setRejectOpen(true);
  };

  const submitReject = async () => {
    if (!rejectTarget) return;
    const key = `${rejectTarget.kind}:${rejectTarget.id}:reject`;
    setActionBusy(key);
    try {
      const res = await csrfFetch(adminPath(rejectTarget.kind, rejectTarget.id, 'reject'), {
        method: 'POST',
        headers: laravelJsonFetchHeaders(),
        body: JSON.stringify({
          reason: rejectReason.trim() || undefined,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Reject failed');
      }
      setRejectOpen(false);
      setRejectTarget(null);
      await fetchPending();
    } catch (e) {
      showNotify(e instanceof Error ? e.message : 'Reject failed');
    } finally {
      setActionBusy(null);
    }
  };

  const renderCategoryCard = (row: CategoryRow) => {
    const rev = reviewLabel(row.approval_status, row.pending_changes);
    return (
      <Card key={row.id}>
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <CardTitle className="text-lg">{row.name}</CardTitle>
              <CardDescription className="font-mono text-xs">{row.slug}</CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Category</Badge>
              <Badge variant={rev.variant}>{rev.text}</Badge>
            </div>
          </div>
          {row.submitter && (
            <p className="text-xs text-muted-foreground">
              Submitted by <span className="font-medium text-foreground">{row.submitter.name}</span>
            </p>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          {row.approval_status === 'pending' && (
            <p className="text-sm text-muted-foreground">
              New category. Approve to publish on dashboards and data tools, or reject to discard.
            </p>
          )}
          {buildCategoryDiff(row)}
          <div className="flex flex-wrap gap-2 pt-1">
            <Button
              size="sm"
              onClick={() => openApprove('category', row.id, row.name)}
              disabled={actionBusy !== null}
            >
              <Check className="mr-1 size-4" />
              Approve
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => openReject('category', row.id, row.name)}
              disabled={actionBusy !== null}
            >
              <XCircle className="mr-1 size-4" />
              Reject
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderIndicatorCard = (row: IndicatorRow) => {
    const rev = reviewLabel(row.approval_status, row.pending_changes);
    return (
      <Card key={row.id}>
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <CardTitle className="text-lg">{row.name}</CardTitle>
              <CardDescription>
                {row.category?.name ?? 'Category'} · {row.data_type ?? '—'}
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Indicator</Badge>
              <Badge variant={rev.variant}>{rev.text}</Badge>
            </div>
          </div>
          {row.submitter && (
            <p className="text-xs text-muted-foreground">
              Submitted by <span className="font-medium text-foreground">{row.submitter.name}</span>
            </p>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          {row.approval_status === 'pending' && (
            <p className="text-sm text-muted-foreground">
              New indicator. It will only appear publicly after approval.
            </p>
          )}
          {buildIndicatorDiff(row)}
          <div className="flex flex-wrap gap-2 pt-1">
            <Button
              size="sm"
              onClick={() => openApprove('indicator', row.id, row.name)}
              disabled={actionBusy !== null}
            >
              <Check className="mr-1 size-4" />
              Approve
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => openReject('indicator', row.id, row.name)}
              disabled={actionBusy !== null}
            >
              <XCircle className="mr-1 size-4" />
              Reject
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderValueCard = (row: ValueRow) => {
    const rev = reviewLabel(row.approval_status, row.pending_changes);
    const title =
      row.indicator?.category?.name != null
        ? `${row.indicator.name} (${row.indicator.category.name})`
        : row.indicator?.name ?? `Value ${row.id.slice(0, 8)}…`;
    return (
      <Card key={row.id}>
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <CardTitle className="text-lg">
                {row.indicator?.name ?? 'Indicator'} — {row.year}
              </CardTitle>
              <CardDescription>
                Current value: <span className="font-mono font-medium">{formatVal(row.value)}</span>
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Value</Badge>
              <Badge variant={rev.variant}>{rev.text}</Badge>
            </div>
          </div>
          {row.submitter && (
            <p className="text-xs text-muted-foreground">
              Submitted by <span className="font-medium text-foreground">{row.submitter.name}</span>
            </p>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          {row.approval_status === 'pending' && (
            <p className="text-sm text-muted-foreground">
              New data point for an approved indicator. Approve to show on charts and exports.
            </p>
          )}
          {buildValueDiff(row)}
          <div className="flex flex-wrap gap-2 pt-1">
            <Button
              size="sm"
              onClick={() => openApprove('value', row.id, title)}
              disabled={actionBusy !== null}
            >
              <Check className="mr-1 size-4" />
              Approve
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => openReject('value', row.id, title)}
              disabled={actionBusy !== null}
            >
              <XCircle className="mr-1 size-4" />
              Reject
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderQueueItem = (item: QueueItem) => {
    if (item.kind === 'category') return renderCategoryCard(item.data);
    if (item.kind === 'indicator') return renderIndicatorCard(item.data);
    return renderValueCard(item.data);
  };

  const empty = (
    <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
      {loading ? 'Loading…' : 'Nothing waiting for approval.'}
    </p>
  );

  return (
    <AppLayout>
      <Head title="Data approvals" />
      <div className="space-y-6 p-4 md:p-6 lg:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Data approvals</h1>
            <p className="text-muted-foreground">
              Review categories, indicators, and values submitted by admins. Approve to publish, or
              reject with an optional note.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => fetchPending()} disabled={loading}>
              <RefreshCw className={`mr-2 size-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/super-admin/users">
                <Users className="mr-2 size-4" />
                Users
              </Link>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <TabsList className="flex flex-wrap h-auto gap-1">
            <TabsTrigger value="all" className="gap-2">
              <ClipboardList className="size-4" />
              All
              {counts.total > 0 && (
                <Badge variant="secondary" className="ml-1 rounded-sm px-1.5 py-0 text-xs">
                  {counts.total}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="categories">
              Categories
              {counts.categories > 0 && (
                <Badge variant="secondary" className="ml-1 rounded-sm px-1.5 py-0 text-xs">
                  {counts.categories}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="indicators">
              Indicators
              {counts.indicators > 0 && (
                <Badge variant="secondary" className="ml-1 rounded-sm px-1.5 py-0 text-xs">
                  {counts.indicators}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="values">
              Values
              {counts.values > 0 && (
                <Badge variant="secondary" className="ml-1 rounded-sm px-1.5 py-0 text-xs">
                  {counts.values}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {mergedQueue.length === 0 ? empty : mergedQueue.map(renderQueueItem)}
          </TabsContent>
          <TabsContent value="categories" className="space-y-4">
            {categories.length === 0 ? empty : categories.map(renderCategoryCard)}
          </TabsContent>
          <TabsContent value="indicators" className="space-y-4">
            {indicators.length === 0 ? empty : indicators.map(renderIndicatorCard)}
          </TabsContent>
          <TabsContent value="values" className="space-y-4">
            {values.length === 0 ? empty : values.map(renderValueCard)}
          </TabsContent>
        </Tabs>

        {/* Approve confirmation dialog */}
        <Dialog open={approveOpen} onOpenChange={setApproveOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm approval</DialogTitle>
              <DialogDescription>
                {approveTarget?.title ? (
                  <>
                    Approve <span className="font-medium text-foreground">{approveTarget.title}</span>?
                    This will publish the changes.
                  </>
                ) : (
                  'Are you sure you want to approve this submission?'
                )}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setApproveOpen(false)}>
                Cancel
              </Button>
              <Button onClick={confirmApprove} disabled={actionBusy !== null}>
                <Check className="mr-1 size-4" />
                Approve
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Reject dialog */}
        <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reject submission</DialogTitle>
              <DialogDescription>
                {rejectTarget?.title ? (
                  <>
                    Rejecting: <span className="font-medium text-foreground">{rejectTarget.title}</span>
                  </>
                ) : (
                  'Add an optional reason for the submitter.'
                )}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-2 py-2">
              <Label htmlFor="reject-reason">Reason (optional)</Label>
              <Textarea
                id="reject-reason"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="e.g. Duplicate entry, needs correction…"
                rows={4}
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setRejectOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={submitReject}
                disabled={actionBusy !== null || !rejectTarget}
              >
                Reject
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Notification dialog (replaces browser alert) */}
        <Dialog open={notifyOpen} onOpenChange={setNotifyOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertCircle className="size-5 text-destructive" />
                Error
              </DialogTitle>
              <DialogDescription>{notifyMessage}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button onClick={() => setNotifyOpen(false)}>OK</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
