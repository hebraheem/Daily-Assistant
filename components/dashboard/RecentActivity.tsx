"use client";

export default function RecentActivity() {
  const activities = [
    {
      task: "Building Landing Page",
      project: "Frontend Project",
      duration: "2h 30m",
      time: "2 hours ago",
      color: "bg-blue-500",
    },
    {
      task: "API Integration",
      project: "Backend API",
      duration: "1h 45m",
      time: "5 hours ago",
      color: "bg-green-500",
    },
    {
      task: "Team Meeting",
      project: "General",
      duration: "45m",
      time: "Yesterday",
      color: "bg-purple-500",
    },
    {
      task: "Bug Fixing",
      project: "Frontend Project",
      duration: "1h 15m",
      time: "Yesterday",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
      <h3 className="font-bold text-lg mb-4">Recent Activity</h3>
      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="p-3 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between mb-1">
              <div className="flex items-start gap-2 flex-1">
                <div className={`w-2 h-2 ${activity.color} rounded-full mt-1.5`} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{activity.task}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {activity.project}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                {activity.duration}
              </span>
            </div>
            <p className="text-xs text-zinc-400 ml-4">{activity.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
