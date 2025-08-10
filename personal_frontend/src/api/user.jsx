import axios from 'axios';
import useAuthStore from '../store/auth-store';

export const getMe = async(token)=>{
  return await axios.get('http://localhost:8000/api/getme',{
   headers:{
    Authorization: `Bearer ${token}`
   } 
  })
}

export const actionRegisterPet = async(value,token)=> {

  return(
    await axios.post('http://localhost:8000/auth/register/pet',value,{
   headers:{
    Authorization: `Bearer ${token}`
   } 
  })
  )
}


export const actionGetAllPet = async (token) => {
  return(
    await axios.get('http://localhost:8000/api/getme/pets',{
    headers:{
    Authorization: `Bearer ${token}`
   } 
    })
  )
}

export const actionDeletePet = async (token,id) => {
  return(
    await axios.delete('http://localhost:8000/api/deletepet/'+id,{
    headers:{
    Authorization: `Bearer ${token}`
   } 
    })
  )
}

export const actionBookingUser = async (value,token) => {
  return(
    await axios.post('http://localhost:8000/api/user/booking',value,{
    headers:{
    Authorization: `Bearer ${token}`
   } 
    })
  ) 
}

export const actionGetBooking = async (token) => {
  return(
    await axios.get('http://localhost:8000/api/getme/bookings',{
    headers:{
    Authorization: `Bearer ${token}`
   } 
    })
  )
}


export const acionUpdateUser = async (value,token,id)=>{
  return(
    await axios.patch('http://localhost:8000/api/updateuser/'+id,value,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  )
}

export const actionGetmeUser = async(token)=>{
  return(
    await axios.get('http://localhost:8000/api/getme',{
      headers:{
        Authorization: `Bearer ${token}`
      }
    })
  )
}


export const actionUpdatePet = async (token,id,value)=>{
  return(
    await axios.patch('http://localhost:8000/api/updatepet/'+id,value,{
      headers:{
        Authorization: `Bearer ${token}`
      }
    })
  )
}