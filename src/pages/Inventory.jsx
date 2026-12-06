import { useContext } from "react";
import { ProductsContext } from "../context/ProductsContext";
import styles from "./Inventory.module.css";
function Inventory() {
  const { products, error, loading } = useContext(ProductsContext);
  const skeletonCards = [1, 2, 3];
  return (
    <div className={styles.inventoryPage}>
      <div className={styles.pageHeader}>
        <h1>Inventory Management</h1>
        <p>Monitor product quantities and stock levels.</p>
      </div>
      {loading && (
      <div className={styles.skeletonGrid}>
        {skeletonCards.map((item) => (
          
            <div key={item} className={styles.skeletonCard}>
            <div className={styles.skeletonTitle}></div>
            <div className={styles.skeletonText}></div>
          </div>
          
          
        ))}
        </div>)}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <div className={styles.inventoryGrid}>
          {products.length === 0 ? (
            <p>No products found.</p>
          ) : (
            products.map((product) => (
              <div key={product.id} className={styles.inventoryCard}>
                <h3 className={styles.productName}>{product.name}</h3>

                <p className={styles.quantity}>Quantity: {product.quantity}</p>

                {product.quantity <= 5 && (
                  <p className={styles.lowStock}>⚠️ Low Stock!</p>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Inventory;
