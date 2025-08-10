import axios from "axios"

export const actionCreateService = async(value,token)=> {

  return(
    await axios.post('http://localhost:8000/api/admin/service',value,{
   headers:{
    Authorization: `Bearer ${token}`
   } 
  })
  )
}


export const actionDeleteService = async (token,id) => {
  return(
    await axios.delete('http://localhost:8000/api/admin/service/'+id,{
    headers:{
    Authorization: `Bearer ${token}`
   } 
    })
  )
}

export const actionGetBooking = async (token) => {
  return(
    await axios.get('http://localhost:8000/api/admin/getallbooking',{
    headers:{
    Authorization: `Bearer ${token}`
   } 
    })
  )
}

export const updateStatusBooking = async(token,value)=>{
  return(
    await axios.patch('http://localhost:8000/api/admin/booking/status',value,{
    headers:{
      Authorization: `Bearer ${token}`
    }
    })
  )
}

export const actionDeleteBooking = async (token,id) => {
  return(
    await axios.delete('http://localhost:8000/api/admin/deletebooking/'+id,{
    headers:{
    Authorization: `Bearer ${token}`
   } 
    })
  )
}


export const actionListUser = async(token) => {
  return(
    await axios.get('http://localhost:8000/api/admin/users',{
    headers:{
    Authorization: `Bearer ${token}`
   } 
    })
  )
}


export const actionDeleteUser = async (token,id)=>{
  return(
    await axios.delete('http://localhost:8000/api/admin/delete/'+id,{
    headers:{
    Authorization: `Bearer ${token}`
   } 
    })
  )
}