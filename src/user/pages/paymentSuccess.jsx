import React from 'react'
import Header from './components/Header'
import Footer from '../../components/Footer'
import { FaCheckCircle } from "react-icons/fa";
import { Link } from 'react-router-dom';

function paymentSuccess() {
  return (
    <>
    <Header />
      <div className='min-h-screen flex items-center justify-center bg-green-50 px-4'>

      <div className='bg-white shadow-xl rounded-2xl p-10 text-center max-w-md w-full'>

        {/* Success Icon */}
        <div className='flex justify-center'>
          <FaCheckCircle className='text-green-500 text-7xl' />
        </div>

        {/* Heading */}
        <h1 className='text-3xl font-bold text-gray-800 mt-5'>
          Payment Successful
        </h1>

        {/* Message */}
        <p className='text-gray-500 mt-3 leading-6'>
          Your payment has been processed successfully.
          Thank you for your purchase.
        </p>

        {/* Buttons */}
        <div className='flex justify-center gap-4 mt-8'>

          <Link to="/all-books">
            <button className='bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg'>
              Explore More Books
            </button>
          </Link>

        </div>

      </div>

    </div>
    <Footer />
    </>
  )
}

export default paymentSuccess