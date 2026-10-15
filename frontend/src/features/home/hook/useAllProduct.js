import { useDispatch } from "react-redux"
import { getAllProducts } from "../api/productFetchAPI"
import { setAllProducts } from "../state/allProductSlice"



export const useAllProduct = () => {
    const dispatch = useDispatch();
    const getAllBuyerProducts = async () => {
        try {
            const data = await getAllProducts();
            if (data?.products) {
                dispatch(setAllProducts(data.products));
            }
            return data?.products || [];
        } catch (error) {
            console.error("Failed to fetch products:", error);
            return [];
        }
    };

    return {
        getAllBuyerProducts,
    };
};