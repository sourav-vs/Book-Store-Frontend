import React from 'react'
import Header from './components/Header'
import Footer from '../../components/Footer'
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { IoIosSend } from "react-icons/io";

function Contact() {
  return (
    <>
      <Header />
      <div className='p-5 min-h-full flex items-center justify-center flex-col'>
        <h1 className='font-bold text-3xl mt-4 mb-2'>Contacts</h1>
        <p className='px-5 md:w-300'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At est exercitationem sapiente nobis sit quidem dolorem illo sequi praesentium iste tempora deserunt similique, cupiditate perspiciatis numquam eos aliquam, commodi officia. Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores quod, quos natus, voluptas dolorum minima quasi excepturi fuga repudiandae consectetur animi officiis odit, corporis in dolor ducimus est dicta ipsa! </p>

        <div className='md:flex md:items-center md:justify-between md:my-4 my-5 gap-20'>
          <div className='flex gap-1 md:my-1 my-2'>
            <span style={{ height: '40px', width: '40px', borderRadius: '50%', background: 'rgb(166, 164, 164)' }} className='flex items-center justify-center'><FaLocationDot /></span>
            <p>123 Main Street, Apt 4B, <br /> Anytown, CA 91234 </p>
          </div>

          <div className='flex gap-1 md:my-1 my-2'>
            <span style={{ height: '40px', width: '40px', borderRadius: '50%', background: 'rgb(166, 164, 164)' }} className='flex items-center justify-center'><FaPhoneAlt /></span>
            <p className='mt-2'>+91 9876543210 </p>
          </div>

          <div className='flex gap-1 md:my-1 my-2'>
            <span style={{ height: '40px', width: '40px', borderRadius: '50%', background: 'rgb(166, 164, 164)' }} className='flex items-center justify-center'><IoMail /></span>
            <p className='mt-2'>Bookstore@gmail.com </p>
          </div>
        </div>

        <div className='md:grid grid-cols-2 md:gap-10 md:m-1 m-10'>
          <div className='text-center bg-gray-400 p-10 '>
            <h1 className='text-2xl'>Send me Message</h1>
            <input type="text" placeholder='name' className='md:w-130 rounded bg-white text-black p-2 my-2' /><br />
            <input type="text" placeholder='email id' className='md:w-130 rounded bg-white text-black p-2 my-2' /><br />
            <textarea
              placeholder="message"
              className="md:w-130 rounded bg-white text-black p-2 my-2"
              rows={3}
            ></textarea><br />
            <span className="flex items-center justify-center">
              <button className="flex items-center justify-center gap-2 md:w-130 bg-gray-900 text-white p-3 mt-2" style={{ borderRadius: '10px' }}>
                Send <IoIosSend />
              </button>
            </span>
          </div>

          <div className='w-full'>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7825.812479697368!2d75.80028114168856!3d11.268302305647554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65bfc1eb9a7af%3A0x6d9a47a0bd30b9ca!2sThondayad%2C%20Kozhikode%2C%20Kerala!5e0!3m2!1sen!2sin!4v1776583961313!5m2!1sen!2sin"
              className='md:w-130 md:h-100 border-0 md:my-2 my-5'
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Contact