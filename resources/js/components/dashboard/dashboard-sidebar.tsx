import { Link, usePage } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import type { SharedData } from '@/types';
import {
  BarChart3,
  ClipboardList,
  LayoutGrid,
  Shield,
  Users,
} from 'lucide-react';

function navLinkClass(active: boolean) {
  return cn(
    'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors',
    active
      ? 'bg-primary/15 text-primary'
      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
  );
}

function isHrefActive(currentUrl: string, href: string) {
  if (currentUrl === href) return true;
  if (href !== '/' && currentUrl.startsWith(`${href}/`)) return true;
  return false;
}

export function DashboardSidebar() {
  const page = usePage<SharedData>();
  const url = page.url;
  const role = (page.props.auth?.user as { role?: string } | undefined)?.role;
  const isAdminUser = role === 'admin' || role === 'super_admin';
  const isSuperAdmin = role === 'super_admin';

  return (
    (isAdminUser || isSuperAdmin) ? (
    <aside className="hidden w-56 shrink-0 flex-col border-r bg-muted/30 md:flex">
      <div className="border-b px-3 py-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Navigasi
        </p>
      </div>
      <nav className="flex flex-col gap-0.5 p-3">
        {isAdminUser && (
          <>
            <p className="mb-1 mt-4 px-3 text-xs font-semibold uppercase text-muted-foreground">
              Admin
            </p>
            <Link href="/admin" className={navLinkClass(isHrefActive(url, '/admin'))}>
              <Shield className="size-4 shrink-0" />
              Panel admin
            </Link>
          </>
        )}

        {isSuperAdmin && (
          <>
            <p className="mb-1 mt-4 px-3 text-xs font-semibold uppercase text-muted-foreground">
              Super admin
            </p>
            <Link
              href="/super-admin/data-approvals"
              className={navLinkClass(isHrefActive(url, '/super-admin/data-approvals'))}
            >
              <ClipboardList className="size-4 shrink-0" />
              Persetujuan data
            </Link>
            <Link
              href="/super-admin/users"
              className={navLinkClass(isHrefActive(url, '/super-admin/users'))}
            >
              <Users className="size-4 shrink-0" />
              Pengguna
            </Link>
          </>
        )}
      </nav>
    </aside>
  ) : null
  )
}
