import React from "react";

const Cart = ({ cart }) => {
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={styles.cart}>
      <h2>Cart</h2>
      {cart.length === 0 && <p>Cart is empty</p>}
      {cart.map((item) => (
        <div key={item.id} style={styles.cartItem}>
          <p>{item.title}</p>
          <p>Price: Rs{item.price}</p>
          <p>Quantity: {item.quantity}</p>
        </div>
      ))}
      <h3>Total: Rs{totalPrice.toFixed(2)}</h3>
    </div>
  );
};

const styles = {
  cart: { flex: 1, border: "1px solid #ccc", padding: "1rem" },
  cartItem: { borderBottom: "1px solid #ddd", marginBottom: "0.5rem" },
};

export default Cart;
