'use client';

import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { MenuItem } from '@prisma/client';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'CLEAR' }
  | { type: 'SET_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'HYDRATE'; payload: CartItem[] };

const CartContext = createContext<{
  state: CartState;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  setQuantity: (id: string, quantity: number) => void;
} | null>(null);

const STORAGE_KEY = 'agentic-f2c6dc29-cart';

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'HYDRATE':
      return { items: action.payload };
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: Math.min(item.quantity + action.payload.quantity, 10) }
              : item
          )
        };
      }
      return { items: [...state.items, action.payload] };
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter((item) => item.id !== action.payload.id) };
    case 'CLEAR':
      return { items: [] };
    case 'SET_QUANTITY':
      return {
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.min(Math.max(action.payload.quantity, 1), 10) }
            : item
        )
      };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (stored) {
      try {
        const parsed: CartItem[] = JSON.parse(stored);
        dispatch({ type: 'HYDRATE', payload: parsed });
      } catch (error) {
        console.error('Failed to parse cart', error);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    }
  }, [state.items]);

  const value = useMemo(
    () => ({
      state,
      addItem: (item: CartItem) => dispatch({ type: 'ADD_ITEM', payload: item }),
      removeItem: (id: string) => dispatch({ type: 'REMOVE_ITEM', payload: { id } }),
      clear: () => dispatch({ type: 'CLEAR' }),
      setQuantity: (id: string, quantity: number) =>
        dispatch({ type: 'SET_QUANTITY', payload: { id, quantity } })
    }),
    [state]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
