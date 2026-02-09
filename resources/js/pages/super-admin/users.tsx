import { useEffect, useState } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { DataTable } from '@/components/admin/data-table';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Pencil } from 'lucide-react';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'operator' | 'admin' | 'super_admin';
  organization: string | null;
  created_at: string;
  updated_at: string;
}

function getCsrfToken(): string {
  return document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? '';
}

export default function SuperAdminUsersPage() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formRole, setFormRole] = useState<User['role']>('user');
  const [formOrg, setFormOrg] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(currentPage),
        per_page: String(itemsPerPage),
        ...(search && { search }),
        ...(roleFilter && { role: roleFilter }),
      });
      const res = await fetch(`/super-admin/users/list?${params}`, {
        headers: { Accept: 'application/json' },
      });
      const json = await res.json();
      setData(json.data ?? []);
      setTotalPages(json.last_page ?? 1);
      setTotalItems(json.total ?? 0);
    } catch (e) {
      console.error('Error fetching users', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, itemsPerPage, search, roleFilter]);

  const openEdit = (user: User) => {
    setEditingUser(user);
    setFormRole(user.role);
    setFormOrg(user.organization ?? '');
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    try {
      const res = await fetch(`/super-admin/users/${editingUser.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'X-CSRF-TOKEN': getCsrfToken(),
        },
        body: JSON.stringify({ role: formRole, organization: formOrg || null }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.message || 'Failed to update user');
        return;
      }
      setDialogOpen(false);
      setEditingUser(null);
      fetchData();
    } catch (e) {
      console.error('Error updating user', e);
      alert('Failed to update user');
    }
  };

  const columns = [
    { header: 'Name', accessor: 'name' as const },
    { header: 'Email', accessor: 'email' as const },
    {
      header: 'Role',
      accessor: (u: User) => u.role,
      className: 'w-[140px]',
    },
    {
      header: 'Organization',
      accessor: (u: User) => u.organization ?? '-',
      className: 'max-w-[200px] truncate',
    },
  ];

  return (
    <AppLayout>
      <Head title="User Management" />
      <div className="space-y-6 p-4 md:p-6 lg:p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">User Management</h1>
            <p className="text-muted-foreground">
              Super admin can manage roles and organizations for all users.
            </p>
          </div>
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
            placeholder: 'Search name, email, organization...',
            value: search,
            onChange: setSearch,
          }}
          filters={[
            {
              key: 'role',
              label: 'Role',
              options: [
                { value: 'user', label: 'User' },
                { value: 'operator', label: 'Operator' },
                { value: 'admin', label: 'Admin' },
                { value: 'super_admin', label: 'Super Admin' },
              ],
              value: roleFilter,
              onChange: setRoleFilter,
            },
          ]}
          actions={(row: User) => (
            <Button variant="ghost" size="icon" onClick={() => openEdit(row)} title="Edit user">
              <Pencil className="size-4" />
            </Button>
          )}
          emptyMessage="No users found"
        />

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <form onSubmit={handleSave}>
              <DialogHeader>
                <DialogTitle>Edit User</DialogTitle>
                <DialogDescription>
                  Update the user&apos;s role and organization. Only super admins can access this page.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-1">
                  <Label>Name</Label>
                  <p className="text-sm font-medium">{editingUser?.name}</p>
                </div>
                <div className="space-y-1">
                  <Label>Email</Label>
                  <p className="text-sm text-muted-foreground">{editingUser?.email}</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select value={formRole} onValueChange={(v) => setFormRole(v as User['role'])}>
                    <SelectTrigger id="role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">User</SelectItem>
                      <SelectItem value="operator">Operator</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="super_admin">Super Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org">Organization</Label>
                  <Input
                    id="org"
                    value={formOrg}
                    onChange={(e) => setFormOrg(e.target.value)}
                    placeholder="e.g. BPS, Bappeda"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Save</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}

