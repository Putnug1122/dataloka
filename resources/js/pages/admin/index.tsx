import { Head, Link, usePage } from '@inertiajs/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/app-layout';
import { CategoriesTable } from '@/components/admin/categories-table';
import { IndicatorsTable } from '@/components/admin/indicators-table';
import { ValuesTable } from '@/components/admin/values-table';
import { TestimonialsTable } from '@/components/admin/testimonials-table';
import { MapPin, ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminIndex() {
  const page = usePage<{ auth?: { user?: { role?: string } } }>();
  const isSuperAdmin = page.props.auth?.user?.role === 'super_admin';

  return (
    <AppLayout>
      <Head title="Admin Panel" />
      <div className="space-y-6 p-4 md:p-6 lg:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Admin Panel</h1>
            <p className="text-muted-foreground">
              Manage data categories, indicators, values, and testimonials
            </p>
          </div>
          {isSuperAdmin && (
            <Button variant="outline" asChild className="shrink-0">
              <Link href="/super-admin/data-approvals">
                <ClipboardList className="mr-2 size-4" />
                Review data approvals
              </Link>
            </Button>
          )}
        </div>

        <Tabs defaultValue="categories" className="space-y-4">
          <TabsList>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="indicators">Indicators</TabsTrigger>
            <TabsTrigger value="values">Values</TabsTrigger>
            <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
            <TabsTrigger value="geografis" className="inline-flex items-center gap-2">
              <MapPin className="size-4" />
              Geografis (Fasilitas)
            </TabsTrigger>
          </TabsList>

          <TabsContent value="categories" className="space-y-4">
            <CategoriesTable />
          </TabsContent>

          <TabsContent value="indicators" className="space-y-4">
            <IndicatorsTable />
          </TabsContent>

          <TabsContent value="values" className="space-y-4">
            <ValuesTable />
          </TabsContent>

          <TabsContent value="testimonials" className="space-y-4">
            <TestimonialsTable />
          </TabsContent>
          <TabsContent value="geografis" className="space-y-4">
            <p className="text-muted-foreground">
              Kelola data fasilitas geografis (Sekolah, Faskes, Wisata) dengan CRUD dan impor CSV.
            </p>
            <Link
              href="/admin/geografis-facilities"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <MapPin className="size-4" />
              Buka Kelola Geografis
            </Link>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
