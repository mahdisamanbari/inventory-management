import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import styles from "./Sidebar.module.css";
import {
  MdDashboard,
  MdInventory2,
  MdWarehouse,
  MdShoppingCart,
} from "react-icons/md";
import { useState } from "react";

function Sidebar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <div className={styles.sidebarContainer}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarTitle}>Store Admin</h2>

        <button
          className={styles.menuToggle}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </div>

      <nav className={`${styles.sidebarNav} ${isMenuOpen ? styles.open : ""}`}>
        <NavLink
          to="/dashboard"
          onClick={() => setIsMenuOpen(false)}
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          <MdDashboard />
          Dashboard
        </NavLink>

        <NavLink
          to="/products"
          onClick={() => setIsMenuOpen(false)}
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          <MdInventory2 />
          Products
        </NavLink>

        <NavLink
          to="/orders"
          onClick={() => setIsMenuOpen(false)}
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          <MdShoppingCart />
          Orders
        </NavLink>
        <NavLink
          to="/inventory"
          onClick={() => setIsMenuOpen(false)}
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          <MdWarehouse />
          Inventory
        </NavLink>
      </nav>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Sidebar;
