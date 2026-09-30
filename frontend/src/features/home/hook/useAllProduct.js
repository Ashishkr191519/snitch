import { useDispatch } from "react-redux"
import { getAllProducts } from "../api/productFetchAPI"
import { setAllProducts } from "../state/allProductSlice"



export const useAllProduct = () => {
    const dispatch = useDispatch()
    const getAllBuyerProducts = async (req,res) => {
        const data = await getAllProducts()
        dispatch(setAllProducts(data.products))
    }

    return {
        getAllBuyerProducts
    }
}