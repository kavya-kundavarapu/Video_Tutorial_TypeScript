import axios from "axios";
import { useEffect, useState } from "react";

//representing  api data into ui:
export function FakeStore() {
  const [products, setProducts] = useState([
    {
      id: 0,
      title: null,
      description: null,
      price: 0,
      category: null,
      rating: { rate: 0, count: 0 },
    },
  ]);
  const [categories, setCategories] = useState([]);
  function LoadProducts() {
    axios.get("https://fakestoreapi.com/products").then((response) => {
      setProducts(response.data);
    });
    axios
      .get("https://fakestoreapi.com/products/categories")
      .then((response) => {
        setCategories(response.data);
      });
  }

  useEffect(() => {
    LoadProducts();
  }, []);
  return (
    <>
      <div className="container mt-5">
        <div className="row">
          <div className="col-3">
            <select name="" id="">
              <option value="">all categories</option>
              {categories.map((items, index) => (
                <option key={index}>{items}</option>
              ))}
            </select>
          </div>
          <div className="col-9 d-flex">
            {products.map((product) => (
              <main className="col-10 " style={{ height: "500px" }}>
                <div
                  key={product.id}
                  className="card h-50"
                  style={{ width: "200px" }}
                >
                  <div className="card-header">{product.title}</div>
                  <img
                    src={product.image}
                    className="card-img-top"
                    height={250}
                    alt=""
                  />

                  <div className="card-body">{product.description}</div>
                  <button className="card-footer btn btn-warning">
                    Add to cart
                  </button>
                </div>
              </main>
            ))}
          </div>
        </div>
        <h2>Products</h2>
      </div>
    </>
  );
}
