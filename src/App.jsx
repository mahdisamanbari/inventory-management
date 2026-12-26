import "./App.css";
import { ProductsProvider } from "./context/ProductsContext";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Inventory from "./pages/Inventory";
import Orders from "./pages/Orders";
import { OrdersProvider } from "./context/OrdersContext";
import Sidebar from "./components/Sidebar";
import Register from "./pages/Register";
import Header from "./components/Header";
function App() {
  const { user } = useContext(AuthContext);

  return (
    <div className="wrapper">
      {user && (
        <div className="sidebar">
          <Sidebar />
        </div>
      )}
      <main className="main">
      {user && <Header />}
        <ProductsProvider>
          <OrdersProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route path="/" element={<Navigate to="/register" replace />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/orders" element={<Orders />} />
              </Route>
            </Routes>
          </OrdersProvider>
        </ProductsProvider>
      </main>
    </div>
  );
}

export default App;
