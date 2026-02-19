import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        const filteredAndSorted = (data.products || [])
          .filter((p) => p.price >= 10)          
          .sort((a, b) => a.price - b.price);    

        setProducts(filteredAndSorted);
      })
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  return (
    <>
      <table border="2">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price (₹)</th>
            <th>Return Policy</th>
            <th>shippingInformation</th>
            <th>Thumbnail</th>
          </tr>
        </thead>

        <tbody>
          {products.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.title}</td>
              <td>{prod.price}</td>
              <td>{prod.returnPolicy}</td>
              <td>{prod.shippingInformation}</td>
              <td>
                <img
                  src={prod.thumbnail}
                  alt={prod.title}
                  width="50"
                  style={{ cursor: "pointer" }}
                  onClick={() => setSelectedImage(prod.thumbnail)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={selectedImage}
            alt="Full view"
            style={{ maxWidth: "90%", maxHeight: "90%" }}
          />
        </div>
      )}
    </>
  );
}

export default App;
