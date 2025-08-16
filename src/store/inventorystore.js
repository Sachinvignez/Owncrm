import { create } from 'zustand'
import { products as initial } from '../utils/dummydata'

export const useInventoryStore = create((set) => ({
  products: initial,
  addProduct: (p) => set((state) => ({ products: [p, ...state.products] })),
  updateProduct: (id, patch) =>
    set((state) => ({
      products: state.products.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    })),
  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((x) => x.id !== id),
    })),
}))
