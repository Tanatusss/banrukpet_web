import React, { useEffect, useState } from 'react'
import useAuthStore from '../../store/auth-store';
import { actionDeleteBooking, actionGetBooking, updateStatusBooking } from '../../api/admin';
import Swal from 'sweetalert2';
import { Pencil, Trash2 } from 'lucide-react';

function BookingDetailsUser() {
  // ดึง token จาก store
  const token = useAuthStore((state) => state.token)
  
  // สเตทเก็บข้อมูลการจองทั้งหมด
  const [bookings, setBookings] = useState([])
  
  // เก็บ id แถวที่กำลังแก้ไขสถานะ
  const [editRowId, setEditRowId] = useState(null)
  
  // เก็บสถานะที่แก้ไขในแต่ละแถว (key = id แถว)
  const [editStatus, setEditStatus] = useState({})

  // เมื่อ component โหลดครั้งแรก ให้ดึงข้อมูลจอง
  useEffect(() => {
    fetchBookings();
  }, [])

  // ฟังก์ชันดึงข้อมูลการจองจาก API
  const fetchBookings = async () => {
    try {
      const res = await actionGetBooking(token)
      console.log(res.data)
      setBookings(res.data.bookings) // เซ็ตข้อมูลจองลงสเตท
    } catch (error) {
      console.log(error)
    }
  }

  // ฟังก์ชันอัพเดทสถานะการจอง
  const hdlUpdateBooking = async (token, data) => {
    const { isConfirmed } = await Swal.fire({
      icon: "question",
      text: "ต้องการอัพเดทBooking?",
      showCancelButton: true,
      showCloseButton: true
    })
    if (isConfirmed) {
      try {
        const res = await updateStatusBooking(token, data);
        console.log(res, 'res')
        fetchBookings(); // ดึงข้อมูลใหม่หลังอัพเดท
      } catch (error) {
        console.log(error, 'error')
      }
    }
  }

  // ฟังก์ชันลบการจอง
  const hdlDeleteBooking = async (token, id) => {
    const { isConfirmed } = await Swal.fire({
      icon: "question",
      text: "ต้องการลบBooking?",
      showCancelButton: true,
      showCloseButton: true
    })
    if (isConfirmed) {
      try {
        const res = await actionDeleteBooking(token, id);
        console.log(res, 'res')
        fetchBookings(); // ดึงข้อมูลใหม่หลังลบ
      } catch (error) {
        console.log(error, 'error')
      }
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100 flex flex-col items-center justify-center mx-25 py-20">
      <h2 className="text-2xl font-bold text-center mb-4 text-blue-700">📋 รายการจองบริการ</h2>
      
      <table className="table-auto w-250 border shadow-lg rounded-lg overflow-hidden bg-white">
        <thead>
          <tr className="bg-blue-100 text-blue-900">
            {/* หัวตาราง */}
            <th className="p-3 border">No.</th>
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Date</th>
            <th className="p-3 border">Time</th>
            <th className="p-3 border">User</th>
            <th className="p-3 border">Pet</th>
            <th className="p-3 border">Status</th>
            <th className="p-3 border">Actions</th>
          </tr>
        </thead>
        
        <tbody className="text-center">
          {/* กรณีไม่มีข้อมูลการจอง */}
          {bookings.length === 0 ? (
            <tr>
              <td colSpan={8} className="p-6 text-gray-400 italic">No pets found.</td>
            </tr>
          ) : (
            // แสดงข้อมูลการจองแต่ละรายการ
            bookings.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-blue-50 transition-colors"
              >
                <td className="border p-3 text-gray-600">{index + 1}</td>
                
                {/* ชื่อ service ที่จอง (แปลง array เป็น string) */}
                <td className="border p-3 text-gray-600">{item.bookingservice?.map(bs => bs.Service?.name).join(", ")}</td>
                
                <td className="border p-3 text-gray-600">{item.date}</td>
                <td className="border p-3 text-gray-600">{item.time}</td>
                <td className="border p-3 text-gray-600">{item.User?.name}</td>
                
                {/* ชื่อสัตว์เลี้ยงที่จอง (แปลง array เป็น string) */}
                <td className="border p-3 text-gray-600">{item.bookingservice?.map(bs => bs.Pet?.name).join(", ")}</td>
                
                <td className="border p-3 text-gray-600">
                  {editRowId === item.id ? (
                    // ฟอร์มแก้ไขสถานะ
                    <form
                      onSubmit={e => {
                        e.preventDefault();
                        // เรียกอัพเดทสถานะการจอง
                        hdlUpdateBooking(token, { bookingId: item.id, status: editStatus[item.id] ?? item.status });
                        setEditRowId(null); // ปิดโหมดแก้ไข
                      }}
                      className="flex items-center gap-2"
                    >
                      <select
                        value={editStatus[item.id] ?? item.status}
                        onChange={e =>
                          setEditStatus({ ...editStatus, [item.id]: e.target.value })
                        }
                        className="border rounded px-2 py-1 text-sm text-gray-600"
                      >
                        <option value="PENDING">Pending</option>
                        <option value="APPROVE">Approved</option>
                        <option value="CANCELED">Canceled</option>
                      </select>
                      <button
                        type="submit"
                        className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                      >
                        บันทึก
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditRowId(null)}
                        className="text-gray-400 hover:text-gray-600 px-2"
                      >
                        ยกเลิก
                      </button>
                    </form>
                  ) : (
                    // แสดงสถานะพร้อมปุ่มแก้ไข
                    <div className="flex items-center gap-2">
                      <span>
                        {item.status === "PENDING" && "Pending"}
                        {item.status === "APPROVE" && "Approved"}
                        {item.status === "CANCELED" && "Canceled"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditRowId(item.id)}
                        className="text-blue-500 underline text-sm"
                      >
                        <Pencil color="orange" />
                      </button>
                    </div>
                  )}
                </td>
                
                <td className="border p-3 text-gray-600">
                  {/* ปุ่มลบการจอง */}
                  <button
                    onClick={() => hdlDeleteBooking(token, item.id)}
                    className="rounded-full p-2 hover:bg-red-100 transition-colors"
                    title="ลบการจอง"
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

export default BookingDetailsUser
