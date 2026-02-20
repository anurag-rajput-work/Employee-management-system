import React from "react";
import { useSelector } from "react-redux";
import { getlocalstorage } from "../../utils/Localstorage";
function AllTask() {
    const user = getlocalstorage();

    return (
        <>
            <div className="bg-black  p-5 mt-5 rounded-lg shadow-lg h-full">
                <div>
                    <div className="bg-[#ffffe4] h-11 mb-2 py-2 px-4 flex justify-between items-center rounded-lg text-black wrap-break-words">
                        <h3 className="w-1/5 font-medium">Name</h3>
                        <h5 className="w-1/5 font-medium">New Task</h5>
                        <h5 className="w-1/5 font-medium">Completed Task</h5>
                        <h2 className="w-1/5 font-medium">Active</h2>
                        <h5 className="w-1/5 font-medium">Failed</h5>
                        <h5 className="w-1/5 font-medium">Total Task</h5>
                    </div>
                </div>

                <div className="">
                    {user.employeesData.map((task, idx) => {

                        return <div key={idx} className=" border-2 border-[#ffffe4] bg-gray-800 h-11 mb-2 py-2 px-4 flex justify-between items-center rounded-lg ">
                            <h3 className="w-1/5 text-yellow-300 font-medium">{task.firstName}</h3>
                            <h5 className="w-1/5 text-blue-300 font-medium">{task.taskStats.active}</h5>
                            <h5 className="w-1/5 text-green-300 font-medium">{task.taskStats.completed}</h5>
                            <h2 className="w-1/5 text-yellow-300 font-medium">{task.taskStats.active}</h2>
                            <h5 className="w-1/5 text-red-300 font-medium">{task.taskStats.failed}</h5>
                            <h5 className="w-1/5 text-white font-medium">{task.taskStats.total}</h5>
                        </div>
                    })}
                </div>

            </div>
        </>
    );
}

export default AllTask;
