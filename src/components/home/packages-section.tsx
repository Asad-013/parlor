"use client";

import { motion } from "framer-motion";
import { packages } from "@/lib/mock-data";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function PackagesSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-cream to-background relative overflow-hidden" id="packages">
      <div className="absolute top-0 left-0 w-72 h-72 bg-rose/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Special Packages
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Exclusive <span className="gradient-text">Beauty Packages</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Save more with our curated beauty packages. Designed for maximum value and pampering.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative bg-card rounded-2xl overflow-hidden border transition-all duration-500 ${
                pkg.badge === "Most Popular"
                  ? "border-gold/50 shadow-xl shadow-gold/10 ring-1 ring-gold/20"
                  : "border-border/50 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5"
              }`}
            >
              {/* Badge */}
              {pkg.badge && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-primary to-gold text-white text-xs font-bold shadow-lg">
                    {pkg.badge}
                  </span>
                </div>
              )}

              {/* Image */}
              <div className="h-40 bg-gradient-to-br from-primary/10 via-rose/5 to-gold/10 flex items-center justify-center relative">
                <Sparkles className="w-12 h-12 text-gold/40" />
                {/* Discount Badge */}
                <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-destructive text-white flex items-center justify-center">
                  <span className="text-xs font-bold">-{pkg.discount}%</span>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <span className="text-xs font-medium text-gold uppercase tracking-wider">{pkg.type}</span>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold mt-1">{pkg.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{pkg.description}</p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-primary">৳{pkg.price.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground line-through">৳{pkg.originalPrice.toLocaleString()}</span>
                </div>

                {/* Services List */}
                <ul className="space-y-2">
                  {pkg.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm">
                      <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                      <span className="text-muted-foreground">{s}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/booking" className="block">
                  <Button
                    className={`w-full rounded-xl ${
                      pkg.badge === "Most Popular"
                        ? "bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20"
                        : ""
                    }`}
                    variant={pkg.badge === "Most Popular" ? "default" : "outline"}
                  >
                    Book Package
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
