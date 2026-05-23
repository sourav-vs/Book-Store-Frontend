import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";
import { routeGuardContext } from "../context/AuthContext";
import { useContext } from "react";


const PageNotFound = () => {
  const {role}=useContext(routeGuardContext)
  const navigate=useNavigate()
  const handleNavigate=()=>{
    if(role=='user'){
      navigate('/')
    }else if(role=='Admin'){
      navigate('/DashBoard')
    }
    else{[
      navigate('/')
    ]}
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-10 text-center max-w-md w-full">
        
        <div className="flex justify-center mb-4">
          <FaExclamationTriangle className="text-yellow-500 text-6xl" />
        </div>

        <h1 className="text-7xl font-extrabold text-gray-800 mb-2">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-gray-700 mb-3">
          Page Not Found
        </h2>

        <p className="text-gray-500 mb-6">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <button onClick={handleNavigate} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition duration-300">
          Go Back Home
        </button>
      </div>
    </div>
  );
};

export default PageNotFound;