import React from 'react'
import AdminHeader from '../AdminHeader'
import Footer from '../../../components/Footer'
import SideBar from '../SideBar'
import { FaBook } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import {BarChart,Legend,XAxis,YAxis,CartesianGrid,Tooltip,Bar,ResponsiveContainer,PieChart,Pie} from 'recharts';

function DashBoard() {

  const data = [
    { name: 'Page A', uv: 4000, pv: 2400 },
    { name: 'Page B', uv: 3000, pv: 1398 },
    { name: 'Page C', uv: 2000, pv: 9800 },
    { name: 'Page D', uv: 2780, pv: 3908 },
    { name: 'Page E', uv: 1890, pv: 4800 },
    { name: 'Page F', uv: 2390, pv: 3800 },
    { name: 'Page G', uv: 3490, pv: 4300 },
  ];

  const data01 = [
    { name: 'Group A', value: 400 },
    { name: 'Group B', value: 300 },
    { name: 'Group C', value: 300 },
    { name: 'Group D', value: 200 },
  ];

  const data02 = [
    { name: 'A1', value: 100 },
    { name: 'A2', value: 300 },
    { name: 'B1', value: 100 },
    { name: 'B2', value: 80 },
    { name: 'B3', value: 40 },
    { name: 'B4', value: 30 },
    { name: 'B5', value: 50 },
    { name: 'C1', value: 100 },
    { name: 'C2', value: 200 },
    { name: 'D1', value: 150 },
    { name: 'D2', value: 50 },
  ];

  return (
    <>
      <AdminHeader />

      <div className='md:grid grid-cols-5 min-h-screen'>

        {/* Sidebar */}
        <div className='col-span-1'>
          <SideBar />
        </div>

        {/* Main Content */}
        <div className='col-span-4 p-6'>

          {/* Cards Section */}
          <div className='md:grid grid-cols-3 gap-4'>

            <div className='flex items-center justify-center gap-3 bg-orange-100 p-5 rounded shadow'>
              <FaBook size={30} />

              <div>
                <h1 className='font-semibold'>Books</h1>
                <h1 className='text-2xl font-bold'>100+</h1>
              </div>
            </div>

            <div className='flex items-center justify-center gap-3 bg-pink-100 p-5 rounded shadow'>
              <FaUsers size={30} />

              <div>
                <h1 className='font-semibold'>Users</h1>
                <h1 className='text-2xl font-bold'>100+</h1>
              </div>
            </div>

            <div className='flex items-center justify-center gap-3 bg-yellow-100 p-5 rounded shadow'>
              <FaPeopleGroup size={30} />

              <div>
                <h1 className='font-semibold'>Employees</h1>
                <h1 className='text-2xl font-bold'>100+</h1>
              </div>
            </div>

          </div>

          {/* Charts Section */}
          <div className='md:grid grid-cols-2 gap-6 mt-10'>

            {/* Bar Chart */}
            <div className='bg-white p-5 rounded shadow h-[400px]'>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="pv" fill="#8884d8" />
                  <Bar dataKey="uv" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className='bg-white p-5 rounded shadow h-[400px]'>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data01}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                    fill="#8884d8"
                  />
                  <Pie
                    data={data02}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    fill="#82ca9d"
                    label
                  />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default DashBoard