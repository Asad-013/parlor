"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground/95 to-foreground" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white/70 text-sm">
            <Sparkles className="w-4 h-4 text-gold" />
            Limited Time Offer
          </div>

          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Ready for Your
            <br />
            <span className="bg-gradient-to-r from-gold to-rose bg-clip-text text-transparent">
              Beauty Transformation?
            </span>
          </h2>

          <p className="text-lg text-white/60 max-w-xl mx-auto">
            Book your first appointment today and get 20% off any service. Your journey to radiance starts with a single click.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button
                size="lg"
                className="bg-gradient-to-r from-gold to-gold/80 text-foreground hover:from-gold/90 hover:to-gold/70 shadow-xl shadow-gold/20 rounded-xl px-10 py-6 text-base font-semibold group"
              >
                Book Now — 20% Off
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="tel:+8801700000000">
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 rounded-xl px-10 py-6 text-base"
              >
                Call Us
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
