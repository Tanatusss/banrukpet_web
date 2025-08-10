import { Link } from "react-router"
import useAuthStore from "../../store/auth-store"
import MenuUser from "../user/MenuUser"

function SidebarAdmin() {
  // ดึงข้อมูลผู้ใช้จาก store
  const user = useAuthStore((state) => state.user)

  return (
    // แถบด้านข้าง (Sidebar) ของหน้า Admin
    <div className='bg-stone-200 fixed top-19 h-full w-[250px] pt-6 overflow-auto flex flex-col gap-5 items-center'>
      
      {/* ลิงก์ไปยังหน้า Dashboard ของแอดมิน พร้อมโลโก้ */}
      <Link to='/admin/dashboard'>
        <img 
          className='w-25 h-25 rounded-4xl border-4 shadow bg-white hover:scale-105 transition' 
          src='https://i.postimg.cc/RJc5WZ0B/pet-clinic-logo.png' 
          border='0' 
          alt='pet-clinic-logo'
        />
      </Link>

      {/* ข้อความต้อนรับพร้อมชื่อผู้ใช้ */}
      <p className="text-base font-medium text-amber-700 bg-white/70 px-4 py-2 rounded-xl shadow">
        Welcome {user.name}
      </p>

      {/* ลิงก์เมนูต่าง ๆ ของแอดมิน */}
      <Link to='/admin/bookingalluser' className='w-4/5 text-black'>
        <MenuUser text='ดูข้อมูลการจอง' />
      </Link>
      
      <Link to='/admin/alluserdetail' className='w-4/5 text-black'>
        <MenuUser text='ดูผู้ใช้งานทั้งหมด' />
      </Link>
      
      <Link to='/admin/createservices' className='w-4/5 text-black'>
        <MenuUser text='สร้างservice' />
      </Link>
      
      <Link to='/admin/getservices' className='w-4/5 text-black'>
        <MenuUser text='ดูserviceทั้งหมด' />
      </Link>
      
      <Link to='/admin/dashboard' className='w-4/5 text-black'>
        <MenuUser text='กลับสู่หน้าโปรไฟล์' />
      </Link> 
    </div>
  )
}

export default SidebarAdmin
