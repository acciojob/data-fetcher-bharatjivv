import React, { useState, useEffect } from "react";
import './../styles/App.css';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    setLoading(true);
    try {
      const data = await fetch("https://dummyjson.com/products");
      const res = await data.json();
      setData(() => {
        const dataji = res.products;
        console.log(dataji);
        return dataji;
      });
      setLoading(false);
    } catch (error) {
      console.log("counldnt fetch data", error.message);
      setLoading(false);
    }
  };

  // console.log("data products", data.products);
  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      {loading && <p>Loading...</p>}

      <pre>{
        data.map((product) => <div key={product.id}>{product.id} - {product.title}</div>)
        }</pre>
    </>
  );
}

export default App;
