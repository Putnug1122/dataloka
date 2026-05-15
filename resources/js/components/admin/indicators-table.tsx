import { useState, useEffect } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { laravelJsonFetchHeaders } from '@/lib/utils';

interface Indicator {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string | null;
  unit: string | null;
  data_type: string | null;
  display_order: number;
  is_active: boolean;
  metadata: any;
  category?: {
    id: string;
    name: string;
  };
}

interface Category {
  id: string;
  name: string;
}

export function IndicatorsTable() {
  const [data, setData] = useState<Indicator[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [isActiveFilter, setIsActiveFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingIndicator, setEditingIndicator] = useState<Indicator | null>(null);
  const [formData, setFormData] = useState({
    category_id: '',
    name: '',
    description: '',
    unit: '',
    data_type: '',
    display_order: 0,
    is_active: true,
  });

  useEffect(() => {
    fetch('/admin/categories-list')
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(currentPage),
        per_page: String(itemsPerPage),
        ...(search && { search }),
        ...(categoryFilter && { category_id: categoryFilter }),
        ...(isActiveFilter && { is_active: isActiveFilter }),
      });

      const response = await fetch(`/admin/indicators?${params}`);
      const result = await response.json();
      setData(result.data);
      setTotalPages(result.last_page);
      setTotalItems(result.total);
    } catch (error) {
      console.error('Error fetching indicators:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, itemsPerPage, search, categoryFilter, isActiveFilter]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this indicator?')) return;

    try {
      await fetch(`/admin/indicators/${id}`, {
        method: 'DELETE',
        headers: laravelJsonFetchHeaders(),
      });
      fetchData();
    } catch (error) {
      console.error('Error deleting indicator:', error);
      alert('Failed to delete indicator');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingIndicator
        ? `/admin/indicators/${editingIndicator.id}`
        : '/admin/indicators';
      const method = editingIndicator ? 'PUT' : 'POST';
      const response = await fetch(url, {
        method,
        headers: laravelJsonFetchHeaders(),
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to save indicator');
      }
      setDialogOpen(false);
      setEditingIndicator(null);
      setFormData({
        category_id: '',
        name: '',
        description: '',
        unit: '',
        data_type: '',
        display_order: 0,
        is_active: true,
      });
      fetchData();
    } catch (error: any) {
      console.error('Error saving indicator:', error);
      alert(error.message || 'Failed to save indicator');
    }
  };

  const openEditDialog = (indicator: Indicator) => {
    setEditingIndicator(indicator);
    setFormData({
      category_id: indicator.category_id,
      name: indicator.name,
      description: indicator.description || '',
      unit: indicator.unit || '',
      data_type: indicator.data_type || '',
      display_order: indicator.display_order,
      is_active: indicator.is_active,
    });
    setDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingIndicator(null);
    setFormData({
      category_id: '',
      name: '',
      description: '',
      unit: '',
      data_type: '',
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
      header: 'Category',
      accessor: (row: Indicator) => row.category?.name || 'N/A',
    },
    {
      header: 'Unit',
      accessor: (row: Indicator) => row.unit || 'N/A',
      className: 'w-[100px]',
    },
    {
      header: 'Data Type',
      accessor: (row: Indicator) => row.data_type || 'N/A',
      className: 'w-[120px]',
    },
    {
      header: 'Display Order',
      accessor: 'display_order' as const,
      className: 'w-[120px]',
    },
    {
      header: 'Status',
      accessor: (row: Indicator) => (
        <Badge variant={row.is_active ? 'default' : 'secondary'}>
          {row.is_active ? 'Active' : 'Inactive'}
        </Badge>
      ),
      className: 'w-[100px]',
    },
  ];

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Data Indicators</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreateDialog}>
              <Plus className="size-4" />
              Add Indicator
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>
                  {editingIndicator ? 'Edit Indicator' : 'Create Indicator'}
                </DialogTitle>
                <DialogDescription>
                  {editingIndicator
                    ? 'Update the indicator details below.'
                    : 'Create a new data indicator.'}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="category_id">Category *</Label>
                  <Select
                    value={formData.category_id}
                    onValueChange={(value) =>
                      setFormData({ ...formData, category_id: value })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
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
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit</Label>
                    <Input
                      id="unit"
                      value={formData.unit}
                      onChange={(e) =>
                        setFormData({ ...formData, unit: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="data_type">Data Type</Label>
                    <Input
                      id="data_type"
                      value={formData.data_type}
                      onChange={(e) =>
                        setFormData({ ...formData, data_type: e.target.value })
                      }
                    />
                  </div>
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
          placeholder: 'Search indicators...',
          value: search,
          onChange: setSearch,
        }}
        filters={[
          {
            key: 'category_id',
            label: 'Category',
            options: categories.map((cat) => ({
              value: cat.id,
              label: cat.name,
            })),
            value: categoryFilter,
            onChange: setCategoryFilter,
          },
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
        ]}
        actions={(row) => (
          <div className="flex gap-2">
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
              onClick={() => handleDelete(row.id)}
            >
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </div>
        )}
        emptyMessage="No indicators found"
      />
    </>
  );
}
