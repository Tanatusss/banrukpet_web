import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router' // ใช้ Link สำหรับลิงก์ภายใน และ useNavigate สำหรับเปลี่ยนหน้า
import useAuthStore from '../store/auth-store' // ดึง store Zustand สำหรับจัดการข้อมูลผู้ใช้
import { LogOut, UserCircle2 } from 'lucide-react' // ไอคอนจาก lucide-react

function MainNav() {
  //  ดึงข้อมูลผู้ใช้และฟังก์ชัน logout จาก Zustand store
  const user = useAuthStore(state => state.user)
  const actionLogout = useAuthStore(state => state.actionLogout)

  //  ใช้สำหรับเปลี่ยนเส้นทางเมื่อ logout
  const navigate = useNavigate()

  //  state ควบคุมการแสดง/ซ่อนเมนู dropdown
  const [showMenu, setShowMenu] = useState(false)

  //  ฟังก์ชันสำหรับ logout ผู้ใช้
  const handleLogout = () => {
    actionLogout() // เคลียร์ข้อมูลใน store
    localStorage.removeItem('auth-store') // เคลียร์ข้อมูลใน localStorage
    navigate('/') // เปลี่ยนหน้าไปหน้าหลัก
  }

  //  ฟังก์ชันสลับเมนู dropdown
  const toggleMenu = () => {
    setShowMenu(prev => !prev)
  }

  return (
    <div className="w-full fixed top-0 left-0 z-50 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-400 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2">
        
        {/* โลโก้และชื่อเว็บไซต์ */}
        <div className="flex items-center gap-2">
          <a href="/" target="_blank" rel="noopener noreferrer">
            <img
              className="w-16 h-16 rounded-3xl shadow border-2 border-white bg-white"
              src="https://i.postimg.cc/RJc5WZ0B/pet-clinic-logo.png"
              alt="pet-clinic-logo"
            />
          </a>
          <span className="ml-2 text-xl font-bold text-white drop-shadow">บ้านรักสัตว์</span>
        </div>

        {/* เมนูหลัก */}
        <div className="flex gap-3 items-center">
          <Link className="hover:bg-amber-200/40 px-3 py-2 rounded transition" to="/">หน้าหลัก</Link>
          <Link className="hover:bg-amber-200/40 px-3 py-2 rounded transition" to="/about">เกี่ยวกับเรา</Link>
          <Link className="hover:bg-amber-200/40 px-3 py-2 rounded transition" to="/service">บริการของเรา</Link>
          <Link className="hover:bg-amber-200/40 px-3 py-2 rounded transition" to="/booking">จองคิว</Link>
          <Link className="hover:bg-amber-200/40 px-3 py-2 rounded transition" to="/contact">ติดต่อ</Link>

          {/* เงื่อนไขสำหรับผู้ที่ยังไม่ได้ล็อกอิน */}
          {!user && (
            <>
              <Link className="bg-white text-amber-700 border border-amber-700 rounded-md px-4 py-1 hover:bg-amber-100 transition" to="/register">สมัครสมาชิก</Link>
              <Link className="bg-white text-amber-700 border border-amber-700 rounded-md px-4 py-1 hover:bg-amber-100 transition" to="/login">เข้าสู่ระบบ</Link>
            </>
          )}

          {/* เงื่อนไขเมื่อผู้ใช้ล็อกอินแล้ว */}
          {user && (
            <div className="relative">
              <button
                onClick={toggleMenu}
                className="flex items-center gap-2 text-sm text-white font-medium hover:underline cursor-pointer"
              >
                <UserCircle2 className="w-5 h-5" />
                สวัสดี คุณ{user.name}
              </button>

              {/* เมนูแบบ dropdown สำหรับโปรไฟล์ */}
              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
                  <div className="flex flex-col p-2 text-sm text-gray-700">

                    {/* เงื่อนไขแสดงเมนูของ admin */}
                    {user.role === 'ADMIN' ? (
                      <div>
                        <Link
                          to="/admin/dashboard"
                          className="block px-4 py-2 hover:bg-amber-100 rounded-md"
                        >
                          Dashboard
                        </Link>
                      </div>
                    ) : (
                      // เมนูของ user ทั่วไป
                      <div>
                        <Link
                          to="/user/userprofile"
                          className="flex items-center gap-2 px-4 py-2 hover:bg-amber-100 rounded-md transition"
                        >
                          <UserCircle2 size={16} />
                          เข้าสู่โปรไฟล์
                        </Link>
                      </div>
                    )}

                    {/* ปุ่มออกจากระบบ */}
                    <div>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full text-left px-4 py-2 text-red-600 hover:bg-red-100 rounded-md transition"
                      >
                        <LogOut size={16} />
                        ออกจากระบบ
                      </button>
                    </div>

                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MainNav
