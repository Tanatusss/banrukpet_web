import React from 'react'
import FormInput from '../form/FormInput'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { loginSchema } from '../validations/validator'
import useAuthStore from '../store/auth-store'
import { createAlert } from '../utils/createAlert'
import { useNavigate } from 'react-router'
import Buttons from '../form/Buttons'

function Login() {
  const navigate = useNavigate()

  //  ดึงฟังก์ชันจาก zustand store สำหรับจัดการ login
  const actionLoginWithZustand = useAuthStore((state) => state.actionLoginWithZustand)

  //  ตั้งค่า useForm พร้อม yup schema สำหรับ validate
  const { handleSubmit, register, formState, reset } = useForm({
    resolver: yupResolver(loginSchema)
  })
  const { isSubmitting, errors } = formState;

  //  เมื่อผู้ใช้ submit form
  const formLogin = async (value) => {
    const res = await actionLoginWithZustand(value) //  เรียก login จาก store
    console.log(res)

    if (res.success) {
      console.log(res.role)
      createAlert("success", "Welcome back") // แสดงข้อความสำเร็จ
      roleRedirect(res.role) // redirect ตามสิทธิ์
    } else {
      createAlert('info', res.message) // แสดงข้อความ error
    }
  }

  //  redirect ตาม role ของผู้ใช้ 
  const roleRedirect = (role) => {
    if (role === 'ADMIN') {
      navigate('/') // ไปหน้า admin dashboard (สามารถเปลี่ยน path ได้)
    } else {
      navigate('/') // ไปหน้า user home
    }
  }

  return (
    <div className='flex justify-center min-h-screen pt-18 bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100'>
      <div className='border w-90 h-80 rounded-2xl bg-orange-300 flex flex-col justify-center'>
        <h1 className='text-center font-bold text-xl'>Login</h1>

        {/*  แบบฟอร์ม login */}
        <form onSubmit={handleSubmit(formLogin)}>
          <div className='mt-10 flex flex-col gap-4 items-center'>
            {/* ช่องกรอกอีเมล */}
            <FormInput register={register} name="email" errors={errors} />

            {/* ช่องกรอกรหัสผ่าน */}
            <FormInput register={register} name="password" errors={errors} type='password' />
          </div>

          {/* ปุ่ม login */}
          <div className='mt-10 flex justify-center'>
            <Buttons Label="Login" isSubmitting={isSubmitting} />
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
