import { useEffect, useState } from "react";
import axios from "axios";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/products")
      .then(response => {
        setProducts(response.data); // Store fetched products
      })
      .catch(error => console.error("Error fetching data:", error));
  }, []);

  return (
    <div>
      <h2>Product Price Comparison</h2>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Store</th>
            <th>Link</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, index) => (
            <tr key={index}>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>{p.store}</td>
              <td><a href={p.url} target="_blank" rel="noopener noreferrer">Buy</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
