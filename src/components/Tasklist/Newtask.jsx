import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from '../../context/AuthSlice';

function Newtask({ task }) {

    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);

    const handleAccept = () => {
        const updatedTasks = user.tasks.map((t) => {
            if (t.taskNumber === task.taskNumber) {
                return {
                    ...t,
                    newTask: false,
                    isActive: true,
                };
            }
            return t;
        });

        const updatedUser = {
            ...user,
            tasks: updatedTasks,
            taskStats: {
                ...user.taskStats,
                new: user.taskStats.new - 1,
                active: user.taskStats.active + 1,
            },
        };

        // 1️⃣ Update Redux
        dispatch(updateUser(updatedUser));

        // 2️⃣ Update localStorage employeesData
        const employees = JSON.parse(localStorage.getItem("employees"));

        const updatedEmployees = employees.map((emp) => {
            if (emp.email === user.email) {
                return updatedUser;
            }
            return emp;
        });

        localStorage.setItem("employees", JSON.stringify(updatedEmployees));

        // 3️⃣ Update authUser also (VERY IMPORTANT)
        localStorage.setItem(
            "authUser",
            JSON.stringify({
                user: updatedUser,
                role: "employee",
            })
        );
    };

    return (
        <div className="min-w-87.5 h-80 p-6 rounded-3xl bg-linear-to-br from-blue-500/20 to-blue-500/5 border-blue-500/30 text-blue-400 border backdrop-blur-xl shadow-lg transition-all duration-300 flex flex-col justify-between">

            {/* Top Section */}
            <div>
                {/* Category Badge */}
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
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

            {/* Buttons Section */}
            <div className="flex justify-between mt-6">

                <button
                    onClick={handleAccept}
                    className="flex-1 mr-2 py-2 rounded-xl bg-green-500/90 hover:bg-green-500 text-white text-sm font-medium transition">
                    Accept
                </button>

            </div>

        </div>
    )
}

export default Newtask