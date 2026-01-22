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
import { Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Testimonial {
  id: string;
  name: string;
  description: string;
  rating: number;
  is_approved: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export function TestimonialsTable() {
  const [data, setData] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isApprovedFilter, setIsApprovedFilter] = useState('');
  const [isActiveFilter, setIsActiveFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    rating: 5,
    is_approved: false,
    is_active: true,
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(currentPage),
        per_page: String(itemsPerPage),
        ...(search && { search }),
        ...(isApprovedFilter && { is_approved: isApprovedFilter }),
        ...(isActiveFilter && { is_active: isActiveFilter }),
      });

      const response = await fetch(`/admin/testimonials?${params}`);
      const result = await response.json();
      setData(result.data);
      setTotalPages(result.last_page);
      setTotalItems(result.total);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, itemsPerPage, search, isApprovedFilter, isActiveFilter]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;

    try {
      await fetch(`/admin/testimonials/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (error) {
      console.error('Error deleting testimonial:', error);
      alert('Failed to delete testimonial');
    }
  };

  const handleToggleVisibility = async (id: string) => {
    try {
      await fetch(`/admin/testimonials/${id}/toggle-visibility`, {
        method: 'PATCH',
      });
      fetchData();
    } catch (error) {
      console.error('Error toggling visibility:', error);
      alert('Failed to toggle visibility');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingTestimonial) {
        const response = await fetch(
          `/admin/testimonials/${editingTestimonial.id}`,
          {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
          }
        );
        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message || 'Failed to save testimonial');
        }
      }
      setDialogOpen(false);
      setEditingTestimonial(null);
      setFormData({
        name: '',
        description: '',
        rating: 5,
        is_approved: false,
        is_active: true,
      });
      fetchData();
    } catch (error: any) {
      console.error('Error saving testimonial:', error);
      alert(error.message || 'Failed to save testimonial');
    }
  };

  const openEditDialog = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial);
    setFormData({
      name: testimonial.name,
      description: testimonial.description,
      rating: testimonial.rating,
      is_approved: testimonial.is_approved,
      is_active: testimonial.is_active,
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
      accessor: (row: Testimonial) => (
        <span className="text-muted-foreground line-clamp-2 max-w-md">
          {row.description}
        </span>
      ),
    },
    {
      header: 'Rating',
      accessor: (row: Testimonial) => (
        <div className="flex items-center gap-1">
          {'★'.repeat(row.rating)}
          <span className="text-muted-foreground text-xs ml-1">
            ({row.rating}/5)
          </span>
        </div>
      ),
      className: 'w-[120px]',
    },
    {
      header: 'Approved',
      accessor: (row: Testimonial) => (
        <Badge variant={row.is_approved ? 'default' : 'secondary'}>
          {row.is_approved ? 'Yes' : 'No'}
        </Badge>
      ),
      className: 'w-[100px]',
    },
    {
      header: 'Visible',
      accessor: (row: Testimonial) => (
        <Badge variant={row.is_active ? 'default' : 'secondary'}>
          {row.is_active ? 'Yes' : 'No'}
        </Badge>
      ),
      className: 'w-[100px]',
    },
  ];

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Testimonials</h2>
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
          placeholder: 'Search testimonials...',
          value: search,
          onChange: setSearch,
        }}
        filters={[
          {
            key: 'is_approved',
            label: 'Approved',
            options: [
              { value: 'true', label: 'Approved' },
              { value: 'false', label: 'Not Approved' },
            ],
            value: isApprovedFilter,
            onChange: setIsApprovedFilter,
          },
          {
            key: 'is_active',
            label: 'Visible',
            options: [
              { value: 'true', label: 'Visible' },
              { value: 'false', label: 'Hidden' },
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
              onClick={() => handleToggleVisibility(row.id)}
              title={row.is_active ? 'Hide' : 'Show'}
            >
              {row.is_active ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </Button>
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
        emptyMessage="No testimonials found"
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Edit Testimonial</DialogTitle>
              <DialogDescription>
                Update the testimonial details below.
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
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rating">Rating *</Label>
                <Select
                  value={String(formData.rating)}
                  onValueChange={(value) =>
                    setFormData({ ...formData, rating: Number(value) })
                  }
                  required
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <SelectItem key={rating} value={String(rating)}>
                        {rating} {rating === 1 ? 'Star' : 'Stars'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is_approved"
                  checked={formData.is_approved}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, is_approved: checked === true })
                  }
                />
                <Label htmlFor="is_approved" className="cursor-pointer">
                  Approved
                </Label>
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
                  Visible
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
    </>
  );
}
