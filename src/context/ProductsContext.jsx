import { createContext, useState ,useEffect} from "react";

export const ProductsContext = createContext();

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  useEffect(()=>{
      fetch("http://localhost:3000/api/products")
      
      .then(response =>{
        if(!response.ok){
          throw new Error("Failed to fetch products")
        }
         return response.json()
        })
      .then(data => setProducts(data))
      .catch(error => console.error(error));
  },[])

  return (
    <ProductsContext.Provider value={{ products, setProducts }}>
      {children}
    </ProductsContext.Provider>
  );
}