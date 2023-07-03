import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
};

const Products = async () => {
  return <h1>Products page</h1>;
};

export default Products;
