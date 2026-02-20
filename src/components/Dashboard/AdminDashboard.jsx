import React from 'react'
import Headers from '../others/Header'
import CreateTask from '../others/CreateTask'
import AllTask from '../others/AllTask'

function AdminDashboard() {
    return (
        <>
            <div className="h-full w-full bg-black text-white p-5 ">
                <Headers />
                <CreateTask />
                <AllTask />
            </div>

        </>
    )
}

export default AdminDashboard