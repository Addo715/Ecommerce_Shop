import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";

export const AppContext = createContext();

export const AppContextProvider = ({children})=>{

    const currency = import.meta.VITE_CURRENCY



    const navigate= useNavigate();
    const [user, setUser] = useState(null)
    const [isSeller, setIsSeller] = useState(false)
    const [showUserLogin, setShowUserLogin] = useState(false)
    const [products, setProducts] = useState([])
    const [cartItems, setCartItems] = useState({})

    // fetch products 
    const fetchProducts = async () => {
        setProducts(dummyProducts)      
    }

    //Add products to card
    const addToCart = (itemId)=>{
        let cartData = structuredClone(cartItems)

        if(cartData[itemId]){
            cartData[itemId] +=1
        }else{
            cartData[itemId] = 1
        }
        setCartItems(cartData)
        toast.success("Added To Cart")
    }

    //update cart items quantity
    const updateCartItem = (itemId,quantity)=>{
        let cartData = structuredClone(cartItems)
        cartData[itemId] = quantity
        setCartItems(cartData)
        toast.success("Cart Updated")
    }

    //remove products from cart
    const removeFromCart = (itemId)=>{
        let cartData = structuredClone(cartItems)
        if(cartData[itemId]){
            cartData[itemId] -= 1
            if(cartData[itemId] === 0){
                delete cartData[itemId]
            }
        }
        toast.success("Remove From Cart")
        setCartItems(cartData)

    }


  useEffect(() =>{
    fetchProducts()
  },[])


    // passing the data
    const value = {navigate, user, setUser, setIsSeller, isSeller,showUserLogin,setShowUserLogin
        ,products,currency,addToCart,updateCartItem,removeFromCart,cartItems
    }

    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>

}

export const useAppContext= ()=>{
    return useContext(AppContext)
}