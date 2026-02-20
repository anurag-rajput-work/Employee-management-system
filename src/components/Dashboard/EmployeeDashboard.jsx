import React from 'react'
import Header from '../others/Header'
import TaskStats from '../others/Taskstatus'
import Tasklist from '../Tasklist/TaskList'

function EmployeeDashboard() {
  return (
    <>
    <div className="min-h-screen bg-black">
        <Header />
        <TaskStats />
        <Tasklist />
    </div>
    </>
    
  )
}

export default EmployeeDashboard;