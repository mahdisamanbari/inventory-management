import { createContext, useEffect, useState } from "react";

export const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(()=>{
    fetch("http://localhost:3000/api/orders")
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
   
  },[])
  return (
    <OrdersContext.Provider value={{ orders, setOrders ,loading , error}}>
      {children}
    </OrdersContext.Provider>
  );
}
