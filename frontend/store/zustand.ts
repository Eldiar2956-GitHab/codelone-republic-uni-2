import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  price: number;
  unit:string
  region: string;
  image: string;
  description: string;
  farmer: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  text: string;
  rating: number;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

interface AgroStore {
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
  seartchProduct:(text:string)=>void
  
  
  reviews: Review[];
  addReview: (review: Review) => void;
  deleteReview: (reviewId: string) => void;
  
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  
  showCart: boolean;
  setShowCart: (show: boolean) => void;
  
  rulesAccepted: boolean;
  acceptRules: () => void;
}

export const useAgroStore = create<AgroStore>()(
  (set, get) => ({
    products: [],
    setProducts: (products) => set({ products }),
    addProduct: (product) =>
      set((state) => ({ products: [...state.products, product] })),
    removeProduct: (productId) =>
      set((state) => ({
        products: state.products.filter((p) => p.id !== productId),
      })),
    seartchProduct:(text:string)=>set((state)=>({
      products:state.products.filter((ind)=>ind.name.toLowerCase().includes(text.toLowerCase()))
    })),
    reviews: [],
    addReview: (review) =>
      set((state) => ({ reviews: [...state.reviews, review] })),
    deleteReview: (reviewId) =>
      set((state) => ({
        reviews: state.reviews.filter((r) => r.id !== reviewId),
      })),

    cartItems: [],
    addToCart: (product) =>
      set((state) => {
        const existingItem = state.cartItems.find(
          (item) => item.product.id === product.id
        );
        if (existingItem) {
          return {
            cartItems: state.cartItems.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          };
        }
        return { cartItems: [...state.cartItems, { product, quantity: 1 }] };
      }),
    removeFromCart: (productId) =>
      set((state) => ({
        cartItems: state.cartItems.filter(
          (item) => item.product.id !== productId
        ),
      })),
    updateCartQuantity: (productId, quantity) =>
      set((state) => ({
        cartItems:
          quantity <= 0
            ? state.cartItems.filter((item) => item.product.id !== productId)
            : state.cartItems.map((item) =>
                item.product.id === productId ? { ...item, quantity } : item
              ),
      })),
    clearCart: () => set({ cartItems: [] }),
    getCartTotal: () => {
      return get().cartItems.reduce((total, item) => {
        if (item && item.product) {
          return total + (item.product.price * item.quantity);
        }
        return total;
      }, 0);
    },
    showCart: false,
    setShowCart: (show) => set({ showCart: show }),

    rulesAccepted: false,
    acceptRules: () => set({ rulesAccepted: true }),
  })
);
