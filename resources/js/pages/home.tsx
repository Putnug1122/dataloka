import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowRight,
  BarChart3,
  TrendingUp,
  Users,
  MapPin,
  Award,
  Target,
  MessageSquare,
} from "lucide-react";
import { motion } from "framer-motion";
import AppearanceToggleDropdown from "@/components/appearance-dropdown";
import { TestimonialCard } from "@/components/testimonial-card";
import {
  BatikPattern,
  FloatingBatikElements,
  FloatingGraphicElements,
} from "@/components/batik-pattern";
import { HeroCarousel } from "@/components/hero-carousel";
import { AnimatedTyping } from "@/components/animated-typing";

interface Testimonial {
  id: string;
  name: string;
  description: string;
  rating: number;
  created_at: string;
}

interface HomeProps {
  featuredTestimonials?: Testimonial[];
}

export default function Home({ featuredTestimonials = [] }: HomeProps) {
  const [showTestimonialModal, setShowTestimonialModal] = useState(false);

  const localPhrases = ["Swarang Patang Stumang"];

  const carouselImages = [
    {
      src: "/images/hero.png",
      alt: "Masjid Agung Sultan Abdullah Lebong",
      title: "Masjid Agung Sultan Abdullah Lebong",
      description:
        "Masjid Agung Sultan Abdullah Lebong adalah masjid terbesar di Kabupaten Lebong",
    },
    {
      src: "/images/air-putih-lebong.png",
      alt: "Air Putih Lebong",
      title: "Air Putih Lebong",
      description:
        "Air Putih Lebong adalah air yang berasal dari sumber air yang berasal dari gunung",
    },
    {
      src: "/images/arum-jeram-lebong.png",
      alt: "Arum Jeram Lebong",
      title: "Arum Jeram Lebong",
      description:
        "Arum Jeram Lebong adalah arum jeram yang berasal dari sumber air yang berasal dari gunung",
    },
    {
      src: "/images/pabes.png",
      alt: "Bukit Pabes",
      title: "Bukit Pabes",
      description:
        "Bukit Pabes adalah sebuah destinasi wisata alam yang menawarkan pemandangan spektakuler 'negeri di atas awan' di Kabupaten Lebong",
    },
    {
      src: "/images/air-terjun.jpeg",
      alt: "Telaga Tujuh Warna",
      title: "Telaga Tujuh Warna",
      description:
        "Telaga Tujuh Warna adalah sebuah telaga yang berlokasi di Kecamatan Rimbo Pengadang",
    },
  ];


  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const features = [
    {
      icon: BarChart3,
      title: "Visualisasi Data Interaktif",
      description:
        "Grafik dan chart yang mudah dipahami untuk analisis data ekonomi dan sosial",
    },
    {
      icon: TrendingUp,
      title: "Analisis Tren",
      description: "Pantau perkembangan indikator ekonomi dari waktu ke waktu",
    },
    {
      icon: Users,
      title: "Dashboard Terintegrasi",
      description: "Semua data dalam satu platform yang mudah diakses",
    },
    {
      icon: MapPin,
      title: "Pemetaan Regional",
      description: "Visualisasi data berbasis geografis untuk analisis spasial",
    },
    {
      icon: Award,
      title: "Data Terpercaya",
      description: "Sumber data resmi dari BPS dan instansi terkait",
    },
    {
      icon: Target,
      title: "Pengambilan Keputusan",
      description: "Mendukung perencanaan pembangunan berbasis data",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header with App Logo and Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <Link className="flex items-center justify-center" href="/">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="font-bold text-xl text-primary"
          >
            <img
              src="/images/logo.svg"
              alt="Dataloka Lebong"
              className="h-12 w-auto"
            />
          </motion.span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link
            className="text-sm font-medium hover:text-primary transition-colors"
            href="/dashboard"
          >
            Dashboard
          </Link>
          <AppearanceToggleDropdown />
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section with Carousel Background and Clean Design */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48 overflow-hidden">
          {/* Carousel Background */}
          <HeroCarousel images={carouselImages} />

          {/* Company Logos - Floating on Hero Background */}
          <div className="absolute top-8 left-0 right-0 z-30 px-4 lg:px-6">
            <div className="container max-w-7xl mx-auto flex items-start justify-between">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 flex flex-col items-center"
              >
                <img
                  src="/images/bps.svg"
                  alt="BPS Kabupaten Lebong"
                  className="h-16 w-auto object-contain text-center"
                />
                <p className="text-white/90 text-xs font-medium text-center mt-2">
                  BPS Kabupaten Lebong
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 flex flex-col items-center"
              >
                <img
                  src="/images/pemda.png"
                  alt="Bappeda Kabupaten Lebong"
                  className="h-16 w-auto object-contain text-center"               />
                <p className="text-white/90 text-xs font-medium text-center mt-2">
                  Bappeda Kabupaten Lebong
                </p>
              </motion.div>
            </div>
          </div>

          {/* Beautiful Batik Pattern Overlay - Subtle and Clean */}
          <BatikPattern className="z-10 text-orange-300" opacity={0.05} />
          <FloatingBatikElements />

          {/* Minimal Floating Graphics */}
          <FloatingGraphicElements />

          {/* Simplified Geometric Patterns */}
          <div className="absolute inset-0 z-15 pointer-events-none">
            {/* Elegant decorative circles */}
            <motion.div
              className="absolute top-1/4 left-1/6 w-32 h-32 border border-white/10 rounded-full"
              animate={{ rotate: 360 }}
              transition={{
                duration: 50,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />

            <motion.div
              className="absolute bottom-1/4 right-1/6 w-24 h-24 border border-orange-300/15 rounded-full"
              animate={{ rotate: -360 }}
              transition={{
                duration: 40,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />

            {/* Subtle flowing lines */}
            <svg
              className="absolute inset-0 w-full h-full opacity-6"
              viewBox="0 0 1200 800"
            >
              <motion.path
                d="M100,300 Q400,200 700,300 Q1000,400 1100,300"
                stroke="white"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <motion.path
                d="M100,500 Q400,600 700,500 Q1000,400 1100,500"
                stroke="orange"
                strokeWidth="0.8"
                fill="none"
                opacity="0.8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 8,
                  delay: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            </svg>
          </div>

          {/* Content */}
          <div className="relative z-20 container px-4 md:px-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-center min-h-[60vh] pt-32">
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="text-center space-y-8 max-w-4xl"
              >
                <motion.div variants={item} className="space-y-6">
                  {/* Main Title */}
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white">
                    <span className="block">Dashboard Strategis</span>
                    <span className="block text-orange-400 mt-2">
                      Kabupaten Lebong
                    </span>
                  </h1>

                  {/* Animated Typing Subtitle */}
                  <div className="h-16 flex items-center justify-center">
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-orange-200">
                      <AnimatedTyping phrases={localPhrases} />
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="max-w-3xl mx-auto text-gray-200 md:text-xl lg:text-2xl leading-relaxed">
                    Dashboard Dataloka Lebong (DatalokaL) adalah platform visualisasi data terpadu untuk mendukung
                    pengambilan keputusan strategis dalam pembangunan daerah
                    berbasis data akurat dan terkini.
                  </p>
                </motion.div>

                <motion.div
                  variants={item}
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                  <Link href="/dashboard">
                    <Button
                      size="lg"
                      className="inline-flex h-14 items-center justify-center rounded-lg bg-orange-600 hover:bg-orange-700 px-8 text-lg font-medium text-white shadow-2xl transition-all duration-300 hover:scale-105"
                    >
                      Mulai Eksplorasi
                      <ArrowRight className="ml-2 h-6 w-6" />
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => router.visit("/testimonials")}
                    className="inline-flex h-14 items-center justify-center rounded-lg border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 text-lg font-medium text-white hover:bg-white/20 transition-all duration-300 hover:scale-105"
                  >
                    <MessageSquare className="mr-2 h-6 w-6" />
                    Share Experience
                  </Button>
                </motion.div>

                {/* Stats Preview */}
                <motion.div
                  variants={item}
                  className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto"
                >
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="text-2xl md:text-3xl font-bold text-orange-400">
                      10.45%
                    </div>
                    <div className="text-sm text-gray-300">
                      Angka Kemiskinan
                    </div>
                  </div>
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="text-2xl md:text-3xl font-bold text-orange-400">
                      2.55%
                    </div>
                    <div className="text-sm text-gray-300">Pengangguran</div>
                  </div>
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="text-2xl md:text-3xl font-bold text-orange-400">
                      73.54
                    </div>
                    <div className="text-sm text-gray-300">IPM</div>
                  </div>
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="text-2xl md:text-3xl font-bold text-orange-400">
                      71.67%
                    </div>
                    <div className="text-sm text-gray-300">TPAK</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Leadership Section with Clean Pattern */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 bg-background overflow-hidden">
          <BatikPattern className="text-orange-600" opacity={0.03} />

          <div className="relative z-10 container px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary mb-4">
                Pimpinan Daerah
              </h2>
              <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
                Kepemimpinan yang berkomitmen pada pembangunan berbasis data
                untuk kemajuan Kabupaten Lebong
              </p>
            </motion.div>
            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/20 dark:to-background border-orange-200 dark:border-orange-800">
                  <CardContent className="pt-6">
                    <div className="relative w-32 h-32 mx-auto mb-4">
                      <img
                        src="/images/bupati.jpg"
                        alt="Bupati Lebong"
                        className="rounded-full w-full h-full object-contain border-4 border-orange-200 dark:border-orange-800"
                      />
                      <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white p-2 rounded-full">
                        <Award className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-2">
                      H. Azhari, SH, MH
                    </h3>
                    <p className="text-orange-600 dark:text-orange-400 font-medium mb-3">
                      Bupati Lebong
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/20 dark:to-background border-orange-200 dark:border-800">
                  <CardContent className="pt-6">
                    <div className="relative w-32 h-32 mx-auto mb-4">
                      <img
                        src="/images/wakil.jpg"
                        alt="Wakil Bupati Lebong"
                        className="rounded-full w-full h-full object-contain border-4 border-orange-200 dark:border-orange-800 aspect-square"
                      />
                      <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white p-2 rounded-full">
                        <Award className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-2">
                      Bambang Agus Suprabudi, S.Sos, M.Si
                    </h3>
                    <p className="text-orange-600 dark:text-orange-400 font-medium mb-3">
                      Wakil Bupati Lebong
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section with Subtle Pattern */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-orange-50 to-background dark:from-orange-950/20 dark:to-background overflow-hidden">
          <BatikPattern className="text-orange-600" opacity={0.04} />

          <div className="relative z-10 container px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary mb-4">
                Fitur Unggulan
              </h2>
              <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
                Platform yang dirancang khusus untuk memenuhi kebutuhan analisis
                data dan perencanaan pembangunan daerah
              </p>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-white to-orange-50/50 dark:from-background dark:to-orange-950/10 border-orange-200/50 dark:border-orange-800/50 group">
                    <CardHeader>
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/50 dark:to-orange-800/50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <feature.icon className="w-8 h-8 text-orange-600 dark:text-orange-400" />
                      </div>
                      <CardTitle className="text-xl text-primary group-hover:text-orange-600 transition-colors duration-300">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-muted-foreground">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        {featuredTestimonials.length > 0 && (
          <section className="relative w-full py-12 md:py-24 lg:py-32 bg-background overflow-hidden">
            <BatikPattern className="text-orange-600" opacity={0.02} />

            <div className="relative z-10 container px-4 md:px-6 max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary mb-4">
                  Apa Kata Pengguna
                </h2>
                <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
                  Dengarkan pengalaman pengguna yang telah merasakan manfaat
                  platform Dataloka Lebong
                </p>
              </motion.div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
                {featuredTestimonials.map((testimonial, index) => (
                  <TestimonialCard
                    key={testimonial.id}
                    testimonial={testimonial}
                    index={index}
                  />
                ))}
              </div>
              <div className="text-center">
                <Link href="/testimonials">
                  <Button
                    variant="outline"
                    size="lg"
                    className="hover:bg-orange-50 hover:border-orange-300 transition-colors duration-300 bg-transparent"
                  >
                    Lihat Semua Testimonial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Enhanced Stats Section */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-orange-600 via-orange-700 to-orange-800 text-primary-foreground overflow-hidden">
          <BatikPattern className="text-orange-300" opacity={0.06} />

          <div className="relative z-10 container px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
                Data Terkini Kabupaten Lebong
              </h2>
              <p className="text-orange-100 md:text-lg max-w-2xl mx-auto">
                Indikator utama pembangunan yang terus dipantau dan dianalisis
              </p>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <div className="text-4xl font-bold mb-2">10.45%</div>
                <div className="text-orange-200 text-sm mb-2">
                  Angka Kemiskinan
                </div>
                <div className="text-green-300 text-xs">
                  ↓ Menurun dari tahun sebelumnya
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <div className="text-4xl font-bold mb-2">2.55%</div>
                <div className="text-orange-200 text-sm mb-2">
                  Tingkat Pengangguran
                </div>
                <div className="text-green-300 text-xs">↓ Terus membaik</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <div className="text-4xl font-bold mb-2">73.54</div>
                <div className="text-orange-200 text-sm mb-2">
                  Indeks Pembangunan Manusia
                </div>
                <div className="text-green-300 text-xs">↑ Terus meningkat</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <div className="text-4xl font-bold mb-2">71.67%</div>
                <div className="text-orange-200 text-sm mb-2">
                  Partisipasi Angkatan Kerja
                </div>
                <div className="text-orange-300 text-xs">→ Stabil</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Enhanced CTA Section */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-orange-600 via-orange-700 to-orange-900 overflow-hidden">
          <BatikPattern className="text-orange-300" opacity={0.08} />

          <div className="relative z-10 container px-4 md:px-6 max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
                Mulai Eksplorasi Data Sekarang
              </h2>
              <p className="text-orange-100 md:text-xl max-w-2xl mx-auto">
                Akses dashboard interaktif dan dapatkan wawasan mendalam tentang
                perkembangan Kabupaten Lebong
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="inline-flex h-14 items-center justify-center rounded-lg px-8 text-lg font-medium shadow-2xl hover:scale-105 transition-all duration-300"
                  >
                    Buka Dashboard
                    <ArrowRight className="ml-2 h-6 w-6" />
                  </Button>
                </Link>
                <Link href="/data-selection">
                  <Button
                    size="lg"
                    variant="outline"
                    className="inline-flex h-14 items-center justify-center rounded-lg border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 text-lg font-medium text-white hover:bg-white/20 transition-all duration-300 hover:scale-105"
                  >
                    Pilih Data
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="relative flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-muted/50 overflow-hidden">
        <BatikPattern className="text-orange-600" opacity={0.015} />
        <div className="relative z-10 w-full flex flex-col sm:flex-row gap-2 items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Dataloka Lebong - Dashboard Strategis Kabupaten Lebong. Hak Cipta
            Dilindungi.
          </p>
          <nav className="sm:ml-auto flex gap-4 sm:gap-6">
            <Link
              className="text-xs hover:underline underline-offset-4 text-muted-foreground hover:text-foreground transition-colors duration-300"
              href="#"
            >
              Ketentuan Layanan
            </Link>
            <Link
              className="text-xs hover:underline underline-offset-4 text-muted-foreground hover:text-foreground transition-colors duration-300"
              href="#"
            >
              Kebijakan Privasi
            </Link>
            <Link
              className="text-xs hover:underline underline-offset-4 text-muted-foreground hover:text-foreground transition-colors duration-300"
              href="#"
            >
              Kontak
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
