import React, { createContext, useContext, useMemo, useState } from 'react'

export type CartItem = {
  id: string | number
  name: string
  price: number
  image?: string
}

type CartContextType = {
  items: CartItem[]
  count: number
  addItem: (item: CartItem) => void
  removeItem: (index: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = (item: CartItem) => setItems((prev) => [...prev, item])
  const removeItem = (index: number) =>
    setItems((prev) => prev.filter((_, i) => i !== index))

  const clear = () => setItems([])

  const value = useMemo(
    () => ({ items, count: items.length, addItem, removeItem, clear }),
    [items]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
