import React, { useEffect, useState } from 'react'
import Footer from '../../components/Footer'
import Header from './components/Header'
import { IoSearch } from "react-icons/io5";
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { getHomeBooksAPI } from '../../services/AllAPI';
import { useContext } from 'react';
import { searchKeyContext } from '../../context/ContextShare';
import { toast, ToastContainer } from 'react-toastify';


function Home() {

  const navigate=useNavigate()
  const [homeBooks, setHomeBooks] = useState([])
  const { searchKey, setSearchKey } = useContext(searchKeyContext)

  const getHomeBooks = async () => {
    const result = await getHomeBooksAPI()
    console.log(result);

    if (result.status == 200) {
      setHomeBooks(result.data)
    }

  }

  useEffect(() => {
    getHomeBooks()
  }, [])

  const token = sessionStorage.getItem("token")

  const handleSearch=()=>{
    if(searchKey==""){
      toast.info("please enter the title of the book")
    }
    else if (!token){
      toast.info("please login")
      navigate('/login')
    }
    else{
      navigate('/all-books')
    }
  }

  return (
    <>
      <Header />
      <div className='w-full flex items-center justify-center flex-col bg-[url("/home-bg.jpg")] bg-cover p-10' style={{ height: '500px' }}>
        <h1 className='md:text-6xl font-bold text-white text-4xl'>Wonderfull Gifts</h1>
        <h3 className='md:text-2xl font-bold text-white'>Give your family and friends a book</h3>
        <div className="relative md:w-80 w-50">
          <input onChange={(e)=>setSearchKey(e.target.value)}
            type="text"
            placeholder="Search Books"
            className="w-full rounded-2xl bg-white text-black p-2 pr-10 my-2"
          />

          <button onClick={handleSearch} ><IoSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-black" /></button>
        </div>
      </div>

      {/* explore books */}
      <div className='mt-10 p-5 text-center'>
        <h1 className='md:text-4xl font-bold text-black text-3xl my-2'>NEW ARRIVALS</h1>
        <h1 className='md:text-2xl font-bold text-black my-1'>Explore Our Latest Collection</h1>
        {/* book cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-10">

          {
            homeBooks?.length > 0 ?

              homeBooks.map(book => (

                <div className="w-full rounded-2xl shadow-md flex flex-col p-4">
                  <div className="w-full h-72 overflow-hidden rounded-md">

                    <img
                      src={book?.imageUrl}
                      alt=""
                      className="w-full h-full object-cover"
                    />

                  </div>

                  <div className="text-center mt-4">

                    <h1 className="text-xl font-semibold truncate">
                      {book?.author}
                    </h1>

                    <h2 className="text-lg truncate">
                      {book?.title}
                    </h2>

                    <p className="text-gray-600">
                      ₹ {book?.price}
                    </p>

                  </div>

                </div>

              ))

              :

              <p>Loading....</p>
          }

        </div>

        <Link to={'/all-books'}><button className='bg-gray-900 text-white px-8 py-2 rounded mt-2'>Explore More</button></Link>

      </div>

      <div className='md:grid grid-cols-2 mt-5 mx-5'>
        <div className='text-center p-5 mx-5'>
          <h1 className='font-bold text-2xl my-1'>FEATURED AUTHORS</h1>
          <h1 className='font-bold text-2xl my-1'>Captivates With Every Words</h1>
          <p className='text-justify my-1'>Authors in a bookstore application are the visionaries behind the books that fill the shelves, each contributing their own unique voice, creativity, and perspective to the world of literature. Whether writing fiction, non-fiction, poetry, or educational works, authors bring stories, ideas, and knowledge to life in ways that resonate with readers of all backgrounds.</p><br />
          <p className='text-justify'>Their work spans a wide array of genres, from thrilling mysteries and heartwarming romances to thought-provoking memoirs and insightful self-help books. Through their words, authors not only entertain and inform but also inspire and challenge readers to think deeply, reflect, and grow. In a bookstore application, authors' works become accessible to readers everywhere, offering a diverse and rich tapestry of voices and experiences, all of which contribute to the evolving landscape of modern literature.</p>
        </div>

        <div className='mx-5 my-2'>
          <img src="https://www.shutterstock.com/image-photo/happy-attractive-african-business-leader-600nw-2451794349.jpg" alt="" />
        </div>
      </div>

      <div className='text-center mt-10 flex items-center justify-center flex-col'>
        <h1 className='font-bold text-2xl my-1'>TESTIMONIALS</h1>
        <h1 className='font-bold text-2xl'>See What Others Are Saying</h1>
        <img className='my-3' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn9zilY2Yu2hc19pDZFxgWDTUDy5DId7ITqA&s" alt="" width={100} height={100} style={{ borderRadius: '80%' }} />
        <p className='font-bold'>Teressa Joy</p>
        <p className='text-justify px-15'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere corporis ipsum laborum nisi laboriosam tenetur voluptatum explicabo aliquam ad. Voluptas sunt, consequatur fugiat suscipit quia a numquam alias quisquam vero.Lorem ipsum, dolor sit amet consectetur adipisicing elit. Suscipit magni eaque laborum totam perspiciatis veniam itaque distinctio accusamus aliquam similique! Deserunt quae inventore velit beatae officiis asperiores natus ab similique? </p>
      </div>
      <Footer />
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

export default Home