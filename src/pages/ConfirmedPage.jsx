// หน้ายืนยันคำสั่งซื้อสำเร็จ
function ConfirmedPage({ onBackToShop }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      {/* ไอคอนสำเร็จ */}
      <div className="text-7xl mb-4">🎉</div>

      <h2 className="text-2xl font-bold text-gray-800 mb-2">สั่งซื้อสำเร็จแล้ว!</h2>
      <p className="text-gray-500 mb-2">ขอบคุณที่ใช้บริการ MyShop</p>
      <p className="text-gray-400 text-sm mb-8">เราจะจัดส่งสินค้าให้คุณภายใน 3-5 วันทำการ</p>

      {/* กล่องข้อมูลสรุป */}
      <div className="bg-green-50 border border-green-100 rounded-2xl p-6 mb-8 text-left">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">📋</span>
          <div>
            <p className="font-semibold text-green-800">รหัสคำสั่งซื้อ</p>
            <p className="text-green-600 font-bold text-lg">
              #{Math.floor(Math.random() * 900000) + 100000}
            </p>
          </div>
        </div>
        <p className="text-sm text-green-700">
          เก็บรหัสคำสั่งซื้อไว้เพื่อตรวจสอบสถานะการจัดส่ง
        </p>
      </div>

      <button
        onClick={onBackToShop}
        className="bg-purple-600 text-white px-10 py-3 rounded-xl hover:bg-purple-700 transition-colors font-semibold"
      >
        กลับไปช้อปปิ้งต่อ
      </button>
    </div>
  )
}

export default ConfirmedPage
