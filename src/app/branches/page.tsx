"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { branches, getServicesByBranch, getStaffByBranch } from "@/lib/mock-data";
import { MapPin, Clock, Star, Phone, Users, Scissors, ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BranchesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        {/* Hero */}
        <section className="py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cream via-rose-light/20 to-gold-light/30" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                Our Locations
              </span>
              <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
                Find Your Nearest <span className="gradient-text">Luxe Beauty</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                Each branch offers a unique experience tailored to its neighborhood. Explore our locations and discover the services available near you.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Branch Cards */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {branches.map((branch, i) => {
                const branchServices = getServicesByBranch(branch.id);
                const branchStaff = getStaffByBranch(branch.id);
                const categories = [...new Set(branchServices.map((s) => s.categoryId))];

                return (
                  <motion.div
                    key={branch.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-card rounded-3xl overflow-hidden border border-border/50 hover:border-gold/30 hover:shadow-2xl hover:shadow-gold/5 transition-all duration-500 group"
                  >
                    <div className="grid lg:grid-cols-5 gap-0">
                      {/* Image / Visual */}
                      <div className="lg:col-span-2 h-64 lg:h-auto bg-gradient-to-br from-primary/10 via-rose-light/20 to-gold-light/30 relative flex items-center justify-center overflow-hidden">
                        <div className="text-center space-y-3 p-8">
                          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-gold flex items-center justify-center shadow-lg">
                            <MapPin className="w-8 h-8 text-white" />
                          </div>
                          <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold">{branch.name}</h3>
                          <p className="text-sm text-muted-foreground">{branch.location}</p>
                        </div>
                        {/* Rating badge */}
                        <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm shadow-sm">
                          <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                          <span className="text-sm font-bold">{branch.rating}</span>
                          <span className="text-xs text-muted-foreground">({branch.reviewCount})</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="lg:col-span-3 p-6 lg:p-8 flex flex-col justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            {branch.description}
                          </p>

                          {/* Info Grid */}
                          <div className="grid sm:grid-cols-2 gap-4 mb-6">
                            <div className="flex items-start gap-3">
                              <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Address</p>
                                <p className="text-sm">{branch.address}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Clock className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Hours</p>
                                <p className="text-sm">Weekday: {branch.openHours}</p>
                                <p className="text-sm">Weekend: {branch.weekendHours}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Contact</p>
                                <p className="text-sm">{branch.phone}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Scissors className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Available</p>
                                <p className="text-sm">{branchServices.length} services · {branchStaff.length} specialists</p>
                              </div>
                            </div>
                          </div>

                          {/* Quick Stats */}
                          <div className="flex flex-wrap gap-2 mb-6">
                            {branch.amenities.slice(0, 4).map((amenity) => (
                              <span key={amenity} className="px-3 py-1 rounded-full bg-accent text-xs font-medium text-muted-foreground">
                                {amenity}
                              </span>
                            ))}
                            {branch.amenities.length > 4 && (
                              <span className="px-3 py-1 rounded-full bg-gold/10 text-xs font-medium text-gold">
                                +{branch.amenities.length - 4} more
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-3">
                          <Link href={`/branches/${branch.slug}`}>
                            <Button className="rounded-xl bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20 group/btn">
                              View Branch
                              <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                            </Button>
                          </Link>
                          <Link href={`/booking?branch=${branch.id}`}>
                            <Button variant="outline" className="rounded-xl">
                              <Calendar className="w-4 h-4 mr-2" />
                              Book Here
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
