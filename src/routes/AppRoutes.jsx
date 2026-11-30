import { Routes, Route } from "react-router-dom";

import Home from "../page/Home";
import About from "../page/About";
import Products from "../page/Product";
import ProductDetail from "../page/ProductDetails";
import Project from "../page/Project";
import Contact from "../page/Contact";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:category" element={<Products />} />
      <Route path="/products/:category/:product" element={<ProductDetail />} />
      <Route path="/projects" element={<Project />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}
