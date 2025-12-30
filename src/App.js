// Import React
import React from "react";

// Import Bootstrap components
import Card from "react-bootstrap/Card";

// Import custom components
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

// Import CSS
import "./App.css";

// First name variable
const firstName = "Oussayed"; // change or leave empty

function App() {
  return (
    // Center the card
    <div className="container">
      <Card className="product-card">
        <Card.Body>
          {/* Product Image */}
          <Image />

          {/* Product Name */}
          <Name />

          {/* Product Price */}
          <Price />

          {/* Product Description */}
          <Description />
        </Card.Body>
      </Card>

      {/* Conditional message */}
      <h2 className="hello-text">
        {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
      </h2>

      {/* Show image only if name exists */}
      {firstName && (
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/9/99/Sample_User_Icon.png"
          alt="Welcome"
          className="hello-image"
        />
      )}
    </div>
  );
}

export default App;

