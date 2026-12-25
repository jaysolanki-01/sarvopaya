"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const growthData = [
  { month: "Jan", roas: 2.1, leads: 38, revenue: 180 },
  { month: "Feb", roas: 2.4, leads: 52, revenue: 220 },
  { month: "Mar", roas: 2.8, leads: 61, revenue: 310 },
  { month: "Apr", roas: 3.2, leads: 74, revenue: 390 },
  { month: "May", roas: 3.5, leads: 88, revenue: 450 },
  { month: "Jun", roas: 3.9, leads: 102, revenue: 530 },
  { month: "Jul", roas: 4.2, leads: 119, revenue: 620 },
  { month: "Aug", roas: 4.6, leads: 134, revenue: 710 },
  { month: "Sep", roas: 4.9, leads: 148, revenue: 800 },
  { month: "Oct", roas: 5.3, leads: 162, revenue: 890 },
  { month: "Nov", roas: 5.8, leads: 178, revenue: 980 },
  { month: "Dec", roas: 6.2, leads: 195, revenue: 1120 },
];

const stats = [
  { label: "Avg. ROAS", value: "6.2×", sub: "Return on ad spend" },
  { label: "Lead Growth", value: "5×", sub: "Month 1 to Month 12" },
  { label: "Revenue Lift", value: "+523%", sub: "Across client portfolio" },
  { label: "Avg. CPA Drop", value: "−38%", sub: "Cost per acquisition" },
];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-black/90 px-4 py-3 text-sm shadow-2xl backdrop-blur-sm">
      <p className="mb-1.5 font-heading text-xs font-semibold uppercase tracking-wider text-white/40">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="font-semibold" style={{ color: entry.color }}>
          {entry.name === "roas" ? `ROAS ${entry.value}×` : entry.name === "leads" ? `${entry.value} leads` : `₹${entry.value}K rev`}
        </p>
      ))}
    </div>
  );
}

function StatTile({ label, value, sub, index }: { label: string; value: string; sub: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
    >
      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-white/40">{label}</p>
      <p className="font-heading text-4xl font-black tracking-tight text-white">{value}</p>
      <p className="mt-1.5 text-sm text-white/50">{sub}</p>
    </motion.div>
  );
}

export default function MarketingMetrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 font-heading text-xs font-semibold uppercase tracking-widest text-accent"
          >
            Performance Dashboard
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Growth marketing{" "}
            <span className="text-accent">results that compound</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-xl text-lg text-white/50"
          >
            Typical trajectory across our D2C and growth clients — from month one to full-scale momentum.
          </motion.p>
        </div>

        {/* Stats grid */}
        <div className="mb-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatTile key={s.label} {...s} index={i} />
          ))}
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* ROAS chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
          >
            <p className="mb-1 font-heading text-xs font-semibold uppercase tracking-widest text-white/40">ROAS Growth</p>
            <p className="mb-6 font-heading text-2xl font-black text-white">Return on Ad Spend</p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={growthData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="roasGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ed2830" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#ed2830" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="roas" stroke="#ed2830" strokeWidth={2.5} fill="url(#roasGrad)" dot={false} activeDot={{ r: 5, fill: "#ed2830" }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Lead volume chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
          >
            <p className="mb-1 font-heading text-xs font-semibold uppercase tracking-widest text-white/40">Lead Velocity</p>
            <p className="mb-6 font-heading text-2xl font-black text-white">Monthly Lead Volume</p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={growthData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="leadsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="leads" stroke="rgba(255,255,255,0.7)" strokeWidth={2} fill="url(#leadsGrad)" dot={false} activeDot={{ r: 5, fill: "#fff" }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Bottom label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-8 text-center text-xs text-white/25"
        >
          Illustrative data based on average client trajectories. Actual results vary.
        </motion.p>
      </div>
    </section>
  );
}
