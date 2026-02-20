import React from "react";
import { useSelector } from "react-redux";

function TaskStats() {

    const data  = useSelector((state) => state.auth.user);
  const stats = [
    {
      name: "New Task",
      value: data.taskStats.new,
      color: "from-blue-500/20 to-blue-500/5 border-blue-500/30 text-blue-400"
    },
    {
      name: "Completed Task",
      value: data.taskStats.completed,
      color: "from-green-500/20 to-green-500/5 border-green-500/30 text-green-400"
    },
    {
      name: "Failed Task",
      value: data.taskStats.failed,
      color: "from-red-500/20 to-red-500/5 border-red-500/30 text-red-400"
    },
    {
      name: "Accepted Task",
      value: data.taskStats.active,
      color: "from-yellow-500/20 to-yellow-500/5 border-yellow-500/30 text-yellow-400"
    }
  ];

  return (
    <div className="w-full px-6 py-10">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {stats.map((stat, index) => (
          <div
            key={index}
            className={`
              p-6 rounded-2xl
              bg-linear-to-br ${stat.color}
              border backdrop-blur-md
              hover:scale-[1.03]
              transition-all duration-300
            `}
          >

            <h2 className="text-3xl font-bold text-white">
              {stat.value}
            </h2>

            <p className="mt-2 text-sm font-medium">
              {stat.name}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default TaskStats;
