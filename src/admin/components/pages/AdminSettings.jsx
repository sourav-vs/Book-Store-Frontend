import React, { useContext, useState } from 'react'
import AdminHeader from '../AdminHeader'
import Footer from '../../../components/Footer'
import SideBar from '../SideBar'
import { editAdminProfileAPI } from '../../../services/AllAPI'
import { FaCamera, FaUserShield, FaLock } from "react-icons/fa"
import { useEffect } from 'react'
import SERVER_URL from '../../../services/server_URL'
import { ToastContainer, toast } from 'react-toastify'
import { adminProfileUpdateStatusContext } from '../../../context/ContextShare'



function AdminSettings() {
  const { setAdminProfileUpdateStatus } = useContext(adminProfileUpdateStatusContext)

  const [adminDetails, setAdminDetails] = useState({ name: "", password: "", cPassword: "", profile: "" })
  console.log(adminDetails);

  const [preview, setPreview] = useState("")
  const [token, setToken] = useState("")
  const [existingDp, setExistingDp] = useState("")

  const [updateStatus, setUpdatestatus] = useState({})

  useEffect(() => {

    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token")
      setToken(token)
      const user = JSON.parse(sessionStorage.getItem("user"))
      setAdminDetails({ name: user.name, password: user.password, cPassword: user.password, profile: "" })
      setExistingDp(user.profile)

    }
  }, [updateStatus])

  const handleFileAdd = (e) => {
    setAdminDetails({ ...adminDetails, profile: e.target.files[0] })
    if (e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0])
      setPreview(url)
    }
  }

  const updateProfile = async () => {
    const { name, password, cPassword, profile } = adminDetails
    if (name && password && cPassword) {
      if (password != cPassword) {
        toast.warning("password must match")
      }
      else {
        if (preview) {
          const reqBody = new FormData()
          for (let key in adminDetails) {
            reqBody.append(key, adminDetails[key])
          }
          const reqHeader = {
            'Authorization': `Bearer ${token}`
          }
          const result = await editAdminProfileAPI(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success('profile updated successfully')
            sessionStorage.setItem("user", JSON.stringify(result.data))
            setUpdatestatus(result.data)
            setExistingDp(result.data.profile)
            setAdminProfileUpdateStatus(result.data)
          }
          else {
            toast.error("something went wrong")
          }

        }
        else {
          const reqHeader = {
            'Authorization': `Bearer ${token}`
          }
          const result = await editAdminProfileAPI({ name, password, profile: existingDp }, reqHeader)
          console.log(result);
          setExistingDp(result.data.profile)
          setAdminProfileUpdateStatus(result.data)

          setUpdatestatus(result.data)

        }
      }
    }
    else {
      toast.warning("fill form completely")
    }
  }
  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-5'>
        <div className='col-span-1'>
          <SideBar />
        </div>
        <div className='col-span-4'>
          <h1 className='text-center text-2xl mt-3 mb-5'>Settings</h1>
          <div className='md:grid grid-cols-2'>
            <div className='text-justify px-5'>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum expedita sapiente iure quidem sint illo dicta suscipit? Delectus, repellat tempora commodi ipsum, quos neque voluptatibus, hic illum nostrum laudantium consequuntur! Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas voluptatum quia distinctio harum est dolorem quibusdam laudantium nam, excepturi voluptatem. Cum alias nemo iusto adipisci nostrum cupiditate error minus vel. </p>
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad, amet! Facere, cumque quam tenetur incidunt autem natus voluptatem assumenda cupiditate sequi fugiat eveniet exercitationem? Vel excepturi repellat est ab blanditiis. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia, cumque labore esse pariatur incidunt consequuntur facilis, praesentium illo eum vitae earum excepturi totam? Odio mollitia eligendi blanditiis sapiente, optio dolore? </p>
            </div>
            <div className='flex justify-center'>

              <div className="bg-white w-[350px] rounded-xl shadow-lg p-6 text-center">

                {/* Avatar */}
                <div className="flex justify-center">
                  <label htmlFor="file-upload" style={{ cursor: 'pointer' }}>
                    {
                      existingDp != "" ?
                        <img
                          src={preview ? preview : `${SERVER_URL}/uploads/${existingDp}`}
                          alt="admin"
                          className="w-20 h-20 rounded-full border-4 border-green-200"
                        />
                        :
                        <img src={preview ? preview : "https://static.vecteezy.com/system/resources/previews/060/767/788/non_2x/a-cartoon-illustration-of-a-business-professional-png.png"} alt="" />
                    }
                  </label>
                  <input id="file-upload" type="file" style={{ display: 'none' }} className='hidden' onChange={handleFileAdd} accept="image/*" />
                </div>

                {/* Inputs */}
                <div className="mt-5 space-y-4">
                  <input
                    type="text"
                    onChange={(e) => setAdminDetails({ ...adminDetails, name: e.target.value })}
                    value={adminDetails.name}
                    placeholder='Book Admin'
                    className="w-full p-3 rounded-md bg-green-100 outline-none"
                  />
                  <input
                    type="password"
                    onChange={(e) => setAdminDetails({ ...adminDetails, password: e.target.value })}
                    value={adminDetails.password}
                    placeholder='password'
                    className="w-full p-3 rounded-md bg-green-100 outline-none"
                  />
                  <input
                    type="password"
                    onChange={(e) => setAdminDetails({ ...adminDetails, cPassword: e.target.value })}
                    value={adminDetails.cPassword}
                    placeholder='confirm your password'
                    className="w-full p-3 rounded-md bg-green-100 outline-none"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-6">
                  <button className="w-1/2 bg-yellow-500 text-white py-2 rounded-md">
                    RESET
                  </button>
                  <button onClick={updateProfile} className="w-1/2 bg-green-600 text-white py-2 rounded-md">
                    UPDATE
                  </button>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default AdminSettings