import React from 'react'

function FailedTask({task}) {
  return (
            <div
                className="min-w-87.5 h-80 p-6 rounded-3xl bg-linear-to-br from-red-500/20 to-red-500/5 border-red-500/30 text-red-400 border backdrop-blur-xl shadow-lg transition-all duration-300 flex flex-col justify-between">

                {/* Top Section */}
                <div>
                    {/* Category Badge */}
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                        {task.category}
                    </span>

                    {/* Title */}
                    <h2 className="text-white text-xl font-semibold mt-4">
                        {task.title}
                    </h2>

                    {/* Description */}
                    <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                        {task.description}
                    </p>
                </div>


            </div>
  )
}

export default FailedTask