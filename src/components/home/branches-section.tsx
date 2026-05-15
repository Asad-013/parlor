"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { branches, getServicesByBranch, getStaffByBranch } from "@/lib/mock-data";
import { MapPin, Clock, Star, Phone, ArrowRight, Scissors, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BranchesSection() {
  return (
    <section className="py-24 bg-background" id="branches">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Our Locations
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Visit Us <span className="gradient-text">Near You</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Find a Luxe Beauty branch near you. Each location offers unique services and expert staff.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {branches.map((branch, i) => {
            const branchServices = getServicesByBranch(branch.id);
            const branchStaff = getStaffByBranch(branch.id);

            return (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className="group bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500"
              >
                {/* Header */}
                <Link href={`/branches/${branch.slug}`}>
                  <div className="h-48 bg-gradient-to-br from-primary/5 via-accent to-gold-light/30 relative flex items-center justify-center cursor-pointer">
                    <MapPin className="w-12 h-12 text-primary/30 group-hover:text-primary/50 transition-colors" />
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 backdrop-blur-sm shadow-sm">
                      <Star className="w-3 h-3 text-gold fill-gold" />
                      <span className="text-xs font-semibold">{branch.rating}</span>
                      <span className="text-xs text-muted-foreground">({branch.reviewCount})</span>
                    </div>
                  </div>
                </Link>

                <div className="p-5 space-y-4">
                  <Link href={`/branches/${branch.slug}`}>
                    <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold group-hover:text-primary transition-colors cursor-pointer">
                      {branch.name}
                    </h3>
                  </Link>

                  <div className="space-y-2.5">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
                      <span className="text-sm text-muted-foreground">{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{branch.openHours}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{branch.phone}</span>
                    </div>
                  </div>

                  {/* Quick stats */}
                  <div className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Scissors className="w-3 h-3" />
                      {branchServices.length} services
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {branchStaff.length} specialists
                    </span>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Link href={`/branches/${branch.slug}`} className="flex-1">
                      <Button size="sm" variant="outline" className="w-full rounded-xl text-xs group/btn">
                        View Branch
                        <ArrowRight className="w-3 h-3 ml-1 group-hover/btn:translate-x-0.5 transition-transform" />
                      </Button>
                    </Link>
                    <Link href={`/booking?branch=${branch.id}`}>
                      <Button size="sm" className="rounded-xl text-xs">
                        Book Here
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Branches */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link href="/branches">
            <Button variant="outline" size="lg" className="rounded-xl px-8 group border-2">
              View All Branches
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
