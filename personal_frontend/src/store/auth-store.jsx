import { actionLogin } from "../api/auth";
import {persist} from 'zustand/middleware';
import {create} from 'zustand';

// สร้าง Store สำหรับจัดการข้อมูลผู้ใช้และ token
const authStore = (set) =>({
  token: null, // token สำหรับยืนยันตัวตน
  user: null,  // ข้อมูลผู้ใช้

  // ฟังก์ชันออกจากระบบ
  actionLogout: () => {
    set({token: null,user:null})
    localStorage.removeItem('auth-store') // ลบข้อมูลใน localStorage
  },

  // ฟังก์ชันล็อกอินและบันทึกข้อมูลลง store
  actionLoginWithZustand: async(value)=>{
    try{
      const res = await actionLogin(value) // เรียก API สำหรับล็อกอิน
      const {user,token,payload} = res.data
      console.log(res.data)
      set({token: token,user:user}) // บันทึก token และ user ลง store
      return {success: true, role: user.role} // ส่งผลลัพธ์กลับ
    }catch(error){
      console.log(error)
      return{success:false,message:error.response?.data?.message} // ส่ง error message กลับ
    }
  }
})
 
// สร้าง useStore พร้อม persist (เก็บข้อมูลใน localStorage)
const useAuthStore = create(persist(authStore,{name: "auth-store"}))

export default useAuthStore