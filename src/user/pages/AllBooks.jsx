import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'
import { IoReorderThreeSharp } from "react-icons/io5";
import { allBookAPI } from '../../services/AllAPI';
import { useContext } from 'react';
import { searchKeyContext } from '../../context/ContextShare';

function AllBooks() {

  const { searchKey, setSearchKey } = useContext(searchKeyContext)
  console.log(searchKey);

  const [filters, setFilters] = useState(false)
  const [allBooks, setAllBooks] = useState([])
  const [tempArray, setTempArray] = useState([])
  const [token, setToken] = useState("")

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token")
      setToken(tok)
      getAllBooks(searchKey, tok)
    }
  }, [searchKey])


  const getAllBooks = async (searchKey, token) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`
    }
    const result = await allBookAPI(searchKey, reqHeader)
    console.log(result);
    setAllBooks(result.data)
    setTempArray(result.data)
  }
  console.log(allBooks);

  const handleFilter = (category) => {
    setAllBooks(tempArray?.filter(book => book.category.toLowerCase().includes(category)))
  }


  return (
    <>
      <Header />
      {
        token ?
          <>
            <div className='flex items-center justify-center flex-col mt-6'>
              <h1 className='text-center text-2xl font-bold'>Collections</h1>
              <input value={searchKey} onChange={(e) => setSearchKey(e.target.value)} type="text" placeholder='Search by Title' className='my-3 text-center w-80 bg-white text-black p-2 border' />
            </div>
            <div className="p-4 md:grid grid-cols-4 gap-6">

              {/* Filters */}
              <div className="col-span-1">

                <div className='flex items-center justify-between'>
                  <h1 className="font-bold text-lg mb-3">Filters</h1>

                  <button onClick={() => setFilters(!filters)}>
                    <IoReorderThreeSharp className='text-2xl md:hidden' />
                  </button>
                </div>

                <div className={`${filters ? 'flex' : 'hidden'} md:flex flex-col gap-3`}>

                  <label onChange={() => handleFilter("fiction")} className="flex items-center gap-2">
                    <input type="radio" name="filter" />
                    <span>Literary Fiction</span>
                  </label>

                  <label onChange={() => handleFilter("Philosophy")} className="flex items-center gap-2">
                    <input type="radio" name="filter" />
                    <span>Philosophy</span>
                  </label>

                  <label onChange={() => handleFilter("Romance")} className="flex items-center gap-2">
                    <input type="radio" name="filter" />
                    <span>Romance</span>
                  </label>

                  <label onChange={() => handleFilter("Thriller")} className="flex items-center gap-2">
                    <input type="radio" name="filter" />
                    <span>Mystery/Thriller</span>
                  </label>

                  <label onChange={() => handleFilter("Politics")} className="flex items-center my-1">
                    <input type="radio" name="filter" />
                    <span>Politics</span>
                  </label>

                  <label onChange={() => handleFilter("Self-help")} className="flex items-center my-1">
                    <input type="radio" name="filter" />
                    <span>Self-help</span>
                  </label>

                  <label onChange={() => handleFilter("Autobiography")} className="flex items-center my-1">
                    <input type="radio" name="filter" />
                    <span>Autobiography</span>
                  </label>

                  <label onChange={() => handleFilter("Horror")} className="flex items-center my-1">
                    <input type="radio" name="filter" />
                    <span>Horror</span>
                  </label>

                </div>

              </div>

              {/* Cards */}
              <div className="col-span-3">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                  {
                    allBooks?.length > 0 ?

                      allBooks.map(book => (

                        <Link key={book?._id} to={`/book/${book?._id}/view`}>

                          <div  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">

                            <img
                              src={book?.imageUrl}
                              alt=""
                              className="w-full h-72 object-cover"
                            />

                            <div className="p-4 text-center">

                              <h1 className="text-xl font-bold text-black">
                                {book?.author}
                              </h1>

                              <h2 className="text-gray-600 mt-1">
                                {book?.title}
                              </h2>

                              <p className="text-green-600 font-semibold mt-2">
                                ₹ {book?.price}
                              </p>

                            </div>

                          </div>

                        </Link>

                      ))

                      :

                      <p>No Books Found</p>
                  }

                </div>

              </div>

            </div>
          </>
          :
          <div className='min-h-screen flex items-center justify-center flex-col'>
            <img src="https://cdn-icons-png.flaticon.com/512/295/295128.png" alt="" width={'300px'} />
            <p className='my-3 text-red-700 font-bold'>Please login to explore more.... <Link to={'/login'} className='text-blue-800'>Login</Link> </p>
          </div>
      }

      <Footer />
    </>
  )
}

export default AllBooks