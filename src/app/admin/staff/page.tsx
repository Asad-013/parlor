"use client";

import { staff, branches } from "@/lib/mock-data";
import { Plus, Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function AdminStaffPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold">Staff</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your salon team</p>
        </div>
        <Button className="rounded-xl bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20">
          <Plus className="w-4 h-4 mr-2" /> Add Staff
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {staff.map((member, i) => {
          const branch = branches.find((b) => b.id === member.branchId);
          return (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-2xl border border-border/50 p-5 hover:shadow-lg hover:border-gold/20 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-gold/20 flex items-center justify-center text-2xl font-bold text-primary shrink-0">
                  {member.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold truncate">{member.name}</h3>
                    <div className={`w-2 h-2 rounded-full ${member.available ? "bg-green-500" : "bg-gray-300"}`} />
                  </div>
                  <p className="text-sm text-gold font-medium">{member.role}</p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{member.bio}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-xs">
                    <Star className="w-3 h-3 text-gold fill-gold" />{member.rating}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />{branch?.name}
                  </span>
                </div>
                <Badge variant={member.available ? "default" : "secondary"} className="text-xs">
                  {member.available ? "Available" : "Unavailable"}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-1 mt-3">
                {member.expertise.map((exp) => (
                  <span key={exp} className="px-2 py-0.5 rounded-full bg-accent text-xs text-muted-foreground">{exp}</span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
