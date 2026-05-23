import React, { useEffect, useState } from 'react'
import AdminHeader from '../AdminHeader'
import Footer from '../../../components/Footer'
import SideBar from '../SideBar'
import { approveBookApi, getAdminBookApi, getAllUsersApi } from '../../../services/AllAPI'
import { toast } from 'react-toastify'

function resourceAdmin() {

  const [bookList, setBookList] = useState(true)
  const [userList, setUserList] = useState(false)
  const [books, setUserBooks] = useState({})
  const [approveStatus, setApproveStatus] = useState(false)
  const [users, setUsers] = useState([])

  useEffect(() => {
    const token = sessionStorage.getItem("token")
    if ("token") {

      getBooks()
      getUsers(token)
    }
  }, [approveStatus])

  const getBooks = async () => {
    const token = sessionStorage.getItem("token")
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAdminBookApi(reqHeader)
    console.log(result);
    if (result.status == 200) {
      setUserBooks(result.data)
    }
  }
  const approveBook = async (id) => {

    const token = sessionStorage.getItem("token")
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await approveBookApi(id, reqHeader)
    console.log(result);
    if (result.status == 200) {
      setApproveStatus(!approveStatus)
    } else {
      toast.error("something went wrong")
    }

  }
  const getUsers = async (token) => {

    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllUsersApi(reqHeader)
    console.log(result);
    if (result.status == 200) {
      setUsers(result.data)
    }

  }



  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-5'>
        <div className='cols-span-1'><SideBar /></div>
        <div className='col-span-4 w-full'>
          <h1 className=' text-center text-2xl mt-5 font-bold'>Resource</h1>
          <div className='flex justify-center items-center gap-4 my-4'>
            <p onClick={() => { setBookList(true); setUserList(false) }} className={bookList ? 'text-blue-600 p-3 border-gray-200 border-t border-l border-r rounded-lg' : 'font-bold text-black p-3 border-b border-gray-300 cursor-pointer rounded-lg'}>Book List</p>
            <p onClick={() => { setBookList(false); setUserList(true) }} className={userList ? 'text-blue-600 p-3 border-gray-200 border-t border-l border-r rounded-lg' : 'font-bold text-black p-3 border-b border-gray-300 cursor-pointer rounded'}>User List</p>
          </div>

          {
            bookList &&
            <div className='grid grid-cols-3 px-3'>
              {
                books?.length > 0 ?
                  books?.map(book => (
                    <div className="mx-10 w-72 rounded-2xl shadow-md flex flex-col items-center justify-center p-4">
                      <div className="w-full flex justify-center">
                        <img
                          src={book?.imageUrl} alt="" className="w-full h-50 object-cover rounded-md" />
                      </div>
                      <div className="text-center mt-4">
                        <h1 className="text-xl font-semibold">{book?.author}</h1>
                        <h2 className="text-lg">{book?.title}</h2>
                        <p className="text-gray-600">${book?.price}</p>
                        {
                          book?.status == "Pending" &&
                          <button onClick={() => approveBook(book?._id)} className='mt-2 bg-black text-white px-3 py-1 rounded'>Approve</button>
                        }
                        {
                          book?.status == "Approved" &&
                          <div className='flex justify-end w-full'>
                            <img src="https://cdn.pixabay.com/photo/2016/03/31/14/37/check-mark-1292787_1280.png" alt="" style={{ width: '40px' }, { height: '40px' }} />
                          </div>
                        }
                      </div>
                    </div>))
                  :
                  <p>No Books Found</p>
              }
            </div>
          }
          {
            userList &&
              users?.length>0?
              users?.map((user) => (
              <div
                key={user._id}
                className='bg-gray-400 shadow-md p-5 rounded w-[400px] mx-4'
              >
                <p className='text-red-900 mb-4'>
                  ID: {user?._id}
                </p>

                <div className='flex items-center gap-4'>
                  <img
                    src={user?.profile?user?.profile:"https://static.vecteezy.com/system/resources/previews/060/767/788/non_2x/a-cartoon-illustration-of-a-business-professional-png.png"}
                    alt=""
                    width={50}
                    height={50}
                    style={{ borderRadius: '50%' }}
                    className='w-20 h-20 rounded-full object-cover'
                  />

                  <div>
                    <h4 className='font-bold text-blue-600'>
                      {user?.name}
                    </h4>

                    <p>{user?.email}</p>
                  </div>
                </div>
              </div>
            ))
          :
        <p>no user Found</p> 
          }
        </div>
      </div>
      <Footer />
    </>
  )
}

export default resourceAdmin