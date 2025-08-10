import React from 'react'
import useAuthStore from '../../store/auth-store';
import { useForm } from 'react-hook-form';
import { acionUpdateUser } from '../../api/user'; // ฟังก์ชันอัพเดตข้อมูลผู้ใช้
import { createAlert } from '../../utils/createAlert'; // ฟังก์ชันแจ้งเตือน
import { FormInput } from 'lucide-react';
import Buttons from '../../form/Buttons';
import FormInputPet from '../../form/FormInputPet'; // component input แบบกำหนดเอง
import { updateSchema } from '../../validations/validator'; // schema ตรวจสอบข้อมูล
import { yupResolver } from '@hookform/resolvers/yup';

function EditUser() {
  // ดึง token จาก Zustand store เพื่อใช้ยืนยันตัวตนกับ API
  const token = useAuthStore(state =>  state.token)

  // เรียกใช้ useForm ร่วมกับ yupResolver เพื่อเช็ค validation ตาม updateSchema
  const {handleSubmit, register, formState, reset} = useForm({
    resolver: yupResolver(updateSchema)
  })

  // ดึงข้อมูลสถานะการส่งฟอร์ม และข้อผิดพลาดจาก react-hook-form
  const {isSubmitting, errors} = formState;

  // ฟังก์ชันส่งข้อมูลแก้ไขผู้ใช้ไปที่ backend
  const FormDataUser = async (value) => {
    // ดีเลย์ 2 วินาที เพื่อจำลอง loading หรือรอข้อมูล response
    await new Promise((resolve) => setTimeout(resolve, 2000))

    try {
      // เรียก API อัพเดตข้อมูลผู้ใช้ โดยส่ง value และ token
      const res = await acionUpdateUser(value, token);
      console.log(res)
      // แสดงแจ้งเตือนสำเร็จ
      createAlert("success", res.data.message)
      // รีเซ็ตฟอร์มให้ว่างหลังบันทึกสำเร็จ
      reset()
    } catch(error) {
      // แสดง error ใน console และแจ้งเตือนใน UI
      console.log(error);
      createAlert("info", error.response?.data?.message)
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100 flex flex-col items-center py-25">
      <div className='border w-80 h-130 rounded-xl bg-orange-300'>
        <h1 className='text-center font-bold my-4'>Edit User</h1>
        <form onSubmit={handleSubmit(FormDataUser)}>
          {/* ฟอร์มกรอกข้อมูล */}
          <div className='flex flex-col gap-4 items-center'>
            {/* input ชื่อ */}
            <FormInputPet register={register} name="name" errors={errors}/>
            {/* input อีเมล */}
            <FormInputPet register={register} name="email" errors={errors}/>
            {/* input เบอร์โทร */}
            <FormInputPet register={register} name="phone" errors={errors}/>
          </div>
          <div className='flex justify-center mt-4'>
            {/* ปุ่ม submit พร้อมสถานะ loading จาก isSubmitting */}
            <Buttons Label="Submit" isSubmitting={isSubmitting}/>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditUser
