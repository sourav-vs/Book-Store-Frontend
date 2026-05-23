import React, { useState } from 'react'
import { FaUserTie } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { googleLoginAPI, loginAPI, registerAPI } from '../services/AllAPI';
import { toast, ToastContainer } from 'react-toastify'
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from 'jwt-decode';
import { routeGuardContext } from '../context/AuthContext';
import { useContext } from 'react';


function Auth({ register }) {

  const {role,authorisedUser,setAuthorisedUser}=useContext(routeGuardContext)
  console.log(role,authorisedUser);
  

  const navigate = useNavigate()
  const [userDetails, setUserDetails] = useState({ name: '', email: '', password: '' })
  console.log(userDetails);
  const [viewPassword, setViewPassword] = useState(false)

  const handleRegister = async () => {
    const { name, email, password } = userDetails
    if (name && email && password) {
      try {
        const result = await registerAPI(userDetails)
        console.log(result);
        if (result.status == 200) {
          toast.success("registration successfull..please login")
          navigate('/login')
          setUserDetails({ name: "", email: "", password: "" })
        }
        else if (result.status == 400) {
          // toast.info(result.response.data)
          navigate('/login')
          setUserDetails({ name: "", email: "", password: "" })
        }
        else {
          toast.error("something went wrong")
          setUserDetails({ name: "", email: "", password: "" })
        }

      } catch (error) {
        console.log(error);
      }
    }
    else {
      toast.warning('fill the form completly')
    }

  }

  const handleLogin = async () => {
    const { email, password } = userDetails;

    if (email && password) {
      try {
        const result = await loginAPI(userDetails);
        console.log(result);

        if (result.status === 200) {
          toast.success("Login Successful");

          sessionStorage.setItem("token", result.data.token);
          sessionStorage.setItem("user", JSON.stringify(result.data.user));
          setAuthorisedUser(true)

          setTimeout(() => {
            if (result.data.user.role === "User") {
              navigate('/');
            } else {
              navigate('/DashBoard');
            }
          }, 2000);

        }
        else if (result.status === 401) {
          toast.warning("Invalid email or password");
          setUserDetails({ name: "", email: "", password: "" });

        }
        else if (result.status === 404) {
          toast.warning(result.response?.data || "User not found");
          setUserDetails({ name: "", email: "", password: "" });

        }
        else {
          toast.error("Something went wrong");
        }

      } catch (err) {
        console.log("error", err);
        toast.error("Login failed");
      }

    }
    else {
      toast.warning("Please fill all fields");
    }
  };

  const handleGoogleLogin=async(credentialResponse)=>{
    const details=jwtDecode(credentialResponse.credential)
    console.log(details);
    try {
      const result=await googleLoginAPI({name:details.name,email:details.email,password:'googlepswd',profile:details.picture})
      console.log(result);
      if (result.status === 200) {
          toast.success("Login Successful");

          sessionStorage.setItem("token", result.data.token);
          sessionStorage.setItem("user", JSON.stringify(result.data.user));
          setAuthorisedUser(true)

          setTimeout(() => {
            if (result.data.user.role === "User") {
              navigate('/');
            } else {
              navigate('/dashboard');
            }
          }, 2000);

        }
        else{
          toast.error('something went wrong')
        }
    } catch (error) {
      console.log(error);
      toast.error("Login failed");
    }
  }

  return (
    <>
      <div className='w-full min-h-screen flex items-center justify-center flex-col bg-[url("/background.jpg")] bg-cover'>
        <h1 className='text-4xl font-bold text-black'>BOOK STORE</h1>
        <div className='bg-gray-950 w-100 h-100 flex items-center justify-center flex-col text-white'>
          <FaUserTie className='text-white text-3xl text-center' />

          <h3 className='text-2xl'>{register ? 'Register' : 'Login'}</h3>

          {
            register && <input onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })} type="text" placeholder='username' className='w-80 rounded-2xl bg-white text-black p-2 my-2' />
          }
          <input onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} type="text" placeholder='email' className='w-80 rounded-2xl bg-white text-black p-2 my-2' />

          <div className="relative w-80">

            <input onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type={viewPassword ? "text" : "password"} placeholder="Password" className="w-full rounded-2xl bg-white text-black p-2 my-2 pr-10" />

            {
              viewPassword ?
                <FaEyeSlash onClick={() => setViewPassword(!viewPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer" />

                :
                <FaEye onClick={() => setViewPassword(!viewPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer" />
            }

          </div>

          <p className='text-yellow-600 my-2'>*Never share the password with others</p>
          {
            register ? <button onClick={handleRegister} type='button' className='bg-green-700 text-white w-80 rounded-2xl p-2'>Register</button>
              :
              <button onClick={handleLogin} className='bg-green-700 text-white w-80 rounded-2xl p-2'>Login</button>
          }
          {
            !register &&
         <>
              <p>---------------------or---------------------</p>
  
              <GoogleLogin
                onSuccess={credentialResponse => {
                  console.log(credentialResponse);
                  handleGoogleLogin(credentialResponse)
                }}
                onError={() => {
                  console.log('Login Failed');
                }}
              />
         </>




          }
          {
            register ? <h3 className='my-2'>Are You Already a User?<Link to={'/login'} className='text-blue-700 ms-1'>Login</Link></h3>
              :
              <h3 className='my-2'>Don't have an account yet?<Link to={'/register'} className='text-blue-700 ms-1'>Signup</Link></h3>
          }
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        newestOnTop={false}
        closeOnClick={false}
        theme="colored"
      />
    </>
  )
}

export default Auth