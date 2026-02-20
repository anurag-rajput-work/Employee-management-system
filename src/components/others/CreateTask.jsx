import React from "react";
import { useState, useEffect } from "react";
import { getlocalstorage } from "../../utils/Localstorage";
function CreateTask() {

  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const { employeesData } = getlocalstorage();
    if (employeesData) {
      setEmployees(employeesData);
    }

  }, []);

  function handlecreatedtask(e) {
    e.preventDefault();

    if (!selectedEmployee) {
      alert("Please select employee");
      return;
    }

    const taskData = {
      taskNumber: Date.now(),
      title,
      date,
      category,
      description,
      newTask: true,
      isActive: false,
      completed: false,
      failed: false,
    };

    // Get employees from localStorage
    const employees = JSON.parse(localStorage.getItem("employees"));

    const updatedEmployees = employees.map((emp) => {
      if (emp.email === selectedEmployee) {
        return {
          ...emp,
          tasks: emp.tasks ? [...emp.tasks, taskData] : [taskData],
          taskStats: {
            ...emp.taskStats,
            total: emp.taskStats.total + 1,
            new: emp.taskStats.new + 1,
          },
        };
      }
      return emp;
    });

    // Save back to localStorage
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    alert("Task Assigned Successfully ✅");

    // Optional: Clear form
    setTitle("");
    setDate("");
    setCategory("");
    setDescription("");
    setSelectedEmployee("");
  }
  return (
    <div className="bg-black flex items-center justify-center px-4 sm:px-6 lg:px-8">

      {/* Card Container */}
      <div className="w-full bg-gray-800 border-white/10 backdrop-blur-xl rounded-2xl shadow-xl p-5">

        {/* Header */}
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-white ">
            Create New Task
          </h2>
          <p className="text-gray-400 text-xs">
            Fill details to assign task
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handlecreatedtask} className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Left */}
          <div className="space-y-4">

            <div>
              <label className="block text-bold text-gray-400 mb-1 ">
                Task Title
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-bold text-gray-400 mb-1">
                Date
              </label>
              <input
                value={date}
                onChange={(e) => setDate(e.target.value)}
                type="date"
                className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-bold text-gray-400 mb-1">
                Assign To
              </label>
              <select
                value={selectedEmployee}
                onChange={(e) => setSelectedEmployee(e.target.value)}
                className="w-full px-3 py-2 bg-black/40  border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500">
                <option value="">Select Employee</option>

                {employees.map((emp) => (
                  <option key={emp.id} value={emp.email}>
                    {emp.firstName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-bold text-gray-400 mb-1">
                Category
              </label>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                type="text"
                className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

          </div>

          {/* Right */}
          <div className="flex flex-col">

            <div className="flex-1">
              <label className="block text-bold text-gray-400 mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="7"
                className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white text-sm resize-none focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="mt-4 py-2 rounded-lg font-medium text-sm text-white bg-linear-to-r from-green-500 to-emerald-600 hover:scale-[1.02] transition"
            >
              Create Task
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default CreateTask;
