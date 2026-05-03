import { useMemo } from 'react'
import { useCart } from '../hooks/useCart'

export default function Cart() {
  const { cart, loading, removeFromCart, updateCartItem } = useCart()

  const totalPrice = useMemo(() => {
    return cart.reduce((total, item) => total + (item.Product.price * item.quantity), 0)
  }, [cart])

  const handleQuantityChange = async (productId, quantity) => {
    if (quantity < 1) return
    try {
      await updateCartItem(productId, quantity)
    } catch (error) {
      console.error('Failed to update cart item:', error)
    }
  }

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId)
    } catch (error) {
      console.error('Failed to remove product from cart:', error)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      {loading ? (
        <p className="text-center text-gray-600">Loading your cart...</p>
      ) : cart.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 p-10 text-center text-gray-500">
          <p className="text-lg font-medium">Your cart is empty.</p>
          <p className="mt-2">Add products from the shop to see them here.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col gap-4 rounded-lg border p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={item.Product.image}
                    alt={item.Product.title}
                    className="h-24 w-24 rounded object-cover"
                  />
                  <div>
                    <h2 className="text-xl font-semibold">{item.Product.title}</h2>
                    <p className="text-gray-600">{item.Product.description}</p>
                    <p className="mt-2 font-semibold">${item.Product.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-3 md:items-end">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(item.Product.id, item.quantity - 1)}
                      className="rounded border px-3 py-1 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="min-w-[32px] text-center">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(item.Product.id, item.quantity + 1)}
                      className="rounded border px-3 py-1 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemove(item.Product.id)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <div className="flex justify-between text-lg">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <p className="mt-2 text-sm text-gray-500">Proceed to checkout to complete your purchase.</p>
          </div>
        </div>
      )}
    </div>
  )
}
