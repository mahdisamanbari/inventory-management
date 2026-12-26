import { createContext, useState, useEffect, useContext } from "react";

import { AuthContext } from "./AuthContext";
export const OrdersContext = createContext();
const API_URL = import.meta.env.VITE_API_URL;
export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);
  
  useEffect(()=>{
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    fetch(`${API_URL}/api/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(response =>{
       if(!response.ok){
      throw new Error("Failed to fetch orders")
    }return response.json()
    })
    .then(data => {
      setOrders(data)
      setError(null)
    })
    .catch(error => {
      console.error(error);
      setError(error.message);
    })
    .finally(() => setLoading(false))
   
  },[token])
  return (
    <OrdersContext.Provider value={{ orders, setOrders ,loading , error}}>
      {children}
    </OrdersContext.Provider>
  );
}
