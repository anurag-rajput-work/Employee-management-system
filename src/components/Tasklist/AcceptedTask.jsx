import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from '../../context/AuthSlice';

function AcceptedTask({ task }) {

    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);

    const handlecomplete = () => {
        const updatedTasks = user.tasks.map((t) => {
            if (t.taskNumber === task.taskNumber) {
                return {
                    ...t,
                    completed: true,
                    isActive: false,
                };
            }
            return t;
        });

        const updatedUser = {
            ...user,
            tasks: updatedTasks,
            taskStats: {
                ...user.taskStats,
                active: user.taskStats.active - 1,
                completed: user.taskStats.completed + 1,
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
    const handlefailed = () => {
        const updatedTasks = user.tasks.map((t) => {
            if (t.taskNumber === task.taskNumber) {
                return {
                    ...t,
                    failed: true,
                    isActive: false,
                };
            }
            return t;
        });

        const updatedUser = {
            ...user,
            tasks: updatedTasks,
            taskStats: {
                ...user.taskStats,
                active: user.taskStats.active - 1,
                failed: user.taskStats.failed + 1,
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
        <div
            className="min-w-87.5 h-80 p-6 rounded-3xl bg-linear-to-br from-yellow-500/20 to-yellow-500/5 border-yellow-500/30 text-yellow-400 border backdrop-blur-xl shadow-lg transition-all duration-300 flex flex-col justify-between">

            {/* Top Section */}
            <div>
                {/* Category Badge */}
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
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

                <button onClick={handlecomplete} className="flex-1 mr-2 py-2 rounded-xl bg-green-500/90 hover:bg-green-500 text-white text-sm font-medium transition">
                    completed
                </button>

                <button onClick={handlefailed} className="flex-1 ml-2 py-2 rounded-xl bg-red-500/90 hover:bg-red-500 text-white text-sm font-medium transition">
                    Failed
                </button>

            </div>

        </div>

    )
}

export default AcceptedTask