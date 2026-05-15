"use client";

import { motion } from "framer-motion";
import {
  dashboardStats,
  appointments,
  popularServicesData,
  revenueData,
} from "@/lib/mock-data";
import {
  CalendarDays,
  DollarSign,
  Users,
  Star,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Clock,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const statCards = [
  {
    title: "Total Bookings",
    value: dashboardStats.totalBookings.toLocaleString(),
    change: dashboardStats.bookingsChange,
    icon: CalendarDays,
    gradient: "from-blue-500 to-blue-600",
  },
  {
    title: "Revenue",
    value: `৳${(dashboardStats.revenue / 1000).toFixed(0)}K`,
    change: dashboardStats.revenueChange,
    icon: DollarSign,
    gradient: "from-green-500 to-emerald-600",
  },
  {
    title: "New Customers",
    value: dashboardStats.newCustomers.toString(),
    change: dashboardStats.customersChange,
    icon: Users,
    gradient: "from-purple-500 to-purple-600",
  },
  {
    title: "Avg Rating",
    value: dashboardStats.avgRating.toString(),
    change: 2.1,
    icon: Star,
    gradient: "from-amber-500 to-orange-500",
  },
];

const statusColors: Record<string, string> = {
  upcoming: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  pending: "bg-yellow-100 text-yellow-700",
};

export default function AdminDashboard() {
  const recentAppointments = appointments.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here&apos;s your salon overview.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-2xl p-5 border border-border/50 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-3">
              {stat.change > 0 ? (
                <TrendingUp className="w-3.5 h-3.5 text-green-500" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-red-500" />
              )}
              <span className={`text-xs font-medium ${stat.change > 0 ? "text-green-500" : "text-red-500"}`}>
                {stat.change > 0 ? "+" : ""}{stat.change}%
              </span>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart Placeholder */}
        <div className="lg:col-span-2 bg-card rounded-2xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-lg">Revenue Overview</h2>
            <select className="text-sm border rounded-lg px-2 py-1 bg-transparent">
              <option>Last 5 months</option>
            </select>
          </div>
          {/* Simple bar chart */}
          <div className="flex items-end gap-4 h-48 px-4">
            {revenueData.map((d) => {
              const maxRevenue = Math.max(...revenueData.map((r) => r.revenue));
              const height = (d.revenue / maxRevenue) * 100;
              return (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    ৳{(d.revenue / 1000).toFixed(0)}K
                  </span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full bg-gradient-to-t from-primary to-primary/60 rounded-t-lg min-h-[8px] relative group cursor-pointer hover:from-primary/90 transition-colors"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 hidden group-hover:block bg-foreground text-background text-xs px-2 py-1 rounded-md whitespace-nowrap">
                      {d.bookings} bookings
                    </div>
                  </motion.div>
                  <span className="text-xs text-muted-foreground">{d.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Popular Services */}
        <div className="bg-card rounded-2xl p-6 border border-border/50">
          <h2 className="font-semibold text-lg mb-4">Popular Services</h2>
          <div className="space-y-4">
            {popularServicesData.map((service, i) => (
              <div key={service.name} className="flex items-center gap-3">
                <span className="text-sm font-bold text-muted-foreground w-5">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{service.name}</p>
                  <p className="text-xs text-muted-foreground">{service.bookings} bookings</p>
                </div>
                <span className="text-sm font-semibold text-primary">
                  ৳{(service.revenue / 1000).toFixed(0)}K
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
        <div className="flex items-center justify-between p-6 pb-4">
          <h2 className="font-semibold text-lg">Recent Appointments</h2>
          <button className="text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-border">
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Customer</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Service</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Staff</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentAppointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-accent/50 transition-colors">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/20 to-gold/20 flex items-center justify-center text-xs font-bold">
                        {apt.customerName[0]}
                      </div>
                      <span className="font-medium">{apt.customerName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-muted-foreground">{apt.service}</td>
                  <td className="px-6 py-3 text-muted-foreground">{apt.staff}</td>
                  <td className="px-6 py-3 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {apt.time}, {apt.date}
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <Badge variant="secondary" className={`${statusColors[apt.status]} border-0 capitalize text-xs`}>
                      {apt.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-3 text-right font-medium">৳{apt.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
