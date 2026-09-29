import {createProduct,getAllSellerProducts} from "../service/products.api"
import {useDispatch} from 'react-redux'
import { setSeller } from "../state/product.slice.js"



export const useProduct = () => {
    const dispatch = useDispatch()

    const handleCreateProduct = async(formData) => {
        const data = await createProduct(formData)
        return data.product
    }

    const handleGetSellerProduct = async() => {
        const data = await getAllSellerProducts();
        dispatch(setSeller(data.products))
        return data.products
    }


    return{
        handleCreateProduct,
        handleGetSellerProduct
    }
}