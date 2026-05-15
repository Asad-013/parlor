"use client";

import { motion } from "framer-motion";
import { Plus, Tag, Calendar, Percent, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const campaigns = [
  { id: "c1", name: "Summer Glow Festival", type: "Seasonal", discount: 30, code: "SUMMER30", startDate: "Jun 1, 2026", endDate: "Aug 31, 2026", status: "active", usageCount: 145, description: "30% off all facial and skin treatments" },
  { id: "c2", name: "Bridal Season Special", type: "Combo", discount: 25, code: "BRIDE25", startDate: "May 1, 2026", endDate: "Jul 31, 2026", status: "active", usageCount: 67, description: "25% off bridal packages" },
  { id: "c3", name: "First Visit Welcome", type: "Promo", discount: 20, code: "WELCOME20", startDate: "Jan 1, 2026", endDate: "Dec 31, 2026", status: "active", usageCount: 312, description: "20% off for first-time customers" },
  { id: "c4", name: "Eid Collection", type: "Seasonal", discount: 15, code: "EID15", startDate: "Mar 15, 2026", endDate: "Apr 15, 2026", status: "expired", usageCount: 234, description: "15% off all services during Eid" },
  { id: "c5", name: "Refer a Friend", type: "Referral", discount: 10, code: "REFER10", startDate: "Jan 1, 2026", endDate: "Dec 31, 2026", status: "active", usageCount: 89, description: "Both you and your friend get 10% off" },
];

export default function AdminCampaignsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold">Campaigns</h1>
          <p className="text-muted-foreground text-sm mt-1">Create and manage promotions & discounts</p>
        </div>
        <Button className="rounded-xl bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20">
          <Plus className="w-4 h-4 mr-2" /> Create Campaign
        </Button>
      </div>

      <div className="grid gap-4">
        {campaigns.map((campaign, i) => (
          <motion.div
            key={campaign.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-2xl border border-border/50 p-5 hover:shadow-lg transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Discount Badge */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-gold/10 flex items-center justify-center shrink-0">
                <div className="text-center">
                  <span className="text-xl font-bold text-primary">{campaign.discount}%</span>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-lg">{campaign.name}</h3>
                  <Badge variant="secondary" className="text-xs">{campaign.type}</Badge>
                  <Badge
                    variant="secondary"
                    className={`text-xs border-0 ${campaign.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}
                  >
                    {campaign.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{campaign.description}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground flex-wrap">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    Code: <code className="font-mono font-bold text-foreground bg-accent px-1.5 py-0.5 rounded">{campaign.code}</code>
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {campaign.startDate} — {campaign.endDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <Percent className="w-3 h-3" />
                    {campaign.usageCount} used
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 shrink-0">
                <Button size="sm" variant="outline" className="rounded-xl text-xs">
                  <Copy className="w-3 h-3 mr-1" /> Copy Code
                </Button>
                <Button size="sm" variant="outline" className="rounded-xl text-xs">Edit</Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
