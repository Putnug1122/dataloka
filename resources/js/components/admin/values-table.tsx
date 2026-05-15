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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { laravelJsonFetchHeaders } from '@/lib/utils';

interface DataValue {
  id: string;
  indicator_id: string;
  year: number;
  value: number;
  metadata: any;
  indicator?: {
    id: string;
    name: string;
    category?: {
      id: string;
      name: string;
    };
  };
}

interface Indicator {
  id: string;
  name: string;
  category_id: string;
}

export function ValuesTable() {
  const [data, setData] = useState<DataValue[]>([]);
  const [indicators, setIndicators] = useState<Indicator[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [indicatorFilter, setIndicatorFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingValue, setEditingValue] = useState<DataValue | null>(null);
  const [formData, setFormData] = useState({
    indicator_id: '',
    year: new Date().getFullYear(),
    value: '',
  });

  useEffect(() => {
    fetch('/admin/indicators-list')
      .then((res) => res.json())
      .then((data) => setIndicators(data));
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(currentPage),
        per_page: String(itemsPerPage),
        ...(search && { search }),
        ...(indicatorFilter && { indicator_id: indicatorFilter }),
        ...(yearFilter && { year: yearFilter }),
      });

      const response = await fetch(`/admin/values?${params}`);
      const result = await response.json();
      setData(result.data);
      setTotalPages(result.last_page);
      setTotalItems(result.total);
    } catch (error) {
      console.error('Error fetching values:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, itemsPerPage, search, indicatorFilter, yearFilter]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this value?')) return;

    try {
      await fetch(`/admin/values/${id}`, {
        method: 'DELETE',
        headers: laravelJsonFetchHeaders(),
      });
      fetchData();
    } catch (error) {
      console.error('Error deleting value:', error);
      alert('Failed to delete value');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingValue
        ? `/admin/values/${editingValue.id}`
        : '/admin/values';
      const method = editingValue ? 'PUT' : 'POST';
      const payload = {
        ...formData,
        value: Number(formData.value),
      };
      const response = await fetch(url, {
        method,
        headers: laravelJsonFetchHeaders(),
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to save value');
      }
      setDialogOpen(false);
      setEditingValue(null);
      setFormData({
        indicator_id: '',
        year: new Date().getFullYear(),
        value: '',
      });
      fetchData();
    } catch (error: any) {
      console.error('Error saving value:', error);
      alert(error.message || 'Failed to save value');
    }
  };

  const openEditDialog = (value: DataValue) => {
    setEditingValue(value);
    setFormData({
      indicator_id: value.indicator_id,
      year: value.year,
      value: String(value.value),
    });
    setDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingValue(null);
    setFormData({
      indicator_id: '',
      year: new Date().getFullYear(),
      value: '',
    });
    setDialogOpen(true);
  };

  // Generate year options (last 20 years to current year + 5)
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 25 }, (_, i) => currentYear - 20 + i);

  const columns = [
    {
      header: 'Indicator',
      accessor: (row: DataValue) => row.indicator?.name || 'N/A',
    },
    {
      header: 'Category',
      accessor: (row: DataValue) =>
        row.indicator?.category?.name || 'N/A',
    },
    {
      header: 'Year',
      accessor: 'year' as const,
      className: 'w-[100px]',
    },
    {
      header: 'Value',
      accessor: (row: DataValue) => Number(row.value).toLocaleString(),
      className: 'w-[150px]',
    },
  ];

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Data Values</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreateDialog}>
              <Plus className="size-4" />
              Add Value
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>
                  {editingValue ? 'Edit Value' : 'Create Value'}
                </DialogTitle>
                <DialogDescription>
                  {editingValue
                    ? 'Update the data value below.'
                    : 'Create a new data value.'}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="indicator_id">Indicator *</Label>
                  <Select
                    value={formData.indicator_id}
                    onValueChange={(value) =>
                      setFormData({ ...formData, indicator_id: value })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select an indicator" />
                    </SelectTrigger>
                    <SelectContent>
                      {indicators.map((ind) => (
                        <SelectItem key={ind.id} value={ind.id}>
                          {ind.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Year *</Label>
                  <Select
                    value={String(formData.year)}
                    onValueChange={(value) =>
                      setFormData({ ...formData, year: Number(value) })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {yearOptions.map((year) => (
                        <SelectItem key={year} value={String(year)}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="value">Value *</Label>
                  <Input
                    id="value"
                    type="number"
                    step="any"
                    value={formData.value}
                    onChange={(e) =>
                      setFormData({ ...formData, value: e.target.value })
                    }
                    required
                  />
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
          placeholder: 'Search values...',
          value: search,
          onChange: setSearch,
        }}
        filters={[
          {
            key: 'indicator_id',
            label: 'Indicator',
            options: indicators.map((ind) => ({
              value: ind.id,
              label: ind.name,
            })),
            value: indicatorFilter,
            onChange: setIndicatorFilter,
          },
          {
            key: 'year',
            label: 'Year',
            options: yearOptions.map((year) => ({
              value: String(year),
              label: String(year),
            })),
            value: yearFilter,
            onChange: setYearFilter,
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
        emptyMessage="No values found"
      />
    </>
  );
}
