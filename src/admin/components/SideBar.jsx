import React, { useContext, useEffect, useState } from 'react'
import { TiHome } from "react-icons/ti";
import { FaBook } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { Link } from 'react-router-dom';
import SERVER_URL from '../../services/server_URL';
import { adminProfileUpdateStatusContext } from '../../context/ContextShare';


function SideBar() {

  const [adminD,setAdminD]=useState({name:"",profile:""})
  console.log(adminD);

  const {adminProfileUpdateStatus}=useContext(adminProfileUpdateStatusContext)
  

  useEffect(() => {
    const user=JSON.parse(sessionStorage.getItem("user"))
    setAdminD({name:user.name,profile:user.profile})
  }, [adminProfileUpdateStatus])
  

  return (
    <>
    <div className='shadow-md flex items-center justify-center flex-col pt-8 h-screen' style={{maxWidth:'300px',width:'100%'}}>
      <img className='my-3' src={adminD?.profile?`${SERVER_URL}/uploads/${adminD?.profile}`:"https://static.vecteezy.com/system/resources/previews/060/767/788/non_2x/a-cartoon-illustration-of-a-business-professional-png.png"} alt="" width={50} height={50} style={{borderRadius:'50%'}} />
      <p>{adminD.name}</p>

      <Link to={'/'}>
        <div className='flex  mt-3'>
          <TiHome className='text-lg'/>
          <p>Home</p>
        </div>
      </Link>
      
      <Link to={'/admin-resources'}>
        <div className='flex  mt-3'>
          <FaBook className='text-lg'/>
          <p>All-books</p>
        </div>
      </Link>

     <Link to={'/admin-careers'}>
        <div className='flex  mt-3'>
          <FaShoppingBag className='text-lg'/>
          <p>Careers</p>
        </div>
     </Link>

     <Link to={'/admin-settings'}>
        <div className='flex  mt-3'>
          <IoSettings className='text-lg'/>
          <p>Settings</p>
        </div>
     </Link>
    </div>
    </>
  )
}

export default SideBar