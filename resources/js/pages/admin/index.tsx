import { Head } from '@inertiajs/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/app-layout';
import { DataTable } from '@/components/admin/data-table';
import { CategoriesTable } from '@/components/admin/categories-table';
import { IndicatorsTable } from '@/components/admin/indicators-table';
import { ValuesTable } from '@/components/admin/values-table';
import { TestimonialsTable } from '@/components/admin/testimonials-table';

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
        </Tabs>
      </div>
    </AppLayout>
  );
}
