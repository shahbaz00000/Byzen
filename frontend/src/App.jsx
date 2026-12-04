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
      <Routes>
        <Route path="/" element={userType === 'seller' ? <SellerHome /> : <CustomerHome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/create-product" element={<CreateProduct />} />
        <Route path="/create-category" element={<AddCategory />} />
        <Route path="/products/show/:productId" element={<ShowProduct />} />
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </>
  )
}

export default App
