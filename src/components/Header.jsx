import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import { FiUser, FiLogOut, FiChevronDown } from "react-icons/fi";
import styles from "./Header.module.css";
const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const [menuOpen, setMenuOpen] = useState(false);
    const profileRef = useRef(null);
  
    const handleLogout = () => {
      logout();
      setMenuOpen(false);
    };
    useEffect(() => {
        const handleClickOutside = (event) => {
          if (profileRef.current && !profileRef.current.contains(event.target)) {
            setMenuOpen(false);
          }
        };
      
        document.addEventListener("mousedown", handleClickOutside);
      
        return () => {
          document.removeEventListener("mousedown", handleClickOutside);
        };
      }, []);
  
    return (
        <header className={styles.header}>
        <div className={styles.headerTitle}>
          <h2>Inventory Dashboard</h2>
        </div>
      
        <div className={styles.profileContainer} ref={profileRef}>
          <button
            className={styles.profileButton}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <FiUser className={styles.userIcon} />
      
            <div className={styles.userInfo}>
              <span className={styles.userName}>{user?.name}</span>
              <span className={styles.userRole}>{user?.role}</span>
            </div>
      
            <FiChevronDown className={styles.chevronIcon} />
          </button>
      
          {menuOpen && (
            <div className={styles.profileMenu}>
              <button
                className={styles.logoutButton}
                onClick={handleLogout}
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </header>
    );
  };
  
  export default Header;