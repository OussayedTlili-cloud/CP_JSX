// Import product data
import product from "./product";

// Component that displays product price
function Price() {
  return (
    // Display price from product object
    <h4 style={{ color: "green" }}>{product.price}</h4>
  );
}

// Export component
export default Price;
