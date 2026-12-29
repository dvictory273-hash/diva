import React, { useEffect, useState } from "react";
import Card from "./Middle";
import Middle from "./Middle";

const Api = () => {
  const [allProduct, setAllProduct] = useState([]);
  const Url = "https://fakestoreapi.com/products";

  const getData = async () => {
    const response = await fetch(Url, {
      method: "GET",
    });

    const data = await response.json();
    setAllProduct(data);
  };
  console.log(allProduct);

  useEffect(() => {
    getData();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap",
        padding: "10px",
      }}
    >
      {allProduct.map((item) => (
        <Middle
          item={item.id}
          img={item.image}
          title={item.title}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default Api;
