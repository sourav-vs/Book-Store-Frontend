import React, { useEffect, useState } from 'react'
import AdminHeader from '../AdminHeader'
import Footer from '../../../components/Footer'
import SideBar from '../SideBar'
import { MdDelete } from "react-icons/md";
import { FaMapMarkerAlt } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify'
import { addJobPostApi, deleteJobApi, getAllJobApi, getAppliedJobApi } from '../../../services/AllAPI';
import SERVER_URL from '../../../services/server_URL';
import { Link } from 'react-router-dom';



function careerAdmin() {

  const [jobList, setJobList] = useState(true)
  const [applicantList, setApplicantList] = useState(false)
  const [modalStatus, setModalStatus] = useState(false)
  const [jobDetails, setJobDetails] = useState({ title: "", location: "", jType: "", salary: "", qualification: "", experience: "", description: "" })
  const [allJobs, setAllJobs] = useState([])
  const [searchKey, setSearchKey] = useState("")
  const [allAppliedJobs, setAllAppliedJobs] = useState([])

  useEffect(() => {
    getAllJobs(searchKey)
    getAllAppliedJobs(searchKey)
  }, [searchKey])


  const handleAddJob = async () => {
    const { title, location, jType, salary, qualification, experience, description } = jobDetails

    if (!title || !location || !jType || !salary || !qualification || !experience || !description) {
      toast.info("please fill the form completly")
    }
    else {
      const token = sessionStorage.getItem("token")
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const result = await addJobPostApi(jobDetails, reqHeader)
      console.log(result);

      if (result.status == 200) {
        toast.success("Job added successfully")
        setModalStatus(false)
        handleReset()
        setAllJobs()
      } else {
        toast.error("something went wrong")
      }
    }
  }

  const handleReset = () => {
    setJobDetails({ title: "", location: "", jType: "", salary: "", qualification: "", experience: "", description: "" })
  }

  const getAllJobs = async (searchKey) => {
    const token = sessionStorage.getItem("token")
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllJobApi(searchKey, reqHeader)
    console.log(result);
    if (result.status == 200) {
      setAllJobs(result.data)
    }

  }

  const handleDeleteJobs = async (id) => {

    const token = sessionStorage.getItem("token")

    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    const result = await deleteJobApi(id, reqHeader)

    console.log(result);

    if (result.status == 200) {

      getAllJobs(searchKey)

      toast.success("Job deleted successfully")

    } else {

      toast.error("Something went wrong")
    }
  }

  const getAllAppliedJobs = async (searchKey) => {
    const token = sessionStorage.getItem("token")
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAppliedJobApi(searchKey,reqHeader)
    console.log(result);
    if (result.status == 200) {
      setAllAppliedJobs(result.data)
    }

  }

  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-5'>
        <div className='cols-span-1'><SideBar /></div>
        <div className='col-span-4 w-full'>
          <h1 className=' text-center text-2xl mt-5 font-bold'>Careers</h1>
          <div className='flex justify-center items-center gap-4 my-4'>
            <p onClick={() => { setJobList(true); setApplicantList(false) }} className={jobList ? 'text-blue-600 p-3 border-gray-200 border-t border-l border-r rounded-lg' : 'font-bold text-black p-3 border-b border-gray-300 cursor-pointer rounded-lg'}>Job List</p>
            <p onClick={() => { setJobList(false); setApplicantList(true) }} className={applicantList ? 'text-blue-600 p-3 border-gray-200 border-t border-l border-r rounded-lg' : 'font-bold text-black p-3 border-b border-gray-300 cursor-pointer rounded'}>View Applicants</p>
          </div>

          {
            jobList &&

            <div>
              <div className='flex items-center justify-between'>
                <input onChange={(e) => setSearchKey(e.target.value)} value={searchKey} type="text" placeholder='Job Title' className='my-3 ms-15 text-center w-80 bg-white text-black p-2 shadow-md' />
                <button onClick={() => setModalStatus(!modalStatus)} className=' me-15 py-2 px-5 rounded bg-red-950 text-white'>Add</button>
              </div>

              {
                allJobs?.length > 0 ?
                  allJobs?.map(job => (
                    <div className=" mx-15 shadow-md p-6 mb-6 bg-gray-50">

                      <div className="flex justify-between items-center border-b pb-2">
                        <h1 className="text-lg font-bold">{job?.title}</h1>

                        <button onClick={() => handleDeleteJobs(job?._id)} className="bg-blue-800 text-white px-4 py-1 rounded flex items-center gap-2">
                          Delete <MdDelete className="text-sm" />
                        </button>
                      </div>

                      <div className="mt-4">
                        <p className="flex items-center gap-2 text-blue-600">
                          <FaMapMarkerAlt /> {job?.location}
                        </p>

                        <p className='my-1'>Job Type: {job?.jType}</p>
                        <p className='my-1'>Salary: {job?.salary}</p>
                        <p className='my-1'>Qualifications: {job?.qualification}</p>
                        <p className='my-1'>Experience: {job?.experience}</p>
                        <p className='my-1'>Description: {job?.description}</p>

                      </div>
                    </div>))
                  :
                  <p>No Jobs Added</p>
              }
            </div>

          }
          {
            applicantList &&
            <div>
              <input value={searchKey} onChange={(e)=>setSearchKey(e.target.value)} type="text" placeholder='Job Title' className='my-3 ms-15 text-center w-80 bg-white text-black p-2 shadow-md' />
              <table className='mt-10 w-full shadow'>
                <thead>
                  <tr>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-400'>SL.No</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-400'>Job Title</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-400'>Name</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-400'>Qualification</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-400'>Email</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-400'>Phone</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-400'>Cover Letter</th>
                    <th className='p-3 text-center bg-blue-800 text-white border border-gray-400'>Resume</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    allAppliedJobs?.length > 0 ?
                      allAppliedJobs?.map((job,index) => (
                        <tr key={index}>
                          <th>{index+1}</th>
                          <th>{job?.jobTitle}</th>
                          <th>{job?.fullname}</th>
                          <th>{job?.qualification}</th>
                          <th>{job?.email}</th>
                          <th>{job?.phone}</th>
                          <th>{job?.coverLetter}</th>
                          <th><Link to={`${SERVER_URL}/pdfUploads/${job?.resume}`}></Link></th>
                        </tr>))
                      :
                      <tr>
                        <td colSpan={8} className='text-center p-5'>
                          No Applications Found
                        </td>
                      </tr>
                  }
                </tbody>
              </table>
            </div>
          }
          {
            modalStatus &&
            <div className='fixed inset-0 z-50 flex items-center justify-center bg-gray-500/75' >
              <div className='bg-white w-[600px] max-h-[100vh] rounded'>
                <div className='flex justify-between bg-black text-white p-2 rounded'>
                  <h1>Application Form</h1>
                  <button onClick={() => setModalStatus(false)}>X</button>
                </div>
                <div className='flex items-center gap-x-2 p-5'>
                  <input value={jobDetails.title} onChange={(e) => setJobDetails({ ...jobDetails, title: e.target.value })} type="text" placeholder='Designation' className='border rounded w-80 p-2' />
                  <input value={jobDetails.location} onChange={(e) => setJobDetails({ ...jobDetails, location: e.target.value })} type="text" placeholder='Location' className='border rounded w-80 p-2' />
                </div>
                <div className='flex items-center gap-x-2 p-5'>
                  <input value={jobDetails.jType} onChange={(e) => setJobDetails({ ...jobDetails, jType: e.target.value })} type="text" placeholder='Job Type' className='border rounded w-80 p-2' />
                  <input value={jobDetails.salary} onChange={(e) => setJobDetails({ ...jobDetails, salary: e.target.value })} type="text" placeholder='Salary' className='border rounded w-80 p-2' />
                </div>
                <div className='flex items-center gap-x-2 p-5'>
                  <input value={jobDetails.qualification} onChange={(e) => setJobDetails({ ...jobDetails, qualification: e.target.value })} type="text" placeholder='Qualification' className='border rounded w-80 p-2' />
                  <input value={jobDetails.experience} onChange={(e) => setJobDetails({ ...jobDetails, experience: e.target.value })} type="text" placeholder='Experience' className='border rounded w-80 p-2' />
                </div>
                <div>
                  <textarea value={jobDetails.description} onChange={(e) => setJobDetails({ ...jobDetails, description: e.target.value })} name="Description" placeholder='Description' className='mx-4 border rounded w-140 p-2' id=""></textarea>
                </div>

                <div className='bg-gray-700 p-2 gap-4'>
                  <button onClick={handleReset} className='bg-amber-600 mx-2 px-5 py-1 rounded'>Reset</button>
                  <button onClick={handleAddJob} className='bg-green-600 mx-1 px-5 py-1 rounded'>Add</button>

                </div>

              </div>
            </div>
          }

        </div>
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

export default careerAdmin