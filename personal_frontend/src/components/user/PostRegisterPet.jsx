import React from 'react'
import Buttons from '../../form/Buttons' // ปุ่ม submit
import { useForm } from 'react-hook-form'; // ใช้จัดการฟอร์ม
import { yupResolver } from '@hookform/resolvers/yup'; // ใช้ yup ตรวจ validation

import { registerPetSchema } from '../../validations/validator'; // schema validation สำหรับ pet
import FormInputPet from '../../form/FormInputPet'; // input แบบ custom
import { actionRegisterPet } from '../../api/user'; // ฟังก์ชันส่งข้อมูลไป backend
import { createAlert } from '../../utils/createAlert'; // แจ้งเตือนผลลัพธ์
import useAuthStore from '../../store/auth-store'; // ดึง token จาก zustand store
import FormSelect from '../../form/FormSelect'; // dropdown แบบ custom

function PostRegisterPet() {
  const token = useAuthStore(state => state.token) // ดึง token จาก global store

  // ใช้ react-hook-form จัดการ form และตรวจสอบข้อมูลด้วย yup
  const { handleSubmit, register, formState, reset } = useForm({
    resolver: yupResolver(registerPetSchema) // ใช้ schema ตรวจ validation
  })

  const { isSubmitting, errors } = formState; // ใช้แสดง error และสถานะกำลังส่งข้อมูล

  // ฟังก์ชันเมื่อ submit ฟอร์ม
  const FormDataPet = async (value) => {
    await new Promise((resolve) => setTimeout(resolve, 2000)) // หน่วงเวลา 2 วิ (เพื่อแสดง loading หรือจำลอง delay)

    try {
      const res = await actionRegisterPet(value, token); // ส่งข้อมูลไป backend พร้อม token
      console.log(res)
      createAlert("success", res.data.message) // แจ้งผลสำเร็จ
      reset() // ล้างฟอร์ม
    } catch (error) {
      console.log(error);
      createAlert("info", error.response?.data?.message) // แจ้งเตือนกรณี error
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100 flex flex-col items-center py-25">
      <div className='border w-80 h-130 rounded-xl bg-orange-300'>
        <h1 className='text-center font-bold my-4'>Register Pet</h1>

        {/* ฟอร์มลงทะเบียนสัตว์เลี้ยง */}
        <form onSubmit={handleSubmit(FormDataPet)} >
          <div className='flex flex-col gap-4 items-center'>
            {/* input field ต่าง ๆ */}
            <FormInputPet register={register} name="name" errors={errors}/>
            <FormSelect register={register} name="type" errors={errors} options={["dog", "cat", "bird", "rabbit"]}/>
            <FormInputPet register={register} name="blood" errors={errors}/>
            <FormInputPet register={register} name="breed" errors={errors}/>
            <FormInputPet register={register} name="age" errors={errors} type='number'/>
            <FormSelect register={register} name="gender" errors={errors} options={["male", "female"]}/>
          </div>

          {/* ปุ่ม submit */}
          <div className='flex justify-center mt-4'>
            <Buttons Label="Register" isSubmitting={isSubmitting}/>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PostRegisterPet
