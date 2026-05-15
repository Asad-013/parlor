"use client";

import { motion } from "framer-motion";
import { serviceCategories, services } from "@/lib/mock-data";
import { Star, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ServicesSection() {
  const popularServices = services.filter((s) => s.popular);

  return (
    <section className="py-24 bg-background relative overflow-hidden" id="services">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Our Services
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Discover Your <span className="gradient-text">Perfect Look</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From head to toe, we offer a comprehensive range of beauty services designed to make you feel and look your absolute best.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-4 mb-16"
        >
          {serviceCategories.map((cat) => (
            <motion.div
              key={cat.id}
              variants={item}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-card hover:bg-accent border border-transparent hover:border-gold/20 cursor-pointer transition-all group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">{cat.icon}</span>
              <span className="text-xs font-medium text-center leading-tight">{cat.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Popular Services */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {popularServices.map((service) => (
            <motion.div
              key={service.id}
              variants={item}
              whileHover={{ y: -6 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-52 bg-gradient-to-br from-primary/10 via-rose/5 to-gold/10 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl">{serviceCategories.find((c) => c.id === service.categoryId)?.icon}</span>
                </div>
                {service.popular && (
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-gold/90 text-white text-xs font-semibold shadow-lg">
                    Popular
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent" />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                    <span className="text-sm font-medium">{service.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-bold text-primary">৳{service.price.toLocaleString()}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {service.duration} min
                    </span>
                  </div>
                  <Link href="/booking">
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-xl text-xs group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                    >
                      Book Now
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/services">
            <Button
              variant="outline"
              size="lg"
              className="rounded-xl px-8 group border-2"
            >
              View All Services
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
