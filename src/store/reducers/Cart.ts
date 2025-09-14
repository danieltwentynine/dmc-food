import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CartItem = {
  id: number;
  foto: string;
  nome: string;
  descricao: string;
  porcao: string;
  preco: number;
  quantidade: number;
};

type CartState = {
  isOpen: boolean;
  isOrder: boolean;
  isPayment: boolean;
  items: CartItem[];
};

const initialState: CartState = {
  isOpen: false,
  isOrder: false,
  isPayment: false,
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    open(state) {
      state.isOpen = true;
    },
    close(state) {
      state.isOpen = false;
    },
    openOrder(state) {
      state.isOrder = true;
      state.isOpen = false;
    },
    closeOrder(state) {
      state.isOrder = false;
    },
    openPayment(state) {
      state.isPayment = true;
    },
    closePayment(state) {
      state.isPayment = false;
    },
    clear(state) {
      state.items = [];
      state.isOrder = false;
      state.isPayment = false;
      state.isOpen = false;
    },
    add(state, action: PayloadAction<CartItem>) {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        existing.quantidade = (existing.quantidade || 0) + (item.quantidade || 1);
      } else {
        state.items.push({ ...item, quantidade: item.quantidade || 1 });
      }
    },
    remove(state, action: PayloadAction<number>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

export const {
  open,
  close,
  openOrder,
  closeOrder,
  openPayment,
  closePayment,
  clear,
  add,
  remove,
} = cartSlice.actions;

export default cartSlice.reducer;
