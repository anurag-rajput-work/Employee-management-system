import React from 'react'
import Header from '../others/Header'
import TaskStats from '../others/Taskstatus'
import Tasklist from '../Tasklist/TaskList'

function EmployeeDashboard() {
  return (
    <>
    <div className="min-h-screen bg-[#020202]">
        <Header />
        <TaskStats />
        <Tasklist />
    </div>
    </>

  )
}

export default EmployeeDashboard;