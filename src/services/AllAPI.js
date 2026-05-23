import commonAPI from "./commonAPI";
import SERVER_URL from "./server_URL";

//register api

export const registerAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVER_URL}/register`, reqBody)
}

//login api

export const loginAPI= async(reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/login`,reqBody)
}

// google login api 

export const googleLoginAPI=async(reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/google-login`,reqBody)
}

// get homebooks api

export const getHomeBooksAPI=async()=>{
    return await commonAPI("GET",`${SERVER_URL}/home-books`)
}

// add book api

export const addBookAPI=async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${SERVER_URL}/add-book`,reqBody,reqHeader)
}

// all book api

export const allBookAPI = async(searchKey,reqHeader)=>{
    return await commonAPI( "GET",`${SERVER_URL}/all-books?search=${searchKey}`,{},reqHeader)
}

// get book id
export const getBookAPI = async(id,reqHeader)=>{
    return await commonAPI( "GET",`${SERVER_URL}/view-book/${id}`,"",reqHeader)
}

// get user books
export const getUserBookAPI=async(reqHeader)=>{
    return await commonAPI("GET",`${SERVER_URL}/user-books`,"",reqHeader)
}

// -----ADMIN get books api------
export const getAdminBookApi=async(reqHeader)=>{
    return await commonAPI("GET",`${SERVER_URL}/admin-books`,"",reqHeader)
}

// update books status by admin
export const approveBookApi=async(id,reqHeader)=>{
    return await commonAPI("PUT",`${SERVER_URL}/update/book-status/${id}`,"",reqHeader)
}

// get all users
export const getAllUsersApi=async(reqHeader)=>{
    return await commonAPI("GET",`${SERVER_URL}/all-users`,"",reqHeader)
}


// add jobs api
export const addJobPostApi=async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${SERVER_URL}/add-jobs`,reqBody,reqHeader)
}

// get all jobs
export const getAllJobApi=async(searchKey, reqHeader)=>{
    return await commonAPI("GET",`${SERVER_URL}/all-jobs?search=${searchKey}`,{},reqHeader)
}

// delete job by id
export const deleteJobApi=async(id,reqHeader)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/delete-job/${id}`,{},reqHeader)
}

// apply jobs api
export const applyJobApi=async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${SERVER_URL}/apply-job`,reqBody,reqHeader)
}

// get applied jobs
export const getAppliedJobApi=async(searchKey,reqHeader)=>{
    return await commonAPI("GET",`${SERVER_URL}/applied-jobs?search=${searchKey}`,{},reqHeader)
}

// ----------AdminProfile------

export const editAdminProfileAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${SERVER_URL}/admin-profile-edit`,reqBody,reqHeader)
}

// ----------editUserProfile------

export const editUserProfileAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${SERVER_URL}/user-profile-edit`,reqBody,reqHeader)
}

// make payment
export const makePaymentAPI=async(id,reqHeader)=>{
    return await commonAPI("PUT",`${SERVER_URL}/make-payment/${id}`,{},reqHeader)
}

// purchased book
export const getPurchasedBookAPI = async(reqHeader)=>{
    return await commonAPI( "GET",`${SERVER_URL}/purchased-book/`,{},reqHeader)
}

// delete book
export const deleteBookAPI=async(id,reqHeader)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/delete-book/${id}`,{},reqHeader)
}