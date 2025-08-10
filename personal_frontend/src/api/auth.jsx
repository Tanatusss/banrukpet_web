import axios from 'axios';

export const actionRegisterUser=async(value)=> {
  return (
    await axios.post ('http://localhost:8000/auth/register/user',value)
  )
}


export const actionLogin = async(value)=>{
  return (
    await axios.post('http://localhost:8000/auth/login',value)
  )
}
