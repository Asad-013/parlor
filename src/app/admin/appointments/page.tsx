"use client";

import { useState } from "react";
import { appointments } from "@/lib/mock-data";
import { Search, Clock, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const statusColors: Record<string, string> = {
  upcoming: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  pending: "bg-yellow-100 text-yellow-700",
};

const statusOptions = ["all", "upcoming", "pending", "completed", "cancelled"];

export default function AdminAppointmentsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = appointments.filter((a) => {
    const matchesSearch = a.customerName.toLowerCase().includes(search.toLowerCase()) || a.service.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold">Appointments</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage and track all appointments</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search appointments..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 rounded-xl" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statusOptions.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                statusFilter === s ? "bg-primary text-primary-foreground" : "bg-accent text-muted-foreground hover:bg-accent/80"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Customer</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Service</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Staff</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Branch</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Schedule</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((apt) => (
                <tr key={apt.id} className="hover:bg-accent/50 transition-colors">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/20 to-gold/20 flex items-center justify-center text-xs font-bold">{apt.customerName[0]}</div>
                      <div>
                        <p className="font-medium">{apt.customerName}</p>
                        <p className="text-xs text-muted-foreground">{apt.customerPhone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3">{apt.service}</td>
                  <td className="px-6 py-3 text-muted-foreground">{apt.staff}</td>
                  <td className="px-6 py-3 text-muted-foreground">{apt.branch}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{apt.time}</span>
                      <span className="text-xs">({apt.date})</span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <Badge variant="secondary" className={`${statusColors[apt.status]} border-0 capitalize text-xs`}>{apt.status}</Badge>
                  </td>
                  <td className="px-6 py-3 text-right font-medium">৳{apt.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">No appointments found.</div>
        )}
      </div>
    </div>
  );
}
