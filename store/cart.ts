import { create } from "zustand";
import type { CartStore } from "@/types";

// The cart holds SKUs and quantities only — prices always come from the catalog.
export const useCartStore = create<CartStore>((set) => ({
  lines: [],
  isMember: false,

  // Adding an existing SKU bumps its quantity, capped at available stock.
  addItem: (sku, stock) =>
    set((state) => {
      if (stock <= 0) return state;

      const existing = state.lines.find((line) => line.sku === sku);

      if (existing) {
        return {
          lines: state.lines.map((line) =>
            line.sku === sku
              ? { ...line, quantity: Math.min(line.quantity + 1, stock) }
              : line,
          ),
        };
      }

      return { lines: [...state.lines, { sku, quantity: 1 }] };
    }),

  removeItem: (sku) =>
    set((state) => ({
      lines: state.lines.filter((line) => line.sku !== sku),
    })),

  // Quantities never drop below one; the UI enforces the stock ceiling.
  setQuantity: (sku, quantity) =>
    set((state) => ({
      lines: state.lines.map((line) =>
        line.sku === sku ? { ...line, quantity: Math.max(1, quantity) } : line,
      ),
    })),

  // Membership switches every cart line to its member price.
  toggleMembership: () => set((state) => ({ isMember: !state.isMember })),

  clearCart: () => set({ lines: [] }),
}));
