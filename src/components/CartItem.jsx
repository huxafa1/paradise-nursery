import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../redux/CartSlice";
import { Navbar } from "./ProductList";

function CartItem() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);

  // Calculate total number of items
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate total shopping cart price
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Increase product quantity
  const increaseQuantity = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1
      })
    );
  };

  // Decrease product quantity
  const decreaseQuantity = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity - 1
      })
    );
  };

  // Delete product from cart
  const deleteItem = (id) => {
    dispatch(removeItem(id));
  };

  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.container}>
        <h1 style={styles.heading}>Your Shopping Cart 🛒</h1>

        {cartItems.length === 0 ? (
          <div style={styles.emptyCart}>
            <h2>Your cart is empty!</h2>
            <p>Discover beautiful plants for your home.</p>

            <a href="/plants" style={styles.continueButton}>
              Continue Shopping
            </a>
          </div>
        ) : (
          <>
            <div style={styles.summary}>
              <h2>Cart Summary</h2>
              <p>Total Items: {totalItems}</p>
              <p>
                Total Amount: ${totalAmount.toFixed(2)}
              </p>
            </div>

            <div style={styles.itemsContainer}>
              {cartItems.map((item) => (
                <div key={item.id} style={styles.cartCard}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={styles.image}
                  />

                  <div style={styles.details}>
                    <h3>{item.name}</h3>

                    <p>
                      Unit Price: ${item.price.toFixed(2)}
                    </p>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                    <h4>
                      Subtotal: $
                      {(item.price * item.quantity).toFixed(2)}
                    </h4>

                    <div style={styles.actions}>
                      <button
                        onClick={() => decreaseQuantity(item)}
                        style={styles.quantityButton}
                      >
                        -
                      </button>

                      <span style={styles.quantity}>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item)}
                        style={styles.quantityButton}
                      >
                        +
                      </button>

                      <button
                        onClick={() => deleteItem(item.id)}
                        style={styles.deleteButton}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.footer}>
              <h2>
                Grand Total: ${totalAmount.toFixed(2)}
              </h2>

              <button
                onClick={() => alert("Checkout Coming Soon!")}
                style={styles.checkoutButton}
              >
                Checkout
              </button>

              <a href="/plants" style={styles.continueButton}>
                Continue Shopping
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f5f8f2",
    fontFamily: "Arial, sans-serif"
  },

  container: {
    maxWidth: "1100px",
    margin: "auto",
    padding: "30px 20px"
  },

  heading: {
    textAlign: "center",
    color: "#174d32",
    marginBottom: "30px"
  },

  summary: {
    backgroundColor: "#dcebd8",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "25px"
  },

  itemsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  cartCard: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },

  image: {
    width: "150px",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px"
  },

  details: {
    flex: 1
  },

  actions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
    marginTop: "15px"
  },

  quantityButton: {
    backgroundColor: "#27834b",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "18px"
  },

  quantity: {
    fontWeight: "bold"
  },

  deleteButton: {
    backgroundColor: "#d9534f",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer"
  },

  footer: {
    textAlign: "right",
    marginTop: "35px",
    padding: "20px"
  },

  checkoutButton: {
    backgroundColor: "#174d32",
    color: "white",
    border: "none",
    padding: "13px 25px",
    borderRadius: "6px",
    cursor: "pointer",
    margin: "15px"
  },

  continueButton: {
    display: "inline-block",
    backgroundColor: "#27834b",
    color: "white",
    padding: "13px 20px",
    borderRadius: "6px",
    textDecoration: "none"
  },

  emptyCart: {
    textAlign: "center",
    padding: "60px 20px"
  }
};

export default CartItem;
