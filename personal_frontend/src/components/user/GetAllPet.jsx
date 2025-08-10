import React, { useEffect, useState } from 'react'
import useAuthStore from '../../store/auth-store'
import { actionDeletePet, actionGetAllPet, actionUpdatePet } from '../../api/user'
import Swal from 'sweetalert2'
import { Trash2, Pencil } from 'lucide-react'
import Buttons from '../../form/Buttons'

function GetAllPet() {
  //  ดึง token จาก Zustand store
  const token = useAuthStore((state) => state.token)

  //  สร้าง state สำหรับเก็บข้อมูลสัตว์, การแก้ไข, และสถานะปุ่ม
  const [pets, setPets] = useState([]) // รายการสัตว์เลี้ยง
  const [editRowId, setEditRowId] = useState(null) // แถวที่กำลังแก้ไข
  const [editPet, setEditPet] = useState({}) // ข้อมูลที่จะแก้ไข
  const [isSubmitting, setIsSubmitting] = useState(false) // สถานะระหว่างกดบันทึก

  //  เรียกข้อมูลสัตว์เลี้ยงเมื่อ component โหลด
  useEffect(() => {
    fetchPets()
  }, [])

  //  ฟังก์ชันดึงข้อมูลสัตว์เลี้ยงจาก backend
  const fetchPets = async () => {
    try {
      const res = await actionGetAllPet(token)
      setPets(res.data.pets)
    } catch (error) {
      console.log(error)
    }
  }

  //  ฟังก์ชันลบสัตว์เลี้ยง โดยมีการยืนยันผ่าน SweetAlert
  const hdlDeletePet = async (token, id) => {
    const { isConfirmed } = await Swal.fire({
      icon: "question",
      text: "ต้องการลบสัตว์เลี้ยง?",
      showCancelButton: true,
      showCloseButton: true
    })

    if (isConfirmed) {
      try {
        await actionDeletePet(token, id)
        fetchPets() // รีเฟรชข้อมูล
      } catch (error) {
        console.log(error, 'error')
      }
    }
  }

  //  เริ่มแก้ไขสัตว์เลี้ยง
  const hdlEditClick = (pet) => {
    setEditRowId(pet.id)
    setEditPet({
      name: pet.name,
      type: pet.type,
      blood: pet.blood,
      breed: pet.breed,
      age: pet.age,
      gender: pet.gender
    })
  }

  //  จัดการเมื่อมีการเปลี่ยนค่าช่อง input
  const hdlEditChange = (e) => {
    setEditPet({ ...editPet, [e.target.name]: e.target.value })
  }

  //  บันทึกข้อมูลที่แก้ไข
  const hdlEditSave = async (token, id) => {
    setIsSubmitting(true)
    try {
      await actionUpdatePet(token, id, editPet)
      setEditRowId(null) // ปิดโหมดแก้ไข
      fetchPets() // โหลดข้อมูลใหม่
      Swal.fire({
        icon: "success",
        text: "แก้ไขข้อมูลสัตว์สำเร็จ"
      })
    } catch (error) {
      Swal.fire({
        icon: "error",
        text: "เกิดข้อผิดพลาดในการแก้ไขข้อมูลสัตว์"
      })
    }
    setIsSubmitting(false)
  }

  //  ยกเลิกการแก้ไข
  const hdlEditCancel = () => {
    setEditRowId(null)
    setEditPet({})
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100 flex flex-col items-center mx-25 py-25">
      <h2 className="text-2xl font-bold text-center mb-4 text-blue-700">🐾 รายการสัตว์เลี้ยงของคุณ</h2>

      {/*  ตารางแสดงข้อมูลสัตว์เลี้ยง */}
      <table className="table-auto w-250 border shadow-lg rounded-lg overflow-hidden bg-white">
        <thead>
          <tr className="bg-blue-100 text-blue-900">
            <th className="p-3 border">No.</th>
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Type</th>
            <th className="p-3 border">Blood</th>
            <th className="p-3 border">Breed</th>
            <th className="p-3 border">Age</th>
            <th className="p-3 border">Gender</th>
            <th className="p-3 border">Actions</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {pets.length === 0 ? (
            //  ถ้าไม่มีข้อมูล
            <tr>
              <td colSpan={8} className="p-6 text-gray-400 italic">No pets found.</td>
            </tr>
          ) : (
            pets.map((item, index) => (
              <tr key={item.id} className="hover:bg-blue-50 transition-colors">
                <td className="border p-3 text-gray-600">{index + 1}</td>

                {/*  ถ้าอยู่ในโหมดแก้ไข */}
                {editRowId === item.id ? (
                  <>
                    {/* ฟอร์มแก้ไขแต่ละฟิลด์ */}
                    <td className="border p-2">
                      <input name="name" value={editPet.name} onChange={hdlEditChange} className="border rounded px-2 py-1 w-24 text-black" />
                    </td>
                    <td className="border p-2">
                      <input name="type" value={editPet.type} onChange={hdlEditChange} className="border rounded px-2 py-1 w-20 text-black" />
                    </td>
                    <td className="border p-2">
                      <input name="blood" value={editPet.blood} onChange={hdlEditChange} className="border rounded px-2 py-1 w-16 text-black" />
                    </td>
                    <td className="border p-2">
                      <input name="breed" value={editPet.breed} onChange={hdlEditChange} className="border rounded px-2 py-1 w-20 text-black" />
                    </td>
                    <td className="border p-2">
                      <input  name="age" value={editPet.age} onChange={hdlEditChange} className="border rounded px-2 py-1 w-12 text-black" />
                    </td>
                    <td className="border p-2">
                      <input name="gender" value={editPet.gender} onChange={hdlEditChange} className="border rounded px-2 py-1 w-16 text-black" />
                    </td>
                    <td className="border p-2 flex gap-2 justify-center">
                      <Buttons isSubmitting={isSubmitting} Label="บันทึก" onClick={() => hdlEditSave(token, item.id)} />
                      <Buttons isSubmitting={false} Label="ยกเลิก" onClick={hdlEditCancel} />
                    </td>
                  </>
                ) : (
                  //  แสดงข้อมูลในโหมดปกติ
                  <>
                    <td className="border p-3 text-gray-600">{item.name}</td>
                    <td className="border p-3 text-gray-600">{item.type}</td>
                    <td className="border p-3 text-gray-600">{item.blood}</td>
                    <td className="border p-3 text-gray-600">{item.breed}</td>
                    <td className="border p-3 text-gray-600">{item.age}</td>
                    <td className="border p-3 text-gray-600">{item.gender}</td>
                    <td className="border p-3 text-gray-600 flex gap-2 justify-center">
                      <button onClick={() => hdlEditClick(item)} className="rounded-full p-2 hover:bg-blue-100 transition-colors" title="แก้ไข">
                        <Pencil color="orange" />
                      </button>
                      <button onClick={() => hdlDeletePet(token, item.id)} className="rounded-full p-2 hover:bg-red-100 transition-colors" title="ลบสัตว์เลี้ยง">
                        <Trash2 color="red" />
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default GetAllPet
