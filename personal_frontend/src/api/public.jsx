import axios from "axios";

export const getAllServices = async() => {
  return (
    await axios.get('http://localhost:8000/public/getservices')
  )
}


export const actionPostContact = async(value)=>{
  return(
    await axios.post('http://localhost:8000/public/contact', value)
  )
}