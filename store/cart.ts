import { create } from "zustand";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface UserInfo {
  name: string;
  phone: string;
  address: string;
}

interface CartStore {
  items: CartItem[];
  userInfo: UserInfo | null;
  isLoggedIn: boolean;
  
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  setUserInfo: (info: UserInfo) => void;
  getUserInfo: () => UserInfo | null;
  setIsLoggedIn: (logged: boolean) => void;
  logout: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  userInfo: null,
  isLoggedIn: false,

  addToCart: (item) => {
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
          ),
        };
      }
      return { items: [...state.items, item] };
    });
  },

  removeFromCart: (id) => {
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    }));
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(id);
      return;
    }
    
    set((state) => {
      const existing = state.items.find((i) => i.id === id);
      
      // اگر محصول وجود ندارد، نمی‌توان تغییر دهیم
      if (!existing) return state;
      
      return {
        items: state.items.map((i) =>
          i.id === id ? { ...i, quantity } : i
        ),
      };
    });
  },

  clearCart: () => {
    set({ items: [] });
  },

  setUserInfo: (info) => {
    set({ userInfo: info, isLoggedIn: true });
    localStorage.setItem("userInfo", JSON.stringify(info));
  },

  getUserInfo: () => {
    const stored = localStorage.getItem("userInfo");
    if (stored) {
      const info = JSON.parse(stored);
      set({ userInfo: info, isLoggedIn: true });
      return info;
    }
    return null;
  },

  setIsLoggedIn: (logged) => {
    set({ isLoggedIn: logged });
  },

  logout: () => {
    localStorage.removeItem("userInfo");
    set({ userInfo: null, isLoggedIn: false });
  },

  getTotal: () => {
    return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },
}));
