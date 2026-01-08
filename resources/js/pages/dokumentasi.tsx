import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Filter,
  ArrowLeft,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { BatikPattern } from "@/components/batik-pattern";
import { Header } from "@/components/header";

interface Photo {
  id: string;
  image: string;
  category: string;
  featured?: boolean;
}

const samplePhotos: Photo[] = [
  {
    id: "1",
    image: "/images/dokum4.jpeg",
    category: "PKS",
    featured: true
  },
  {
    id: "2",
    image: "/images/dokum5.jpeg",
    category: "PKS",
    featured: true
  },
  {
    id: "3",
    image: "/images/dokum1.jpeg",
    category: "Rapat",
    featured: false
  },
  {
    id: "4",
    image: "/images/dokum2.jpeg",
    category: "Rapat",
    featured: false
  },
  {
    id: "5",
    image: "/images/dokum3.jpeg",
    category: "Rapat",
    featured: false
  },
];

const categories = ["Semua", "Rapat", "PKS"];

export default function GalleryPage() {
  const [photos, setPhotos] = useState<Photo[]>(samplePhotos);
  const [filteredPhotos, setFilteredPhotos] = useState<Photo[]>(samplePhotos);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [mounted, setMounted] = useState(false);

  const itemsPerPage = 9;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let filtered = photos;

    // Filter by category
    if (selectedCategory !== "Semua") {
      filtered = filtered.filter(photo => photo.category === selectedCategory);
    }

    setFilteredPhotos(filtered);
    setCurrentPage(1);
  }, [selectedCategory, photos]);

  const totalPages = Math.ceil(filteredPhotos.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPhotos = filteredPhotos.slice(startIndex, endIndex);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 text-white overflow-hidden">
          <BatikPattern className="text-orange-300" opacity={0.06} />

          <div className="relative z-10 container px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-6"
            >
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Dokumentasi
              </h1>
              <p className="text-orange-100 md:text-xl max-w-3xl mx-auto">
                Koleksi foto-foto terkait pengembangan Dataloka Lebong
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-muted/30">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row gap-4 items-center justify-between"
            >
              {/* Category Filter */}
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Kategori" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* View Mode Toggle */}
              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none"
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Photos Grid/List */}
        <section className="py-8">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            {filteredPhotos.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <div className="text-muted-foreground text-lg">
                  Tidak ada foto yang ditemukan
                </div>
              </motion.div>
            ) : (
              <>
                <motion.div
                  variants={container}
                  initial="hidden"
                  animate="show"
                  className={
                    viewMode === "grid"
                      ? "grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                      : "space-y-4"
                  }
                >
                  {currentPhotos.map((photo, index) => (
                    <motion.div key={photo.id} variants={item}>
                      <div className="group relative overflow-hidden rounded-lg bg-muted aspect-square hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <img
                          src={photo.image}
                          alt={`Photo ${photo.id}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {photo.featured && (
                          <div className="absolute top-2 left-2 bg-orange-600 text-white px-2 py-1 rounded text-xs font-medium">
                            Featured
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center justify-center gap-2 mt-8"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className="w-10"
                      >
                        {page}
                      </Button>
                    ))}

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </section>

        {/* Back to Home */}
        <section className="py-8 bg-muted/30">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto text-center">
            <Link href="/">
              <Button variant="outline" className="inline-flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
