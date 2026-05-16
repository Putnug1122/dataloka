import { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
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
import { Pencil, Plus, Trash2, ClipboardList } from 'lucide-react';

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

  // Edit dialog state
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formRole, setFormRole] = useState<User['role']>('user');
  const [formOrg, setFormOrg] = useState('');

  // Add user dialog state
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [addName, setAddName] = useState('');
  const [addEmail, setAddEmail] = useState('');
  const [addPassword, setAddPassword] = useState('');
  const [addPasswordConfirmation, setAddPasswordConfirmation] = useState('');
  const [addRole, setAddRole] = useState<User['role']>('user');
  const [addOrg, setAddOrg] = useState('');
  const [addErrors, setAddErrors] = useState<Record<string, string[]>>({});
  const [addSubmitting, setAddSubmitting] = useState(false);

  // Delete dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [deleteSubmitting, setDeleteSubmitting] = useState(false);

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

  // --- Edit ---
  const openEdit = (user: User) => {
    setEditingUser(user);
    setFormRole(user.role);
    setFormOrg(user.organization ?? '');
    setEditDialogOpen(true);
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
      setEditDialogOpen(false);
      setEditingUser(null);
      fetchData();
    } catch (e) {
      console.error('Error updating user', e);
      alert('Failed to update user');
    }
  };

  // --- Add User ---
  const resetAddForm = () => {
    setAddName('');
    setAddEmail('');
    setAddPassword('');
    setAddPasswordConfirmation('');
    setAddRole('user');
    setAddOrg('');
    setAddErrors({});
    setAddSubmitting(false);
  };

  const openAdd = () => {
    resetAddForm();
    setAddDialogOpen(true);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddErrors({});
    setAddSubmitting(true);
    try {
      const res = await fetch('/super-admin/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'X-CSRF-TOKEN': getCsrfToken(),
        },
        body: JSON.stringify({
          name: addName,
          email: addEmail,
          password: addPassword,
          password_confirmation: addPasswordConfirmation,
          role: addRole,
          organization: addOrg || null,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        if (err.errors) {
          setAddErrors(err.errors);
        } else {
          alert(err.message || 'Failed to create user');
        }
        return;
      }
      setAddDialogOpen(false);
      resetAddForm();
      fetchData();
    } catch (e) {
      console.error('Error creating user', e);
      alert('Failed to create user');
    } finally {
      setAddSubmitting(false);
    }
  };

  // --- Delete ---
  const openDelete = (user: User) => {
    setDeletingUser(user);
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deletingUser) return;
    setDeleteSubmitting(true);
    try {
      const res = await fetch(`/super-admin/users/${deletingUser.id}`, {
        method: 'DELETE',
        headers: {
          Accept: 'application/json',
          'X-CSRF-TOKEN': getCsrfToken(),
        },
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.message || 'Failed to delete user');
        return;
      }
      setDeleteDialogOpen(false);
      setDeletingUser(null);
      fetchData();
    } catch (e) {
      console.error('Error deleting user', e);
      alert('Failed to delete user');
    } finally {
      setDeleteSubmitting(false);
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
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">User Management</h1>
            <p className="text-muted-foreground">
              Manage users, roles, and organizations.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
              <Link href="/super-admin/data-approvals">
                <ClipboardList className="mr-2 size-4" />
                Data approvals
              </Link>
            </Button>
            <Button onClick={openAdd}>
              <Plus className="mr-2 size-4" />
              Add User
            </Button>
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
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" onClick={() => openEdit(row)} title="Edit user">
                <Pencil className="size-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => openDelete(row)} title="Delete user" className="text-destructive hover:text-destructive">
                <Trash2 className="size-4" />
              </Button>
            </div>
          )}
          emptyMessage="No users found"
        />

        {/* Edit User Dialog */}
        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent>
            <form onSubmit={handleSave}>
              <DialogHeader>
                <DialogTitle>Edit User</DialogTitle>
                <DialogDescription>
                  Update the user&apos;s role and organization.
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
                  <Label htmlFor="edit-role">Role</Label>
                  <Select value={formRole} onValueChange={(v) => setFormRole(v as User['role'])}>
                    <SelectTrigger id="edit-role">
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
                  <Label htmlFor="edit-org">Organization</Label>
                  <Input
                    id="edit-org"
                    value={formOrg}
                    onChange={(e) => setFormOrg(e.target.value)}
                    placeholder="e.g. BPS, Bappeda"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setEditDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Save</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Add User Dialog */}
        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogContent>
            <form onSubmit={handleAdd}>
              <DialogHeader>
                <DialogTitle>Add User</DialogTitle>
                <DialogDescription>
                  Create a new user account. The user will be marked as verified immediately.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="add-name">Name</Label>
                  <Input
                    id="add-name"
                    value={addName}
                    onChange={(e) => setAddName(e.target.value)}
                    placeholder="Full name"
                    required
                  />
                  {addErrors.name && (
                    <p className="text-sm text-destructive">{addErrors.name[0]}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-email">Email</Label>
                  <Input
                    id="add-email"
                    type="email"
                    value={addEmail}
                    onChange={(e) => setAddEmail(e.target.value)}
                    placeholder="email@example.com"
                    required
                  />
                  {addErrors.email && (
                    <p className="text-sm text-destructive">{addErrors.email[0]}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-password">Password</Label>
                  <Input
                    id="add-password"
                    type="password"
                    value={addPassword}
                    onChange={(e) => setAddPassword(e.target.value)}
                    placeholder="Password"
                    required
                  />
                  {addErrors.password && (
                    <p className="text-sm text-destructive">{addErrors.password[0]}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-password-confirmation">Confirm Password</Label>
                  <Input
                    id="add-password-confirmation"
                    type="password"
                    value={addPasswordConfirmation}
                    onChange={(e) => setAddPasswordConfirmation(e.target.value)}
                    placeholder="Confirm password"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-role">Role</Label>
                  <Select value={addRole} onValueChange={(v) => setAddRole(v as User['role'])}>
                    <SelectTrigger id="add-role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">User</SelectItem>
                      <SelectItem value="operator">Operator</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="super_admin">Super Admin</SelectItem>
                    </SelectContent>
                  </Select>
                  {addErrors.role && (
                    <p className="text-sm text-destructive">{addErrors.role[0]}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-org">Organization</Label>
                  <Input
                    id="add-org"
                    value={addOrg}
                    onChange={(e) => setAddOrg(e.target.value)}
                    placeholder="e.g. BPS, Bappeda (optional)"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={addSubmitting}>
                  {addSubmitting ? 'Creating...' : 'Create User'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete User</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete <strong>{deletingUser?.name}</strong> ({deletingUser?.email})? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDelete}
                disabled={deleteSubmitting}
              >
                {deleteSubmitting ? 'Deleting...' : 'Delete'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
