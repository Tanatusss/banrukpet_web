import React from 'react'
import { Home, Phone, Mail, Globe, Facebook } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { actionPostContact } from '../api/public'
import { createAlert } from '../utils/createAlert'
import Buttons from '../form/Buttons'

function Contact() {
  // ใช้ useForm จัดการข้อมูลฟอร์ม
  const { handleSubmit, register, formState, reset } = useForm()
  const { isSubmitting } = formState;

  // ฟังก์ชันเมื่อ submit ฟอร์ม
  const FormDataContact = async (value) => {
    await new Promise((resolve) => setTimeout(resolve, 2000)) // หน่วงเวลา 2 วินาที (จำลองโหลด)
    try {
      const res = await actionPostContact(value) // เรียก API ส่งข้อมูลติดต่อ
      console.log(res)
      createAlert("success", res.data.message) // แสดง alert สำเร็จ
      reset() // ล้างค่าในฟอร์ม
    } catch (error) {
      console.log(error)
      createAlert("info", error.response?.data?.message) // แสดง alert ถ้ามี error
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100 flex items-center">
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-12 px-4 py-12">

        {/*  ส่วนแสดงข้อมูลการติดต่อ */}
        <div className="flex-1 bg-orange-400 rounded-3xl p-10 flex flex-col justify-center shadow-lg">
          <h2 className="text-3xl font-bold text-white text-center mb-10 tracking-wide">OUR CONTACT</h2>
          <div className="flex flex-col gap-8 text-white text-lg">
            <div className="flex items-center gap-6">
              <Home size={38} />
              <span className="leading-tight">55/888 Ngamwongwan, Bangkhen,<br />Bangkok, 10900</span>
            </div>
            <div className="flex items-center gap-6">
              <Phone size={38} />
              <span>+6687 555 6789</span>
            </div>
            <div className="flex items-center gap-6">
              <Mail size={38} />
              <span>banrukpet@gmail.com</span>
            </div>
            <div className="flex items-center gap-6">
              <Globe size={38} />
              <span>www.banrukpet.com</span>
            </div>
            <div className="flex items-center gap-6">
              <Facebook size={38} />
              <span>facebook/banrukpet</span>
            </div>
          </div>
        </div>

        {/*  ฟอร์มให้ผู้ใช้งานกรอกข้อมูลติดต่อ */}
        <form
          className="flex-1 flex flex-col justify-center gap-6"
          onSubmit={handleSubmit(FormDataContact)}
        >
          {/* ช่องกรอกชื่อ */}
          <div>
            <label className="block mb-2 text-black font-medium">ชื่อของคุณ</label>
            <input
              type="text"
              placeholder="Name"
              {...register("name")}
              className="w-full bg-white/60 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400 text-black"
            />
          </div>

          {/* ช่องกรอกอีเมล */}
          <div>
            <label className="block mb-2 text-black font-medium">Email</label>
            <input
              type="email"
              placeholder="abc@mail.com"
              {...register("email")}
              className="w-full bg-white/60 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400 text-black"
            />
          </div>

          {/* ช่องกรอกข้อความ */}
          <div>
            <label className="block mb-2 text-black font-medium">ข้อความ</label>
            <textarea
              placeholder="Note"
              rows={3}
              {...register("note")}
              className="w-full bg-white/60 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none text-black"
            />
          </div>

          {/* ปุ่มส่งข้อมูล */}
          <Buttons Label="ตกลง" isSubmitting={isSubmitting} />
        </form>
      </div>
    </div>
  )
}

export default Contact
