import {createSlice} from '@reduxjs/toolkit'

const productSlice = createSlice({
    name:"product",
    initialState:{
        sellerProducts:[]
    },
    reducers:{
        setSeller:(state,action) => {
            state.sellerProducts=action.payload
        }
    }
})

export const {setSeller} = productSlice.actions

export default productSlice.reducer

