import React, { useEffect, useState } from 'react'
import { actionGetmeUser } from '../../api/user'; // เรียกใช้ฟังก์ชันสำหรับดึงข้อมูลผู้ใช้
import useAuthStore from '../../store/auth-store'; // ดึง token จาก global store (zustand)

function PostUser() {
  const token = useAuthStore((state)=> state.token) // ดึง token จาก store
  const [users, setUsers] = useState([]) // สร้าง state สำหรับเก็บข้อมูลผู้ใช้

  useEffect(()=>{
    fetchUsers(); // เรียกใช้ฟังก์ชันเมื่อ component โหลดครั้งแรก
  },[])

  // ฟังก์ชันดึงข้อมูลผู้ใช้จาก backend
  const fetchUsers = async()=>{
    try{
      const res = await actionGetmeUser(token) // ส่ง token ไปเพื่อยืนยันตัวตน
      console.log(res.data) // ตรวจสอบข้อมูลที่ได้รับ
      setUsers([res.data.result]) // ใส่ข้อมูลลงใน state (ครอบด้วย [] เพื่อให้เป็น array)
    }catch(error){
      console.log(error) // หากเกิดข้อผิดพลาด ให้แสดงใน console
    }
  }

  // ส่วนแสดงผล
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100 flex flex-col items-center mx-25 py-25">
      <h2 className="text-2xl font-bold text-center mb-4 text-blue-700">👶 ยินดีต้อนรับ</h2>

      <table className="table-auto w-250 border shadow-lg rounded-lg overflow-hidden bg-white">
        <thead>
          <tr className="bg-blue-100 text-blue-900">
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Email</th>
            <th className="p-3 border">Phone</th>
            <th className="p-3 border">Create At</th>
          </tr>
        </thead>

        <tbody className="text-center">
          {users.length === 0 ? (
            <tr>
              <td colSpan={4} className="p-6 text-gray-400 italic">Not found!</td>
            </tr>
          ) : (
            users.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-blue-50 transition-colors"
              >
                <td className="border p-3 text-gray-600">{item.name}</td>
                <td className="border p-3 text-gray-600">{item.email}</td>
                <td className="border p-3 text-gray-600">{item.phone}</td>
                <td className="border p-3 text-gray-600">{item.createdAt}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default PostUser
