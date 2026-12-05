import { createContext, useState ,useEffect} from "react";

export const ProductsContext = createContext();

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
      fetch("http://localhost:3000/api/products")
      
      .then(response =>{
        if(!response.ok){
          throw new Error("Failed to fetch products")
        }
         return response.json()
        })
      .then(data =>{
        setProducts(data) ;
        setError(null);
      })
      .catch(error => {
        console.error(error)
        setError(error.message)
      })
      .finally(()=>{
        setLoading(false)
      });
  },[]);

  return (
    <ProductsContext.Provider value={{ products, setProducts , error , loading }}>
      {children}
    </ProductsContext.Provider>
  );
}