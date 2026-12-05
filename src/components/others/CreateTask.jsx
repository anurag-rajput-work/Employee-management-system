import React, { useState, useEffect, useRef } from "react";
import { getlocalstorage } from "../../utils/Localstorage";

function CreateTask() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    const { employeesData } = getlocalstorage();
    if (employeesData) {
      setEmployees(employeesData);
    }
  }, []);

  const categories = [
    { value: "solar", label: "Solar", icon: "☀" },
    { value: "battery", label: "Battery", icon: "⚡" },
    { value: "grid", label: "Grid", icon: "⛁" },
    { value: "consumption", label: "Consumption", icon: "📊" },
    { value: "forecasting", label: "Forecasting", icon: "🔮" },
    { value: "optimization", label: "Optimization", icon: "⚙" },
    { value: "maintenance", label: "Maintenance", icon: "🔧" },
    { value: "reporting", label: "Reporting", icon: "📈" },
  ];

  const priorityOptions = [
    { value: "low", label: "Low", color: "text-teal-400 bg-teal-500/10 border-teal-500/20", dot: "#348F8F" },
    { value: "medium", label: "Medium", color: "text-amber-400 bg-amber-500/10 border-amber-500/20", dot: "#DE9C4B" },
    { value: "high", label: "High", color: "text-orange-400 bg-orange-500/10 border-orange-500/20", dot: "#F0C95C" },
    { value: "critical", label: "Critical", color: "text-red-400 bg-red-500/10 border-red-500/20", dot: "#702226" },
  ];
  const [priority, setPriority] = useState("medium");

  function handleCreatedTask(e) {
    e.preventDefault();
    setStatus(null);

    if (!selectedEmployee) {
      setStatus({ type: "error", message: "Please select an employee" });
      return;
    }
    if (!title.trim()) {
      setStatus({ type: "error", message: "Task title is required" });
      return;
    }
    if (!date) {
      setStatus({ type: "error", message: "Due date is required" });
      return;
    }

    setIsSubmitting(true);

    const taskData = {
      taskNumber: Date.now(),
      title: title.trim(),
      date,
      category: category.trim(),
      description: description.trim(),
      priority,
      newTask: true,
      isActive: false,
      completed: false,
      failed: false,
    };

    const storedEmployees = JSON.parse(localStorage.getItem("employees")) || [];

    const updatedEmployees = storedEmployees.map((emp) => {
      if (emp.email === selectedEmployee) {
        return {
          ...emp,
          tasks: emp.tasks ? [...emp.tasks, taskData] : [taskData],
          taskStats: {
            ...emp.taskStats,
            total: (emp.taskStats?.total || 0) + 1,
            new: (emp.taskStats?.new || 0) + 1,
          },
        };
      }
      return emp;
    });

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    setTitle("");
    setDate("");
    setCategory("");
    setDescription("");
    setSelectedEmployee("");
    setPriority("medium");
    setStatus({ type: "success", message: "Task assigned successfully" });
    setIsSubmitting(false);

    setTimeout(() => setStatus(null), 4000);
  }

  const inputClassName =
    "w-full px-4 py-3 bg-[#020202]/60 border border-white/10 rounded-xl text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#DE9C4B]/50 focus:ring-1 focus:ring-[#DE9C4B]/20 transition-all duration-200 hover:border-white/20";

  const labelClassName = "block text-zinc-300 text-sm font-medium mb-2";

  const selectClassName =
    "w-full px-4 py-3 bg-[#020202]/60 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#DE9C4B]/50 focus:ring-1 focus:ring-[#DE9C4B]/20 transition-all duration-200 appearance-none bg-no-repeat bg-right pr-12 hover:border-white/20";

  const cardClassName =
    "rounded-2xl bg-[#020202]/60 border border-white/10 backdrop-blur-xl p-5 transition-all duration-300 hover:border-[#DE9C4B]/30 hover:shadow-[0_8px_32px_rgba(222,156,75,0.15)]";

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-[#020202] flex flex-col px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#DE9C4B]/20 to-[#F0C95C]/10 border border-[#DE9C4B]/30 flex items-center justify-center">
              <svg className="w-5 h-5 text-[#DE9C4B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Create Task</h1>
              <p className="text-zinc-400 text-sm mt-0.5">Energy Management • AI-Powered Task Assignment</p>
            </div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-[#DE9C4B]/30 to-transparent" />
        </div>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <div className={cardClassName}>
            <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">Team Members</p>
            <p className="text-2xl font-bold text-white tabular-nums">{employees.length}</p>
          </div>
          <div className={cardClassName}>
            <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">Energy Domains</p>
            <p className="text-2xl font-bold text-white tabular-nums">{categories.length}</p>
          </div>
          <div className={cardClassName}>
            <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">Priority Levels</p>
            <p className="text-2xl font-bold text-white tabular-nums">{priorityOptions.length}</p>
          </div>
          <div className={cardClassName}>
            <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">Tasks Created</p>
            <p className="text-2xl font-bold text-white tabular-nums">
              {JSON.parse(localStorage.getItem("employees") || "[]").reduce((sum, e) => sum + (e.taskStats?.total || 0), 0)}
            </p>
          </div>
        </div>

        {/* Main Form Card */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#020202]/90 via-[#0a0a0a]/80 to-[#020202]/90 border border-white/10 backdrop-blur-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#DE9C4B]/10 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#348F8F]/5 via-transparent to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#DE9C4B]/40 to-transparent" />

          <form ref={formRef} onSubmit={handleCreatedTask} className="relative p-6 sm:p-8 space-y-8">
            {status && (
              <div
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 animate-slide-in ${
                  status.type === "success"
                    ? "bg-teal-500/10 border-teal-500/20 text-teal-400"
                    : "bg-[#702226]/20 border-[#9B4C3E]/40 text-[#F0C95C]"
                }`}
                role="alert"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: status.type === "success" ? "rgba(52, 143, 143, 0.2)" : "rgba(112, 34, 38, 0.3)" }}>
                  {status.type === "success" ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  )}
                </div>
                <p className="text-sm font-medium">{status.message}</p>
              </div>
            )}

            {/* Section: Task Details */}
            <fieldset className="space-y-6">
              <legend className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-px bg-gradient-to-r from-[#DE9C4B]/50 to-transparent" />
                Task Details
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="title" className={labelClassName}>Task Title</label>
                  <input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    type="text"
                    placeholder="e.g., Optimize solar panel tilt angles"
                    className={inputClassName}
                    required
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label htmlFor="category" className={labelClassName}>Energy Domain</label>
                  <select
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={selectClassName}
                    style={{
                      backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2371717a' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E\")",
                      backgroundPosition: "right 1rem center",
                      backgroundSize: "1.25rem",
                    }}
                  >
                    <option value="" disabled>Select energy domain</option>
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>{cat.icon} {cat.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="description" className={labelClassName}>Description</label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  placeholder="Describe scope, requirements, AI models involved, expected efficiency gains..."
                  className={`${inputClassName} resize-y min-h-[120px]`}
                />
              </div>
            </fieldset>

            {/* Section: Assignment & Scheduling */}
            <fieldset className="space-y-6 pt-4 border-t border-white/5">
              <legend className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-px bg-gradient-to-r from-[#348F8F]/50 to-transparent" />
                Assignment &amp; Scheduling
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="employee" className={labelClassName}>Assign To</label>
                  <select
                    id="employee"
                    value={selectedEmployee}
                    onChange={(e) => setSelectedEmployee(e.target.value)}
                    className={selectClassName}
                    style={{
                      backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2371717a' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E\")",
                      backgroundPosition: "right 1rem center",
                      backgroundSize: "1.25rem",
                    }}
                    required
                  >
                    <option value="" disabled>Select engineer</option>
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.email}>
                        {emp.firstName} {emp.lastName} {emp.role && `• ${emp.role}`}
                      </option>
                    ))}
                  </select>
                  {employees.length === 0 && (
                    <p className="text-zinc-500 text-xs mt-1.5">No team members available</p>
                  )}
                </div>

                <div>
                  <label htmlFor="date" className={labelClassName}>Target Date</label>
                  <input
                    id="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    type="date"
                    className={inputClassName}
                    required
                    min={today}
                    autoComplete="off"
                  />
                </div>
              </div>

              <div>
                <label className={labelClassName}>Priority</label>
                <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Task priority">
                  {priorityOptions.map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border cursor-pointer transition-all duration-200 ${priority === opt.value ? "border-[#DE9C4B]/50 bg-[#DE9C4B]/10" : "border-white/10 hover:border-white/20"} ${opt.color}`}
                    >
                      <input
                        type="radio"
                        name="priority"
                        value={opt.value}
                        checked={priority === opt.value}
                        onChange={(e) => setPriority(e.target.value)}
                        className="sr-only"
                      />
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: opt.dot }} />
                        <span className="text-sm font-medium capitalize">{opt.label}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </fieldset>

            {/* Section: Live Preview */}
            <fieldset className="space-y-4 pt-4 border-t border-white/5">
              <legend className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-px bg-gradient-to-r from-[#F0C95C]/50 to-transparent" />
                Live Preview
              </legend>

              <div className={cardClassName}>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {category && (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-teal-500/10 text-teal-400 border border-teal-500/20">
                      <span>{categories.find(c => c.value === category)?.icon}</span>
                      {categories.find(c => c.value === category)?.label}
                    </span>
                  )}
                  <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${priorityOptions.find(o => o.value === priority)?.color}`}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: priorityOptions.find(o => o.value === priority)?.dot }} />
                    {priorityOptions.find(o => o.value === priority)?.label}
                  </span>
                  {date && (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      {new Date(date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-white truncate">{title || "Task title will appear here"}</h3>
                <p className="text-zinc-400 text-sm mt-2 line-clamp-2">{description || "Description will appear here..."}</p>
                {selectedEmployee && (
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#DE9C4B]/30 to-[#348F8F]/30 flex items-center justify-center">
                      <span className="text-xs font-medium text-white">
                        {employees.find(e => e.email === selectedEmployee)?.firstName?.[0] || "?"}
                      </span>
                    </div>
                    <span className="text-zinc-300 text-sm">
                      Assigned to {employees.find(e => e.email === selectedEmployee)?.firstName || "selected engineer"}
                    </span>
                  </div>
                )}
              </div>
            </fieldset>

            {/* Submit Action */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-end gap-4 pt-6 border-t border-white/5">
              <button
                type="button"
                onClick={() => {
                  setTitle("");
                  setDate("");
                  setCategory("");
                  setDescription("");
                  setSelectedEmployee("");
                  setPriority("medium");
                  setStatus(null);
                }}
                className="px-6 py-3 rounded-xl font-medium text-sm text-zinc-300 bg-[#020202]/60 border border-white/10 hover:bg-[#020202]/80 hover:border-white/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/20 focus:ring-offset-2 focus:ring-offset-[#020202]"
              >
                Clear Form
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !selectedEmployee || !title.trim() || !date}
                className="relative px-8 py-3 rounded-xl font-medium text-sm text-[#020202] bg-gradient-to-r from-[#DE9C4B] to-[#F0C95C] hover:from-[#F0C95C] hover:to-[#DE9C4B] active:from-[#9B4C3E] active:to-[#DE9C4B] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#DE9C4B]/50 focus:ring-offset-2 focus:ring-offset-[#020202] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:from-[#DE9C4B] disabled:hover:to-[#F0C95C] shadow-lg shadow-[#DE9C4B]/30"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                    Creating...
                  </span>
                ) : (
                  "Create Task"
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Footer Hint */}
        <p className="text-center text-zinc-600 text-xs mt-8">
          Tasks sync instantly across the energy management dashboard
        </p>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in { animation: slide-in 0.3s ease-out; }
      `}</style>
    </div>
  );
}

export default CreateTask;