import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from '../layouts/Layout'
import Home from '../pages/Home'
import Login from '../pages/Login'
import RegisterUser from '../pages/RegisterUser'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Service from '../pages/Service'


import ProtectRoute from './ProtectRoute'
import HomeUser from '../pages/user/homeUser'

import RegisterPet from '../pages/user/RegisterPet'
import GetAllPetUser from '../pages/user/GetAllPetUser'
import UpdateUser from '../pages/user/UpdateUser'
import GetBookingDetail from '../pages/user/GetBookingDetail'
import Booking from '../pages/Booking'
import HomeAdmin from '../pages/admin/HomeAdmin'
import GetBookingUser from '../pages/admin/GetBookingUser'
import GetUserDetails from '../pages/admin/GetUserDetails'
import CreateServices from '../pages/admin/CreateServices'
import DeleteService from '../components/admin/GetService'
import PageGetServices from '../pages/admin/PageGetServices'

function AppRouter() {
  return (
    
    <BrowserRouter>
        <Routes>
          <Route path= '/' element={<Layout/>}>
            <Route index  element={<Home/>}/>
            <Route path="login" element={<Login/>}/>
            <Route path="register" element={<RegisterUser/>}/>
            <Route path="about" element={<About/>}/>
            <Route path="contact" element={<Contact/>}/>
            <Route path="service" element={<Service/>}/>
            <Route
               path="booking"
               element={<ProtectRoute el={<Booking />} allows={["USER", "ADMIN"]} />}
            />
          </Route>
          
          {/*Private*/}
          <Route path='admin'
            element={<ProtectRoute el={<Layout/>} allows={["ADMIN"]}/>}>
              <Route path='dashboard' element={<HomeAdmin/>}/>
              <Route path='bookingalluser' element={<GetBookingUser/>}/>
              <Route path='alluserdetail' element={<GetUserDetails/>}/>
              <Route path='createservices' element={<CreateServices/>}/>
              <Route path='getservices' element={<PageGetServices/>}/>
            </Route>
            

            <Route path='user'
            element={<ProtectRoute el={<Layout/>} allows={["USER","ADMIN"]}/>}>
              <Route path='userprofile'  element={<HomeUser/>}/>
              <Route path='registerpet'  element={<RegisterPet/>}/>
              <Route path='getallpet'  element={<GetAllPetUser/>}/>
              <Route path='updateuser'  element={<UpdateUser/>}/>
              <Route path='bookingdetail'  element={<GetBookingDetail/>}/>
            </Route>
            
            


        </Routes>
    </BrowserRouter>
  )
}

export default AppRouter