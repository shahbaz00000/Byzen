import {useDispatch} from 'react-redux'
import { createProductThunk } from '../pages/seller/sellerProductSlice.js'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {AuthHooks} from "./authHooks.js";
import { fetchProductsThunk } from '../pages/seller/sellerProductSlice.js'


export const SellerProductHooks = () => {

    const {accessToken} = AuthHooks();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {products, loading, error} = useSelector((state) => state.product);

    const handleCreateProduct = async (productData) => {
        try{
            await dispatch(createProductThunk(productData,accessToken)).unwrap();
            navigate("/")
        }catch(error){
            console.error("Error occurred while creating product:", error);
            throw error;
        }
    };

    const handleGetProducts = async () => {
        try{
            await dispatch(fetchProductsThunk(accessToken)).unwrap();
        }catch(error){
            console.error("Error occurred while fetching products:", error);
            throw error;
        }
    };

    return { handleCreateProduct, handleGetProducts, products, loading, error };
};