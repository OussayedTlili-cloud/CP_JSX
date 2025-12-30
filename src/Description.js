// Import product data
import product from "./product";

// Component that displays product description
function Description() {
  return (
    // Display description from product object
    <p>{product.description}</p>
  );
}

// Export component
export default Description;
