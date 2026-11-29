import { createContext, useEffect, useState } from "react";

export const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([]);
  
  useEffect(()=>{
    fetch("http://localhost:3000/api/orders")
    .then(response =>{
       if(!response.ok){
      throw new Error("Failed to fetch orders")
    }return response.json()
    })
    .then(data => setOrders(data))
    .catch(error => console.error(error))
   
  },[])
  return (
    <OrdersContext.Provider value={{ orders, setOrders }}>
      {children}
    </OrdersContext.Provider>
  );
}
