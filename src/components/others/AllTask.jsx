import React from "react";
import { getlocalstorage } from "../../utils/Localstorage";

function AllTask() {
    const { employeesData } = getlocalstorage();

    if (!employeesData?.length) {
      return (
        <div className="px-6 pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-16">
              <svg className="w-16 h-16 mx-auto text-zinc-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <h3 className="text-zinc-400 text-lg font-medium">No team members</h3>
              <p className="text-zinc-500 text-sm mt-1">Add employees to see their task statistics</p>
            </div>
          </div>
        </div>
      );
    }

    return (
        <div className="px-6 pb-8">
            <div className="max-w-7xl mx-auto">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Team Overview</h2>
                <p className="text-zinc-400 text-sm">{employeesData.length} engineers</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="pb-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Engineer</th>
                      <th className="pb-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider text-center">New</th>
                      <th className="pb-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider text-center">Active</th>
                      <th className="pb-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider text-center">Completed</th>
                      <th className="pb-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider text-center">Failed</th>
                      <th className="pb-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider text-center">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {employeesData.map((emp, idx) => (
                      <tr key={idx} className="hover:bg-white/2.5 transition-colors">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#DE9C4B]/30 to-[#348F8F]/30 flex items-center justify-center">
                              <span className="text-sm font-medium text-white">
                                {emp.firstName?.[0]}{emp.lastName?.[0]}
                              </span>
                            </div>
                            <div>
                              <p className="text-white font-medium">{emp.firstName} {emp.lastName}</p>
                              {emp.role && <p className="text-zinc-500 text-xs">{emp.role}</p>}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 text-center">
                          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-medium bg-teal-500/10 text-teal-400 border border-teal-500/20 tabular-nums">
                            {emp.taskStats?.new || 0}
                          </span>
                        </td>
                        <td className="py-4 text-center">
                          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-medium bg-[#DE9C4B]/10 text-[#DE9C4B] border border-[#DE9C4B]/20 tabular-nums">
                            {emp.taskStats?.active || 0}
                          </span>
                        </td>
                        <td className="py-4 text-center">
                          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-medium bg-[#348F8F]/10 text-[#348F8F] border border-[#348F8F]/20 tabular-nums">
                            {emp.taskStats?.completed || 0}
                          </span>
                        </td>
                        <td className="py-4 text-center">
                          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-medium bg-[#702226]/20 text-[#F0C95C] border border-[#9B4C3E]/30 tabular-nums">
                            {emp.taskStats?.failed || 0}
                          </span>
                        </td>
                        <td className="py-4 text-center">
                          <span className="text-white font-semibold tabular-nums">{emp.taskStats?.total || 0}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
        </div>
    );
}

export default AllTask;