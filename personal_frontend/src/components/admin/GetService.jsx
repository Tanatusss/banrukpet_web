import React, { useEffect, useState } from 'react'
import { actionDeleteService } from '../../api/admin';
import useAuthStore from '../../store/auth-store';
import Swal from 'sweetalert2';
import { getAllServices } from '../../api/public';
import { Trash2 } from 'lucide-react';

function GetService() {
  // ดึง token จาก store เพื่อใช้ในการเรียก API
  const token = useAuthStore(state => state.token)
  // สร้าง state เก็บรายการบริการทั้งหมด
  const [services, setServices] = useState([])

  // useEffect เพื่อโหลดข้อมูลบริการเมื่อคอมโพเนนต์ mount ครั้งแรก
  useEffect(()=>{
    fetchServices();
  },[])

  // ฟังก์ชันดึงข้อมูลบริการจาก API
  const fetchServices = async() => {
    try{
      const res = await getAllServices(token); // เรียก API
      console.log(res.data)
      setServices(res.data.services); // อัพเดต state ด้วยข้อมูลที่ได้
    }catch(error){
      console.log(error) // แสดง error หากมีปัญหา
    }
  }

  // ฟังก์ชันลบบริการ พร้อมยืนยันจากผู้ใช้ก่อน
  const hdlDeleteService = async(token,id)=> {
    // แสดง popup confirm ให้ผู้ใช้ยืนยันการลบ
    const {isConfirmed} = await Swal.fire({
          icon: "question",
          text: "ต้องการลบบริการ?",
          showCancelButton: true,
          showCloseButton: true
        })
    if(isConfirmed){
      try{
        // เรียก API ลบบริการ
        const res = await actionDeleteService(token,id);
        console.log(res,'res')
        // โหลดข้อมูลบริการใหม่หลังลบสำเร็จ
        fetchServices();
      }catch(error){
        console.log(error,'error')
      }
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100 flex flex-col items-center justify-center mx-25">
      <h2 className="text-2xl font-bold text-center mb-4 text-blue-700">🛠️ รายการบริการทั้งหมด</h2>
      <table className="table-auto w-250 border shadow-lg rounded-lg overflow-hidden bg-white">
        <thead>
          <tr className="bg-blue-100 text-blue-900">
            {/* หัวตาราง */}
            <th className="p-3 border">No.</th>
            <th className="p-3 border">Name</th> 
            <th className="p-3 border">Description</th>
            <th className="p-3 border">Actions</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {services.length === 0 ? (
            // กรณีไม่มีข้อมูลบริการ
            <tr>
              <td colSpan={4} className="p-6 text-gray-400 italic">No Services found.</td>
            </tr>
          ) : (
            // ถ้ามีข้อมูลแสดงรายการบริการแต่ละแถว
            services.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-blue-50 transition-colors"
              >
                {/* ลำดับที่ */}
                <td className="border p-3 text-gray-600">{index + 1}</td>
                {/* ชื่อบริการ */}
                <td className="border p-3 text-gray-600">{item.name}</td>
                {/* รายละเอียดบริการ */}
                <td className="border p-3 text-gray-600">{item.description}</td>
                {/* ปุ่มลบ */}
                <td className="border p-3 text-gray-600">
                  <button
                    onClick={() => hdlDeleteService(token, item.id)} // เรียกฟังก์ชันลบ
                    className="rounded-full p-2 hover:bg-red-100 transition-colors"
                    title="ลบบริการ"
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

export default GetService
