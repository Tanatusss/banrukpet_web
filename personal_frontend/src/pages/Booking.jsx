import { FormInput } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import Buttons from '../form/Buttons'
import { actionBookingUser, actionGetAllPet } from '../api/user';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { bookingSchema, registerPetSchema } from '../validations/validator';
import { createAlert } from '../utils/createAlert';
import useAuthStore from '../store/auth-store';
import { getAllServices } from '../api/public';
import FormSelectService from '../form/FormService';
import FormSelectPet from '../form/FormSelectPet';
import FormInputPet from '../form/FormInputPet';


export default function Booking() {
  //  ตั้งค่าฟอร์มจองบริการ พร้อมเชื่อม schema ตรวจสอบด้วย Yup
  const{handleSubmit, register, formState,reset}= useForm({
  resolver: yupResolver(bookingSchema)
})
//  ดึง userId และ token จาก global state (Zustand)
const userId = useAuthStore((state)=> state.user?.id)
const token = useAuthStore((state)=>state.token)
const {isSubmitting, errors} = formState;

  //  สร้าง state สำหรับเก็บข้อมูลสัตว์เลี้ยง และบริการ
const [pets, setPets] = useState([])
const [services, setServices] = useState([])
 

//  โหลดบริการจาก backend เมื่อโหลด component ครั้งแรก
useEffect(() => {
    fetchServices()
  }, [])

//  ดึงรายการบริการทั้งหมดจาก backend
const fetchServices = async () => {
      try {
        const res = await getAllServices()
        console.log(res.data)
        setServices(res.data.services)
      } catch (err) {
        console.error('โหลดบริการไม่สำเร็จ', err)
      }
    }

   // โหลดสัตว์เลี้ยงของผู้ใช้ เมื่อโหลด component
  useEffect(()=>{
    fetchPets();
  },[])


 // ดึงข้อมูลสัตว์เลี้ยงจาก backend
  const fetchPets = async()=>{
    try{
      const res = await actionGetAllPet(token)
      const petsArray = Object.values(res.data.pets)
      console.log("Pets from backend:", res.data.pets)
      console.log("petArray:", petsArray)
      setPets(res.data.pets)
    }catch(error){
      console.log(error)
    }
  }



const FormDataBooking = async(value)=> {
  // ฟังก์ชันสำหรับส่งข้อมูลการจองไปยัง backend
  // await new Promise((resolve)=> setTimeout(resolve,2000))
  try{
    const res = await actionBookingUser(value,token,userId); // เรียก API สำหรับจองคิว
    console.log(res)
    console.log(value)
    createAlert("success", res.data.message) // แจ้งเตือนเมื่อจองสำเร็จ
    reset() // ล้างข้อมูลฟอร์ม
  }catch(error){
    console.log(error);
    createAlert("info", error.response?.data?.message) // แจ้งเตือนเมื่อเกิดข้อผิดพลาด
  }
}

  return (
    <div className='min-h-screen pt-18 bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100'>
        <div className='w-full h-full  flex justify-center items-center pt-20'>
      <div className='border w-80 h-130 rounded-xl bg-orange-300'>
        <h1 className='text-center font-bold my-4'>จองคิวใช้บริการ</h1>
        <form onSubmit={handleSubmit(FormDataBooking)}>
          <div className='flex flex-col gap-4 items-center'>
            <FormInputPet register={register} name="date" errors= {errors} type='date'/>
            <FormInputPet register={register} name="time" errors= {errors}/>
            <FormSelectService register={register} name="serviceId" errors= {errors} options={services}/>
            <FormSelectPet register={register} name="petId" errors= {errors} options={pets}/>
          </div>
          <div className='flex justify-center mt-4'>
            <Buttons  Label="จองคิว"  isSubmitting={isSubmitting} />
          </div>
        </form>
      </div>
    </div>
    </div>  
  )
}
  

