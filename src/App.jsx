import './App.css'
import {faMusic} from '@fortawesome/free-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import { Route, Routes } from 'react-router-dom'
import Home from './user/pages/Home'
import { useEffect, useState } from 'react'
import PreLoader from './components/PreLoader'
import Auth from './pages/Auth'
import AllBooks from './user/pages/AllBooks'
import ViewBook from './user/pages/ViewBook'
import Profile from './user/pages/Profile'
import Careers from './user/pages/careers'
import Contact from './user/pages/Contact'
import DashBoard from './admin/components/pages/dashBoard'
import ResourceAdmin from './admin/components/pages/resourceAdmin'
import CareerAdmin from './admin/components/pages/careerAdmin'
import PageNotFound from './pages/pageNotFound'
import AdminSettings from './admin/components/pages/adminSettings'
import PaymentSuccess from './user/pages/paymentSuccess'
import PaymentError from './user/pages/paymentError'
import { useContext } from 'react'
import { routeGuardContext } from './context/AuthContext'


function App() {
  const [loading,setLoading]=useState(true)
  const {role}=useContext(routeGuardContext)

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 4000);
  }, [])
  

  return (
    <>
    <Routes>
      <Route path='/' element={loading?<PreLoader/> : <Home/>}></Route>
      <Route path='/login' element={<Auth/>}></Route>
      <Route path='/register' element={<Auth register/>}></Route>
      <Route path='/all-books' element={<AllBooks/>}></Route>
     { 
     role=='User'&&
      <>
        <Route path='/book/:id/view' element={<ViewBook/>}></Route>
        <Route path='/profile' element={<Profile/>}></Route>
        <Route path='/careers' element={<Careers/>}></Route>
        <Route path='/payment-success' element={<PaymentSuccess/>}></Route>
        <Route path='/payment-error' element={<PaymentError/>}></Route>
      </>
      }
      <Route path='/contact' element={<Contact/>}></Route>
      {
        role=='Admin'&&
       <>
        <Route path='/DashBoard' element={<DashBoard/>}></Route>
        <Route path='/admin-resources' element={<ResourceAdmin/>}></Route>
        <Route path='/admin-careers' element={<CareerAdmin/>}></Route>
        <Route path='/admin-settings' element={<AdminSettings/>}></Route>
       </>
      }
      
      <Route path='/*' element={<PageNotFound/>}></Route>
    </Routes>
    </>
  )
}

export default App
