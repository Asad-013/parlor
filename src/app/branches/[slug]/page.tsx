"use client";

import { use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  branches,
  serviceCategories,
  getServicesByBranch,
  getBranchPrice,
  getStaffByBranch,
  getPackagesByBranch,
} from "@/lib/mock-data";
import {
  MapPin,
  Clock,
  Star,
  Phone,
  Mail,
  ArrowRight,
  Calendar,
  Users,
  Scissors,
  Check,
  Sparkles,
  Wifi,
  Car,
  Coffee,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const amenityIcons: Record<string, React.ElementType> = {
  "Free WiFi": Wifi,
  "Valet Parking": Car,
  "Street Parking": Car,
  "Complimentary Beverages": Coffee,
  "Complimentary Tea": Coffee,
  "Complimentary Coffee": Coffee,
};

export default function BranchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const branch = branches.find((b) => b.slug === slug);

  if (!branch) {
    notFound();
  }

  const branchServices = getServicesByBranch(branch.id);
  const branchStaff = getStaffByBranch(branch.id);
  const branchPackages = getPackagesByBranch(branch.id);
  const categories = [...new Set(branchServices.map((s) => s.categoryId))];
  const categoryData = categories
    .map((cId) => serviceCategories.find((c) => c.id === cId))
    .filter(Boolean);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cream via-rose-light/20 to-gold-light/30" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-gold/8 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl"
            >
              <Link
                href="/branches"
                className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
              >
                ← All Branches
              </Link>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-gold flex items-center justify-center shadow-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold">
                    {branch.name}
                  </h1>
                  <p className="text-muted-foreground">{branch.location}, Dhaka</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border/50 shadow-sm">
                  <Star className="w-4 h-4 text-gold fill-gold" />
                  <span className="font-bold">{branch.rating}</span>
                  <span className="text-sm text-muted-foreground">({branch.reviewCount} reviews)</span>
                </div>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Scissors className="w-4 h-4" />
                  {branchServices.length} Services
                </span>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  {branchStaff.length} Specialists
                </span>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {branch.totalBookings.toLocaleString()}+ Bookings
                </span>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {branch.description}
              </p>

              <div className="flex flex-wrap gap-3">
                <Link href={`/booking?branch=${branch.id}`}>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-primary to-primary/80 shadow-xl shadow-primary/25 rounded-xl px-8 py-6 text-base group"
                  >
                    Book at {branch.name}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <a href={`tel:${branch.phone.replace(/\s/g, "")}`}>
                  <Button size="lg" variant="outline" className="rounded-xl px-8 py-6 text-base">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Branch
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Branch Info Cards */}
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: MapPin, label: "Address", value: branch.address },
                {
                  icon: Clock,
                  label: "Opening Hours",
                  value: `Weekday: ${branch.openHours}`,
                  sub: `Weekend: ${branch.weekendHours}`,
                },
                { icon: Phone, label: "Phone", value: branch.phone },
                { icon: Mail, label: "Email", value: branch.email },
              ].map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-5 border border-border/50"
                >
                  <info.icon className="w-5 h-5 text-primary mb-3" />
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                    {info.label}
                  </p>
                  <p className="text-sm font-medium">{info.value}</p>
                  {"sub" in info && info.sub && (
                    <p className="text-sm text-muted-foreground">{info.sub}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Amenities */}
        <section className="py-12 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold">
                Branch Amenities
              </h2>
            </motion.div>
            <div className="flex flex-wrap gap-3">
              {branch.amenities.map((amenity) => {
                const Icon = amenityIcons[amenity] || Sparkles;
                return (
                  <div
                    key={amenity}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border/50 text-sm font-medium"
                  >
                    <Icon className="w-4 h-4 text-gold" />
                    {amenity}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services at this Branch */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                Available Services
              </span>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold mt-2">
                Services at <span className="gradient-text">{branch.name}</span>
              </h2>
              <p className="text-muted-foreground mt-2">
                {branchServices.length} services available at this branch with branch-specific pricing
              </p>
            </motion.div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categoryData.map((cat) => (
                <a
                  key={cat!.id}
                  href={`#cat-${cat!.id}`}
                  className="px-4 py-2 rounded-xl bg-accent hover:bg-gold/10 border border-transparent hover:border-gold/20 text-sm font-medium transition-all"
                >
                  {cat!.icon} {cat!.name}
                </a>
              ))}
            </div>

            {/* Services grouped by category */}
            <div className="space-y-10">
              {categoryData.map((cat) => {
                const catServices = branchServices.filter(
                  (s) => s.categoryId === cat!.id
                );
                return (
                  <div key={cat!.id} id={`cat-${cat!.id}`}>
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                      <span className="text-xl">{cat!.icon}</span>
                      {cat!.name}
                      <Badge variant="secondary" className="text-xs">
                        {catServices.length}
                      </Badge>
                    </h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {catServices.map((service) => {
                        const branchPrice = getBranchPrice(service, branch.id);
                        const hasBranchPrice = branchPrice !== service.price;
                        return (
                          <motion.div
                            key={service.id}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -4 }}
                            className="bg-card rounded-2xl p-5 border border-border/50 hover:border-gold/30 hover:shadow-lg transition-all group"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold group-hover:text-primary transition-colors">
                                {service.name}
                              </h4>
                              <div className="flex items-center gap-1 shrink-0 ml-2">
                                <Star className="w-3 h-3 text-gold fill-gold" />
                                <span className="text-xs font-medium">{service.rating}</span>
                              </div>
                            </div>
                            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                              {service.description}
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-lg font-bold text-primary">
                                  ৳{branchPrice.toLocaleString()}
                                </span>
                                {hasBranchPrice && (
                                  <span className="text-xs text-muted-foreground line-through">
                                    ৳{service.price.toLocaleString()}
                                  </span>
                                )}
                                <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                                  <Clock className="w-3 h-3" />
                                  {service.duration}m
                                </span>
                              </div>
                              <Link href={`/booking?branch=${branch.id}&service=${service.id}`}>
                                <Button
                                  size="sm"
                                  className="rounded-xl text-xs h-8 group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                                  variant="outline"
                                >
                                  Book
                                </Button>
                              </Link>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Staff at this Branch */}
        <section className="py-16 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                Our Team
              </span>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold mt-2">
                Meet the <span className="gradient-text">{branch.name}</span> Team
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {branchStaff.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-gold/30 hover:shadow-xl transition-all group"
                >
                  <div className="h-40 bg-gradient-to-br from-primary/10 via-rose-light/10 to-gold-light/20 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-gold/30 flex items-center justify-center text-3xl font-bold text-primary">
                      {member.name[0]}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {member.name}
                      </h3>
                      <div className={`w-2.5 h-2.5 rounded-full ${member.available ? "bg-green-500" : "bg-gray-300"}`} />
                    </div>
                    <p className="text-sm text-gold font-medium">{member.role}</p>
                    <p className="text-xs text-muted-foreground mt-2">{member.bio}</p>
                    <div className="flex items-center gap-1 mt-3">
                      <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                      <span className="text-sm font-medium">{member.rating}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {member.expertise.map((exp) => (
                        <span
                          key={exp}
                          className="px-2 py-0.5 rounded-full bg-accent text-xs text-muted-foreground"
                        >
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Packages at this Branch */}
        {branchPackages.length > 0 && (
          <section className="py-16 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-10"
              >
                <span className="text-sm font-medium text-primary uppercase tracking-widest">
                  Special Offers
                </span>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold mt-2">
                  Packages at <span className="gradient-text">{branch.name}</span>
                </h2>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {branchPackages.map((pkg, i) => (
                  <motion.div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -6 }}
                    className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-gold/30 hover:shadow-xl transition-all"
                  >
                    {pkg.badge && (
                      <div className="px-4 pt-4">
                        <span className="px-3 py-1 rounded-full bg-gradient-to-r from-primary to-gold text-white text-xs font-bold">
                          {pkg.badge}
                        </span>
                      </div>
                    )}
                    <div className="p-5 space-y-4">
                      <div>
                        <span className="text-xs font-medium text-gold uppercase tracking-wider">
                          {pkg.type}
                        </span>
                        <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold mt-1">
                          {pkg.name}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">{pkg.description}</p>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-primary">
                          ৳{pkg.price.toLocaleString()}
                        </span>
                        <span className="text-sm text-muted-foreground line-through">
                          ৳{pkg.originalPrice.toLocaleString()}
                        </span>
                        <Badge className="bg-destructive/10 text-destructive border-0 text-xs">
                          -{pkg.discount}%
                        </Badge>
                      </div>

                      <ul className="space-y-2">
                        {pkg.services.map((s) => (
                          <li key={s} className="flex items-center gap-2 text-sm">
                            <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                            <span className="text-muted-foreground">{s}</span>
                          </li>
                        ))}
                      </ul>

                      <Link href={`/booking?branch=${branch.id}`} className="block">
                        <Button className="w-full rounded-xl">Book Package</Button>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground/95 to-foreground" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-white">
                Ready to Visit{" "}
                <span className="bg-gradient-to-r from-gold to-rose bg-clip-text text-transparent">
                  {branch.name}
                </span>
                ?
              </h2>
              <p className="text-white/60 max-w-xl mx-auto">
                Book your appointment now and experience premium beauty services with our expert team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={`/booking?branch=${branch.id}`}>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-gold to-gold/80 text-foreground hover:from-gold/90 hover:to-gold/70 shadow-xl rounded-xl px-10 py-6 text-base font-semibold group"
                  >
                    Book Appointment
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <a href={`tel:${branch.phone.replace(/\s/g, "")}`}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 rounded-xl px-10 py-6 text-base"
                  >
                    Call {branch.phone}
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
