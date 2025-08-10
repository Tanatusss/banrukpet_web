import React from 'react'

function Service() {
  return (
   <div className="min-h-screen pt-24 bg-gradient-to-br from-amber-700 via-orange-200 to-neutral-100">
      <h1 className="text-4xl font-extrabold text-center text-amber-800 mb-10 drop-shadow">บริการของเรา</h1>
      <div className="max-w-6xl mx-auto px-4">
        {/* แถวบน */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/80 rounded-xl shadow-lg flex flex-col items-center p-6 hover:scale-105 hover:shadow-2xl transition">
            <img className="w-60 h-40 object-cover rounded-lg mb-4" src="https://www.darinpethospital.com/wp-content/uploads/2022/11/%E0%B8%95%E0%B8%A3%E0%B8%A7%E0%B8%88%E0%B8%AA%E0%B8%B8%E0%B8%82%E0%B8%A0%E0%B8%B2%E0%B8%9E%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%88%E0%B8%B3%E0%B8%9B%E0%B8%B5.webp" alt="ตรวจสุขภาพและรักษาสัตว์" />
            <p className="font-semibold text-amber-700 text-lg">ตรวจสุขภาพและรักษาสัตว์</p>
          </div>
          <div className="bg-white/80 rounded-xl shadow-lg flex flex-col items-center p-6 hover:scale-105 hover:shadow-2xl transition">
            <img className="w-60 h-40 object-cover rounded-lg mb-4" src="https://i.ibb.co/hxmByJJz/S0033-1225-jpeg.webp" alt="ศูนย์บริการช่องปากและฟัน" />
            <p className="font-semibold text-amber-700 text-lg">ศูนย์บริการช่องปากและฟัน</p>
          </div>
          <div className="bg-white/80 rounded-xl shadow-lg flex flex-col items-center p-6 hover:scale-105 hover:shadow-2xl transition">
            <img className="w-60 h-40 object-cover rounded-lg mb-4" src="https://i.ibb.co/wrKPGWKm/vaccination-cats.webp" alt="บริการฉีดวัคซีน" />
            <p className="font-semibold text-amber-700 text-lg">บริการฉีดวัคซีน</p>
          </div>
        </div>
        {/* แถวล่าง */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          <div className="bg-white/80 rounded-xl shadow-lg flex flex-col items-center p-6 hover:scale-105 hover:shadow-2xl transition">
            <img className="w-60 h-40 object-cover rounded-lg mb-4" src="https://i.ibb.co/4wn6z1Tr/cd7502fad6b542ba93ea19d96100e2de-tplv-tej9nj120t-origin.webp" alt="โรงแรมสัตว์เลี้ยง" />
            <p className="font-semibold text-amber-700 text-lg">โรงแรมสัตว์เลี้ยง</p>
          </div>
          <div className="bg-white/80 rounded-xl shadow-lg flex flex-col items-center p-6 hover:scale-105 hover:shadow-2xl transition">
            <img className="w-60 h-40 object-cover rounded-lg mb-4" src="https://i.ibb.co/HD28Wt6v/maxresdefault.jpg" alt="บริการตัดขนสัตว์" />
            <p className="font-semibold text-amber-700 text-lg">บริการตัดขนสัตว์</p>
          </div>
          <div className="bg-white/80 rounded-xl shadow-lg flex flex-col items-center p-6 hover:scale-105 hover:shadow-2xl transition">
            <img className="w-60 h-40 object-cover rounded-lg mb-4" src="https://i.ibb.co/RpD3s3nj/ALT-Text-scaled.jpg" alt="บริการอาบน้ำสัตว์" />
            <p className="font-semibold text-amber-700 text-lg">บริการอาบน้ำสัตว์</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Service