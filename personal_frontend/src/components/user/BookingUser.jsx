import React, { useEffect, useState } from 'react'
import useAuthStore from '../../store/auth-store';
import { actionGetBooking } from '../../api/user';

function BookingUser() {
  // ดึง token จาก store เพื่อใช้ในการเรียก API
  const token = useAuthStore((state)=> state.token)
  // สร้าง state เก็บข้อมูลรายการจอง
  const [bookings, setBookings] = useState([])

  // useEffect เพื่อโหลดข้อมูลเมื่อคอมโพเนนต์ถูก mount
  useEffect(()=>{
    fetchBookings();
  },[])

  // ฟังก์ชันดึงข้อมูลการจองจาก API
  const fetchBookings = async()=>{
    try{
      const res = await actionGetBooking(token) // เรียก API พร้อมส่ง token
      console.log(res.data) // แสดงข้อมูลที่ได้มาใน console
      setBookings(res.data.bookings) // อัพเดต state bookings ด้วยข้อมูลที่ได้
    }catch(error){
      console.log(error) // แสดง error ในกรณีมีปัญหา
    }
  }

  // ฟังก์ชันลบการจอง (comment ไว้ ยังไม่เปิดใช้)
  // const hdlDeleteBooking = async(token, id) => {
  //   const {isConfirmed} = await Swal.fire({
  //     icon: "question",
  //     text: "ต้องการลบสัตว์เลี้ยง?",
  //     showCancelButton: true,
  //     showCloseButton: true
  //   })
  //   if(isConfirmed){
  //     try{
  //       const res = await actionDeletePet(token,id);
  //       console.log(res,'res')
  //       fetchPets();
  //     }catch(error){
  //       console.log(error,'error')
  //     }
  //   }
  // }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100 flex flex-col items-center mx-25 py-25">
      <h2 className="text-2xl font-bold text-center mb-4 text-blue-700">🐾 รายการสัตว์เลี้ยงของคุณ</h2>
      <table className="table-auto w-250 border shadow-lg rounded-lg overflow-hidden bg-white">
        <thead>
          <tr className="bg-blue-100 text-blue-900">
              {/* หัวตาราง */}
              <th className="p-3 border">No.</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Date</th>
              <th className="p-3 border">Time</th>
              <th className="p-3 border">Pet</th>
              <th className="p-3 border">Status</th>
              {/* <th className="p-3 border">Actions</th> */}
            </tr>
        </thead>
        <tbody className="text-center">
          {bookings.length === 0 ? (
            // กรณีไม่มีข้อมูลการจองแสดงข้อความนี้
            <tr>
              <td colSpan={7} className="p-6 text-gray-400 italic">No bookings found.</td>
            </tr>
          ) : (
            // ถ้ามีข้อมูลจะแสดงข้อมูลทีละแถว
            bookings.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-blue-50 transition-colors"
              >
                {/* ลำดับ */}
                <td className="border p-3 text-gray-600">{index + 1}</td>
                {/* ชื่อบริการจาก bookingservice (อาจมีหลายบริการ) */}
                <td className="border p-3 text-gray-600">{item.bookingservice?.map(bs => bs.Service?.name).join(", ")}</td>
                {/* วันที่จอง */}
                <td className="border p-3 text-gray-600">{item.date}</td>
                {/* เวลาจอง */}
                <td className="border p-3 text-gray-600">{item.time}</td>
                {/* ชื่อสัตว์เลี้ยงที่จอง (อาจมีหลายตัว) */}
                <td className="border p-3 text-gray-600">{item.bookingservice?.map(bs => bs.Pet?.name).join(", ")}</td>
                {/* สถานะการจอง */}
                <td className="border p-3 text-gray-600">{item.status}</td>
                {/* <td className="border p-3 text-gray-600">
                </td> */}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default BookingUser
