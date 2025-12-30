// Import product data
import product from "./product";

// Component that displays product image
function Image() {
  return (
    // Image source comes from product object
    <img
      src={product.image}
      alt="Product"
      style={{ width: "100%", borderRadius: "10px" }}
    />
  );
}

// Export component
export default Image;
