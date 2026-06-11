"use client";

import { motion } from "framer-motion";
import { BarChart3, Users, MousePointerClick, Activity } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { label: "Total Views", value: "12,450", icon: Users, change: "+14%" },
    { label: "Project Clicks", value: "3,210", icon: MousePointerClick, change: "+5%" },
    { label: "Contact Submissions", value: "45", icon: Activity, change: "+2%" },
    { label: "Resume Downloads", value: "128", icon: BarChart3, change: "+22%" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Analytics Dashboard</h1>
        <p className="text-muted-foreground text-lg">Mock portfolio performance metrics.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-secondary/30 backdrop-blur-md p-6 rounded-2xl border border-white/10"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-primary/10 text-primary rounded-lg">
                  <Icon size={24} />
                </div>
                <span className="text-emerald-400 text-sm font-medium bg-emerald-400/10 px-2 py-1 rounded-full">
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}