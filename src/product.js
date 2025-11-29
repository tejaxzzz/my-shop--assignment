import React from "react";

const Product = ({ product, addToCart }) => {
  return (
    <div style={styles.product}>
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <p>Price: Rs{product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

const styles = {
  product: { border: "1px solid #ccc", padding: "1rem", margin: "1rem 0" },
};

export default Product;
