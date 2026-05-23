import React, { useContext, useState } from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { IoReorderThreeSharp } from "react-icons/io5";
import { useEffect } from 'react';
import { userProfileUpdateStatusContext } from '../../../context/ContextShare';
import SERVER_URL from '../../../services/server_URL';
import { routeGuardContext } from '../../../context/AuthContext';


function Header() {

  const {userProfileUpdateStatus}=useContext(userProfileUpdateStatusContext)
  const {role,authorisedUser,setAuthorisedUser}=useContext(routeGuardContext)
  console.log(role,authorisedUser);

  const [listStatus, setListStatus] = useState(false)
  const [token, setToken] = useState("")
  const [userDp, setUserDp] = useState("")
  const [dropdown, setDropdown] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token")
      setToken(token)
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDp(user?.profile)
    }
  }, [token,userProfileUpdateStatus])

  const logout = () => {
    sessionStorage.clear()
    setAuthorisedUser(false)
    setToken("")
    setUserDp("")
    setDropdown(false)
    navigate('/') 
  }


  return (
    <>
      <div className='md:grid grid-cols-3 md:gap-10 items-center'>
        <div className='flex items-center'>
          <img src="book logo.svg" alt="" width={80} height={80} />
          <h1 className='text-3xl font-bold md:hidden'>BOOK STORE</h1>
        </div>
        <div className='md:flex hidden'>
          <h1 className='text-3xl font-bold ms-35'>BOOK STORE</h1>
        </div>
        <div className='md:flex hidden gap-2 justify-end items-center mx-2'>
          <FaInstagram className='text-2xl' />
          <FaTwitter className='text-2xl' />
          <FaFacebook className='text-2xl' />
          {
            !token ? <Link to={'/login'}>
              <button className='px-5 py-2 border-2 rounded-2xl'>Login</button>
            </Link>
              :
              <div className='relative inline-block text-left'>
                <button onClick={() => setDropdown(!dropdown)}>
                  <div className="w-10 h-10 mt-2 rounded-full overflow-hidden bg-gray-200">
                    <img
                      src={
                        userDp==""
                          ? "https://images.rawpixel.com/image_png_social_square/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAxL3JtNjA5LXNvbGlkaWNvbi13LTAwMi1wLnBuZw.png"
                          : userDp.startsWith("https://lh3.google")?userDp:`${SERVER_URL}/uploads/${userDp}`
                      }
                      alt="profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </button>

                {/* dropdown */}
                {
                  dropdown &&
                  <div className='absolute right-0 mt-2 bg-white shadow-md rounded-md'>
                    <div className=''>
                      <Link className='px-4 py-2 text-sm text-gray-700' to={'/profile'}>Profile</Link>
                      <button onClick={() => sessionStorage.clear()} className='block px-4 py-2 text-sm text-gray-700'>Logout</button>
                    </div>
                  </div>
                  }
              </div>

          }
        </div>
      </div>

      <div className=' w-full bg-gray-900 text-white p-3'>

        <div className='md:hidden flex justify-between items-center'>
          <button onClick={() => setListStatus(!listStatus)}><IoReorderThreeSharp /></button>
          {
            !token ? <Link to={'/login'}>
              <button className='px-5 py-2 border-2 rounded-2xl'>Login</button>
            </Link>
              :
              <div className='relative inline-block text-left'>
               <button onClick={() => setDropdown(!dropdown)}>
                  <div className="w-10 h-10 mt-2 rounded-full overflow-hidden bg-gray-200">
                    <img
                      src={
                        userDp
                          ? userDp
                          : "https://images.rawpixel.com/image_png_social_square/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAxL3JtNjA5LXNvbGlkaWNvbi13LTAwMi1wLnBuZw.png"
                      }
                      alt="profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </button>

                {/* dropdown */}
                {
                  dropdown &&
                  <div className='absolute right-0 mt-2 bg-white shadow-md rounded-md'>
                    <div className=''>
                      <Link className='px-4 py-2 text-sm text-gray-700' to={'/profile'}>Profile</Link>
                      <button className='block px-4 py-2 text-sm text-gray-700'>Logout</button>
                    </div>

                  </div>}
              </div>
          }
        </div>

        <div className={listStatus ? 'flex flex-col m-2 gap-2 md:flex-row justify-center' : 'md:flex gap-4 items-center justify-center hidden'}>
          <Link to={'/'}>Home</Link>
          <Link to={'/all-books'}>Books</Link>
          <Link to={'/careers'}>Careers</Link>
          <Link to={'/contact'}>Contact</Link>
        </div>

      </div>
    </>
  )
}

export default Header