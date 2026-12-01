'use client';

import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { Snack, PackSize } from '@/data/snacks';
import { generateWhatsAppUrl } from '@/lib/utils';

export interface CartItem {
  id: string; // unique key for cart item (snackId + packSize)
  snack: Snack;
  selectedPackSize: PackSize;
  quantity: number;
}

type CartState = {
  items: CartItem[];
  isOpen: boolean;
};

type CartAction =
  | { type: 'ADD_ITEM'; payload: { snack: Snack; packSize: PackSize } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'CLEAR_CART' }
  | { type: 'RESTORE_CART'; payload: CartItem[] };

const initialState: CartState = {
  items: [],
  isOpen: false,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { snack, packSize } = action.payload;
      const itemId = `${snack.id}-${packSize.size}`;
      const existingIndex = state.items.findIndex(item => item.id === itemId);

      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + 1,
        };
        return { ...state, items: newItems, isOpen: true };
      }

      const newItem: CartItem = {
        id: itemId,
        snack,
        selectedPackSize: packSize,
        quantity: 1,
      };
      return { ...state, items: [...state.items, newItem], isOpen: true };
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
      };

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, items: state.items.filter(item => item.id !== id) };
      }
      return {
        ...state,
        items: state.items.map(item =>
          item.id === id ? { ...item, quantity } : item
        ),
      };
    }

    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };

    case 'OPEN_CART':
      return { ...state, isOpen: true };

    case 'CLOSE_CART':
      return { ...state, isOpen: false };

    case 'CLEAR_CART':
      return { ...state, items: [], isOpen: false };

    case 'RESTORE_CART':
      return { ...state, items: action.payload || [] };

    default:
      return state;
  }
}

const CartContext = createContext<{
  state: CartState;
  addItem: (snack: Snack, packSize: PackSize) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  orderOnWhatsApp: () => void;
} | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Persist cart to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('dhiraj-chana-cart');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.items && Array.isArray(parsed.items)) {
          dispatch({ type: 'RESTORE_CART', payload: parsed.items });
        }
      } catch {
        console.error('Failed to parse cart from localStorage');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('dhiraj-chana-cart', JSON.stringify(state));
  }, [state]);

  const addItem = (snack: Snack, packSize: PackSize) => {
    dispatch({ type: 'ADD_ITEM', payload: { snack, packSize } });
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const toggleCart = () => dispatch({ type: 'TOGGLE_CART' });
  const openCart = () => dispatch({ type: 'OPEN_CART' });
  const closeCart = () => dispatch({ type: 'CLOSE_CART' });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const getTotalItems = () => {
    return state.items.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getSubtotal = () => {
    return state.items.reduce((sum, item) => sum + item.selectedPackSize.price * item.quantity, 0);
  };

  const orderOnWhatsApp = () => {
    if (state.items.length === 0) return;

    let message = '*Dhiraj Chana Shop - Order Summary*\n\n';
    let total = 0;

    state.items.forEach((item, index) => {
      const itemTotal = item.selectedPackSize.price * item.quantity;
      total += itemTotal;
      message += `${index + 1}. *${item.snack.name}*\n`;
      message += `   Pack: ${item.selectedPackSize.weight} | Qty: ${item.quantity}\n`;
      message += `   Amount: ₹${itemTotal}\n\n`;
    });

    message += `*Total: ₹${total}*\n\n`;
    message += `Please confirm my order. Thank you!`;

    const url = generateWhatsAppUrl(message);
    window.open(url, '_blank');
    clearCart();
  };

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        toggleCart,
        openCart,
        closeCart,
        clearCart,
        getTotalItems,
        getSubtotal,
        orderOnWhatsApp,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}