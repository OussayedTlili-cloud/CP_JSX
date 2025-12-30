// Import product data
import product from "./product";

// Component that displays product name
function Name() {
  return (
    // Display name from product object
    <h3>{product.name}</h3>
  );
}

// Export component
export default Name;
