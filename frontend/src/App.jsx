import { LogIn } from 'lucide-react'
import Navbar from './components/navbar/Navbar.jsx'
import Signup from './pages/auth/Signup.jsx'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/auth/Login.jsx'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import Loading from './components/loading/Loading.jsx'
import { useEffect } from 'react'
import { refreshThunk } from './pages/auth/authSlicer.js'
import CreateProduct from './pages/seller/CreateProduct.jsx'
import AddCategory from './pages/seller/AddCategory.jsx'
import SellerHome from './pages/seller/SellerHome.jsx'
import {AuthHooks} from "./hooks/authHooks.js";
import ShowProduct from './pages/seller/ShowProduct.jsx'
import CustomerHome from './pages/customer/CustomerHome.jsx'

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Cart from './pages/customer/Cart.jsx'
import AddAddress from './pages/customer/AddAddress.jsx'
import AddressHome from './pages/customer/AddressHome.jsx'
import PaymentHome from './pages/customer/PaymentHome.jsx'
import Order from "./pages/customer/Order.jsx";


function App() {
  const dispatch = useDispatch();
  const { isCheckingAuth } = useSelector((state) => state.auth);

  // Use the AuthHooks to get the userType
  const { userType } = AuthHooks();
  console.log("User Type in App Component:", userType); // Log the userType for debugging

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await dispatch(refreshThunk()).unwrap();
      } catch (error) {
        console.error("Error occurred while checking auth:", error);
      }
    };

    checkAuth();
  }, [dispatch]);

  if (isCheckingAuth) {
    return (
    <Loading/>
    ); // Show a loading state while checking auth
  }

  return (
    <>
      <Navbar />
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="light"
        closeOnClick
        pauseOnHover
      />
      <Routes>
        <Route path="/" element={userType === 'seller' ? <SellerHome /> : <CustomerHome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/create-product" element={<CreateProduct />} />
        <Route path="/create-category" element={<AddCategory />} />
        <Route path="/products/show/:productId" element={<ShowProduct />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/customer/add-address" element={<AddAddress />} />
        <Route path="/customer/addresses" element={<AddressHome />} />
        <Route path="/payment/:addressId" element={<PaymentHome />} />
        <Route path="/products" element={<CustomerHome />} />
        <Route path="/addresses" element={<AddressHome />} />
        <Route path="/addresses/add-address" element={<AddAddress />} />
        <Route path="/payment/:addressId" element={<PaymentHome />} />
        <Route path='/order' element={<Order/>}/>
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </>
  )
}

export default App
