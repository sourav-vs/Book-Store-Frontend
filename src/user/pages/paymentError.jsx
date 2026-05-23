import React from 'react'
import Header from './components/Header'
import Footer from '../../components/Footer'
import { FaTimesCircle } from "react-icons/fa";
import { Link } from 'react-router-dom';

function paymentError() {
  return (
    <>
    <Header />
     <div className='min-h-screen flex items-center justify-center bg-red-50 px-4'>

      <div className='bg-white shadow-xl rounded-2xl p-10 text-center max-w-md w-full'>

        {/* Error Icon */}
        <div className='flex justify-center'>
          <FaTimesCircle className='text-red-500 text-7xl' />
        </div>

        {/* Heading */}
        <h1 className='text-3xl font-bold text-gray-800 mt-5'>
          Payment Failed
        </h1>

        {/* Message */}
        <p className='text-gray-500 mt-3 leading-6'>
          Something went wrong while processing your payment.
          Please try again.
        </p>

        {/* Buttons */}
        <div className='flex justify-center gap-4 mt-8'>

          <Link to="/all-books">
            <button className='bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg'>
              Try Again
            </button>
          </Link>

          <Link to="/">
            <button className='border border-red-500 text-red-600 hover:bg-red-50 px-6 py-2 rounded-lg'>
              Go Home
            </button>
          </Link>

        </div>

      </div>

    </div>
    <Footer />
    </>
  )
}

export default paymentError