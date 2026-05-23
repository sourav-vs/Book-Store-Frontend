import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <>
      <div className=' md:grid grid-cols-3 p-10 md:gap-9 bg-gray-900 text-white'>
        <div>
          <h2 className='m-2 font-bold'>About Us</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo expedita explicabo delectus reprehenderit? Itaque fugiat, sed commodi fuga totam iste voluptate aliquid, quaerat rem eos incidunt adipisci accusamus consectetur vel.</p>
        </div>
        <div className='m-2'>
          <h2 className='m-2 font-bold'>NewsLetter</h2>
          <p>Stay updated with our latest trends</p>
          <div className='flex mt-2'>
            <input type="text" placeholder='Email ID' className='w-100 bg-white text-black p-2' />
            <button className='bg-amber-300 w-10 p-2'><FaArrowRight /></button>
          </div>
        </div>
        <div className='m-2'>
          <h2 className='m-2 font-bold'>Follow Us</h2>
          <p>Let us be social</p>
          <div className='flex gap-3 mt-2'>
            <FaInstagram  className='text-2xl'/>
            <FaTwitter className='text-2xl' />
            <FaFacebook className='text-2xl' />
            <FaLinkedin className='text-2xl' />
          </div>

        </div>

      </div>
      <div className='w-full bg-black text-white text-center p-4'>
        <p>Copyright © 2025 All rights reserved | This website is made with ❤︎ by Sourav </p>
      </div>
    </>
  )
}

export default Footer