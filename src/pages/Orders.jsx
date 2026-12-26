import { useContext, useState } from "react";
import { OrdersContext } from "../context/OrdersContext";
import styles from "./Orders.module.css";
import { AuthContext } from "../context/AuthContext";
const API_URL = import.meta.env.VITE_API_URL;
function Orders() {
  const { orders, setOrders, error, loading } = useContext(OrdersContext);
  const [newStatus, setNewStatus] = useState("");
  const [edit, setEdit] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const skeletonCards = [1, 2, 3];
  const { token } = useContext(AuthContext);
  const filterOrders = orders.filter((order) => {
    if (statusFilter === "Delivered") {
      return order.status === "Delivered";
    }
    if (statusFilter === "Shipped") {
      return order.status === "Shipped";
    }
    if (statusFilter === "Pending") {
      return order.status === "Pending";
    }
    return true;
  });
  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`${API_URL}/api/orders/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update order");
      }
      setOrders((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: data.status } : item
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const pendingCount = orders.filter(
    (order) => order.status === "Pending"
  ).length;
  const deliveredCount = orders.filter(
    (order) => order.status === "Delivered"
  ).length;
  const shippedCount = orders.filter(
    (order) => order.status === "Shipped"
  ).length;
  return (
    <div className={styles.ordersPage}>
      <div className={styles.pageHeader}>
        <h1>Orders Management</h1>
        <p>Track and manage customer orders.</p>
      </div>
      {loading && (
        <>
          <div className={styles.skeletonSummary}>
            {skeletonCards.map((item) => (
              <div key={item} className={styles.skeletonStatusCard}>
                <div className={styles.skeletonStatusTitle}></div>
                <div className={styles.skeletonStatusCount}></div>
              </div>
            ))}
          </div>

          <div className={styles.skeletonList}>
            {skeletonCards.map((item) => (
              <div key={item} className={styles.skeletonCard}>
                <div className={styles.skeletonInfo}>
                  <div className={styles.skeletonTitle}></div>
                  <div className={styles.skeletonText}></div>
                  <div className={styles.skeletonText}></div>
                </div>
                <div className={styles.skeletonButton}></div>
              </div>
            ))}
          </div>
        </>
      )}

      {error && <p className={styles.errorMessage}>{error}</p>}
      {!loading && !error && (
        <>
          <div className={styles.statusSummary}>
            <div className={styles.statusCard}>
              <h3>Pending</h3>
              <p>{pendingCount}</p>
            </div>

            <div className={styles.statusCard}>
              <h3>Shipped</h3>
              <p>{shippedCount}</p>
            </div>

            <div className={styles.statusCard}>
              <h3>Delivered</h3>
              <p>{deliveredCount}</p>
            </div>
          </div>
          <div className={styles.ordersToolbar}>
            <label htmlFor="statusFilter">Filter by status</label>

            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Orders</option>
              <option value="Pending">Pending</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
          {edit !== null && (
            <div className={styles.editStatus}>
              <div>
                <label htmlFor="newStatus">New Order Status</label>

                <select
                  id="newStatus"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>

              <button
                onClick={() => {
                  handleStatusChange(edit, newStatus);
                  setEdit(null);
                  setNewStatus("");
                }}
              >
                Save Change
              </button>
            </div>
          )}

          <div className={styles.ordersList}>
            {filterOrders.length === 0 ? (
              <p>No orderrs found.</p>
            ) : (
              filterOrders.map((order) => (
                <div key={order.id} className={styles.orderCard}>
                  <div className={styles.orderInfo}>
                    <h2>{order.customer}</h2>
                    <p>Order ID: {order.id}</p>
                    <h3>${order.total}</h3>
                    <span
                      className={`${styles.orderStatus} ${
                        order.status === "Pending"
                          ? styles.pending
                          : order.status === "Shipped"
                          ? styles.shipped
                          : styles.delivered
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <button
                    className={styles.changeButton}
                    onClick={() => {
                      setEdit(order.id);
                      setNewStatus(order.status);
                    }}
                  >
                    Change Status
                  </button>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Orders;
