import products from '../data/products'

// หน้าร้านค้า - แสดงสินค้าทั้งหมด
function ShopPage({ onAddToCart, cartItems }) {
  // เช็คว่าสินค้าชิ้นนี้มีในตะกร้าแล้วกี่ชิ้น
  function getQuantityInCart(productId) {
    const item = cartItems.find((i) => i.id === productId)
    return item ? item.quantity : 0
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 text-left">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">สินค้าทั้งหมด</h2>
      <p className="text-gray-500 mb-6">เลือกสินค้าที่คุณต้องการ แล้วกด "เพิ่มลงตะกร้า"</p>

      {/* กริดสินค้า */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {products.map((product) => {
          const qty = getQuantityInCart(product.id)

          return (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col"
            >
              {/* รูป emoji */}
              <div className="text-5xl text-center mb-3 py-2">{product.emoji}</div>

              {/* หมวดหมู่ */}
              <span className="text-xs text-purple-500 bg-purple-50 rounded-full px-2 py-0.5 self-start mb-2">
                {product.category}
              </span>

              {/* ชื่อสินค้า */}
              <h3 className="font-semibold text-gray-800 text-sm mb-1">{product.name}</h3>

              {/* ราคา */}
              <p className="text-purple-700 font-bold text-lg mb-3">฿{product.price}</p>

              {/* แสดงจำนวนในตะกร้า (ถ้ามี) */}
              {qty > 0 && (
                <div className="text-xs text-green-600 bg-green-50 rounded-lg px-2 py-1 mb-2 text-center">
                  ✓ ในตะกร้า {qty} ชิ้น
                </div>
              )}

              {/* ปุ่มเพิ่มลงตะกร้า */}
              <button
                onClick={() => onAddToCart(product)}
                className="mt-auto w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white text-sm rounded-xl py-2 transition-colors"
              >
                + เพิ่มลงตะกร้า
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ShopPage
