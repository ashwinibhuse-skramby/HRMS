import React from 'react'
import EmployeeTable from './employeetable/EmployeeTable'
import StatCard from './statcard/StatCard'
import ScheduleCalendar from './schedulecalendar/ScheduleCalendar'
import AttendanceChart from './attendancechart/AttendanceChart'
 
const HomeDashboard = () => {
  return (
    <div>
            <div className="container">
       <div className="row flex">
         <div className='col-md-8 col-lg-8'>
           <div>
           <StatCard/>
           </div>
           <div>
            <AttendanceChart />
           </div>
         </div>
         <div className='col-md-4 col-lg-4'>
        <ScheduleCalendar />
         </div>
       </div>
 
       <EmployeeTable/>
      </div>
    </div>
  )
}
 
export default HomeDashboard