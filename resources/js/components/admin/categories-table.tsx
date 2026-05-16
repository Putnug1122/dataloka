import { useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { DataTable } from './data-table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Pencil, Trash2, Check, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { laravelJsonFetchHeaders } from '@/lib/utils';

type ApprovalStatus = 'approved' | 'pending' | 'rejected';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  display_order: number;
  is_active: boolean;
  approval_status: ApprovalStatus;
  pending_changes: Record<string, unknown> | null;
  rejection_reason?: string | null;
  submitter?: { id: number; name: string } | null;
  created_at: string;
  updated_at: string;
}

export function CategoriesTable() {
  const page = usePage<{ auth?: { user?: { role?: string } } }>();
  const isSuperAdmin = page.props.auth?.user?.role === 'super_admin';

  const [data, setData] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isActiveFilter, setIsActiveFilter] = useState('');
  const [approvalFilter, setApprovalFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    display_order: 0,
    is_active: true,
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(currentPage),
        per_page: String(itemsPerPage),
        ...(search && { search }),
        ...(isActiveFilter && { is_active: isActiveFilter }),
        ...(approvalFilter && { approval_status: approvalFilter }),
      });

      const response = await fetch(`/admin/categories?${params}`);
      const result = await response.json();
      setData(result.data);
      setTotalPages(result.last_page);
      setTotalItems(result.total);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, itemsPerPage, search, isActiveFilter, approvalFilter]);

  const canDeleteRow = (row: Category) =>
    isSuperAdmin ||
    row.approval_status === 'pending' ||
    row.approval_status === 'rejected';

  const needsSuperAdminReview = (row: Category) =>
    row.approval_status === 'pending' ||
    (row.approval_status === 'approved' && row.pending_changes);

  const handleApprove = async (id: string) => {
    try {
      const response = await fetch(`/admin/categories/${id}/approve`, {
        method: 'POST',
        headers: laravelJsonFetchHeaders(),
        body: '{}',
      });
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.message || 'Approve failed');
      }
      fetchData();
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : 'Approve failed');
    }
  };

  const handleReject = async (id: string) => {
    const reason = window.prompt('Optional rejection reason:') ?? '';
    try {
      const response = await fetch(`/admin/categories/${id}/reject`, {
        method: 'POST',
        headers: laravelJsonFetchHeaders(),
        body: JSON.stringify({ reason: reason.trim() || undefined }),
      });
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.message || 'Reject failed');
      }
      fetchData();
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : 'Reject failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;

    try {
      const response = await fetch(`/admin/categories/${id}`, {
        method: 'DELETE',
        headers: laravelJsonFetchHeaders(),
      });
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        alert(err.message || 'Failed to delete category');
        return;
      }
      fetchData();
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('Failed to delete category');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingCategory
        ? `/admin/categories/${editingCategory.id}`
        : '/admin/categories';
      const method = editingCategory ? 'PUT' : 'POST';
      const response = await fetch(url, {
        method,
        headers: laravelJsonFetchHeaders(),
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to save category');
      }
      const payload = await response.json();
      if (payload.approval_notice) {
        alert(payload.approval_notice);
      }
      setDialogOpen(false);
      setEditingCategory(null);
      setFormData({
        name: '',
        description: '',
        display_order: 0,
        is_active: true,
      });
      fetchData();
    } catch (error: any) {
      console.error('Error saving category:', error);
      alert(error.message || 'Failed to save category');
    }
  };

  const openEditDialog = (category: Category) => {
    setEditingCategory(category);
    const merged = {
      ...category,
      ...(category.pending_changes && typeof category.pending_changes === 'object'
        ? category.pending_changes
        : {}),
    } as Category;
    setFormData({
      name: merged.name,
      description: merged.description || '',
      display_order: merged.display_order,
      is_active: merged.is_active,
    });
    setDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingCategory(null);
    setFormData({
      name: '',
      description: '',
      display_order: 0,
      is_active: true,
    });
    setDialogOpen(true);
  };

  const columns = [
    {
      header: 'Name',
      accessor: 'name' as const,
    },
    {
      header: 'Description',
      accessor: (row: Category) => (
        <span className="text-muted-foreground">
          {row.description || 'No description'}
        </span>
      ),
    },
    {
      header: 'Display Order',
      accessor: 'display_order' as const,
      className: 'w-[120px]',
    },
    {
      header: 'Status',
      accessor: (row: Category) => (
        <Badge variant={row.is_active ? 'default' : 'secondary'}>
          {row.is_active ? 'Active' : 'Inactive'}
        </Badge>
      ),
      className: 'w-[100px]',
    },
    {
      header: 'Approval',
      accessor: (row: Category) => {
        if (row.approval_status === 'pending') {
          return <Badge variant="secondary">Pending (new)</Badge>;
        }
        if (row.approval_status === 'rejected') {
          return <Badge variant="destructive">Rejected</Badge>;
        }
        if (row.pending_changes) {
          return <Badge variant="outline">Pending change</Badge>;
        }
        return <Badge variant="default">Approved</Badge>;
      },
      className: 'w-[140px]',
    },
  ];

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Data Categories</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreateDialog}>
              <Plus className="size-4" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>
                  {editingCategory ? 'Edit Category' : 'Create Category'}
                </DialogTitle>
                <DialogDescription>
                  {editingCategory
                    ? isSuperAdmin
                      ? 'Update the category details below.'
                      : 'Changes may require super admin approval before they appear publicly.'
                    : isSuperAdmin
                      ? 'Create a new data category.'
                      : 'New categories require super admin approval before they appear publicly.'}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="display_order">Display Order</Label>
                  <Input
                    id="display_order"
                    type="number"
                    value={formData.display_order}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        display_order: Number(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="is_active"
                    checked={formData.is_active}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, is_active: checked === true })
                    }
                  />
                  <Label htmlFor="is_active" className="cursor-pointer">
                    Active
                  </Label>
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Save</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable
        columns={columns}
        data={data}
        pagination={{
          currentPage,
          totalPages,
          totalItems,
          itemsPerPage,
          onPageChange: setCurrentPage,
          onPerPageChange: setItemsPerPage,
        }}
        search={{
          placeholder: 'Search categories...',
          value: search,
          onChange: setSearch,
        }}
        filters={[
          {
            key: 'is_active',
            label: 'Status',
            options: [
              { value: 'true', label: 'Active' },
              { value: 'false', label: 'Inactive' },
            ],
            value: isActiveFilter,
            onChange: setIsActiveFilter,
          },
          {
            key: 'approval_status',
            label: 'Approval',
            options: [
              { value: 'approved', label: 'Approved' },
              { value: 'pending', label: 'Pending' },
              { value: 'rejected', label: 'Rejected' },
            ],
            value: approvalFilter,
            onChange: setApprovalFilter,
          },
        ]}
        actions={(row) => (
          <div className="flex flex-wrap items-center gap-1">
            {isSuperAdmin && needsSuperAdminReview(row) && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  title="Approve"
                  onClick={() => handleApprove(row.id)}
                >
                  <Check className="size-4 text-green-600" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  title="Reject"
                  onClick={() => handleReject(row.id)}
                >
                  <XCircle className="size-4 text-destructive" />
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => openEditDialog(row)}
            >
              <Pencil className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              disabled={!canDeleteRow(row)}
              title={
                canDeleteRow(row)
                  ? 'Delete'
                  : 'Only super admins can delete approved categories'
              }
              onClick={() => handleDelete(row.id)}
            >
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </div>
        )}
        emptyMessage="No categories found"
      />
    </>
  );
}
