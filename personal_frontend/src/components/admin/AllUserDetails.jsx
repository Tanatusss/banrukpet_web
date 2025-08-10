import React, { useEffect, useState } from 'react'
import useAuthStore from '../../store/auth-store';
import Swal from 'sweetalert2';
import { actionDeleteUser, actionListUser } from '../../api/admin';
import { Trash2 } from 'lucide-react';

function AllUserDetails() {
  // ดึง token จาก store เพื่อใช้เรียก API
  const token = useAuthStore((state)=> state.token)
  // สร้าง state เก็บข้อมูลผู้ใช้ทั้งหมด
  const [users, setUsers] = useState([])

  // useEffect เพื่อดึงข้อมูลผู้ใช้เมื่อคอมโพเนนต์ mount ครั้งแรก
  useEffect(()=>{
    fetchUsers();
  },[])

  // ฟังก์ชันดึงข้อมูลผู้ใช้จาก API
  const fetchUsers = async()=>{
    try{
      const res = await actionListUser(token) // เรียก API พร้อมส่ง token
      console.log(res.data)
      setUsers(res.data.result) // อัพเดต state ด้วยข้อมูลผู้ใช้ที่ได้
    }catch(error){
      console.log(error) // แสดง error ถ้ามีปัญหา
    }
  }

  // ฟังก์ชันลบผู้ใช้ พร้อมแสดงยืนยันก่อนลบ
  const hdlDeleteUser = async(token, id) => {
    // แสดง popup ยืนยันการลบ
    const {isConfirmed} = await Swal.fire({
      icon: "question",
      text: "ต้องการลบผู้ใช้?",
      showCancelButton: true,
      showCloseButton: true
    })
    if(isConfirmed){
      try{
        // เรียก API ลบผู้ใช้ตาม id ที่ส่งมา
        const res = await actionDeleteUser(token,id);
        console.log(res,'res')
        fetchUsers(); // โหลดข้อมูลผู้ใช้ใหม่หลังลบสำเร็จ
      }catch(error){
        console.log(error,'error')
      }
    }
  }

 return (
  <div className="min-h-screen w-full bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100 flex flex-col items-center justify-center mx-25">
    <h2 className="text-2xl font-bold text-center mb-4 text-blue-700">👤 รายชื่อผู้ใช้ทั้งหมด</h2>
    <table className="table-auto w-250 border shadow-lg rounded-lg overflow-hidden bg-white">
      <thead>
        <tr className="bg-blue-100 text-blue-900">
          {/* หัวตาราง */}
          <th className="p-3 border">No.</th>
          <th className="p-3 border">Name</th>
          <th className="p-3 border">Email</th>
          <th className="p-3 border">Role</th>
          <th className="p-3 border">Actions</th>
        </tr>
      </thead>
      <tbody className="text-center">
        {users.length === 0 ? (
          // กรณีไม่มีข้อมูลผู้ใช้
          <tr>
            <td colSpan={5} className="p-6 text-gray-400 italic">No users found.</td>
          </tr>
        ) : (
          // ถ้ามีข้อมูลแสดงรายชื่อผู้ใช้ทีละแถว
          users.map((item, index) => (
            <tr
              key={item.id}
              className="hover:bg-blue-50 transition-colors"
            >
              {/* ลำดับ */}
              <td className="border p-3 text-gray-600">{index + 1}</td>
              {/* ชื่อผู้ใช้ */}
              <td className="border p-3 text-gray-600">{item.name}</td>
              {/* อีเมล */}
              <td className="border p-3 text-gray-600">{item.email}</td>
              {/* สิทธิ์การใช้งาน */}
              <td className="border p-3 text-gray-600">{item.role}</td>
              {/* ปุ่มลบผู้ใช้ */}
              <td className="border p-3 text-gray-600">
                <button
                  onClick={() => hdlDeleteUser(token, item.id)} // เรียกฟังก์ชันลบผู้ใช้
                  className="rounded-full p-2 hover:bg-red-100 transition-colors"
                  title="ลบผู้ใช้"
                >
                  <Trash2 color="red" />
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
 )
}

export default AllUserDetails
