import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signupthunk } from "../pages/auth/authSlicer.js";
import { loginthunk } from "../pages/auth/authSlicer.js";

export const AuthHooks = () => {

    const {isLoggedIn,isLoading,userType,error,accessToken} = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const handleSignup = async (userData) => {
        try {
            await dispatch(signupthunk(userData)).unwrap(); // Unwrap the result to catch any errors
            navigate('/'); // Redirect to dashboard after successful signup
        } catch (error) {
            console.error("Error occurred while signing up:", error);
        }        
    };

    const handleLogin = async (userData) => {
        try{
            await dispatch(loginthunk(userData)).unwrap();
            navigate('/');
        }catch(error){
            console.error("Error occurred while logging in:", error);
        }
    };

    return {
        isLoggedIn,
        isLoading,
        userType,
        error,
        accessToken,
        handleSignup,
        handleLogin
    };
}