// หน้าตะกร้าสินค้า
function CartPage({ cartItems, onChangeQuantity, onRemove, total, onGoToSummary, onContinueShopping }) {
  // ถ้าตะกร้าว่าง ให้แสดงหน้าว่าง
  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-4">🛒</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">ตะกร้าของคุณว่างเปล่า</h3>
        <p className="text-gray-400 mb-6">ไปเลือกสินค้าที่ชอบกันเลย!</p>
        <button
          onClick={onContinueShopping}
          className="bg-purple-600 text-white px-8 py-3 rounded-xl hover:bg-purple-700 transition-colors font-semibold"
        >
          เลือกซื้อสินค้า
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 text-left">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">ตะกร้าสินค้า</h2>

      {/* รายการสินค้าในตะกร้า */}
      <div className="space-y-3 mb-6">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center gap-3"
          >
            {/* emoji สินค้า */}
            <span className="text-3xl">{item.emoji}</span>

            {/* ชื่อและราคาต่อชิ้น */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-800 text-sm">{item.name}</h3>
              <p className="text-xs text-gray-400">฿{item.price} / ชิ้น</p>
            </div>

            {/* ปุ่มลด / จำนวน / ปุ่มเพิ่ม */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => onChangeQuantity(item.id, -1)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-lg leading-none transition-colors"
              >
                −
              </button>
              <span className="w-6 text-center font-bold text-gray-800">{item.quantity}</span>
              <button
                onClick={() => onChangeQuantity(item.id, +1)}
                className="w-8 h-8 rounded-full bg-purple-100 hover:bg-purple-200 flex items-center justify-center text-purple-700 font-bold text-lg leading-none transition-colors"
              >
                +
              </button>
            </div>

            {/* ราคารวมของสินค้าชิ้นนี้ */}
            <div className="text-right min-w-[64px]">
              <p className="font-bold text-gray-800">฿{item.price * item.quantity}</p>
            </div>

            {/* ปุ่มลบสินค้า */}
            <button
              onClick={() => onRemove(item.id)}
              className="text-red-300 hover:text-red-500 transition-colors text-xl leading-none"
              title="ลบสินค้า"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* กล่องราคารวม */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">ราคาสินค้ารวม</span>
          <span className="text-2xl font-bold text-purple-700">฿{total}</span>
        </div>
      </div>

      {/* ปุ่มล่าง */}
      <div className="flex gap-3">
        <button
          onClick={onContinueShopping}
          className="flex-1 border-2 border-purple-200 text-purple-600 py-3 rounded-xl hover:bg-purple-50 transition-colors font-semibold"
        >
          ← เลือกซื้อต่อ
        </button>
        <button
          onClick={onGoToSummary}
          className="flex-1 bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition-colors font-semibold"
        >
          สรุปคำสั่งซื้อ →
        </button>
      </div>
    </div>
  )
}

export default CartPage
