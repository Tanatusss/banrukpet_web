import React from 'react'
import FormInput from '../form/FormInput'
import { useForm } from 'react-hook-form';
import { registerUserSchema } from '../validations/validator';
import { yupResolver } from '@hookform/resolvers/yup'
import Buttons from '../form/Buttons';
import { actionRegisterUser } from '../api/auth';
import { createAlert } from '../utils/createAlert';

function RegisterUser() {
  //  ตั้งค่า form โดยใช้ react-hook-form พร้อม schema validation จาก yup
  const { handleSubmit, register, formState, reset } = useForm({
    resolver: yupResolver(registerUserSchema)
  })

  // ดึงสถานะจาก form
  const { isSubmitting, errors } = formState;

  //  ฟังก์ชันเมื่อผู้ใช้ submit แบบฟอร์ม
  const FormDataUser = async (value) => {
    await new Promise((resolve) => setTimeout(resolve, 2000)) // simulate delay 2 วิ

    try {
      const res = await actionRegisterUser(value); //  เรียก API สมัครสมาชิก
      console.log(res)
      createAlert("success", res.data.message) // แสดงข้อความสำเร็จ
      reset(); // ล้างค่า form หลังสมัครสำเร็จ
    } catch (error) {
      console.log(error);
      createAlert("info", error.response?.data?.message) // แจ้งเตือนกรณี error
    }
  }

  return (
    <div className='flex justify-center min-h-screen pt-18 bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100'>
      {/* กล่องฟอร์ม */}
      <div className='border w-80 h-130 rounded-xl bg-orange-300'>
        <h1 className='text-center font-bold my-4'>Register</h1>

        {/* แบบฟอร์มลงทะเบียน */}
        <form onSubmit={handleSubmit(FormDataUser)}>
          <div className='flex flex-col gap-4 items-center'>
            {/* ช่องกรอกชื่อ */}
            <FormInput register={register} name="name" errors={errors} />

            {/* ช่องกรอกอีเมล */}
            <FormInput register={register} name="email" errors={errors} />

            {/* ช่องกรอกเบอร์โทร */}
            <FormInput register={register} name="phone" errors={errors} />

            {/* ช่องกรอกรหัสผ่าน */}
            <FormInput register={register} name="password" errors={errors} type="password" />

            {/* ช่องยืนยันรหัสผ่าน */}
            <FormInput register={register} name="confirmPassword" errors={errors} type='password' />
          </div>

          {/* ปุ่ม Register */}
          <div className='flex justify-center mt-4'>
            <Buttons Label="Register" isSubmitting={isSubmitting} />
          </div>
        </form>
      </div>
    </div>
  )
}

export default RegisterUser
