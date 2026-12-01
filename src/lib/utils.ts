export function formatPrice(price: number): string {
  return `₹${price}`;
}

export function formatWhatsAppMessage(cartItems: CartItem[]): string {
  let message = `*Dhiraj Chana Shop - Order Summary*\n\n`;

  let total = 0;
  cartItems.forEach((item, index) => {
    const itemTotal = item.selectedPackSize.price * item.quantity;
    total += itemTotal;
    message += `${index + 1}. *${item.snack.name}*\n`;
    message += `   Pack: ${item.selectedPackSize.weight} | Qty: ${item.quantity}\n`;
    message += `   Amount: ₹${itemTotal}\n\n`;
  });

  message += `*Total: ₹${total}*\n\n`;
  message += `Please confirm my order. Thank you!`;

  return encodeURIComponent(message);
}

export function generateWhatsAppUrl(message: string): string {
  const phoneNumber = '917021175392';
  return `https://wa.me/${phoneNumber}?text=${message}`;
}

export interface CartItem {
  snack: Snack;
  selectedPackSize: PackSize;
  quantity: number;
}

import { Snack, PackSize } from '@/data/snacks';

export function scrollToSection(sectionId: string) {
  // If we're not on the homepage, navigate there first
  if (window.location.pathname !== '/') {
    window.location.href = `/#${sectionId}`;
    return;
  }

  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}