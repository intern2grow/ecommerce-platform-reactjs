import { create } from "zustand";

const useWishlistStore = create((set, get) => ({
  items: [],

  addToWishlist: (product) => {
    const items = get().items;
    const exists = items.find((item) => item.id === product.id);
    if (exists) return;
    set({ items: [...items, product] });
  },

  // Partial implementation — students should complete this
  // eslint-disable-next-line no-unused-vars
  removeFromWishlist: (productId) => {
    // TODO: Implement removal logic
  },

  isInWishlist: (productId) => {
    return get().items.some((item) => item.id === productId);
  },
}));

export default useWishlistStore;
