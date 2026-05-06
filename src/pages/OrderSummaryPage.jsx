// หน้าสรุปคำสั่งซื้อ
function OrderSummaryPage({ cartItems, total, onConfirm, onBack }) {
  const shippingCost = 40 // ค่าจัดส่งคงที่
  const finalTotal = total + shippingCost

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 text-left">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">สรุปคำสั่งซื้อ</h2>

      {/* รายการสินค้าที่สั่ง */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
        <h3 className="font-semibold text-gray-700 mb-3 pb-3 border-b border-gray-100">
          รายการสินค้า ({cartItems.length} รายการ)
        </h3>
        <div className="space-y-3">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">{item.emoji}</span>
                <div>
                  <p className="text-sm font-medium text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-400">฿{item.price} x {item.quantity} ชิ้น</p>
                </div>
              </div>
              <span className="font-semibold text-gray-800">฿{item.price * item.quantity}</span>
            </div>
          ))}
        </div>
      </div>

      {/* สรุปค่าใช้จ่าย */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
        <h3 className="font-semibold text-gray-700 mb-3 pb-3 border-b border-gray-100">
          สรุปค่าใช้จ่าย
        </h3>
        <div className="space-y-2">
          {/* ราคาสินค้า */}
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">ราคาสินค้า</span>
            <span className="text-gray-800">฿{total}</span>
          </div>

          {/* ค่าจัดส่ง */}
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">ค่าจัดส่ง</span>
            <span className="text-gray-800">฿{shippingCost}</span>
          </div>

          {/* เส้นแบ่ง */}
          <div className="border-t border-gray-100 pt-2 mt-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-gray-800">ยอดรวมทั้งหมด</span>
              <span className="text-2xl font-bold text-purple-700">฿{finalTotal}</span>
            </div>
          </div>
        </div>
      </div>

      {/* หมายเหตุ */}
      <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-3 mb-6 text-sm text-yellow-700">
        📦 สินค้าจะจัดส่งภายใน 3-5 วันทำการ
      </div>

      {/* ปุ่มล่าง */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 border-2 border-gray-200 text-gray-600 py-3 rounded-xl hover:bg-gray-50 transition-colors font-semibold"
        >
          ← แก้ไขตะกร้า
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition-colors font-semibold"
        >
          ✓ ยืนยันคำสั่งซื้อ
        </button>
      </div>
    </div>
  )
}

export default OrderSummaryPage
