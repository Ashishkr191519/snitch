import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../../features/auth/state/authSlice'
import productReducer from '../../features/products/state/product.slice'
import allProductReducer from '../../features/home/state/allProductSlice'

export const store = configureStore({ reducer: {
    auth:authReducer,
    product:productReducer,
    allProducts:allProductReducer
} })