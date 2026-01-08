import { useState, useEffect, useCallback } from "react";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TestimonialCard } from "@/components/testimonial-card";
import { TestimonialFormModal } from "@/components/testimonial-form-modal";
import {
  MessageSquare,
  Star,
  Users,
  TrendingUp,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";

interface Testimonial {
  id: string;
  name: string;
  description: string;
  rating: number;
  created_at: string;
}

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasMore: boolean;
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 12,
    hasMore: false,
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [stats, setStats] = useState({
    totalTestimonials: 0,
    averageRating: 0,
    fiveStarCount: 0,
  });

  const fetchTestimonials = useCallback(
    async (page = 1, append = false) => {
      try {
        if (page === 1) {
          setInitialLoading(true);
        } else {
          setLoading(true);
        }

        const response = await fetch(`/api/testimonials?page=${page}&limit=12`);
        const result = await response.json();

        if (response.ok) {
          if (append) {
            setTestimonials((prev) => [...prev, ...result.data]);
          } else {
            setTestimonials(result.data);
          }
          setPagination(result.pagination);

          // Calculate stats
          if (page === 1) {
            const allTestimonials = result.data;
            const totalRating = allTestimonials.reduce(
              (sum: number, t: Testimonial) => sum + t.rating,
              0
            );
            const avgRating =
              allTestimonials.length > 0 ? totalRating / allTestimonials.length : 0;
            const fiveStars = allTestimonials.filter(
              (t: Testimonial) => t.rating === 5
            ).length;

            setStats({
              totalTestimonials: result.pagination.totalItems,
              averageRating: avgRating,
              fiveStarCount: fiveStars,
            });
          }
        } else {
          throw new Error(result.error);
        }
      } catch (error) {
        console.error("Error fetching testimonials:", error);
        alert("Failed to load testimonials");
      } finally {
        setLoading(false);
        setInitialLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchTestimonials(1);
  }, [fetchTestimonials]);

  const handleLoadMore = () => {
    if (pagination.hasMore && !loading) {
      fetchTestimonials(pagination.currentPage + 1, true);
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  if (initialLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="flex items-center space-x-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Memuat ulasan...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-orange-50 via-background to-orange-100 dark:from-orange-950/20 dark:via-background dark:to-orange-900/20">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary mb-4">
                Lihat apa yang mereka katakan tentang Dataloka Lebong
              </h1>
              <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
                Kami sangat menghargai testimoni dari pengguna untuk membantu
                meningkatkan kualitas layanan kami.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto mb-12"
            >
              <motion.div variants={item}>
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-4">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold">
                      {stats.totalTestimonials}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Total Ulasan
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div variants={item}>
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-4">
                      <Star className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold">
                      {stats.averageRating.toFixed(1)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Rata-rata Rating
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div variants={item}>
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-4">
                      <TrendingUp className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold">
                      {stats.fiveStarCount}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Ulasan 5-Bintang
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            {testimonials.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Belum ada ulasan</h3>
                <p className="text-muted-foreground mb-6">
                  Jadilah yang pertama untuk berbagi pengalaman Anda dengan
                  Dataloka Lebong!
                </p>
                <Button onClick={() => setShowModal(true)}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Tulis Ulasan
                </Button>
              </motion.div>
            ) : (
              <>
                <motion.div
                  variants={container}
                  initial="hidden"
                  animate="show"
                  className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                >
                  {testimonials.map((testimonial, index) => (
                    <motion.div key={testimonial.id} variants={item}>
                      <TestimonialCard
                        testimonial={testimonial}
                        index={index}
                      />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Load More Button */}
                {pagination.hasMore && (
                  <div className="text-center mt-12">
                    <Button
                      onClick={handleLoadMore}
                      disabled={loading}
                      variant="outline"
                      size="lg"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Loading...
                        </>
                      ) : (
                        "Load More Testimonials"
                      )}
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-orange-600 to-orange-700">
          <div className="container px-4 md:px-6 max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                Berikan Ulasan Anda
              </h2>
              <p className="text-orange-100 md:text-xl max-w-2xl mx-auto">
                Bantu orang lain mengetahui kekuatan pengambilan keputusan
                berbasis data dengan Dataloka Lebong
              </p>
              <div className="mt-8">
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={() => setShowModal(true)}
                  className="inline-flex h-12 items-center justify-center rounded-md px-8 text-base font-medium"
                >
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Tulis Ulasan
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-muted/50">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Dataloka Lebong - Dashboard Strategis Kabupaten
          Lebong. Hak Cipta Dilindungi.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link
            className="text-xs hover:underline underline-offset-4 text-muted-foreground hover:text-foreground"
            href="#"
          >
            Ketentuan Layanan
          </Link>
          <Link
            className="text-xs hover:underline underline-offset-4 text-muted-foreground hover:text-foreground"
            href="#"
          >
            Kebijakan Privasi
          </Link>
          <Link
            className="text-xs hover:underline underline-offset-4 text-muted-foreground hover:text-foreground"
            href="#"
          >
            Kontak
          </Link>
        </nav>
      </footer>

      <TestimonialFormModal open={showModal} onOpenChange={setShowModal} />
    </div>
  );
}
