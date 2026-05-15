"use client";

import { motion } from "framer-motion";
import { Crown, Gift, Star, Users, TrendingUp } from "lucide-react";

const tiers = [
  { name: "Bronze", minPoints: 0, maxPoints: 999, color: "from-orange-400 to-orange-600", perks: ["5% discount on all services", "Birthday surprise", "Priority booking"], members: 234 },
  { name: "Silver", minPoints: 1000, maxPoints: 2999, color: "from-gray-400 to-gray-500", perks: ["10% discount on all services", "Birthday reward (৳500)", "Free hair spa monthly", "Priority booking"], members: 156 },
  { name: "Gold", minPoints: 3000, maxPoints: 5999, color: "from-yellow-400 to-amber-500", perks: ["15% discount on all services", "Birthday reward (৳1000)", "Free monthly facial", "VIP lounge access", "Exclusive event invites"], members: 89 },
  { name: "Platinum", minPoints: 6000, maxPoints: 99999, color: "from-purple-400 to-purple-600", perks: ["20% discount on all services", "Birthday reward (৳2000)", "Monthly spa session", "Personal beauty consultant", "VIP lounge access", "All exclusive events"], members: 32 },
];

const stats = [
  { label: "Active Members", value: "511", icon: Users, color: "text-blue-500" },
  { label: "Total Points Issued", value: "1.2M", icon: Star, color: "text-gold" },
  { label: "Referral Bonus Given", value: "৳125K", icon: Gift, color: "text-green-500" },
  { label: "Retention Rate", value: "87%", icon: TrendingUp, color: "text-purple-500" },
];

export default function AdminMembershipPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold">Membership & Loyalty</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage membership tiers and loyalty rewards</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-2xl p-5 border border-border/50"
          >
            <stat.icon className={`w-6 h-6 ${stat.color} mb-2`} />
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Tiers */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tiers.map((tier, i) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="bg-card rounded-2xl border border-border/50 overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className={`h-24 bg-gradient-to-br ${tier.color} flex items-center justify-center`}>
              <Crown className="w-10 h-10 text-white/80" />
            </div>
            <div className="p-5">
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold">{tier.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">{tier.minPoints.toLocaleString()} - {tier.maxPoints.toLocaleString()} points</p>
              <p className="text-sm font-medium mb-1">{tier.members} members</p>
              <ul className="space-y-1.5 mt-3">
                {tier.perks.map((perk) => (
                  <li key={perk} className="text-xs text-muted-foreground flex items-start gap-1.5">
                    <Star className="w-3 h-3 text-gold shrink-0 mt-0.5" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
