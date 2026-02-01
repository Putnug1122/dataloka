import { Head, Link } from '@inertiajs/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/app-layout';
import { DataTable } from '@/components/admin/data-table';
import { CategoriesTable } from '@/components/admin/categories-table';
import { IndicatorsTable } from '@/components/admin/indicators-table';
import { ValuesTable } from '@/components/admin/values-table';
import { TestimonialsTable } from '@/components/admin/testimonials-table';
import { MapPin } from 'lucide-react';

export default function AdminIndex() {
  return (
    <AppLayout>
      <Head title="Admin Panel" />
      <div className="space-y-6 p-4 md:p-6 lg:p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Admin Panel</h1>
            <p className="text-muted-foreground">
              Manage data categories, indicators, values, and testimonials
            </p>
          </div>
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
