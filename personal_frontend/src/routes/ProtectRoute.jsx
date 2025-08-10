import React, { useEffect, useState } from 'react'
import useAuthStore from '../store/auth-store'
import { getMe } from '../api/user'
import { useNavigate } from 'react-router'

function ProtectRoute({ el, allows }) {
  // เก็บสถานะว่าเข้าถึงได้หรือไม่ (true / false / null = กำลังโหลด)
  const [ok, setOk] = useState(null)

  // ดึง token จาก store
  const token = useAuthStore((state) => state.token)

  const navigate = useNavigate();

  // เมื่อ component โหลดให้เช็คสิทธิ์ของผู้ใช้
  useEffect(() => {
    checkPermission()
  }, [])

  const checkPermission = async () => {
    try {
      const res = await getMe(token); // เรียก API เพื่อดึงข้อมูลผู้ใช้
      const role = res.data.result.role // ได้ role กลับมา
      console.log(role, 'role')

      // ถ้า role ที่ได้อยู่ในรายการที่อนุญาต
      if (allows.includes(role)) {
        setOk(true) // อนุญาตให้เข้าถึง
      } else {
        setOk(false) // ไม่อนุญาตให้เข้าถึง
      }
    } catch (error) {
      setOk(false) // ถ้า token ไม่ถูกต้อง หรือ error อื่น
      console.log(error)
    }
  }

  // ขณะกำลังโหลดสถานะ
  if (ok === null) {
    return <h1 className='text-4xl text-center pt-20'>Loading...</h1>
  }

  // ถ้าไม่ผ่านการตรวจสอบสิทธิ์ → redirect ไปหน้า login
  if (!ok) {
    navigate('/login') // เปลี่ยนเส้นทางไปหน้า login
    return null
  }

  // ถ้าผ่าน → render element ที่รับเข้ามา
  return el
}

export default ProtectRoute
