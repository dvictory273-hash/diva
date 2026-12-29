import "./dropdown.css";
import { useState, useEffect } from "react";

const DropDown = () => {
  const [allCat, setAllCat] = useState([]);
  const [allProducts, setAllproducts] = useState([]);
  const [indexHolder, setIndexHolder] = useState([0]);
  // const [allProducts, setAllproducts] = useState([]);

  const getcategories = async () => {
    const res = await fetch("https://fakestoreapi.com/products/categories", {
      method: "GET",
    });
    const data = await res.json();
    setAllCat(data);
  };
  console.log(allCat);

  const getproduct = async () => {
    const res = await fetch("https://fakestoreapi.com/products", {
      method: "GET",
    });
    const data = await res.json();
    setAllproducts(data);
  };

  useEffect(() => {
    getproduct();
    getcategories();
  }, []);
  const changeIndex = (num) => {
    setIndexHolder(num);
  };
  return (
    <main className="dropdown-main">
      <h3>All Categories</h3>
      <section className="dropdown-item-body ">
        <article className="dropdown-item-categories">
          {allCat.map((item, index) => (
            <div
              className={`category-item ${index === indexHolder ? "active" : null}`}
              key={index}
              onClick={() => changeIndex(index)}
            >
              <div className="category-item-image">
                <img src="" alt="" />
              </div>
              <p>{item}</p>
            </div>
          ))}
        </article>
        <article className="dropdown-item-products">
          {allProducts.map((item) =>
            item.category === allCat[indexHolder] ? (
              <div className="product-item">
                <div className="product-item-image">
                  <img src={item.image} alt="icon" />
                </div>
                <p>{item.title}</p>
                <h3>{item.price}</h3>
              </div>
            ) : null,
          )}
        </article>
      </section>
    </main>
  );
};

export default DropDown;
