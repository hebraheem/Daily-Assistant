"use client";

import { useState, useEffect } from "react";
import { Clock, Play, Pause, Square } from "lucide-react";

export default function ActiveTimer() {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);
  const [project, setProject] = useState("Frontend Development");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 p-6">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-lg">Active Timer</h2>
              <p className="text-sm text-white/80">
                {isRunning ? "Running" : "Stopped"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Timer Display */}
      <div className="p-8">
        <div className="text-center mb-6">
          <div className="text-6xl font-mono font-bold mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
            {formatTime(time)}
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {isRunning ? "Timer running" : "Timer stopped"}
          </p>
        </div>

        {/* Current Task */}
        {isRunning && (
          <div className="mb-6 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                  Current Task
                </p>
                <input
                  type="text"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  className="font-semibold bg-transparent border-none outline-none w-full"
                  placeholder="What are you working on?"
                />
              </div>
              <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full">
                Active
              </span>
            </div>
          </div>
        )}

        {/* Control Buttons */}
        <div className="grid grid-cols-2 gap-3">
          {!isRunning ? (
            <button
              onClick={() => setIsRunning(true)}
              className="col-span-2 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all"
            >
              <Play className="w-5 h-5" />
              <span>Start Timer</span>
            </button>
          ) : (
            <>
              <button
                onClick={() => setIsRunning(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold transition-colors"
              >
                <Pause className="w-5 h-5" />
                <span>Pause</span>
              </button>
              <button
                onClick={() => {
                  setIsRunning(false);
                  setTime(0);
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-colors"
              >
                <Square className="w-5 h-5" />
                <span>Stop</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
