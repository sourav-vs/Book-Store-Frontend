import React, { useContext, useState } from 'react'
import Header from './components/Header'
import Footer from '../../components/Footer'
import { FaPlus } from "react-icons/fa";
import { addBookAPI, deleteBookAPI, editUserProfileAPI, getPurchasedBookAPI, getUserBookAPI } from '../../services/AllAPI';
import { useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import SERVER_URL from '../../services/server_URL';
import { userProfileUpdateStatusContext } from '../../context/ContextShare';



function Profile() {

  const { setUserProfileUpdateStatus } = useContext(userProfileUpdateStatusContext)

  const [sellBook, setSellBook] = useState(true)
  const [bookStatus, setBookStatus] = useState(false)
  const [purchase, setPurchase] = useState(false)
  const [modalStatus, setModalStatus] = useState(false)
  const [previewList, setPreviewList] = useState([])
  const [bookDetails, setBookDetails] = useState({ title: "", author: "", noOfPages: "", imageUrl: "", price: "", discountPrice: "", abstract: "", publisher: "", language: "", isbn: "", category: "", uploadImg: [] })
  const [preview, setPreview] = useState("")
  const [token, setToken] = useState("")
  const [userBooks, setUserBooks] = useState([])

  const [userDetails, setUserDetails] = useState({ name: "", password: "", cPassword: "", profile: "", bio: "" })
  const [existingDp, setExistingDp] = useState("")
  const [proPreview, setProPreview] = useState("")
  const [updateStatus, setUpdatestatus] = useState("")
  const [purchasedBook, setPurchasedBook] = useState("")
  console.log(purchasedBook);

  // console.log(existingDp);


  const updateProfile = async () => {
    const { name, password, cPassword, profile, bio } = userDetails
    if (name && password && cPassword) {
      if (password != cPassword) {
        toast.warning("password must match")
      }
      else {
        if (proPreview) {
          const reqBody = new FormData()
          for (let key in userDetails) {
            reqBody.append(key, userDetails[key])
          }
          const reqHeader = {
            'Authorization': `Bearer ${token}`
          }
          const result = await editUserProfileAPI(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("profile updated successfully")
            sessionStorage.setItem("user", JSON.stringify(result.data))
            setUpdatestatus(result.data)
            setExistingDp(result.data.profile)
            setModalStatus(false)
            setUserProfileUpdateStatus(result.data)
          }
          else {
            toast.error("something went wrong")
          }

        }
        else {
          const reqHeader = {
            'Authorization': `Bearer ${token}`
          }
          const result = await editUserProfileAPI({ name, password, bio }, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("profile updated successfully")
            sessionStorage.setItem("user", JSON.stringify(result.data))
            setUpdatestatus(result.data)
            setModalStatus(false)
          }

        }
      }
    }
    else {
      toast.warning("fill form completely")
    }
  }


  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
      getUserBooks()
      getPurchasedBook()
    }

  }, [])

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("user"))
    setUserDetails({ name: user.name, password: user.password, cPassword: user.password, profile: "", bio: user.bio })
    setExistingDp(user.profile)
  }, [updateStatus])


  const handleUploadImage = (e) => {
    console.log(e.target.files[0]);

    setBookDetails({ ...bookDetails, uploadImg: [...bookDetails.uploadImg, e.target.files[0]] })
    const url = URL.createObjectURL(e.target.files[0])
    setPreview(url)
    setPreviewList([...previewList, url])
  }
  const handleReset = () => {
    setBookDetails({
      title: "", author: "", noOfPages: "", imageUrl: "", price: "", discountPrice: "", abstract: "", publisher: "", language: "", isbn: "", category: "", uploadImg: []
    })
    setPreview("")
    setPreviewList([])
  }
  const handleSubmit = async () => {
    const { title, author, noOfPages, imageUrl, price, discountPrice, abstract, publisher, language, isbn, category, uploadImg } = bookDetails
    console.log(bookDetails)
    if (title && author && noOfPages && imageUrl && price && discountPrice && abstract && publisher && language && isbn && category && uploadImg.length > 0) {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const reqBody = new FormData()
      for (let key in bookDetails) {
        if (key != 'uploadImg') {
          reqBody.append(key, bookDetails[key])
        } else {
          bookDetails.uploadImg.forEach((item) => {
            reqBody.append("uploadImg", item)
          })
        }
      }
      const result = await addBookAPI(reqBody, reqHeader)
      console.log(result);

      if (result.status == 200) {
        toast.success("book added successfully")
        handleReset()
      }
      else if (result.status == 401) {
        toast.warning("book added failed")
        handleReset()
      }
      else {
        toast.error("something went wrong")
        handleReset()
      }

    } else {
      toast.warning("enter the field completely")
    }
  }

  const getUserBooks = async () => {
    const token = sessionStorage.getItem("token")
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getUserBookAPI(reqHeader)
    console.log(result);
    setUserBooks(result.data)

  }

  const handleFileAdd = (e) => {
    setUserDetails({ ...userDetails, profile: e.target.files[0] })
    if (e.target.files[0] != "") {
      const url = URL.createObjectURL(e.target.files[0])
      setProPreview(url)
    }
  }

  const getPurchasedBook = async () => {
    const token = sessionStorage.getItem("token")
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getPurchasedBookAPI(reqHeader)
    console.log(result);
    setPurchasedBook(result.data)

  }

  const handleDelete = async (id) => {

    const token = sessionStorage.getItem("token")
    const reqHeader = {
      'Authorization': `Bearer ${token}`
    }
    const result = await deleteBookAPI(id, reqHeader)
    console.log(result);
    if (result.status == 200) {

      toast.success("Book deleted successfully")

      getUserBooks()

    }

    else {

      toast.error("Something went wrong")

    }

  }



  return (
    <>
      <Header />
      <div style={{ height: '200px' }} className='bg-black'>
        <div className='p-3' style={{ height: '200px', width: '200px', borderRadius: '50%', marginLeft: '70px' }}>
          <img src={proPreview ? proPreview : existingDp ? `${SERVER_URL}/uploads/${existingDp}`
            : "https://static.vecteezy.com/system/resources/previews/060/767/788/non_2x/a-cartoon-illustration-of-a-business-professional-png.png"
          } alt="profile" style={{ height: '180px', width: '180px', borderRadius: '50%', marginTop: '70px' }} className='border-10 border-white' />
        </div>
      </div>
      <div className='my-15 pl-25'>
        <div className='flex justify-between items-center'>
          <div>
            <h1 className='font-bold text-2xl'>{userDetails.name}</h1>
            <p>{userDetails.bio}</p>
          </div>
          <div>
            <button onClick={() => setModalStatus(!modalStatus)} className='bg-blue-500 text-white px-4 py-2 rounded mx-10'>Edit</button>
          </div>
        </div>


      </div>
      <div className='p-10 text-center'>
        <div className='flex justify-center items-center gap-4 my-4'>
          <p onClick={() => { setSellBook(true); setBookStatus(false); setPurchase(false) }} className={sellBook ? 'text-blue-600 p-3 border-gray-200 border-t border-l border-r rounded-lg' : 'font-bold text-black p-3 border-b border-gray-300 cursor-pointer rounded-lg'}>Sell Books</p>
          <p onClick={() => { setSellBook(false); setBookStatus(true); setPurchase(false) }} className={bookStatus ? 'text-blue-600 p-3 border-gray-200 border-t border-l border-r rounded-lg' : 'font-bold text-black p-3 border-b border-gray-300 cursor-pointer rounded'}>Book Status</p>
          <p onClick={() => { setSellBook(false); setBookStatus(false); setPurchase(true) }} className={purchase ? 'text-blue-600 p-3 border-gray-200 border-t border-l border-r rounded-lg' : 'font-bold text-black p-3 border-b border-gray-300 cursor-pointer rounded'}>Purchase History</p>
        </div>
      </div>


      {
        sellBook &&
        <div className='text-center bg-gray-200 md:mx-30 mx-5'>
          <h1 className='font-bold mb-2 pt-5'>Book Details</h1>
          <div className='md:grid md:grid-cols-2 md:gap-10 gap-4 md:m-2 m-10'>
            <div className='text-end'>
              <input value={bookDetails.title} onChange={(e) => setBookDetails({ ...bookDetails, title: e.target.value })} type="text" placeholder='Title' className='rounded w-120 p-2 bg-white my-1' />
              <input value={bookDetails.author} onChange={(e) => setBookDetails({ ...bookDetails, author: e.target.value })} type="text" placeholder='Author' className='rounded w-120 p-2 bg-white my-1' />
              <input value={bookDetails.noOfPages} onChange={(e) => setBookDetails({ ...bookDetails, noOfPages: e.target.value })} type="text" placeholder='No:Of Pages' className='rounded w-120 p-2 bg-white my-1' />
              <input value={bookDetails.imageUrl} onChange={(e) => setBookDetails({ ...bookDetails, imageUrl: e.target.value })} type="text" placeholder='Image URL' className='rounded w-120 p-2 bg-white my-1' />
              <input value={bookDetails.price} onChange={(e) => setBookDetails({ ...bookDetails, price: e.target.value })} type="text" placeholder='Price' className='rounded w-120 p-2 bg-white my-1' />
              <input value={bookDetails.discountPrice} onChange={(e) => setBookDetails({ ...bookDetails, discountPrice: e.target.value })} type="text" placeholder='Discount Price' className=' rounded w-120 p-2 bg-white my-1' />
              <textarea value={bookDetails.abstract} onChange={(e) => setBookDetails({ ...bookDetails, abstract: e.target.value })} type="text" placeholder='Abstract' className=' rounded w-120 p-2 bg-white my-1' />
            </div>
            <div className='text-start'>
              < input value={bookDetails.publisher} onChange={(e) => setBookDetails({ ...bookDetails, publisher: e.target.value })} type="text" placeholder='Publisher' className=' rounded w-120 p-2 bg-white my-1' />
              <input value={bookDetails.language} onChange={(e) => setBookDetails({ ...bookDetails, language: e.target.value })} type="text" placeholder='Language' className=' rounded w-120 p-2 bg-white my-1' />
              <input value={bookDetails.isbn} onChange={(e) => setBookDetails({ ...bookDetails, isbn: e.target.value })} type="text" placeholder='ISBN' className=' rounded w-120 p-2 bg-white my-1' />
              <input value={bookDetails.category} onChange={(e) => setBookDetails({ ...bookDetails, category: e.target.value })} type="text" placeholder='Category' className=' rounded w-120 p-2 bg-white my-1' />


              <label htmlFor="book-upload-2" style={{ cursor: 'pointer' }}>
                <input id="book-upload-2" type="file" style={{ display: 'none' }} onChange={(e) => handleUploadImage(e)} accept="image/*" />
                {
                  !preview ?
                    <img className='mx-25 mt-3' src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png" alt="" width={150} height={150} />
                    :
                    <img src={preview} alt="" width={150} height={150} />
                }
              </label>

              {
                preview &&
                <div className='mb-3 flex justify-center items-center mt-10'>

                  {
                    previewList?.map(imgurl => (
                      <img src={imgurl} alt="" width={'50px'} height={'50px'} className='ms-3' />
                    ))
                  }
                  {
                    previewList.length < 3 &&
                    <label htmlFor="book-upload" style={{ cursor: 'pointer' }}>
                      <input id="book-upload" type="file" style={{ display: 'none' }} onChange={(e) => handleUploadImage(e)} accept="image/*" />
                      <FaPlus className='fa-2x shadow ms-3 text-gray-600' />
                    </label>
                  }
                </div>
              }


              <div className='text-end mx-30 my-4'>
                <button onClick={handleReset} className='bg-gray-600 text-white px-5 py-2 rounded mx-4'>Reset</button>
                <button onClick={handleSubmit} className='bg-blue-600 text-white px-5 py-2 rounded'>Add</button>
              </div>
            </div>

          </div>
        </div>
      }
      {
        bookStatus &&(
          userBooks.length > 0 ?
          userBooks.map(item => (
            <div className='md:grid grid-cols-5 bg-gray-200 md:mx-20 mx-5 my-5'>
              <div className='col-span-4 p-5'>
                <h1 className='text-2xl'>{item?.title}</h1>
                <p className='text-lg'>{item?.author}</p>
                <p className='text-blue-700'>${item?.price}</p>
                <p className='text-justify'>{item?.abstract}</p>

                {
                  item.status == "Approved" && <img src="https://p7.hiclipart.com/preview/795/224/16/computer-icons-clip-art-approved.jpg" alt="" width={'200px'} />
                }
                {
                  item.status == "Pending" && <img src="https://thumbs.dreamstime.com/b/pending-stamp-8330079.jpg" alt="" width={'200px'} />
                }
                {
                  item.status == "Sold" && <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyuod5XeMq_AFKTDUbUn9Kv4TEv5Rig8QwIg&s" alt="" width={'200px'} />
                }


              </div>
              <div className='col-span-1 p-5'>
                <img src={item?.imageUrl} alt="" />
                <button onClick={() => handleDelete(item?._id)} className='m-3 rounded bg-red-700 text-black px-4 py-2'>Delete</button>
              </div>
            </div>))
          :
          <p>No Books Added</p>)
      }
      {
        purchase &&
        (
          purchasedBook?.length > 0 ?

            purchasedBook.map((item) => (
              <div className='md:grid grid-cols-5 bg-gray-200 md:mx-20 mx-5 my-5'>
                <div className='col-span-4 p-5'>
                  <h1 className='text-2xl'>{item?.title}</h1>
                  <p className='text-lg'>{item?.author}</p>
                  <p className='text-blue-700'>${item?.discountPrice}</p>
                  <p className='text-justify'>{item?.abstract}</p>
                  <p className='mt-3 text-green-700 font-semibold'>Purchased Successfully</p>
                </div>
                <div className='col-span-1 p-5'>
                  <img src={item?.imageUrl} alt="book" className='w-full h-[250px] object-cover'/>
                </div>
              </div>
            ))
            :
            <p className='text-center text-xl my-10'>
              No Purchased Books
            </p>
        )
      }

      {
        modalStatus &&
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-gray-500/75' >
          <div className='bg-white w-[600px] max-h-[100vh] rounded'>
            <div className='flex justify-between bg-black text-white p-2 rounded'>
              <h1>Application Form</h1>
              <button onClick={() => setModalStatus(false)}>X</button>
            </div>
            {/* Avatar */}
            <div className="flex justify-center p-5">
              <label htmlFor="profile-upload" style={{ cursor: 'pointer' }}>
                {
                  existingDp != "" ?

                    <img
                      src={
                        proPreview
                          ? proPreview
                          : `${SERVER_URL}/uploads/${existingDp}`
                      }

                      alt="admin"

                      className="w-32 h-32 rounded-full border-4 border-green-200 object-cover"
                    />

                    :

                    <img
                      src={
                        proPreview
                          ? proPreview
                          : "https://static.vecteezy.com/system/resources/previews/060/767/788/non_2x/a-cartoon-illustration-of-a-business-professional-png.png"
                      }

                      alt="admin"

                      className="w-32 h-32 rounded-full border-4 border-green-200 object-cover"
                    />
                }
              </label>

              {/*  */}
              <input id="profile-upload" type="file" style={{ display: 'none' }} className='hidden' onChange={handleFileAdd} accept="image/*" />
            </div>

            {/* Inputs */}
            <div className="mt-5 space-y-4 p-5">
              <input
                type="text"
                value={userDetails.name}
                onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })}
                className="w-full p-3 rounded-md bg-blue-100 outline-none"
              />
              <input
                type="password"
                value={userDetails.password}
                onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}
                className="w-full p-3 rounded-md bg-blue-100 outline-none"
              />
              <input
                type="password"
                value={userDetails.cPassword}
                onChange={(e) => setUserDetails({ ...userDetails, cPassword: e.target.value })}
                className="w-full p-3 rounded-md bg-blue-100 outline-none"
              />
              <textarea value={userDetails.bio} onChange={(e) => setUserDetails({ ...userDetails, bio: e.target.value })} name="Bookstore User" placeholder='Bookstore User' className="w-full p-3 rounded-md bg-blue-100 outline-none"></textarea>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-6 p-2">
              <button onClick={handleReset} className="w-1/2 bg-yellow-500 text-white py-2 rounded-md">
                RESET
              </button>
              <button onClick={updateProfile} className="w-1/2 bg-green-600 text-white py-2 rounded-md">
                UPDATE
              </button>
            </div>

          </div>
        </div>
      }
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

export default Profile



