"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { services, serviceCategories } from "@/lib/mock-data";
import { Star, Clock, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = services.filter((s) => {
    const matchesCategory = activeCategory === "all" || s.categoryId === activeCategory;
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              Our Services
            </span>
            <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
              All <span className="gradient-text">Beauty Services</span>
            </h1>
            <p className="text-muted-foreground">
              Browse our full range of premium beauty services. Find the perfect treatment for you.
            </p>
          </motion.div>

          {/* Search & Filters */}
          <div className="mb-8 space-y-4">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-xl border-border/50 focus:border-primary"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === "all"
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-accent hover:bg-accent/80 text-muted-foreground"
                }`}
              >
                All
              </button>
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeCategory === cat.id
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "bg-accent hover:bg-accent/80 text-muted-foreground"
                  }`}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Services Grid */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4 }}
                className="group bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500"
              >
                <div className="relative h-44 bg-gradient-to-br from-primary/10 via-rose/5 to-gold/10 flex items-center justify-center">
                  <span className="text-4xl">
                    {serviceCategories.find((c) => c.id === service.categoryId)?.icon}
                  </span>
                  {service.popular && (
                    <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-gold/90 text-white text-xs font-semibold">
                      Popular
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {service.name}
                    </h3>
                    <div className="flex items-center gap-0.5 shrink-0 ml-2">
                      <Star className="w-3 h-3 text-gold fill-gold" />
                      <span className="text-xs font-medium">{service.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{service.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-primary">৳{service.price.toLocaleString()}</span>
                      <span className="text-xs text-muted-foreground ml-2 inline-flex items-center gap-0.5">
                        <Clock className="w-3 h-3" />{service.duration}m
                      </span>
                    </div>
                    <Link href="/booking">
                      <Button size="sm" className="rounded-xl text-xs h-8">
                        Book
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No services found. Try adjusting your search.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
