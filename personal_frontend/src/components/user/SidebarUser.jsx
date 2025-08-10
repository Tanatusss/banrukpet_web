import React from 'react'
import useAuthStore from '../../store/auth-store'
import { Link } from 'react-router'
import MenuUser from './MenuUser'




function SidebarUser() {
  const user = useAuthStore((state)=>state.user)
  return (
    <div className='bg-stone-200 fixed top-19 h-full w-[250px] pt-6 overflow-auto flex flex-col gap-5 items-center'>
      <Link  to = '/user/userprofile'>
        <img className='w-25 h-25 rounded-4xl border-4 shadow bg-white hover:scale-105 transition ' 
        src='https://i.postimg.cc/RJc5WZ0B/pet-clinic-logo.png' border='0' alt='pet-clinic-logo'/>
      </Link>
      <p className='text-base font-medium text-amber-700 bg-white/70 px-4 py-2 rounded-xl shadow'>
        Welcome {user.name}
        </p>
      <Link  to='/user/registerpet' className='w-4/5 text-black'>
        <MenuUser  text='ลงทะเบียนสัตว์เลี้ยง'/>
      </Link>
      <Link to='/user/getallpet' className='w-4/5 text-black'>
        <MenuUser  text='ดูสัตว์เลี้ยงทั้งหมด'/>
      </Link>
      <Link to='/user/bookingdetail' className='w-4/5 text-black'>
        <MenuUser  text='ดูประวัติการจอง'/>
      </Link>
      <Link to='/user/updateuser' className='w-4/5 text-black'>
        <MenuUser  text='แก้ไขข้อมูล'/>
      </Link>
      <Link to = '/user/userprofile' className='w-4/5 text-black'>
        <MenuUser  text='กลับสู่หน้าโปรไฟล์'/>
      </Link> 
    </div>
  )
}

export default SidebarUser