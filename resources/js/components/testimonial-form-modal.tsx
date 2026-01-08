import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Star, MessageSquare, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { router } from "@inertiajs/react";

interface TestimonialFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TestimonialFormModal({
  open,
  onOpenChange,
}: TestimonialFormModalProps) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    rating: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      formData.rating === 0
    ) {
      alert("Please fill in all fields and provide a rating");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitted(true);
        // Reset form after a delay
        setTimeout(() => {
          setFormData({ name: "", description: "", rating: 0 });
          setSubmitted(false);
          onOpenChange(false);
          router.reload();
        }, 3000);
      } else {
        throw new Error(result.error || "Failed to submit testimonial");
      }
    } catch (error) {
      alert((error as Error).message || "Failed to submit testimonial");
    } finally {
      setLoading(false);
    }
  };

  const handleRatingClick = (rating: number) => {
    setFormData({ ...formData, rating });
  };

  const handleClose = () => {
    if (!loading) {
      setFormData({ name: "", description: "", rating: 0 });
      setSubmitted(false);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Berikan Ulasan Anda
                </DialogTitle>
                <DialogDescription>
                  Bantu kami meningkatkan kualitas layanan dengan berbagi
                  pengalaman Anda tentang Dataloka Lebong. Ulasan Anda sangat berharga
                  bagi kami!
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-6 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Anda</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Masukkan nama Anda"
                    maxLength={100}
                    disabled={loading}
                  />
                  <p className="text-xs text-muted-foreground">
                    {formData.name.length}/100 karakter
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rating">Rating</Label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleRatingClick(star)}
                        disabled={loading}
                        className="p-1 hover:scale-110 transition-transform disabled:cursor-not-allowed"
                      >
                        <Star
                          className={`h-6 w-6 ${star <= formData.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300 hover:text-yellow-400"
                            }`}
                        />
                      </button>
                    ))}
                    {formData.rating > 0 && (
                      <span className="ml-2 text-sm text-muted-foreground">
                        {formData.rating} dari 5 bintang
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Ulasan Anda</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Berikan ulasan Anda tentang Dataloka Lebong..."
                    rows={4}
                    maxLength={1000}
                    disabled={loading}
                  />
                  <p className="text-xs text-muted-foreground">
                    {formData.description.length}/1000 karakter
                  </p>
                </div>

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleClose}
                    disabled={loading}
                  >
                    Batal
                  </Button>
                  <Button type="submit" disabled={loading}>
                    {loading ? "Menyimpan..." : "Simpan Ulasan"}
                  </Button>
                </DialogFooter>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-8"
            >
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <DialogTitle className="text-xl mb-2">Terima Kasih!</DialogTitle>
              <DialogDescription className="text-base">
                Ulasan Anda telah berhasil disimpan. Ulasan Anda akan diperiksa
                dan dipublikasikan segera.
              </DialogDescription>
              <div className="mt-6">
                <Button onClick={handleClose} className="w-full">
                  Tutup
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
