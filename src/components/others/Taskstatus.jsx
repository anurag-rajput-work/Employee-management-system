import React from "react";
import { useSelector } from "react-redux";

function TaskStats() {

    const data  = useSelector((state) => state.auth.user);
  const stats = [
    {
      name: "New Tasks",
      value: data.taskStats.new,
      color: "bg-teal-500/10 border-teal-500/20 text-teal-400",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      )
    },
    {
      name: "Completed",
      value: data.taskStats.completed,
      color: "bg-[#348F8F]/10 border-[#348F8F]/20 text-[#348F8F]",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )
    },
    {
      name: "Failed",
      value: data.taskStats.failed,
      color: "bg-[#702226]/20 border-[#9B4C3E]/30 text-[#F0C95C]",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )
    },
    {
      name: "Active",
      value: data.taskStats.active,
      color: "bg-[#DE9C4B]/10 border-[#DE9C4B]/20 text-[#DE9C4B]",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  return (
    <div className="w-full px-6 py-8">

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {stats.map((stat, index) => (
          <div
            key={index}
            className={`
              p-5 rounded-2xl
              ${stat.color}
              border backdrop-blur-xl
              hover:border-[#DE9C4B]/40 hover:shadow-[0_8px_32px_rgba(222,156,75,0.15)]
              transition-all duration-300
              flex items-center gap-4
            `}
          >

            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: stat.color.includes('teal') ? 'rgba(52, 143, 143, 0.2)' : stat.color.includes('348F8F') ? 'rgba(52, 143, 143, 0.2)' : stat.color.includes('702226') ? 'rgba(112, 34, 38, 0.2)' : 'rgba(222, 156, 75, 0.2)' }}>
              {stat.icon}
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white tabular-nums">
                {stat.value}
              </h2>

              <p className="mt-1 text-sm font-medium text-zinc-400">
                {stat.name}
              </p>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default TaskStats;