import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from '../../components/Footer'
import { FaExternalLinkAlt } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { applyJobApi, getAllJobApi } from '../../services/AllAPI';
import { toast, ToastContainer } from 'react-toastify';


function careers() {

  const [modalStatus, setModalStatus] = useState(false)

  const handleClose = () => setShow(false)
  const handleOpen = () => setShow(true)
  const [searchKey, setSearchKey] = useState("")
  const [allJobs, setAllJobs] = useState([])
  const [applicantDetails, setApplicantDetails] = useState({ fullname: "", email: "", phone: "", qualification: "", coverLetter: "", resume: "" })
  const [jobTitle, setJobTitle] = useState("")
  // console.log(jobTitle);


  useEffect(() => {
    getAllJobs(searchKey)
  }, [searchKey])

  const getAllJobs = async (searchKey) => {
    const token = sessionStorage.getItem("token")
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllJobApi(searchKey, reqHeader)
    // console.log(result);
    if (result.status == 200) {
      setAllJobs(result.data)
    }

  }

  const handleReset = () => {
    setApplicantDetails({ fullname: "", email: "", phone: "", qualification: "", coverLetter: "", resume: "" })
    document.getElementById('inputFile').value = ""
  }

  const openModal = (jobTitle) => {
    setJobTitle(jobTitle)
    setModalStatus(!modalStatus)
  }

  const applyJobs = async () => {
    const { fullname, email, phone, qualification, coverLetter, resume } = applicantDetails

    if (fullname && email && phone && qualification && coverLetter && resume) {
      // api call
      const reqBody=new FormData()
      for(let key in applicantDetails){
        reqBody.append(key,applicantDetails[key])
      }
      reqBody.append("jobTitle",jobTitle)
      const token = sessionStorage.getItem("token")
      console.log(token);
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const result = await applyJobApi(reqBody,reqHeader)
      console.log(result);
      if(result.status==200){
        toast.success("Application submitted successfully")
        setModalStatus(false)
        handleReset()
      }
      else if(result.status==409){
        toast.warning(result.response.data)
        setModalStatus(false)
        handleReset
      }
      else{
        toast.error("something went wrong")
        setModalStatus(false)
        handleReset()
      }
    }
    else {
      toast.info("enter the field completly")
    }

  }

  return (
    <>
      <Header />
      <div className='flex items-center flex-col justify-center mt-6 px-5'>
        <h1 className='text-3xl font-bold'>Careers</h1>
        <p className='mx-10 px-10 text-center'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Itaque facere tenetur dolor ducimus. Dolores laudantium rem eum quas! Neque, optio fuga magni aperiam dignissimos modi pariatur aut perferendis sapiente eum.</p>
        <h1 className='text-2xl font-bold text-start mt-5 mx-5'>Current Openings</h1>
        <input onChange={(e) => setSearchKey(e.target.value)} type="text" placeholder='Job Title' className='my-3 text-center w-80 bg-white text-black p-2 border' />
      </div>
      <div className=" mx-15 shadow-md p-6 mb-6 bg-gray-50">

        {
          allJobs?.length > 0 ?

            allJobs?.map((job) => (
              <div className="border p-4 rounded shadow my-3">

                <div className="flex justify-between items-center border-b pb-2">
                  <h1 className="text-lg font-bold">{job.title}</h1>

                  <button
                    onClick={() => openModal(job?.title)}
                    className="bg-blue-800 text-white px-4 py-1 rounded flex items-center gap-2"
                  >
                    Apply <FaExternalLinkAlt className="text-sm" />
                  </button>
                </div>

                <div className="mt-4">
                  <p className="flex items-center gap-2 text-blue-600">
                    <FaMapMarkerAlt /> {job.location}
                  </p>

                  <p className='my-1'>Job Type: {job.jType}</p>
                  <p className='my-1'>Salary: {job.salary}</p>
                  <p className='my-1'>Qualifications: {job.qualification}</p>
                  <p className='my-1'>Experience: {job.experience}</p>
                  <p className='my-1'>Description: {job.description}</p>
                </div>

              </div>
            ))

            :

            <p>No jobs added</p>
        }
        {/* modal */}
        {
          modalStatus &&
          <div className='fixed inset-0 z-50 flex items-center justify-center bg-gray-500/75'>
            <div className='bg-white w-[600px] max-h-[100vh] rounded'>
              <div className='flex justify-between bg-black text-white p-2 rounded'>
                <h1>Application Form</h1>
                <button onClick={() => setModalStatus(false)}>X</button>
              </div>
              <div className='flex items-center gap-x-2 p-5'>
                <input value={applicantDetails?.fullname} onChange={(e) => setApplicantDetails({ ...applicantDetails, fullname: e.target.value })} type="text" placeholder='Full Name' className='border rounded w-80 p-2' />
                <input value={applicantDetails?.qualification} onChange={(e) => setApplicantDetails({ ...applicantDetails, qualification: e.target.value })} type="text" placeholder='Qualification' className='border rounded w-80 p-2' />
              </div>
              <div className='flex items-center gap-x-2 p-5'>
                <input value={applicantDetails?.email} onChange={(e) => setApplicantDetails({ ...applicantDetails, email: e.target.value })} type="text" placeholder='Email ID' className='border rounded w-80 p-2' />
                <input value={applicantDetails?.phone} onChange={(e) => setApplicantDetails({ ...applicantDetails, phone: e.target.value })} type="text" placeholder='Phone' className='border rounded w-80 p-2' />
              </div>
              <div>
                <textarea value={applicantDetails?.coverLetter} onChange={(e) => setApplicantDetails({ ...applicantDetails, coverLetter: e.target.value })} name="Cover Letter" placeholder='Cover Letter' className='mx-4 border rounded w-140 p-2' id=""></textarea>
              </div>
              <div className='p-5'>
                <label htmlFor=''>Resume</label>
                <input id='inputFile' onChange={(e) => setApplicantDetails({ ...applicantDetails, resume: e.target.files[0] })} type="file" className='border rounded w-80 p-2 file:bg-gray-600 file:text-white file:px-3 file:py-1 file:rounded file:border-0' />
              </div>

              <div className='bg-gray-700 p-2 gap-4'>
                <button className='bg-amber-600 mx-2 px-5 py-1 rounded' onClick={handleReset}>Reset</button>
                <button className='bg-green-800 mx-1 px-5 py-1 rounded' onClick={applyJobs}>Apply</button>

              </div>

            </div>
          </div>
        }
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

export default careers