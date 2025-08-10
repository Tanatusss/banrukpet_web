import React from 'react'

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 p-8">
        <img
          className="h-[45vh] w-full md:w-[50%] object-cover rounded-xl shadow-md"
          src="https://i.ibb.co/2BPQGWV/original-1688652087898111.jpg"
          alt="banner"
        />
        <img
          className="h-[28vh] w-auto object-contain"
          src="https://i.ibb.co/RpW1r7FM/pngegg.png"
          alt="logo"
        />
      </div>

      {/* About Section */}
      <div className="flex flex-col md:flex-row items-center justify-around gap-20 px-8 py-12 mt-8 bg-gray-100 rounded-2xl mx-6 shadow-sm">
        <img
          className="w-[230px] h-auto object-contain rounded-lg shadow border-1 border-gray-300"
          src="https://i.ibb.co/LfHZ5jx/pngfind-com-kitten-png-3255780.png"
          alt="cat"
        />

        <div className="text-center md:text-left max-w-xl">
          <h1 className="text-4xl font-bold text-amber-600 mb-2">เกี่ยวกับเรา</h1>
          <div className="w-16 h-1 bg-amber-300 rounded-full mx-auto md:mx-0 mb-4" />
          <p className="text-gray-700 text-base leading-relaxed">
            <span className="font-semibold text-amber-600">บ้านรักสัตว์</span> ก่อตั้งขึ้นเมื่อปี พ.ศ.2568 เพื่อให้บริการดูแลทางด้านสัตวแพทย์โดยเฉพาะ
            ด้วยบุคลากรผู้เชี่ยวชาญ พร้อมอุปกรณ์ที่ทันสมัย ครบวงจร ทั้งด้านรักษา โรงแรมสัตว์เลี้ยง อาบน้ำ ตัดขน
            เราใส่ใจในทุกรายละเอียด เพื่อรอยยิ้มของสัตว์เลี้ยงของคุณ
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home