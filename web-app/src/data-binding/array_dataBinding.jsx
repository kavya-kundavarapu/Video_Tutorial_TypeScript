import { useState } from "react";

export function ArrayBinding() {
  const [products, setProducts] = useState(["tv", "electronics"]);
  const [categories, setCategories] = useState(
    new Array("electronics", "fashion")
  );
  //representing data in array into ol and option
  //not use forEach because it return void
  return (
    <>
      <div>
        <ol>
          {products.map((products, index) => {
            return <li key={index}>{products}</li>;
          })}
        </ol>
        <select name="" id="">
          {categories.map((categories, id) => {
            return <option key={id}>{categories}</option>;
          })}
        </select>
      </div>
    </>
  );
}
