"use client";

export default function WeeklyChart() {
  const data = [
    { day: "Mon", hours: 8 },
    { day: "Tue", hours: 7.5 },
    { day: "Wed", hours: 6 },
    { day: "Thu", hours: 8.5 },
    { day: "Fri", hours: 7 },
    { day: "Sat", hours: 3 },
    { day: "Sun", hours: 0 },
  ];

  const maxHours = Math.max(...data.map((d) => d.hours));

  return (
    <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
      <h3 className="font-bold text-lg mb-6">Weekly Overview</h3>
      
      <div className="flex items-end justify-between gap-2 h-48">
        {data.map((item, index) => {
          const height = (item.hours / maxHours) * 100;
          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="relative w-full bg-zinc-100 dark:bg-zinc-800 rounded-t-lg overflow-hidden">
                <div
                  className="w-full bg-gradient-to-t from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 rounded-t-lg transition-all duration-500"
                  style={{ height: `${height}%`, minHeight: item.hours > 0 ? "20px" : "0" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  {item.hours > 0 && (
                    <span className="text-xs font-semibold text-white">
                      {item.hours}h
                    </span>
                  )}
                </div>
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                {item.day}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-between text-sm">
        <span className="text-zinc-600 dark:text-zinc-400">Total this week</span>
        <span className="font-bold">40h 0m</span>
      </div>
    </div>
  );
}
