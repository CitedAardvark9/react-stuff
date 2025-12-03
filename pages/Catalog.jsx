import Product from "../components/Product";
import "./Catalog.css";
import { useEffect, useState } from "react";
import DataService from "../services/dataService";

function Catalog() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const service = new DataService();
    const data = service.getProducts();
    setProducts(data);
  }, []); // runs only once

  return (
    <div className="catalog-container">
      <h1 className="catalog-title">
        Check out our <span>{products.length}</span> amazing products
      </h1>

      <div className="catalog-grid">
        {products.map((prod) => (
          <Product key={prod._id} data={prod} />
        ))}
      </div>
    </div>
  );
}

export default Catalog;
