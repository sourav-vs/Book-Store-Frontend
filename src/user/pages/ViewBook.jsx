import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from '../../components/Footer'
import { FaEye } from "react-icons/fa";
import { FaCamera } from "react-icons/fa";
import { useParams } from 'react-router-dom';
import { getBookAPI, makePaymentAPI } from '../../services/AllAPI';
import SERVER_URL from '../../services/server_URL';
import {loadStripe} from '@stripe/stripe-js';

function ViewBook() {

  const [modalStatus,setModalStatus]=useState(false)
  const [bookDetails,setBookDetails]=useState({})

  const handleClose=()=>setShow(false)
  const handleOpen=()=>setShow(true)
  const {id}=useParams()
  console.log(id);

  const makePayment=async()=>{

    const stripe = await loadStripe('pk_test_51TZ28xBe8QU7io8dhkPZCiO3FJEshA49bosqdr1jXGvzA2gVQjEkeTvnkNQDC32o8psuRavdDEXlEEbTwne8PVtJ00WianbDcg');

    const token=sessionStorage.getItem("token")
    const reqHeader={
      'Authorization':`Bearer ${token}`
    }
    const result=await makePaymentAPI(id,reqHeader)
    console.log(result);

    if(result.status==200){
      const {checkoutURL}=result.data
      window.location.href=checkoutURL
    }
    
  }

  const getBook=async()=>{
    const token=sessionStorage.getItem("token")
    const reqHeader={"Authorization":`Bearer ${token}`}
    const result=await getBookAPI(id,reqHeader)
    console.log(result);
    console.log(result.data);
    

    if(result.status==200){
      setBookDetails(result.data[0])
    }
    
  }

  useEffect(() => {
    getBook()
  }, [])
  
  

  return (
    <>
      <Header />
      <div className="border md:grid grid-cols-4 m-5 p-5 gap-6">

        {/* LEFT - IMAGE */}
        <div className="col-span-1 flex justify-center">
          <img
            src={bookDetails?.imageUrl}
            alt=""
            className="w-64 object-cover"
          />
        </div>

        {/* RIGHT - CONTENT */}
        <div className="col-span-3 flex flex-col justify-between">

          {/* TITLE + ICON */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="font-bold text-xl">{bookDetails?.title}</h1>
              <p className="text-blue-700">- {bookDetails?.author}</p>
            </div>
            <button onClick={()=>setModalStatus(!modalStatus)}><FaEye className="text-lg text-gray-600" /></button>
          </div>

          {/* DETAILS GRID */}
          <div className="grid grid-cols-3 gap-5 mt-6">
            <p><span className="font-bold">Publisher:</span> {bookDetails?.publisher}</p>
            <p><span className="font-bold">Language:</span> {bookDetails?.language}</p>
            <p><span className="font-bold">Pages:</span> {bookDetails?.noOfPages}</p>

            <p><span className="font-bold">Price:</span> {bookDetails?.price}</p>
            <p><span className="font-bold">ISBN:</span> {bookDetails?.isbn}</p>
            <p><span className="font-bold">Category:</span> {bookDetails?.category}</p>
          </div>

          {/* DESCRIPTION */}
          <p className="mt-6">{bookDetails?.abstract}</p>

          {/* BUTTONS */}
          <div className="flex justify-end gap-4 mt-6">
            <button className="bg-blue-700 text-white px-4 py-2 rounded">
              ⏪ Back
            </button>
            <button onClick={makePayment} className="bg-green-600 text-white px-4 py-2 rounded">
              Buy ₹{bookDetails?.discountPrice}
            </button>
          </div>

        </div>
   {/* modal */}
        {
          modalStatus &&
          <div className='fixed inset-0 z-50 flex items-center justify-center bg-gray-500/75' onClick={()=>setModalStatus(false)}>
            <div className='bg-white w-[600px] max-h-[100vh] rounded'>
            <div className='flex justify-between bg-black text-white p-2 rounded'>
              <h1>Book Images</h1>
              <button>X</button>
            </div>
            <div className='flex items-center gap-2 text-blue-800 mb-3 p-5'>
              <FaCamera />
              <p>Camera click of the book in the hand of seller</p>
              </div>
              <div className='grid grid-cols-3 p-5'>
                {
                  bookDetails?.uploadImg?.map(item=>(
                    <img src={`${SERVER_URL}/uploads/${item}`} alt="" />
                  ))
                }
              </div>
           
            </div>
          </div>
        }
        

      </div>

      <Footer />
    </>
  )
}

export default ViewBook