'use client';

import { useCart } from '@/components/CartContext';
import { formatPrice } from '@/lib/utils';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { state, removeItem, updateQuantity, getSubtotal, orderOnWhatsApp } = useCart();
  const router = useRouter();

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 pt-24">
        <h1 className="text-2xl font-bold mb-4">Your Cart is empty</h1>
        <button onClick={() => router.push('/')} className="text-orange-500 hover:underline">
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 pt-20 pb-16">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="space-y-4 mb-8">
        {state.items.map((item) => (
          <div key={item.id} className="flex gap-4 p-4 border rounded-xl">
            <div className="w-20 h-20 relative bg-gray-100 rounded-lg overflow-hidden">
              <Image src={item.snack.image} alt={item.snack.name} fill className="object-cover" sizes="80px" unoptimized />
            </div>
            <div className="flex-1">
              <h2 className="font-bold">{item.snack.name}</h2>
              <p className="text-sm text-gray-500">{item.selectedPackSize.weight}</p>
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 border rounded">-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 border rounded">+</button>
                <button onClick={() => removeItem(item.id)} className="ml-4 text-red-500 text-sm">Remove</button>
              </div>
            </div>
            <div className="font-bold">{formatPrice(item.selectedPackSize.price * item.quantity)}</div>
          </div>
        ))}
      </div>
      <div className="border-t pt-4">
        <div className="flex justify-between text-xl font-bold mb-6">
          <span>Subtotal</span>
          <span>{formatPrice(getSubtotal())}</span>
        </div>
        <button
          onClick={orderOnWhatsApp}
          className="w-full py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all"
        >
          Checkout on WhatsApp
        </button>
        <button
          onClick={() => router.push('/')}
          className="w-full py-4 mt-3 bg-white text-secondary-900 font-bold border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-all"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
