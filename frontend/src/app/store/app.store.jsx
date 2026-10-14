import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../../features/auth/state/authSlice'
import productReducer from '../../features/products/state/product.slice'
import allProductReducer from '../../features/home/state/allProductSlice'
import cartReducer from '../../features/cart/state/cart.slice'
import wishlistReducer from '../../features/wishlist/state/wishlist.slice'

export const store = configureStore({ reducer: {
    auth:authReducer,
    product:productReducer,
    allProducts:allProductReducer,
    cart:cartReducer,
    wishlist:wishlistReducer
} })