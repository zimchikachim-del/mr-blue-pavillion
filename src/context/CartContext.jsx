import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import { DISHES } from '../data/menu.js';

const STORAGE_KEY = 'mr-blue-cart-v1';
const CartContext = createContext(null);

function readStored() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Drop anything that is no longer on the menu or has a broken quantity.
    return parsed
      .filter((item) => item && DISHES.some((dish) => dish.id === item.id))
      .map((item) => ({ id: item.id, quantity: Math.min(99, Math.max(1, Number(item.quantity) || 1)) }));
  } catch {
    return [];
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const quantity = Math.max(1, action.quantity || 1);
      const existing = state.find((item) => item.id === action.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.id
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item,
        );
      }
      return [...state, { id: action.id, quantity: Math.min(99, quantity) }];
    }
    case 'set': {
      if (action.quantity <= 0) return state.filter((item) => item.id !== action.id);
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: Math.min(99, action.quantity) } : item,
      );
    }
    case 'remove':
      return state.filter((item) => item.id !== action.id);
    case 'clear':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, readStored);
  const [isOpen, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage may be unavailable (private mode) — cart still works in memory */
    }
  }, [items]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const add = useCallback(
    (id, quantity = 1) => {
      dispatch({ type: 'add', id, quantity });
      const dish = DISHES.find((item) => item.id === id);
      if (dish) showToast(`${dish.name} added to your order`);
    },
    [showToast],
  );

  const setQuantity = useCallback((id, quantity) => dispatch({ type: 'set', id, quantity }), []);
  const remove = useCallback((id) => dispatch({ type: 'remove', id }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);

  const lines = useMemo(
    () =>
      items
        .map((item) => {
          const dish = DISHES.find((entry) => entry.id === item.id);
          return dish ? { ...dish, quantity: item.quantity } : null;
        })
        .filter(Boolean),
    [items],
  );

  const count = useMemo(() => lines.reduce((sum, line) => sum + line.quantity, 0), [lines]);
  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      items,
      lines,
      count,
      subtotal,
      add,
      setQuantity,
      remove,
      clear,
      isOpen,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      toast,
    }),
    [items, lines, count, subtotal, add, setQuantity, remove, clear, isOpen, toast],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside <CartProvider>');
  return context;
}
