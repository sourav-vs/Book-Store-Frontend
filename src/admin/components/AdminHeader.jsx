import React from 'react'
import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { routeGuardContext } from '../../context/AuthContext'


function AdminHeader() {
  const {role,authorisedUser,setAuthorisedUser}=useContext(routeGuardContext)
    console.log(role,authorisedUser);

  const navigate=useNavigate()
  const handleLogout=()=>{
    sessionStorage.clear()
    setAuthorisedUser(false)
    navigate('/')
  }
  return (
    <>
      <div className='md:grid grid-cols-3 md:gap-10 items-center'>
        <div className='flex items-center'>
          <img src="book logo.svg" alt="" width={80} height={80} />
          <div className='flex justify-between items-center'>
            <h1 className='text-3xl font-bold md:hidden'>BOOK STORE</h1>
            <button onClick={handleLogout} className='px-5 py-2 border-2 rounded-2xl md:hidden mx-5'>Logout</button>
          </div>
        </div>
        <div className='md:flex hidden'>
          <h1 className='text-3xl font-bold ms-35'>BOOK STORE</h1>
        </div>
        <div className='md:flex hidden gap-2 justify-end items-center mx-2'>
          <Link >
            <button onClick={handleLogout} className='px-5 py-2 border-2 rounded-2xl'>Logout</button>
          </Link>
        </div>
      </div>
      <div className="bg-gray-700 text-white p-2 overflow-hidden">
      <marquee behavior="" direction=""> Welcome, Admin you are all set to manage and monitor the system. Let's get to work</marquee>
      </div>
    </>
  )
}

export default AdminHeader