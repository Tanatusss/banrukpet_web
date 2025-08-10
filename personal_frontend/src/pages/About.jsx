import React from 'react'

function About() {
  return (
    <div className='min-h-screen pt-18 bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100'>
      <div className="max-w-4xl mx-auto my-12 p-8 bg-gradient-to-br from-blue-50 to-amber-50 rounded-2xl shadow-2xl">
      <div className="flex flex-col md:flex-row items-center mb-8 gap-8">
        <div className="flex-shrink-0 flex justify-center md:justify-start w-full md:w-auto">
          <img
            src="https://i.ibb.co/1fbhnCcS/d-FQROr7o-Wzulq5-Fa5-KTSRg72jyi-U7-Usrq0-Ar-Ll-Qv6p-Kj-Qp4d-Tp-Im-Kr9p-Si-Si-FSTLKUz.jpg"
            alt="about-banrukpet"
            className="rounded-xl shadow-lg w-64 h-64 object-cover border-4 border-amber-200"
          />
        </div>
        <div className="flex-1 flex flex-col items-center md:items-start">
          <h1 className="text-4xl font-extrabold text-amber-700 mb-2 text-center md:text-left drop-shadow">เกี่ยวกับเรา</h1>
          <div className="w-24 h-1 bg-amber-400 rounded-full mb-4 md:mb-6"></div>
          <div className="flex flex-col gap-6 text-lg text-gray-700 leading-relaxed">
            <p className="text-center md:text-left">
              <span className="font-bold text-amber-700">บ้านรักสัตว์</span> ก่อตั้งขึ้นเมื่อปี 
              <span className="font-bold">พ.ศ.2568</span> 
              เปิดให้บริการดูแลทางด้านสัตว์แพทย์โดยทีมงานที่มีประสบการณ์และความชำนาญเฉพาะทาง
            </p>
            <p className="text-center md:text-left">
              เราเลือกใช้อุปกรณ์ทางการแพทย์ที่ทันสมัย พร้อมนำเทคโนโลยีใหม่ๆ เข้ามาให้บริการ ไม่เพียงแต่ดูแลรักษาสัตว์เลี้ยงเท่านั้น 
              เรายังมีบริการ <span className="font-semibold text-amber-700">โรงแรมสัตว์เลี้ยง</span>, 
              <span className="font-semibold text-amber-700">ตัดขนสัตว์</span>, และ 
              <span className="font-semibold text-amber-700">อาบน้ำสัตว์</span> 
              เพื่อความสุขและรอยยิ้มของสัตว์เลี้ยงทุกตัว
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-6 mt-2">
        <div className="flex-1 bg-white/80 rounded-xl p-6 shadow-md border border-blue-100">
          <h2 className="font-semibold text-amber-700 mb-3 text-xl">บริการของเรา</h2>
          <ul className="list-disc list-inside text-amber-700 space-y-1">
            <li>รักษาสัตว์เลี้ยงทั่วไป</li>
            <li>โรงแรมสัตว์เลี้ยง</li>
            <li>ตัดขนสัตว์</li>
            <li>อาบน้ำสัตว์</li>
          </ul>
        </div>
        <div className="flex-1 bg-white/80 rounded-xl p-6 shadow-md border border-blue-100">
          <h2 className="font-semibold text-amber-700 mb-3 text-xl">จุดเด่นของเรา</h2>
          <ul className="list-disc list-inside text-amber-700 space-y-1">
            <li>ทีมสัตวแพทย์คุณภาพ</li>
            <li>อุปกรณ์และเทคโนโลยีทันสมัย</li>
            <li>บริการตลอด 24 ชั่วโมง</li>
            <li>ใส่ใจทุกบริการเพื่อรอยยิ้มของสัตว์เลี้ยง</li>
          </ul>
        </div>
      </div>
      <p className="text-center mt-8 text-lg text-gray-700">
        ปัจจุบัน <span className="font-bold text-amber-700">บ้านรักสัตว์</span> เปิดให้บริการรักษาสัตว์เลี้ยงทั่วไปตลอด <span className="font-bold">24 ชั่วโมง</span> 
        ด้วยมาตรฐานการรักษาที่มีคุณภาพและการประสานงานที่ราบรื่นของทีมสัตวแพทย์ 
        เพื่อประสิทธิภาพในการรักษาและผลลัพธ์ที่ดีที่สุดสำหรับสัตว์เลี้ยงของคุณ
      </p>
    </div>
    </div>
    
  )
}

export default About