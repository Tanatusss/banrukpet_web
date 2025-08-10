import React from 'react'
import { useForm } from 'react-hook-form'
import Swal from 'sweetalert2'
import useAuthStore from '../../store/auth-store'
import { actionCreateService } from '../../api/admin'
import { postServiceSchema } from '../../validations/validator'
import Buttons from '../../form/Buttons'
import { yupResolver } from '@hookform/resolvers/yup'

function PostCreateServices() {
  // ดึง token จาก store สำหรับใช้ในการเรียก API
  const token = useAuthStore((state) => state.token)
  
  // ใช้ react-hook-form กับ yup resolver เพื่อจัดการฟอร์มและตรวจสอบข้อมูล
  const { register, handleSubmit, reset, formState } = useForm({
    resolver: yupResolver(postServiceSchema) // เชื่อมโยงกับ schema สำหรับ validation
  })
  
  // ดึงสถานะการ submit และ error จาก form state
  const { isSubmitting, errors } = formState;
  
  // ฟังก์ชันเรียกเมื่อส่งฟอร์ม
  const FormService = async (data) => {
    try {
      // เรียก API เพื่อเพิ่มบริการใหม่ พร้อมส่งชื่อและรายละเอียด
      await actionCreateService(
        { name: data.name, description: data.description },
        token
      )
      // แสดงแจ้งเตือนสำเร็จ
      Swal.fire({ icon: 'success', title: 'เพิ่มบริการสำเร็จ!' })
      reset() // รีเซ็ตฟอร์มให้ว่างหลังเพิ่มสำเร็จ
    } catch (error) {
      // แสดงแจ้งเตือนเมื่อเกิดข้อผิดพลาด
      Swal.fire({
        icon: 'error',
        title: 'เกิดข้อผิดพลาด',
        text:
          error?.response?.data?.message ||
          'ไม่สามารถเพิ่มบริการได้ กรุณาลองใหม่อีกครั้ง',
      })
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100 flex flex-col items-center py-40">
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">
        เพิ่มบริการใหม่ (Admin)
      </h2>
      <form
        onSubmit={handleSubmit(FormService)} // เมื่อกด submit จะเรียกฟังก์ชัน FormService
        className="bg-white shadow-lg w-150 rounded-lg p-8 flex flex-col gap-5"
      >
        <div>
          <label className="block mb-1 font-medium text-gray-600">ชื่อบริการ</label>
          <input
            name='name'
            type="text"
            {...register("name")} // ผูก input กับ react-hook-form
            className="w-full border rounded px-3 py-2 focus:outline-blue-400 text-gray-600"
          />
          {/* แสดงข้อความ error หากชื่อบริการไม่ผ่าน validation */}
          {errors.name && (
            <span className="text-red-500 text-sm">{errors.name.message}</span>
          )}
        </div>
        <div>
          <label className="block mb-1 font-medium text-gray-600">รายละเอียดบริการ</label>
          <textarea
            name='description'
            {...register("description")} // ผูก textarea กับ react-hook-form
            className="w-full border rounded px-3 py-2 focus:outline-blue-400 text-gray-600"
            rows={3}
          />
          {/* แสดงข้อความ error หากรายละเอียดไม่ผ่าน validation */}
          {errors.description && (
            <span className="text-red-500 text-sm">{errors.description.message}</span>
          )}
        </div >
        <div className='flex justify-center mt-4'>
          {/* ปุ่ม submit ที่แสดงสถานะกำลังส่งข้อมูล */}
          <Buttons isSubmitting={isSubmitting} Label="เพิ่มบริการ"/>
        </div>
      </form>
    </div>
  )
}

export default PostCreateServices
