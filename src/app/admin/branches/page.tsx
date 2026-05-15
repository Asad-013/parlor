"use client";

import { branches, getServicesByBranch, getStaffByBranch, getPackagesByBranch } from "@/lib/mock-data";
import { Plus, MapPin, Clock, Phone, Star, Edit, ExternalLink, Users, Scissors, Package, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AdminBranchesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold">Branches</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your salon locations and published content</p>
        </div>
        <Button className="rounded-xl bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20">
          <Plus className="w-4 h-4 mr-2" /> Add Branch
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {branches.map((branch, i) => {
          const branchServices = getServicesByBranch(branch.id);
          const branchStaff = getStaffByBranch(branch.id);
          const branchPackages = getPackagesByBranch(branch.id);

          return (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl border border-border/50 overflow-hidden hover:shadow-lg hover:border-gold/20 transition-all"
            >
              {/* Header */}
              <div className="h-36 bg-gradient-to-br from-primary/10 via-rose-light/20 to-gold-light/30 flex items-center justify-center relative">
                <MapPin className="w-10 h-10 text-primary/30" />
                <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 shadow-sm">
                  <Star className="w-3 h-3 text-gold fill-gold" />
                  <span className="text-xs font-bold">{branch.rating}</span>
                  <span className="text-xs text-muted-foreground">({branch.reviewCount})</span>
                </div>
                <Badge className="absolute top-3 left-3 bg-green-100 text-green-700 border-0 text-xs">
                  Published
                </Badge>
              </div>

              <div className="p-5 space-y-4">
                {/* Title */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold">{branch.name}</h3>
                    <p className="text-xs text-muted-foreground">/{branch.slug}</p>
                  </div>
                  <div className="flex gap-1">
                    <Link href={`/branches/${branch.slug}`} target="_blank">
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-lg" title="View published page">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-lg">
                      <Edit className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground line-clamp-2">{branch.description}</p>

                {/* Published Content Stats */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-accent rounded-xl p-3 text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Scissors className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="text-lg font-bold">{branchServices.length}</p>
                    <p className="text-xs text-muted-foreground">Services</p>
                  </div>
                  <div className="bg-accent rounded-xl p-3 text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Users className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="text-lg font-bold">{branchStaff.length}</p>
                    <p className="text-xs text-muted-foreground">Staff</p>
                  </div>
                  <div className="bg-accent rounded-xl p-3 text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Package className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="text-lg font-bold">{branchPackages.length}</p>
                    <p className="text-xs text-muted-foreground">Packages</p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{branch.openHours} (WD) · {branch.weekendHours} (WE)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-3.5 h-3.5" />
                    <span>{branch.email}</span>
                  </div>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-1.5">
                  {branch.amenities.map((a) => (
                    <span key={a} className="px-2 py-0.5 rounded-full bg-gold/10 text-xs text-gold font-medium">
                      {a}
                    </span>
                  ))}
                </div>

                {/* Booking stats */}
                <div className="flex items-center justify-between pt-2 border-t border-border text-sm">
                  <span className="text-muted-foreground">Total bookings</span>
                  <span className="font-bold">{branch.totalBookings.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
