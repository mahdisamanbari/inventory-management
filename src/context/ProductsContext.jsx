import { createContext, useState, useEffect, useContext } from "react";

import { AuthContext } from "./AuthContext";
export const ProductsContext = createContext();
const API_URL = import.meta.env.VITE_API_URL;
export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);
  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    fetch(`${API_URL}/api/products`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setError(null);
      })
      .catch((error) => {
        console.error(error);
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token]);

  return (
    <ProductsContext.Provider value={{ products, setProducts, error, loading }}>
      {children}
    </ProductsContext.Provider>
  );
}
