import { useState } from 'react'
import ShopPage from './pages/ShopPage'
import CartPage from './pages/CartPage'
import OrderSummaryPage from './pages/OrderSummaryPage'
import ConfirmedPage from './pages/ConfirmedPage'

function App() {
  // state เก็บสินค้าในตะกร้า: [{id, name, price, emoji, category, quantity}, ...]
  const [cartItems, setCartItems] = useState([])

  // state เก็บหน้าปัจจุบัน
  const [page, setPage] = useState('shop') // 'shop' | 'cart' | 'summary' | 'confirmed'

  // ---- ฟังก์ชันจัดการตะกร้า ----

  // เพิ่มสินค้าลงตะกร้า (ถ้ามีอยู่แล้วให้เพิ่มจำนวน)
  function addToCart(product) {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        // มีอยู่แล้ว -> เพิ่มจำนวน
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      // ยังไม่มี -> เพิ่มใหม่พร้อม quantity = 1
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  // เปลี่ยนจำนวนสินค้า (+1 หรือ -1)
  // ถ้าจำนวนเป็น 0 จะลบออกจากตะกร้าอัตโนมัติ
  function changeQuantity(productId, delta) {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0) // ลบรายการที่ quantity เป็น 0
    )
  }

  // ลบสินค้าออกจากตะกร้าทั้งหมด
  function removeFromCart(productId) {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
  }

  // คำนวณราคารวมทั้งหมด
  function getTotal() {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  // นับจำนวนสินค้าทั้งหมดในตะกร้า
  function getTotalItems() {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0)
  }

  // ยืนยันคำสั่งซื้อ -> ล้างตะกร้าและไปหน้า confirmed
  function handleConfirmOrder() {
    setCartItems([])
    setPage('confirmed')
  }

  // ---- Render ----
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      {page !== 'confirmed' && (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">

            {/* โลโก้ */}
            <button
              onClick={() => setPage('shop')}
              className="text-xl font-bold text-purple-700 hover:text-purple-800 transition-colors"
            >
              🛍️ MyShop
            </button>

            {/* แท็บเมนู */}
            <nav className="flex items-center gap-1">
              <button
                onClick={() => setPage('shop')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  page === 'shop'
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                ร้านค้า
              </button>

              {/* ปุ่มตะกร้า + badge จำนวนสินค้า */}
              <button
                onClick={() => setPage('cart')}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  page === 'cart' || page === 'summary'
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                🛒 ตะกร้า
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            </nav>
          </div>

          {/* breadcrumb แสดงตำแหน่งปัจจุบัน */}
          {(page === 'cart' || page === 'summary') && (
            <div className="max-w-4xl mx-auto px-4 pb-2 flex items-center gap-2 text-xs text-gray-400">
              <span className={page === 'cart' ? 'text-purple-600 font-semibold' : ''}>
                1. ตะกร้าสินค้า
              </span>
              <span>→</span>
              <span className={page === 'summary' ? 'text-purple-600 font-semibold' : ''}>
                2. สรุปคำสั่งซื้อ
              </span>
            </div>
          )}
        </header>
      )}

      {/* เนื้อหาหน้าต่างๆ */}
      {page === 'shop' && (
        <ShopPage
          onAddToCart={addToCart}
          cartItems={cartItems}
        />
      )}

      {page === 'cart' && (
        <CartPage
          cartItems={cartItems}
          onChangeQuantity={changeQuantity}
          onRemove={removeFromCart}
          total={getTotal()}
          onGoToSummary={() => setPage('summary')}
          onContinueShopping={() => setPage('shop')}
        />
      )}

      {page === 'summary' && (
        <OrderSummaryPage
          cartItems={cartItems}
          total={getTotal()}
          onConfirm={handleConfirmOrder}
          onBack={() => setPage('cart')}
        />
      )}

      {page === 'confirmed' && (
        <ConfirmedPage
          onBackToShop={() => setPage('shop')}
        />
      )}
    </div>
  )
}

export default App
