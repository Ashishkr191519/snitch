import { createSlice } from "@reduxjs/toolkit";


const allProductSlice = createSlice({
    name:"allProduct",
    initialState:{
        products:[]
    },
    reducers:{
        setAllProducts:(state,action) => {
            state.products = action.payload
        }
    }
})

export const {setAllProducts} = allProductSlice.actions

export default allProductSlice.reducer