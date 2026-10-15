import {
    addProductVariant,
    createProduct,
    getAllSellerProducts,
    getSellerOrders,
    updateOrderStatus,
} from "../service/products.api";
import { useDispatch } from "react-redux";
import { setSeller } from "../state/product.slice.js";

export const useProduct = () => {
    const dispatch = useDispatch();

    const handleCreateProduct = async (formData) => {
        const data = await createProduct(formData);
        return data.product;
    };

    const handleGetSellerProduct = async () => {
        const data = await getAllSellerProducts();
        dispatch(setSeller(data.products));
        return data.products;
    };

    const handleAddProductVarient = async (productId, variantData) => {
        const data = await addProductVariant(productId, variantData);
        return data.product;
    };

    // Seller orders fetch karein
    const handleGetSellerOrders = async () => {
        const data = await getSellerOrders();
        return data.orders || [];
    };

    // Seller order status update karein
    const handleUpdateOrderStatus = async (orderId, orderStatus) => {
        const data = await updateOrderStatus({ orderId, orderStatus });
        return data;
    };

    return {
        handleCreateProduct,
        handleGetSellerProduct,
        handleAddProductVarient,
        handleGetSellerOrders,
        handleUpdateOrderStatus,
    };
};
