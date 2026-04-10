"use client";

import { Plus, Sparkles } from "lucide-react";
import Link from "next/link";

export default function QuickActions() {
  const actions = [
    {
      icon: Plus,
      label: "Add Manual Entry",
      href: "/time-log?action=add",
      color: "bg-indigo-600 hover:bg-indigo-700",
    },
    {
      icon: Sparkles,
      label: "Generate Summary",
      href: "/summary",
      color: "bg-purple-600 hover:bg-purple-700",
    },
  ];

  return (
    <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
      <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
      <div className="space-y-3">
        {actions.map((action, index) => (
          <Link
            key={index}
            href={action.href}
            className={`flex items-center gap-3 p-4 ${action.color} text-white rounded-lg transition-all hover:scale-105`}
          >
            <action.icon className="w-5 h-5" />
            <span className="font-semibold">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
