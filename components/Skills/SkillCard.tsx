"use client";

import Card from "@/components/ui/Card";
import { IconType } from "react-icons";
import { motion } from "framer-motion";

type SkillCardProps = {
  icon: IconType;
  name: string;
  description: string;
  level: number;
  color: string;
};

export default function SkillCard({ icon: Icon, name, description, level, color }: SkillCardProps) {
  return (
    <Card className="group h-full transition duration-300 hover:-translate-y-1 hover:border-purple-200/20">
      <div className="flex items-center gap-4">
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.035] p-3 transition-transform duration-300 group-hover:scale-105">
          <Icon size={29} style={{ color }} />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-medium text-white">{name}</h3>
          <p className="mt-1 text-sm text-gray-400">{description}</p>
        </div>
      </div>

      <div className="mt-7">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-gray-400">Skill Level</span>
          <span className="text-sm font-semibold tabular-nums" style={{ color }}>{level}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: color }}
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </div>
      </div>
    </Card>
  );
}
