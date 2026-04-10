"use client";

export default function TodayStats() {
  const stats = [
    { label: "Hours Today", value: "6h 24m", color: "text-indigo-600 dark:text-indigo-400" },
    { label: "Sessions", value: "4", color: "text-purple-600 dark:text-purple-400" },
    { label: "Projects", value: "2", color: "text-blue-600 dark:text-blue-400" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-shadow"
        >
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">
            {stat.label}
          </p>
          <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
